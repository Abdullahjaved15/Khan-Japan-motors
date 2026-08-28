import express from 'express';
import { getDashboardMetrics } from '../controllers/analyticsController.js';
import { requireAdmin } from '../middlewares/auth.js';

const router = express.Router();

router.get('/dashboard', requireAdmin, getDashboardMetrics);

export default router;
