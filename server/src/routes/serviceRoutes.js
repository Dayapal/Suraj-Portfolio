import { Router } from 'express';
import {
  createService,
  deleteService,
  getAdminServices,
  getPublicServices,
  updateService,
} from '../controllers/serviceController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', getPublicServices);
router.get('/admin/all', requireAdmin, getAdminServices);
router.post('/', requireAdmin, createService);
router.put('/:id', requireAdmin, updateService);
router.delete('/:id', requireAdmin, deleteService);

export default router;
