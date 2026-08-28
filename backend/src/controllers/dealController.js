import DealRequest from '../models/DealRequest.js';
import Car from '../models/Car.js';
import ActivityLog from '../models/ActivityLog.js';

// @desc    Create a new Deal Request / Inquiry
// @route   POST /api/deals
export const createDealRequest = async (req, res) => {
  try {
    const {
      carId,
      customerName,
      customerPhone,
      customerEmail,
      offerPrice,
      preferredContact,
      preferredVisitDate,
      message,
      inquiryType
    } = req.body;

    const car = await Car.findById(carId);
    if (!car) {
      return res.status(404).json({ success: false, message: 'Vehicle not found' });
    }

    if (car.status === 'sold') {
      return res.status(400).json({ success: false, message: 'This vehicle has already been sold and cannot accept new deals.' });
    }

    const newDeal = await DealRequest.create({
      carId,
      customerId: req.user?._id || null,
      customerName: customerName || req.user?.name || 'Valued Customer',
      customerPhone: customerPhone || req.user?.phone || '+92 300 0000000',
      customerEmail: customerEmail || req.user?.email || '',
      offerPrice: offerPrice ? Number(offerPrice) : car.price,
      preferredContact: preferredContact || 'WhatsApp',
      preferredVisitDate: preferredVisitDate ? new Date(preferredVisitDate) : null,
      message: message || '',
      inquiryType: inquiryType || (req.user ? 'deal_purchase' : 'general_inquiry'),
      status: 'new'
    });

    // Log Activity
    await ActivityLog.create({
      userId: req.user?._id,
      userName: customerName || req.user?.name || 'Customer',
      carId: car._id,
      carTitle: car.title,
      eventType: req.user ? 'deal_created' : 'inquiry_sent',
      details: `New ${inquiryType || 'deal'} submitted for ${car.title} with offer PKR ${Number(offerPrice || car.price).toLocaleString()}`
    });

    res.status(201).json({
      success: true,
      message: 'Deal request received successfully. Our sales team will contact you shortly.',
      data: newDeal
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Get customer's own deals
// @route   GET /api/deals/my-deals
export const getMyDeals = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: 'Unauthorized' });
    }

    const deals = await DealRequest.find({ customerId: req.user._id })
      .populate('carId')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: deals });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Get all leads & deals (Admin)
// @route   GET /api/deals
export const getAllDeals = async (req, res) => {
  try {
    const { status, inquiryType, search } = req.query;
    const query = {};

    if (status && status !== 'all') {
      query.status = status;
    }

    if (inquiryType && inquiryType !== 'all') {
      query.inquiryType = inquiryType;
    }

    if (search) {
      const searchRegex = new RegExp(search, 'i');
      query.$or = [
        { customerName: searchRegex },
        { customerPhone: searchRegex },
        { customerEmail: searchRegex }
      ];
    }

    const deals = await DealRequest.find(query)
      .populate('carId')
      .populate('customerId', 'name email phone city avatar')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: deals });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// @desc    Update deal status & internal notes (Admin)
// @route   PATCH /api/deals/:id
export const updateDealStatus = async (req, res) => {
  try {
    const { status, internalNotes, handledBy } = req.body;

    const deal = await DealRequest.findByIdAndUpdate(
      req.params.id,
      {
        ...(status && { status }),
        ...(internalNotes !== undefined && { internalNotes }),
        ...(handledBy && { handledBy })
      },
      { new: true }
    ).populate('carId');

    if (!deal) {
      return res.status(404).json({ success: false, message: 'Deal not found' });
    }

    res.json({ success: true, message: 'Deal status updated', data: deal });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

// @desc    Delete deal (Admin)
// @route   DELETE /api/deals/:id
export const deleteDeal = async (req, res) => {
  try {
    const deal = await DealRequest.findByIdAndDelete(req.params.id);
    if (!deal) {
      return res.status(404).json({ success: false, message: 'Deal not found' });
    }
    res.json({ success: true, message: 'Deal removed' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};
