import { Router } from 'express';
import {
  getPublicSettings,
  updateSettings,
} from '../controllers/settingsController.js';
import { getDashboardStats } from '../controllers/dashboardController.js';
import { deleteMedia, uploadMedia } from '../controllers/uploadController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';
import { imageUpload } from '../middleware/uploadMiddleware.js';

const router = Router();

router.get('/settings', getPublicSettings);
router.put('/settings', requireAdmin, updateSettings);
router.get('/admin/dashboard', requireAdmin, getDashboardStats);
router.post(
  '/upload',
  requireAdmin,
  imageUpload.array('images', 10),
  uploadMedia
);
router.delete('/upload', requireAdmin, deleteMedia);

export default router;
