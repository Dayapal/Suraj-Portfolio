import test from 'node:test';
import assert from 'node:assert/strict';
import mongoose from 'mongoose';
import { createApp } from '../app.js';
import { connectDatabase } from '../config/db.js';

let server;
let baseUrl;
let adminToken;
let createdArtworkId;
let createdInquiryId;

test.before(async () => {
  await connectDatabase();
  const app = createApp();
  await new Promise((resolve) => {
    server = app.listen(0, () => {
      const { port } = server.address();
      baseUrl = `http://127.0.0.1:${port}`;
      resolve();
    });
  });
});

test.after(async () => {
  if (createdArtworkId && adminToken) {
    await fetch(`${baseUrl}/api/artworks/${createdArtworkId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    }).catch(() => {});
  }
  if (createdInquiryId && adminToken) {
    await fetch(`${baseUrl}/api/inquiries/${createdInquiryId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    }).catch(() => {});
  }
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
  await mongoose.disconnect();
});

test('Public API endpoints return seeded settings, artworks, projects, services, and SEO files', async () => {
  const healthRes = await fetch(`${baseUrl}/api/health`);
  assert.equal(healthRes.status, 200);

  const settingsRes = await fetch(`${baseUrl}/api/settings`);
  const settingsJson = await settingsRes.json();
  assert.equal(settingsRes.status, 200);
  assert.equal(settingsJson.data.artistName, 'Suraj Manjhi');

  const artworksRes = await fetch(`${baseUrl}/api/artworks`);
  const artworksJson = await artworksRes.json();
  assert.equal(artworksRes.status, 200);
  assert.ok(artworksJson.data.length >= 8);

  const detailRes = await fetch(
    `${baseUrl}/api/artworks/${artworksJson.data[0].slug}`
  );
  assert.equal(detailRes.status, 200);

  const projectsRes = await fetch(`${baseUrl}/api/projects`);
  const projectsJson = await projectsRes.json();
  assert.equal(projectsRes.status, 200);
  assert.ok(projectsJson.data.length >= 4);

  const servicesRes = await fetch(`${baseUrl}/api/services`);
  const servicesJson = await servicesRes.json();
  assert.equal(servicesRes.status, 200);
  assert.equal(servicesJson.data.length, 10);

  const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
  const sitemapText = await sitemapRes.text();
  assert.equal(sitemapRes.status, 200);
  assert.ok(sitemapText.includes('<urlset'));

  const robotsRes = await fetch(`${baseUrl}/robots.txt`);
  const robotsText = await robotsRes.text();
  assert.equal(robotsRes.status, 200);
  assert.ok(robotsText.includes('Disallow: /admin'));
});

test('Public inquiry submission validates input and stores valid inquiry', async () => {
  const invalidRes = await fetch(`${baseUrl}/api/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ fullName: 'A', email: 'bad' }),
  });
  assert.equal(invalidRes.status, 400);

  const validRes = await fetch(`${baseUrl}/api/inquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fullName: 'Integration Test Collector',
      email: 'collector@example.com',
      phone: '+91 9000000000',
      serviceInterestedIn: 'Custom Sculpture Design',
      projectType: 'Private Residence',
      projectDescription:
        'Automated integration test inquiry for sculpture commission.',
    }),
  });
  const validJson = await validRes.json();
  assert.equal(validRes.status, 201);
  assert.ok(validJson.data?.id);
  createdInquiryId = validJson.data.id;
});

test('Protected admin routes reject unauthenticated access and allow authenticated CRUD', async () => {
  const unauthRes = await fetch(`${baseUrl}/api/admin/dashboard`);
  assert.equal(unauthRes.status, 401);

  const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email: process.env.ADMIN_EMAIL || 'admin@surajmanjhi.local',
      password: process.env.ADMIN_PASSWORD || 'ChangeMeNow!123',
    }),
  });
  const loginJson = await loginRes.json();
  assert.equal(loginRes.status, 200);
  adminToken = loginJson.data.token;
  assert.ok(adminToken);

  const dashRes = await fetch(`${baseUrl}/api/admin/dashboard`, {
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  const dashJson = await dashRes.json();
  assert.equal(dashRes.status, 200);
  assert.ok(dashJson.data.totalArtworks >= 8);

  // Create artwork
  const createRes = await fetch(`${baseUrl}/api/artworks`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${adminToken}`,
    },
    body: JSON.stringify({
      title: 'Verification Test Sculpture',
      description: 'Temporary sculpture entry created during automated API test.',
      category: 'Sculptures',
      materials: 'Bronze',
      dimensions: '24 x 12 in',
      images: [
        {
          url: '/images/placeholders/sculpture-modern.jpg',
          alt: 'Test image',
          isCover: true,
        },
      ],
    }),
  });
  const createJson = await createRes.json();
  assert.equal(createRes.status, 201);
  createdArtworkId = createJson.data._id;

  // Update artwork
  const updateRes = await fetch(`${baseUrl}/api/artworks/${createdArtworkId}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${adminToken}`,
    },
    body: JSON.stringify({
      title: 'Verification Test Sculpture Updated',
      description: 'Updated temporary sculpture entry during automated API test.',
      category: 'Sculptures',
      materials: 'Stone & Bronze',
      dimensions: '26 x 14 in',
      images: [
        {
          url: '/images/placeholders/sculpture-modern.jpg',
          alt: 'Test image',
          isCover: true,
        },
      ],
    }),
  });
  assert.equal(updateRes.status, 200);

  // Delete artwork
  const deleteRes = await fetch(`${baseUrl}/api/artworks/${createdArtworkId}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  assert.equal(deleteRes.status, 200);
  createdArtworkId = null;

  // Update & delete test inquiry
  if (createdInquiryId) {
    const patchInq = await fetch(`${baseUrl}/api/inquiries/${createdInquiryId}`, {
      method: 'PATCH',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${adminToken}`,
      },
      body: JSON.stringify({ status: 'contacted', adminNotes: 'Verified' }),
    });
    assert.equal(patchInq.status, 200);

    const delInq = await fetch(`${baseUrl}/api/inquiries/${createdInquiryId}`, {
      method: 'DELETE',
      headers: { Authorization: `Bearer ${adminToken}` },
    });
    assert.equal(delInq.status, 200);
    createdInquiryId = null;
  }
});
