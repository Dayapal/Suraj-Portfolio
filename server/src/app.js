import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import cors from 'cors';
import helmet from 'helmet';
import compression from 'compression';
import cookieParser from 'cookie-parser';
import mongoSanitize from 'express-mongo-sanitize';
import rateLimit from 'express-rate-limit';

import { env } from './config/env.js';
import authRoutes from './routes/authRoutes.js';
import artworkRoutes from './routes/artworkRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import serviceRoutes from './routes/serviceRoutes.js';
import inquiryRoutes from './routes/inquiryRoutes.js';
import testimonialRoutes from './routes/testimonialRoutes.js';
import adminAndSettingsRoutes from './routes/adminAndSettingsRoutes.js';
import { getRobotsTxt, getSitemapXml } from './controllers/seoController.js';
import { errorHandler, notFoundHandler } from './middleware/errorMiddleware.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export function createApp() {
  const app = express();

  app.set('trust proxy', 1);

  app.use(
    helmet({
      crossOriginResourcePolicy: { policy: 'cross-origin' },
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"],
          scriptSrc: ["'self'"],
          styleSrc: ["'self'", "'unsafe-inline'", 'https://fonts.googleapis.com'],
          fontSrc: ["'self'", 'https://fonts.gstatic.com', 'data:'],
          imgSrc: ["'self'", 'data:', 'blob:', 'https://res.cloudinary.com'],
          connectSrc: ["'self'", 'https://res.cloudinary.com'],
        },
      },
    })
  );

  const allowedOrigins = new Set(
    [
      ...env.clientUrl.split(',').map((o) => o.trim()),
      env.siteUrl.trim(),
      `http://localhost:${env.port}`,
      `http://127.0.0.1:${env.port}`,
    ].filter(Boolean)
  );

  app.use(
    cors((req, callback) => {
      const origin = req.header('Origin');
      const host = req.get('host');
      const sameOriginHttp = host ? `http://${host}` : '';
      const sameOriginHttps = host ? `https://${host}` : '';

      if (
        !origin ||
        allowedOrigins.has(origin) ||
        origin === sameOriginHttp ||
        origin === sameOriginHttps
      ) {
        return callback(null, { origin: true, credentials: true });
      }
      return callback(new Error('Not allowed by CORS'));
    })
  );

  app.use(compression());
  app.use(express.json({ limit: '2mb' }));
  app.use(express.urlencoded({ extended: true, limit: '2mb' }));
  app.use(cookieParser());
  app.use(mongoSanitize());

  const apiLimiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 300,
    standardHeaders: true,
    legacyHeaders: false,
  });
  app.use('/api', apiLimiter);

  // Serve local uploaded media when Cloudinary is not configured
  app.use(
    '/uploads',
    express.static(path.resolve(__dirname, '../uploads'), {
      maxAge: '7d',
    })
  );

  // Health & SEO routes
  app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });
  app.get('/sitemap.xml', getSitemapXml);
  app.get('/robots.txt', getRobotsTxt);

  // API routes
  app.use('/api/auth', authRoutes);
  app.use('/api/artworks', artworkRoutes);
  app.use('/api/projects', projectRoutes);
  app.use('/api/services', serviceRoutes);
  app.use('/api/inquiries', inquiryRoutes);
  app.use('/api/testimonials', testimonialRoutes);
  app.use('/api', adminAndSettingsRoutes);

  // Serve built client in production if present (handled by CDN on Vercel)
  const clientDistPath = path.resolve(__dirname, '../../client/dist');
  if (env.nodeEnv === 'production' && !process.env.VERCEL) {
    app.use(express.static(clientDistPath, { maxAge: '1d' }));
    app.get('*', (req, res, next) => {
      if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) {
        return next();
      }
      res.sendFile(path.join(clientDistPath, 'index.html'));
    });
  }

  app.use(notFoundHandler);
  app.use(errorHandler);

  return app;
}
