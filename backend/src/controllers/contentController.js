import Maker from '../models/Maker.js';
import HeroBanner from '../models/HeroBanner.js';
import PopularRanking from '../models/PopularRanking.js';
import SiteSettings from '../models/SiteSettings.js';
import Car from '../models/Car.js';

// ==================== MAKERS / BRANDS ====================

export const getMakers = async (req, res) => {
  try {
    const makers = await Maker.find({ isActive: true }).sort({ sortOrder: 1, name: 1 });
    res.json({ success: true, data: makers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllMakersAdmin = async (req, res) => {
  try {
    const makers = await Maker.find().sort({ sortOrder: 1, name: 1 });
    res.json({ success: true, data: makers });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createMaker = async (req, res) => {
  try {
    const maker = await Maker.create(req.body);
    res.status(201).json({ success: true, data: maker });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateMaker = async (req, res) => {
  try {
    const maker = await Maker.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!maker) return res.status(404).json({ success: false, message: 'Maker not found' });
    res.json({ success: true, data: maker });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteMaker = async (req, res) => {
  try {
    const maker = await Maker.findByIdAndDelete(req.params.id);
    if (!maker) return res.status(404).json({ success: false, message: 'Maker not found' });
    res.json({ success: true, message: 'Maker removed' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ==================== HERO BANNERS ====================

export const getHeroBanners = async (req, res) => {
  try {
    const banners = await HeroBanner.find({ isActive: true }).sort({ sortOrder: 1 });
    res.json({ success: true, data: banners });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllBannersAdmin = async (req, res) => {
  try {
    const banners = await HeroBanner.find().sort({ sortOrder: 1 });
    res.json({ success: true, data: banners });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createBanner = async (req, res) => {
  try {
    const banner = await HeroBanner.create(req.body);
    res.status(201).json({ success: true, data: banner });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateBanner = async (req, res) => {
  try {
    const banner = await HeroBanner.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!banner) return res.status(404).json({ success: false, message: 'Banner not found' });
    res.json({ success: true, data: banner });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteBanner = async (req, res) => {
  try {
    const banner = await HeroBanner.findByIdAndDelete(req.params.id);
    if (!banner) return res.status(404).json({ success: false, message: 'Banner not found' });
    res.json({ success: true, message: 'Banner removed' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ==================== POPULAR RANKINGS ====================

export const getPopularRankings = async (req, res) => {
  try {
    const rankings = await PopularRanking.find({ isActive: true }).sort({ rankPosition: 1 });

    // Calculate live available stock count for each ranked model
    const enrichedRankings = await Promise.all(
      rankings.map(async (r) => {
        const availableCount = await Car.countDocuments({
          status: 'available',
          brand: new RegExp(r.makerName, 'i'),
          model: new RegExp(r.modelName, 'i')
        });

        let displayImage = r.imageUrl;
        // Auto-pull image from stock if not provided
        if (!displayImage) {
          const sampleCar = await Car.findOne({
            brand: new RegExp(r.makerName, 'i'),
            model: new RegExp(r.modelName, 'i')
          }).sort({ createdAt: -1 });

          displayImage = sampleCar?.images?.[0]?.url || 'https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&w=800&q=80';
        }

        return {
          ...r.toObject(),
          availableCount,
          displayImage
        };
      })
    );

    res.json({ success: true, data: enrichedRankings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const getAllRankingsAdmin = async (req, res) => {
  try {
    const rankings = await PopularRanking.find().sort({ rankPosition: 1 });
    res.json({ success: true, data: rankings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const createRanking = async (req, res) => {
  try {
    const ranking = await PopularRanking.create(req.body);
    res.status(201).json({ success: true, data: ranking });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const updateRanking = async (req, res) => {
  try {
    const ranking = await PopularRanking.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!ranking) return res.status(404).json({ success: false, message: 'Ranking not found' });
    res.json({ success: true, data: ranking });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};

export const deleteRanking = async (req, res) => {
  try {
    const ranking = await PopularRanking.findByIdAndDelete(req.params.id);
    if (!ranking) return res.status(404).json({ success: false, message: 'Ranking not found' });
    res.json({ success: true, message: 'Ranking removed' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

// ==================== SITE SETTINGS ====================

export const getSiteSettings = async (req, res) => {
  try {
    let settings = await SiteSettings.findOne();
    if (!settings) {
      settings = await SiteSettings.create({
        welcomeHeading: 'Welcome to Khan Japan Motors!',
        trustStatement: 'Trusted Direct Importer of Premium Japanese Vehicles in Sahiwal — Nationwide Doorstep Delivery & Free First-Month Service.',
        safeTradeBadge: 'Safe Trade Guarantee — 100% Authentic Auction Sheets, Verified Mileage & Clear Legal Documentation.',
        publicStatsEnabled: true,
        rankingMode: 'manual'
      });
    }
    res.json({ success: true, data: settings });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};

export const updateSiteSettings = async (req, res) => {
  try {
    let settings = await SiteSettings.findOne();
    if (!settings) {
      settings = await SiteSettings.create(req.body);
    } else {
      settings = await SiteSettings.findByIdAndUpdate(settings._id, req.body, { new: true });
    }
    res.json({ success: true, data: settings });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
