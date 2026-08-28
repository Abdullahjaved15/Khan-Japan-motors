import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Car from './models/Car.js';
import User from './models/User.js';
import DealRequest from './models/DealRequest.js';
import SaleHistory from './models/SaleHistory.js';
import Maker from './models/Maker.js';
import HeroBanner from './models/HeroBanner.js';
import PopularRanking from './models/PopularRanking.js';
import SiteSettings from './models/SiteSettings.js';

dotenv.config();

const sampleMakers = [
  {
    name: 'Toyota',
    logoUrl: 'https://www.carlogos.org/car-logos/toyota-logo-2020-europe-white.png',
    models: ['Land Cruiser Prado', 'Prius', 'Aqua', 'Premio', 'Corolla Axio', 'Corolla Fielder', 'Vitz', 'Yaris', 'Passo', 'Crown', 'Hilux Revo'],
    sortOrder: 1,
    isActive: true
  },
  {
    name: 'Honda',
    logoUrl: 'https://www.carlogos.org/car-logos/honda-logo-2000-full-640.png',
    models: ['Vezel', 'Fit', 'Grace', 'Civic', 'Freed', 'N-Box', 'N-Wgn', 'CR-V'],
    sortOrder: 2,
    isActive: true
  },
  {
    name: 'Suzuki',
    logoUrl: 'https://www.carlogos.org/car-logos/suzuki-logo-2000-640.png',
    models: ['Alto', 'Alto Lapin', 'Hustler', 'Wagon R', 'Every', 'Jimny', 'Swift', 'Spacia'],
    sortOrder: 3,
    isActive: true
  },
  {
    name: 'Daihatsu',
    logoUrl: 'https://www.carlogos.org/car-logos/daihatsu-logo-white.png',
    models: ['Mira', 'Mira e:S', 'Move', 'Cast', 'Tanto', 'Hijet', 'Rocky', 'Thor'],
    sortOrder: 4,
    isActive: true
  },
  {
    name: 'Nissan',
    logoUrl: 'https://www.carlogos.org/car-logos/nissan-logo-2020-white.png',
    models: ['Note', 'Note e-POWER', 'Dayz', 'Dayz Roox', 'X-Trail', 'Juke', 'Serena', 'Leaf'],
    sortOrder: 5,
    isActive: true
  },
  {
    name: 'Mazda',
    logoUrl: 'https://www.carlogos.org/car-logos/mazda-logo-2018-vertical-white.png',
    models: ['Demio', 'Mazda2', 'Mazda3', 'CX-3', 'CX-5', 'Flair'],
    sortOrder: 6,
    isActive: true
  },
  {
    name: 'Mitsubishi',
    logoUrl: 'https://www.carlogos.org/car-logos/mitsubishi-logo-white.png',
    models: ['EK Wagon', 'EK Custom', 'Pajero', 'Outlander PHEV', 'Mirage'],
    sortOrder: 7,
    isActive: true
  }
];

const sampleBanners = [
  {
    title: 'Direct Japanese Auction Imports',
    subtitle: '100% Genuine USS Tokyo & CAA Auction Sheets Verified · Nationwide Delivery Across Pakistan',
    badgeText: 'Grade 5.0 & 4.5 Auction Verified',
    imageUrl: 'https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=1600&q=80',
    linkUrl: '/inventory',
    sortOrder: 1,
    isActive: true
  },
  {
    title: 'Eco Hybrid & Fuel Savers',
    subtitle: 'Experience 25+ km/L fuel efficiency with Toyota Prius, Aqua, and Honda Vezel e:HEV',
    badgeText: 'Fixed Oneprice Deals Available',
    imageUrl: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1600&q=80',
    linkUrl: '/inventory?oneprice=true',
    sortOrder: 2,
    isActive: true
  },
  {
    title: 'Certified Kei Cars & Hatchbacks',
    subtitle: 'Suzuki Alto Lapin, Daihatsu Mira e:S, and Nissan Dayz with Free 1st-Month Service',
    badgeText: 'Low Mileage Japanese Units',
    imageUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1600&q=80',
    linkUrl: '/inventory?fuelType=Petrol',
    sortOrder: 3,
    isActive: true
  }
];

const sampleRankings = [
  {
    rankPosition: 1,
    makerName: 'Toyota',
    modelName: 'Land Cruiser Prado',
    tagline: 'Most Wanted Luxury SUV in Pakistan',
    imageUrl: 'https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=800&q=80',
    isActive: true
  },
  {
    rankPosition: 2,
    makerName: 'Toyota',
    modelName: 'Prius',
    tagline: 'Top Selling Japanese Hybrid Sedan',
    imageUrl: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=800&q=80',
    isActive: true
  },
  {
    rankPosition: 3,
    makerName: 'Honda',
    modelName: 'Vezel',
    tagline: 'Premier Compact Hybrid Crossover',
    imageUrl: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
    isActive: true
  },
  {
    rankPosition: 4,
    makerName: 'Suzuki',
    modelName: 'Alto',
    tagline: 'Pakistan’s Favorite Everyday 660cc Saver',
    imageUrl: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=800&q=80',
    isActive: true
  },
  {
    rankPosition: 5,
    makerName: 'Toyota',
    modelName: 'Aqua',
    tagline: 'High Efficiency 1500cc Urban Hybrid',
    imageUrl: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=800&q=80',
    isActive: true
  },
  {
    rankPosition: 6,
    makerName: 'Daihatsu',
    modelName: 'Mira',
    tagline: 'Eco Idle Technology 25+ km/L',
    imageUrl: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=800&q=80',
    isActive: true
  },
  {
    rankPosition: 7,
    makerName: 'Nissan',
    modelName: 'Note',
    tagline: 'Instant Torque e-Power Electric Drive',
    imageUrl: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=800&q=80',
    isActive: true
  },
  {
    rankPosition: 8,
    makerName: 'Toyota',
    modelName: 'Premio',
    tagline: 'Executive Luxury Comfort Sedan',
    imageUrl: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=800&q=80',
    isActive: true
  }
];

const sampleCars = [
  {
    title: '2022 Toyota Land Cruiser Prado TX-L 2.7L Petrol',
    brand: 'Toyota',
    model: 'Land Cruiser Prado',
    year: 2022,
    registrationCity: 'Unregistered',
    mileageKm: 18500,
    engineCc: 2700,
    transmission: 'Automatic',
    fuelType: 'Petrol',
    bodyType: 'SUV',
    color: 'Attitude Black Mica',
    auctionGrade: '5.0',
    condition: 'Fresh Import',
    price: 34500000,
    featured: true,
    isOnePrice: false,
    status: 'available',
    description: 'Fresh direct Japanese import with 5.0 Auction Sheet verified. TX-L package with 7-seater beige leather interior, 360-degree cameras, Sunroof, Modelista bodykit, Lane Keep Assist, and Pre-Collision Radar.',
    features: ['Sunroof', 'Leather Seats', 'Modelista Bodykit', '360 Camera', 'Cruise Control', 'Push Start', 'Lane Assist', 'Heated Seats'],
    images: [
      { url: 'https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&w=1200&q=80', isCover: true, sortOrder: 0 },
      { url: 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=1200&q=80', isCover: false, sortOrder: 1 },
      { url: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80', isCover: false, sortOrder: 2 }
    ],
    documents: [
      { title: 'Japanese Auction Sheet (Grade 5.0)', docType: 'Auction Sheet', fileUrl: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80', isPublic: true },
      { title: 'Complete Verification & Customs Clearance', docType: 'Import Document', fileUrl: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80', isPublic: false }
    ]
  },
  {
    title: '2021 Toyota Prius S Touring Selection 1.8L Hybrid',
    brand: 'Toyota',
    model: 'Prius',
    year: 2021,
    registrationCity: 'Unregistered',
    mileageKm: 31000,
    engineCc: 1800,
    transmission: 'e-CVT',
    fuelType: 'Hybrid',
    bodyType: 'Sedan',
    color: 'Super White Pearl',
    auctionGrade: '4.5',
    condition: 'Fresh Import',
    price: 7800000,
    featured: true,
    isOnePrice: true,
    status: 'available',
    description: 'S Touring Package with full aerodynamic styling, genuine 17-inch alloy wheels, Toyota Safety Sense 2.0, LED projection headlamps, and extraordinary 28 km/L fuel efficiency.',
    features: ['Toyota Safety Sense', '17-inch Alloys', 'Heated Front Seats', 'Wireless Phone Charger', 'Drive Mode Select', 'Parking Sonar'],
    images: [
      { url: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80', isCover: true, sortOrder: 0 },
      { url: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?auto=format&fit=crop&w=1200&q=80', isCover: false, sortOrder: 1 }
    ],
    documents: [
      { title: 'Authentic USS Tokyo Auction Sheet Grade 4.5', docType: 'Auction Sheet', fileUrl: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80', isPublic: true }
    ]
  },
  {
    title: '2020 Honda Vezel e:HEV Z Sensing Hybrid 1.5L',
    brand: 'Honda',
    model: 'Vezel',
    year: 2020,
    registrationCity: 'Lahore',
    mileageKm: 42000,
    engineCc: 1500,
    transmission: 'Automatic',
    fuelType: 'Hybrid',
    bodyType: 'Crossover',
    color: 'Premium Crystal Red Metallic',
    auctionGrade: '4.5',
    condition: 'Used (PK)',
    price: 6950000,
    featured: true,
    isOnePrice: false,
    status: 'available',
    description: 'Top-of-the-line Z Sensing variant with dual-zone climate control, paddle shifters, half leather interior, electronic parking brake with brake hold, and Honda Sensing radar suite.',
    features: ['Honda Sensing', 'Dual Zone Climate', 'Paddle Shifters', 'Brake Hold', 'Adaptive Cruise', 'LED Headlamps'],
    images: [
      { url: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80', isCover: true, sortOrder: 0 },
      { url: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1200&q=80', isCover: false, sortOrder: 1 }
    ],
    documents: [
      { title: 'Punjab Excise Registration Smart Card Copy', docType: 'Registration Book', fileUrl: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80', isPublic: true }
    ]
  },
  {
    title: '2023 Suzuki Alto Lapin Mode 660cc',
    brand: 'Suzuki',
    model: 'Alto',
    year: 2023,
    registrationCity: 'Unregistered',
    mileageKm: 9800,
    engineCc: 660,
    transmission: 'CVT',
    fuelType: 'Petrol',
    bodyType: 'Hatchback',
    color: 'Two-Tone Mint & White',
    auctionGrade: '5.0',
    condition: 'Fresh Import',
    price: 3650000,
    featured: true,
    isOnePrice: true,
    status: 'available',
    description: 'Exclusive Lapin Mode edition with retro vintage styling, dual tone roof, wooden dashboard accents, 360-degree UV protection glass, and seat heating.',
    features: ['Retro Styling', 'Heated Driver Seat', 'Push Button Start', 'Keyless Entry', 'Traction Control', 'Digital Climate Control'],
    images: [
      { url: 'https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=1200&q=80', isCover: true, sortOrder: 0 }
    ],
    documents: [
      { title: 'Auction Sheet Grade 5.0 (Near New)', docType: 'Auction Sheet', fileUrl: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80', isPublic: true }
    ]
  },
  {
    title: '2021 Toyota Aqua G Package 1.5L Hybrid',
    brand: 'Toyota',
    model: 'Aqua',
    year: 2021,
    registrationCity: 'Unregistered',
    mileageKm: 29000,
    engineCc: 1500,
    transmission: 'CVT',
    fuelType: 'Hybrid',
    bodyType: 'Hatchback',
    color: 'Metallic Silver',
    auctionGrade: '4.5',
    condition: 'Fresh Import',
    price: 5250000,
    featured: false,
    isOnePrice: true,
    status: 'available',
    description: 'High-grade G Package with black leather-stitched interior, EV/ECO driving modes, multi-function steering wheel, rear wiper, and factory tinted windows.',
    features: ['EV Mode', 'Multi-function Steering', 'Rear Camera', 'Nanoe Air Purification', 'ABS & Traction Control'],
    images: [
      { url: 'https://images.unsplash.com/photo-1550355291-bbee04a92027?auto=format&fit=crop&w=1200&q=80', isCover: true, sortOrder: 0 }
    ],
    documents: []
  },
  {
    title: '2020 Daihatsu Mira e:S G-SA III 660cc',
    brand: 'Daihatsu',
    model: 'Mira',
    year: 2020,
    registrationCity: 'Islamabad',
    mileageKm: 34000,
    engineCc: 660,
    transmission: 'CVT',
    fuelType: 'Petrol',
    bodyType: 'Hatchback',
    color: 'Sky Blue Metallic',
    auctionGrade: '4.0',
    condition: 'Used (PK)',
    price: 2950000,
    featured: false,
    isOnePrice: true,
    status: 'available',
    description: 'Eco-idle technology giving over 25+ km/L in city conditions. Smart Assist III auto braking safety package, digital speedometer, and excellent air conditioning.',
    features: ['Smart Assist III Radar', 'Eco Idle', 'Digital Meter', 'Power Windows', 'Retractable Mirrors'],
    images: [
      { url: 'https://images.unsplash.com/photo-1541899481282-d53bffe3c35d?auto=format&fit=crop&w=1200&q=80', isCover: true, sortOrder: 0 }
    ],
    documents: []
  },
  {
    title: '2019 Toyota Premio 1.8 F EX Package',
    brand: 'Toyota',
    model: 'Premio',
    year: 2019,
    registrationCity: 'Lahore',
    mileageKm: 48000,
    engineCc: 1800,
    transmission: 'Automatic',
    fuelType: 'Petrol',
    bodyType: 'Sedan',
    color: 'Black Pearl',
    auctionGrade: '4.5',
    condition: 'Used (PK)',
    price: 8900000,
    featured: false,
    isOnePrice: false,
    status: 'sold',
    description: 'Executive luxury sedan with power driver seat, wooden steering, premium fabric upholstery, chrome trim, and rear reclining seats.',
    features: ['Electric Seats', 'Wooden Trim', 'Push Start', 'Rear Reclining Seats', 'Alloy Rims'],
    images: [
      { url: 'https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&w=1200&q=80', isCover: true, sortOrder: 0 }
    ],
    soldDetails: {
      soldAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12),
      soldPrice: 8750000,
      customerName: 'Chaudhry Tariq Mehmood',
      customerPhone: '+92 300 8492000',
      notes: 'Delivered to Lahore client with complete transfer'
    },
    documents: [
      { title: 'Inspection Sheet & Verification', docType: 'Inspection Report', fileUrl: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80', isPublic: true }
    ]
  },
  {
    title: '2021 Nissan Note e-POWER X 1.2L Hybrid',
    brand: 'Nissan',
    model: 'Note',
    year: 2021,
    registrationCity: 'Unregistered',
    mileageKm: 24000,
    engineCc: 1200,
    transmission: 'Automatic',
    fuelType: 'Hybrid',
    bodyType: 'Hatchback',
    color: 'Vivid Blue Pearl',
    auctionGrade: '4.5',
    condition: 'Fresh Import',
    price: 4850000,
    featured: false,
    isOnePrice: false,
    status: 'sold',
    description: '100% Electric motor driven with 1.2L generator. e-Pedal one-pedal driving, ProPILOT highway assist, and instant torque response.',
    features: ['e-Power Drive', 'ProPILOT', 'Digital Dashboard', '360 Camera', 'Emergency Braking'],
    images: [
      { url: 'https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&w=1200&q=80', isCover: true, sortOrder: 0 }
    ],
    soldDetails: {
      soldAt: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
      soldPrice: 4750000,
      customerName: 'Dr. Bilal Arshad',
      customerPhone: '+92 321 4455667',
      notes: 'Customer visited Sahiwal showroom and finalized on spot'
    },
    documents: []
  }
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('[Seeder] Connected to MongoDB');

    // Create Admin User if not exists
    const adminEmail = 'Khanjapan.com@gmail.com'.toLowerCase();
    let admin = await User.findOne({ email: adminEmail });
    if (!admin) {
      admin = await User.create({
        firebaseUid: 'admin-root-khan-japan',
        name: 'Khan Japan Admin',
        email: adminEmail,
        phone: '+92 304 6638500',
        role: 'admin',
        city: 'Sahiwal'
      });
      console.log('[Seeder] Admin user verified/created');
    }

    // Seed Cars
    await Car.deleteMany({});
    const createdCars = await Car.insertMany(sampleCars);
    console.log(`[Seeder] Seeded ${createdCars.length} Japanese vehicles with Oneprice flags`);

    // Seed Makers
    await Maker.deleteMany({});
    await Maker.insertMany(sampleMakers);
    console.log(`[Seeder] Seeded ${sampleMakers.length} Japanese makers with logo assets`);

    // Seed Hero Banners
    await HeroBanner.deleteMany({});
    await HeroBanner.insertMany(sampleBanners);
    console.log(`[Seeder] Seeded ${sampleBanners.length} hero promotional banners`);

    // Seed Popular Rankings
    await PopularRanking.deleteMany({});
    await PopularRanking.insertMany(sampleRankings);
    console.log(`[Seeder] Seeded ${sampleRankings.length} popular model rankings`);

    // Seed Site Settings
    await SiteSettings.deleteMany({});
    await SiteSettings.create({
      welcomeHeading: 'Welcome to Khan Japan Motors!',
      trustStatement: 'Trusted Direct Importer of Premium Japanese Vehicles in Sahiwal — Nationwide Doorstep Delivery & Free First-Month Service.',
      safeTradeBadge: 'Safe Trade Guarantee — 100% Authentic Auction Sheets, Verified Mileage & Clear Legal Documentation.',
      publicStatsEnabled: true,
      rankingMode: 'manual'
    });
    console.log('[Seeder] Seeded default Site Settings & Safe Trade trust badges');

    // Sample Sales History
    await SaleHistory.deleteMany({});
    const soldPremio = createdCars.find(c => c.title.includes('Premio'));
    if (soldPremio) {
      await SaleHistory.create({
        carId: soldPremio._id,
        carTitle: soldPremio.title,
        carSpecs: {
          brand: soldPremio.brand,
          model: soldPremio.model,
          year: soldPremio.year,
          color: soldPremio.color
        },
        customerName: 'Chaudhry Tariq Mehmood',
        customerPhone: '+92 300 8492000',
        customerEmail: 'tariq.mehmood@example.com',
        customerCity: 'Lahore',
        salePrice: 8750000,
        originalPrice: soldPremio.price,
        saleDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 12),
        notes: 'Delivered to Lahore client with complete transfer',
        closedBy: 'Khan Japan Admin'
      });
    }

    const soldNote = createdCars.find(c => c.title.includes('Nissan Note'));
    if (soldNote) {
      await SaleHistory.create({
        carId: soldNote._id,
        carTitle: soldNote.title,
        carSpecs: {
          brand: soldNote.brand,
          model: soldNote.model,
          year: soldNote.year,
          color: soldNote.color
        },
        customerName: 'Dr. Bilal Arshad',
        customerPhone: '+92 321 4455667',
        customerEmail: 'dr.bilal@example.com',
        customerCity: 'Sahiwal',
        salePrice: 4750000,
        originalPrice: soldNote.price,
        saleDate: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
        notes: 'Customer visited Sahiwal showroom and finalized on spot',
        closedBy: 'Khan Japan Admin'
      });
    }

    console.log('[Seeder] Database seeding with all new features completed successfully!');
    process.exit(0);
  } catch (error) {
    console.error('[Seeder Error]', error);
    process.exit(1);
  }
};

seedDB();
