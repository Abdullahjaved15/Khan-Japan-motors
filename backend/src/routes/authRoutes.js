import express from 'express';
import {
  syncUser,
  adminSecretLogin,
  getMe,
  updateProfile
} from '../controllers/authController.js';
import { requireAuth } from '../middlewares/auth.js';

const router = express.Router();

router.post('/sync', syncUser);
router.post('/admin-secret-login', adminSecretLogin);
router.get('/me', requireAuth, getMe);
router.put('/profile', requireAuth, updateProfile);

export default router;
