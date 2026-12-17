import { Router } from 'express';
import {
  createProject,
  deleteProject,
  getAdminProjects,
  getProjectBySlug,
  getPublicProjects,
  updateProject,
} from '../controllers/projectController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', getPublicProjects);
router.get('/admin/all', requireAdmin, getAdminProjects);
router.get('/:slug', getProjectBySlug);
router.post('/', requireAdmin, createProject);
router.put('/:id', requireAdmin, updateProject);
router.delete('/:id', requireAdmin, deleteProject);

export default router;
