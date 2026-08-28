import express from 'express';
import {
  getAllCars,
  getFeaturedCars,
  getCarById,
  createCar,
  updateCar,
  deleteCar,
  markCarAsSold,
  getFilterOptions
} from '../controllers/carController.js';
import { requireAdmin, optionalAuth } from '../middlewares/auth.js';

const router = express.Router();

router.get('/', getAllCars);
router.get('/featured', getFeaturedCars);
router.get('/filters', getFilterOptions);
router.get('/:id', optionalAuth, getCarById);

// Admin-only routes
router.post('/', requireAdmin, createCar);
router.put('/:id', requireAdmin, updateCar);
router.delete('/:id', requireAdmin, deleteCar);
router.post('/:id/mark-sold', requireAdmin, markCarAsSold);

export default router;
