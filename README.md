# Suraj Manjhi — Artist Portfolio & Studio CMS

A full-stack contemporary artist portfolio, exhibition gallery, and content management platform built for **Suraj Manjhi** (*Sculptor, Painter & Interior Wall Artist — Arjangarh, Delhi, India*).

---

## Architecture Overview

- **Frontend (`client/`)**: React 18, Vite, Tailwind CSS v4, React Router, Framer Motion, React Hook Form + Zod, React Helmet Async, Axios, Lucide React.
- **Backend (`server/`)**: Node.js, Express, MongoDB + Mongoose, JWT authentication (HTTP-only cookies + Bearer support), bcryptjs password hashing, Multer v2, Cloudinary image optimization (with safe local `/uploads` fallback when Cloudinary credentials are omitted), Zod validation, Helmet, CORS, rate limiting, and `express-mongo-sanitize`.

---

## Project Structure

```text
Suraj-porfolio-website/
  client/
    public/
      images/placeholders/   # Illustrative placeholder visuals
      robots.txt
    src/
      components/
        admin/               # AdminLayout, MediaUploader
        common/              # SeoHead, Reveal, GalleryImage, BeforeAfterSlider, LightboxModal, CustomCursor, etc.
        gallery/             # ArtworkCard
        layout/              # Navbar, Footer, PublicLayout
      context/               # AuthContext, SettingsContext
      pages/                 # Home, About, Gallery, ArtworkDetail, Sculptures, Paintings, InteriorWallArt, Services, Projects, ProjectDetail, Contact, Legal, NotFound
      pages/admin/           # Login, Dashboard, Artworks, Projects, Services, Inquiries, Testimonials, Settings
      sections/              # ArtisticProcessSection, ContactCtaSection
      services/              # Axios API client
      styles/                # Tailwind v4 design tokens & typography
      utils/                 # Cloudinary & media URL helpers
  server/
    src/
      config/                # env, db, cloudinary
      controllers/           # auth, artwork, project, service, inquiry, testimonial, settings, dashboard, upload, seo
      middleware/            # authMiddleware, uploadMiddleware, errorMiddleware
      models/                # Admin, Artwork, Project, Service, Inquiry, Testimonial, WebsiteSettings
      routes/                # Express route modules
      seeds/                 # Initial admin & illustrative seed script
      services/              # Cloudinary + local storage upload service
      tests/                 # Server validation unit tests
      validators/            # Zod request schemas
```

---

## Installation

1. Install root, server, and client dependencies:

```bash
npm run install:all
```

2. Configure environment variables:
   - Copy `.env.example` values into `server/.env` and `client/.env`.
   - Ensure `JWT_SECRET` is set to a strong random string (at least 32–64 characters) before deploying to production.

---

## Environment Variables

### Backend (`server/.env`)

| Variable | Description |
| --- | --- |
| `NODE_ENV` | `development` or `production` |
| `PORT` | API port (default `5000`) |
| `CLIENT_URL` | Allowed CORS origin(s), comma-separated (e.g. `http://localhost:5173`) |
| `SITE_URL` | Public canonical URL used for `/sitemap.xml` and `/robots.txt` |
| `MONGODB_URI` | MongoDB connection URI |
| `JWT_SECRET` | Secret key for signing admin JWT sessions |
| `JWT_EXPIRES_IN` | Token expiration (default `7d`) |
| `ADMIN_NAME` | Initial admin display name for seed script |
| `ADMIN_EMAIL` | Initial admin login email for seed script |
| `ADMIN_PASSWORD` | Initial admin login password for seed script (change immediately after first login) |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud name (optional in local dev) |
| `CLOUDINARY_API_KEY` | Cloudinary API key (optional in local dev) |
| `CLOUDINARY_API_SECRET` | Cloudinary API secret (optional in local dev) |
| `CLOUDINARY_FOLDER` | Target Cloudinary folder (e.g. `suraj-manjhi-portfolio`) |

### Frontend (`client/.env`)

| Variable | Description |
| --- | --- |
| `VITE_API_URL` | Backend API base URL (e.g. `http://localhost:5000/api` or `/api` when served on same origin) |
| `VITE_SITE_URL` | Public canonical URL for Open Graph and Schema.org metadata |

---

## Database & Admin Initialization

1. Ensure MongoDB is running locally (or provide a MongoDB Atlas URI in `MONGODB_URI`).
2. Run the seed script to create the protected initial admin account, default `WebsiteSettings`, 10 services, and clearly labeled illustrative placeholder artworks, projects, and testimonials:

```bash
npm run seed
```

> Note: Public administrator registration is intentionally disabled. Additional admin accounts or password changes should only be handled directly in the database or a secure server-side script.

---

## Development Commands

Start the backend API server (watches for changes):
```bash
npm run dev:server
```

Start the frontend Vite dev server (in a second terminal):
```bash
npm run dev:client
```

Run server tests:
```bash
npm run test:server
```

---

## Cloudinary Setup

1. Create a Cloudinary account and copy your **Cloud Name**, **API Key**, and **API Secret**.
2. Add them to `server/.env`.
3. Uploaded images via the Admin Dashboard or Contact Reference Image uploader are automatically streamed to Cloudinary with `quality: 'auto'` and `fetch_format: 'auto'` (WebP/AVIF delivery).
4. If Cloudinary variables are omitted in local development, uploads safely fall back to `server/uploads/` and are served at `/uploads/...`.

---

## Production Build & Deployment

1. Build the frontend bundle:
```bash
npm run build
```

2. Run the backend in production mode (`NODE_ENV=production`), which automatically serves `client/dist` alongside `/api`, `/sitemap.xml`, and `/robots.txt`:
```bash
NODE_ENV=production npm start
```

### Deployment Recommendations
- Serve behind HTTPS (Nginx, Render, Railway, or Fly.io) so secure cookies (`secure: true` in production) and canonical SEO URLs work properly.
- Set `CLIENT_URL` and `SITE_URL` to your production HTTPS domain.
- Replace all illustrative placeholders through `/admin/login` -> Studio CMS before public launch, and configure real contact details, WhatsApp number, and social media URLs inside **Website Settings**.
