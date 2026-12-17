import test from 'node:test';
import assert from 'node:assert/strict';
import {
  artworkSchema,
  inquiryCreateSchema,
  loginSchema,
  serviceSchema,
} from '../validators/schemas.js';

test('loginSchema validates proper email and password', () => {
  const valid = loginSchema.safeParse({
    email: 'admin@surajmanjhi.local',
    password: 'ChangeMeNow!123',
  });
  assert.equal(valid.success, true);

  const invalid = loginSchema.safeParse({
    email: 'not-an-email',
    password: '123',
  });
  assert.equal(invalid.success, false);
});

test('artworkSchema rejects missing images and invalid categories', () => {
  const invalidCategory = artworkSchema.safeParse({
    title: 'Test Sculpture',
    description: 'Detailed sculptural work description for gallery display.',
    category: 'Unknown Category',
    images: [{ url: '/images/placeholders/sculpture-modern.jpg' }],
  });
  assert.equal(invalidCategory.success, false);

  const missingImages = artworkSchema.safeParse({
    title: 'Test Sculpture',
    description: 'Detailed sculptural work description for gallery display.',
    category: 'Sculptures',
    images: [],
  });
  assert.equal(missingImages.success, false);

  const valid = artworkSchema.safeParse({
    title: 'Test Sculpture',
    description: 'Detailed sculptural work description for gallery display.',
    category: 'Sculptures',
    images: [{ url: '/images/placeholders/sculpture-modern.jpg', isCover: true }],
  });
  assert.equal(valid.success, true);
});

test('inquiryCreateSchema enforces required contact fields and description length', () => {
  const shortDesc = inquiryCreateSchema.safeParse({
    fullName: 'Aarav',
    email: 'aarav@example.com',
    phone: '9876543210',
    serviceInterestedIn: 'Wall Murals',
    projectType: 'Residential',
    projectDescription: 'Too short',
  });
  assert.equal(shortDesc.success, false);

  const valid = inquiryCreateSchema.safeParse({
    fullName: 'Aarav Sharma',
    email: 'aarav@example.com',
    phone: '9876543210',
    serviceInterestedIn: 'Wall Murals',
    projectType: 'Residential',
    projectDescription: 'Looking for a custom plaster wall mural for our living room.',
  });
  assert.equal(valid.success, true);
});

test('serviceSchema validates title and shortDescription', () => {
  const valid = serviceSchema.safeParse({
    title: 'Custom Sculpture Design',
    shortDescription: 'Bespoke sculptural design crafted for architectural interiors.',
    benefits: ['Custom proportions', 'Natural stone or bronze finish'],
  });
  assert.equal(valid.success, true);
});
