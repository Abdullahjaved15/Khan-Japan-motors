import Car from '../models/Car.js';
import SaleHistory from '../models/SaleHistory.js';
import ActivityLog from '../models/ActivityLog.js';
import DealRequest from '../models/DealRequest.js';

// @desc    Get all cars with dynamic search & filtering
// @route   GET /api/cars
export const getAllCars = async (req, res) => {
  try {
    const {
      search,
      brand,
      maker,
      model,
      yearMin,
      yearMax,
      yearFrom,
      yearTo,
      priceMin,
      priceMax,
      mileageMax,
      engineFrom,
      engineTo,
      transmission,
      fuelType,
      bodyType,
      condition,
      status,
      featured,
      oneprice,
      isOnePrice,
      sortBy = 'createdAt',
      order = 'desc',
      page = 1,
      limit = 24
    } = req.query;

    const query = {};

    // Filter by status (available / sold / reserved / all)
    if (status && status !== 'all') {
      query.status = status;
    }

    if (featured === 'true') {
      query.featured = true;
    }

    if (oneprice === 'true' || isOnePrice === 'true') {
      query.isOnePrice = true;
    }

    const selectedBrand = brand || maker;
    if (selectedBrand && selectedBrand !== 'all') {
      query.brand = new RegExp(`^${selectedBrand}$`, 'i');
    }

    if (model && model !== 'all') {
      query.model = new RegExp(model, 'i');
    }

    if (transmission && transmission !== 'all') {
      query.transmission = transmission;
    }

    if (fuelType && fuelType !== 'all') {
      query.fuelType = fuelType;
    }

    if (bodyType && bodyType !== 'all') {
      query.bodyType = bodyType;
    }

    if (condition && condition !== 'all') {
      query.condition = condition;
    }

    const yFrom = yearFrom || yearMin;
    const yTo = yearTo || yearMax;
    if (yFrom || yTo) {
      query.year = {};
      if (yFrom) query.year.$gte = Number(yFrom);
      if (yTo) query.year.$lte = Number(yTo);
    }

    const eFrom = engineFrom;
    const eTo = engineTo;
    if (eFrom || eTo) {
      query.engineCc = {};
      if (eFrom) query.engineCc.$gte = Number(eFrom);
      if (eTo) query.engineCc.$lte = Number(eTo);
    }

    if (priceMin || priceMax) {
      query.price = {};
      if (priceMin) query.price.$gte = Number(priceMin);
      if (priceMax) query.price.$lte = Number(priceMax);
    }

    if (mileageMax) {
      query.mileageKm = { $lte: Number(mileageMax) };
    }

    // Keyword search over title, brand, model, description, color
    if (search) {
      const searchRegex = new RegExp(search, 'i');
      query.$or = [
        { title: searchRegex },
        { brand: searchRegex },
        { model: searchRegex },
        { color: searchRegex },
        { description: searchRegex }
      ];
    }

    const sortOptions = {};
    if (sortBy === 'price_asc') sortOptions.price = 1;
    else if (sortBy === 'price_desc') sortOptions.price = -1;
    else if (sortBy === 'year_desc') sortOptions.year = -1;
    else if (sortBy === 'year_asc') sortOptions.year = 1;
    else if (sortBy === 'mileage_asc') sortOptions.mileageKm = 1;
    else sortOptions[sortBy] = order === 'asc' ? 1 : -1;

    const skip = (Number(page) - 1) * Number(limit);
    const total = await Car.countDocuments(query);
    const cars = await Car.find(query)
      .sort(sortOptions)
      .skip(skip)
      .limit(Number(limit));

    // Calculate aggregated stats for filter UI
    const priceStats = await Car.aggregate([
      { $group: { _id: null, minPrice: { $min: "$price" }, maxPrice: { $max: "$price" }, minYear: { $min: "$year" }, maxYear: { $max: "$year" } } }
    ]);

    res.json({
      success: true,
      data: cars,
      pagination: {
        total,
        page: Number(page),
        pages: Math.ceil(total / Number(limit)),
        limit: Number(limit)
      },
      stats: priceStats[0] || { minPrice: 1000000, maxPrice: 50000000, minYear: 2010, maxYear: 2025 }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get featured cars for homepage
// @route   GET /api/cars/featured
export const getFeaturedCars = async (req, res) => {
  try {
    const featuredCars = await Car.find({ featured: true, status: { $in: ['available', 'reserved'] } })
      .sort({ createdAt: -1 })
      .limit(8);

    // If fewer than 4 featured, fill with latest available
    if (featuredCars.length < 4) {
      const additional = await Car.find({ _id: { $nin: featuredCars.map(c => c._id) }, status: 'available' })
        .sort({ createdAt: -1 })
        .limit(8 - featuredCars.length);
      featuredCars.push(...additional);
    }

    res.json({ success: true, data: featuredCars });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get single car by ID
// @route   GET /api/cars/:id
export const getCarById = async (req, res) => {
  try {
    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ success: false, message: 'Vehicle not found in inventory' });
    }

    // Increment views
    car.viewsCount += 1;
    await car.save();

    // Check document visibility
    // If request has logged in user, check if admin or has active deal
    let canViewPrivateDocs = false;
    if (req.user) {
      if (req.user.role === 'admin') {
        canViewPrivateDocs = true;
      } else {
        const deal = await DealRequest.findOne({ carId: car._id, customerId: req.user._id });
        if (deal) canViewPrivateDocs = true;
      }
    }

    const carData = car.toObject();
    if (!canViewPrivateDocs) {
      carData.documents = carData.documents.map(doc => {
        if (!doc.isPublic) {
          return {
            _id: doc._id,
            title: doc.title,
            docType: doc.docType,
            isPublic: false,
            fileUrl: null, // Hidden for privacy until deal initiated
            message: 'Requires active Deal Request to view'
          };
        }
        return doc;
      });
    }

    // Get similar cars
    const similarCars = await Car.find({
      _id: { $ne: car._id },
      $or: [
        { brand: car.brand },
        { bodyType: car.bodyType },
        { price: { $gte: car.price * 0.75, $lte: car.price * 1.25 } }
      ]
    }).limit(4);

    res.json({
      success: true,
      data: carData,
      similarCars
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Create a new car listing (Admin)
// @route   POST /api/cars
export const createCar = async (req, res) => {
  try {
    const newCar = await Car.create(req.body);

    // Log Activity
    await ActivityLog.create({
      userId: req.user?._id,
      userName: req.user?.name || 'Admin',
      userEmail: req.user?.email || '',
      carId: newCar._id,
      carTitle: newCar.title,
      eventType: 'status_changed',
      details: `Added new car listing: ${newCar.title}`
    });

    res.status(201).json({ success: true, data: newCar });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Update car listing (Admin)
// @route   PUT /api/cars/:id
export const updateCar = async (req, res) => {
  try {
    const updatedCar = await Car.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!updatedCar) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    res.json({ success: true, data: updatedCar });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete car listing (Admin)
// @route   DELETE /api/cars/:id
export const deleteCar = async (req, res) => {
  try {
    const car = await Car.findByIdAndDelete(req.params.id);
    if (!car) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    res.json({ success: true, message: 'Car listing deleted successfully' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Mark car as SOLD (Admin) - Creates SaleHistory record & marks car
// @route   POST /api/cars/:id/mark-sold
export const markCarAsSold = async (req, res) => {
  try {
    const { soldPrice, customerId, customerName, customerPhone, customerEmail, customerCity, notes, dealRequestId } = req.body;

    const car = await Car.findById(req.params.id);
    if (!car) {
      return res.status(404).json({ success: false, message: 'Car not found' });
    }

    const finalSalePrice = Number(soldPrice) || car.price;

    car.status = 'sold';
    car.soldDetails = {
      soldAt: new Date(),
      soldPrice: finalSalePrice,
      customerId: customerId || null,
      customerName: customerName || 'Valued Buyer',
      customerPhone: customerPhone || '+92 300 0000000',
      notes: notes || 'Sold through Khan Japan Motors showroom'
    };

    await car.save();

    // Create SaleHistory Record
    const saleRecord = await SaleHistory.create({
      carId: car._id,
      carTitle: car.title,
      carSpecs: {
        brand: car.brand,
        model: car.model,
        year: car.year,
        color: car.color
      },
      customerId: customerId || null,
      customerName: customerName || 'Valued Buyer',
      customerPhone: customerPhone || '+92 300 0000000',
      customerEmail: customerEmail || '',
      customerCity: customerCity || 'Sahiwal',
      dealRequestId: dealRequestId || null,
      salePrice: finalSalePrice,
      originalPrice: car.price,
      saleDate: new Date(),
      notes: notes || '',
      closedBy: req.user?.name || 'Khan Japan Admin'
    });

    // If there is an associated deal request, update it to 'won'
    if (dealRequestId) {
      await DealRequest.findByIdAndUpdate(dealRequestId, {
        status: 'won',
        internalNotes: `Deal finalized and marked SOLD on ${new Date().toLocaleDateString()}`
      });
    }

    // Log Activity
    await ActivityLog.create({
      userId: customerId || req.user?._id,
      userName: customerName || req.user?.name || 'Admin',
      carId: car._id,
      carTitle: car.title,
      eventType: 'car_purchased',
      details: `Vehicle marked SOLD for PKR ${finalSalePrice.toLocaleString()}`
    });

    res.json({ success: true, message: 'Car marked as SOLD and sale record created', data: { car, saleRecord } });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get unique brands, models, and filter options
// @route   GET /api/cars/filters
export const getFilterOptions = async (req, res) => {
  try {
    const brands = await Car.distinct('brand');
    const fuelTypes = await Car.distinct('fuelType');
    const transmissions = await Car.distinct('transmission');
    const bodyTypes = await Car.distinct('bodyType');
    const conditions = await Car.distinct('condition');

    res.json({
      success: true,
      data: {
        brands: brands.sort(),
        fuelTypes,
        transmissions,
        bodyTypes,
        conditions
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
