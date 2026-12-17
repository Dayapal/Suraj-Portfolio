import { Artwork } from '../models/Artwork.js';
import { Project } from '../models/Project.js';
import { env } from '../config/env.js';
import { asyncHandler } from '../utils/asyncHandler.js';

const STATIC_PATHS = [
  '/',
  '/about',
  '/gallery',
  '/sculptures',
  '/paintings',
  '/interior-wall-art',
  '/services',
  '/projects',
  '/contact',
  '/privacy-policy',
  '/terms-and-conditions',
];

function escapeXml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const getSitemapXml = asyncHandler(async (_req, res) => {
  const baseUrl = env.siteUrl.replace(/\/+$/, '');
  const [artworks, projects] = await Promise.all([
    Artwork.find({ status: 'published' }).select('slug updatedAt').lean(),
    Project.find({ status: 'published' }).select('slug updatedAt').lean(),
  ]);

  const urls = [
    ...STATIC_PATHS.map((p) => ({
      loc: `${baseUrl}${p}`,
      lastmod: new Date().toISOString(),
      priority: p === '/' ? '1.0' : '0.8',
    })),
    ...artworks.map((a) => ({
      loc: `${baseUrl}/artwork/${a.slug}`,
      lastmod: new Date(a.updatedAt || Date.now()).toISOString(),
      priority: '0.7',
    })),
    ...projects.map((p) => ({
      loc: `${baseUrl}/projects/${p.slug}`,
      lastmod: new Date(p.updatedAt || Date.now()).toISOString(),
      priority: '0.7',
    })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  res.setHeader('Content-Type', 'application/xml');
  res.send(xml);
});

export const getRobotsTxt = (_req, res) => {
  const baseUrl = env.siteUrl.replace(/\/+$/, '');
  res.setHeader('Content-Type', 'text/plain');
  res.send(
    `User-agent: *\nAllow: /\nDisallow: /admin\nDisallow: /api\n\nSitemap: ${baseUrl}/sitemap.xml\n`
  );
};
