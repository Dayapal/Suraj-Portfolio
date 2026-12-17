import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import {
  deleteInquiry,
  getAdminInquiries,
  submitInquiry,
  updateInquiryStatus,
} from '../controllers/inquiryController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';
import { imageUpload } from '../middleware/uploadMiddleware.js';

const router = Router();

const inquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 12,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many inquiries submitted from this IP. Please try again later.',
  },
});

router.post(
  '/',
  inquiryLimiter,
  imageUpload.array('referenceImages', 5),
  submitInquiry
);
router.get('/', requireAdmin, getAdminInquiries);
router.patch('/:id', requireAdmin, updateInquiryStatus);
router.delete('/:id', requireAdmin, deleteInquiry);

export default router;
