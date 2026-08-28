import express from 'express';
import multer from 'multer';
import { uploadImages, uploadDocument, deleteMedia } from '../controllers/uploadController.js';
import { requireAdmin } from '../middlewares/auth.js';

const router = express.Router();

const storage = multer.memoryStorage();
const upload = multer({
  storage,
  limits: { fileSize: 15 * 1024 * 1024 } // 15MB limit per file
});

// Admin-only upload handlers
router.post('/images', requireAdmin, upload.array('images', 15), uploadImages);
router.post('/document', requireAdmin, upload.single('document'), uploadDocument);
router.delete('/:public_id', requireAdmin, deleteMedia);

export default router;
