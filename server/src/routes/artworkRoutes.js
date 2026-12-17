import { Router } from 'express';
import {
  createArtwork,
  deleteArtwork,
  getAdminArtworks,
  getArtworkBySlug,
  getPublicArtworks,
  updateArtwork,
} from '../controllers/artworkController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';

const router = Router();

router.get('/', getPublicArtworks);
router.get('/admin/all', requireAdmin, getAdminArtworks);
router.get('/:slug', getArtworkBySlug);
router.post('/', requireAdmin, createArtwork);
router.put('/:id', requireAdmin, updateArtwork);
router.delete('/:id', requireAdmin, deleteArtwork);

export default router;
