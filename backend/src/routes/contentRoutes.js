import express from 'express';
import {
  getMakers,
  getAllMakersAdmin,
  createMaker,
  updateMaker,
  deleteMaker,
  getHeroBanners,
  getAllBannersAdmin,
  createBanner,
  updateBanner,
  deleteBanner,
  getPopularRankings,
  getAllRankingsAdmin,
  createRanking,
  updateRanking,
  deleteRanking,
  getSiteSettings,
  updateSiteSettings
} from '../controllers/contentController.js';
import { requireAdmin } from '../middlewares/auth.js';

const router = express.Router();

// Public Endpoints
router.get('/makers', getMakers);
router.get('/banners', getHeroBanners);
router.get('/rankings', getPopularRankings);
router.get('/settings', getSiteSettings);

// Admin-only CRUD Endpoints
router.get('/admin/makers', requireAdmin, getAllMakersAdmin);
router.post('/makers', requireAdmin, createMaker);
router.put('/makers/:id', requireAdmin, updateMaker);
router.delete('/makers/:id', requireAdmin, deleteMaker);

router.get('/admin/banners', requireAdmin, getAllBannersAdmin);
router.post('/banners', requireAdmin, createBanner);
router.put('/banners/:id', requireAdmin, updateBanner);
router.delete('/banners/:id', requireAdmin, deleteBanner);

router.get('/admin/rankings', requireAdmin, getAllRankingsAdmin);
router.post('/rankings', requireAdmin, createRanking);
router.put('/rankings/:id', requireAdmin, updateRanking);
router.delete('/rankings/:id', requireAdmin, deleteRanking);

router.put('/settings', requireAdmin, updateSiteSettings);

export default router;
