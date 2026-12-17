import { Router } from 'express';
import {
  createTestimonial,
  deleteTestimonial,
  getAdminTestimonials,
  getPublicTestimonials,
  updateTestimonial,
} from '../controllers/testimonialController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', getPublicTestimonials);
router.get('/admin/all', requireAdmin, getAdminTestimonials);
router.post('/', requireAdmin, createTestimonial);
router.put('/:id', requireAdmin, updateTestimonial);
router.delete('/:id', requireAdmin, deleteTestimonial);

export default router;
