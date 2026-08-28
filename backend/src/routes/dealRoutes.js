import express from 'express';
import {
  createDealRequest,
  getMyDeals,
  getAllDeals,
  updateDealStatus,
  deleteDeal
} from '../controllers/dealController.js';
import { requireAuth, requireAdmin, optionalAuth } from '../middlewares/auth.js';

const router = express.Router();

router.post('/', optionalAuth, createDealRequest);
router.get('/my-deals', requireAuth, getMyDeals);

// Admin-only routes
router.get('/', requireAdmin, getAllDeals);
router.patch('/:id', requireAdmin, updateDealStatus);
router.delete('/:id', requireAdmin, deleteDeal);

export default router;
