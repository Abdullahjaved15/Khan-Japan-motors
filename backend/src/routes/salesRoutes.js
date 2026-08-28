import express from 'express';
import {
  getSalesHistory,
  getCustomerDirectory,
  getCustomerProfile
} from '../controllers/salesController.js';
import { requireAdmin } from '../middlewares/auth.js';

const router = express.Router();

// Admin-only sales & customer history
router.use(requireAdmin);

router.get('/', getSalesHistory);
router.get('/customers', getCustomerDirectory);
router.get('/customers/:id', getCustomerProfile);

export default router;
