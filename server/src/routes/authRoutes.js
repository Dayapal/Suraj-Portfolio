import { Router } from 'express';
import rateLimit from 'express-rate-limit';
import {
  getCurrentAdmin,
  login,
  logout,
} from '../controllers/authController.js';
import { requireAdmin } from '../middleware/authMiddleware.js';

const router = Router();

const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 15,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: 'Too many login attempts. Please try again in 15 minutes.',
  },
});

router.post('/login', loginLimiter, login);
router.post('/logout', logout);
router.get('/me', requireAdmin, getCurrentAdmin);

export default router;
