import express from 'express';
import {
  getSalesHistory,
  getCustomerDirectory,
  getCustomerProfile,
  getPublicSalesStatistics
} from '../controllers/salesController.js';
import { requireAdmin } from '../middlewares/auth.js';

const router = express.Router();

// Public Sales Transparency Statistics
router.get('/public-stats', getPublicSalesStatistics);

// Admin-only sales & customer history
router.use(requireAdmin);

router.get('/', getSalesHistory);
router.get('/customers', getCustomerDirectory);
router.get('/customers/:id', getCustomerProfile);

export default router;
