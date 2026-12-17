import { z } from 'zod';
import { ARTWORK_CATEGORIES } from '../models/Artwork.js';
import { PROJECT_CATEGORIES } from '../models/Project.js';

const imageItemSchema = z.object({
  url: z.string().trim().min(1),
  publicId: z.string().trim().optional().default(''),
  alt: z.string().trim().max(240).optional().default(''),
  isCover: z.boolean().optional().default(false),
  caption: z.string().trim().max(240).optional().default(''),
});

export const loginSchema = z.object({
  email: z.string().trim().email('Valid email address is required'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
});

export const artworkSchema = z.object({
  title: z.string().trim().min(2).max(160),
  shortDescription: z.string().trim().max(300).optional().default(''),
  description: z.string().trim().min(10).max(4000),
  category: z.enum(ARTWORK_CATEGORIES),
  subcategory: z.string().trim().max(120).optional().default(''),
  images: z.array(imageItemSchema).min(1, 'At least one artwork image is required'),
  materials: z.string().trim().max(250).optional().default(''),
  dimensions: z.string().trim().max(120).optional().default(''),
  orientation: z
    .enum(['Portrait', 'Landscape', 'Square', '3D / Free-standing', 'Site-specific'])
    .optional()
    .default('Portrait'),
  availability: z
    .enum(['Available', 'Commission Available', 'Sold', 'Private Collection'])
    .optional()
    .default('Commission Available'),
  customizable: z.boolean().optional().default(true),
  creationDetails: z.string().trim().max(2000).optional().default(''),
  projectLocation: z.string().trim().max(160).optional().default(''),
  featured: z.boolean().optional().default(false),
  status: z.enum(['published', 'draft']).optional().default('published'),
  isPlaceholder: z.boolean().optional().default(false),
  displayOrder: z.number().int().optional().default(0),
});

export const projectSchema = z.object({
  title: z.string().trim().min(2).max(160),
  category: z.enum(PROJECT_CATEGORIES),
  roomOrSpaceType: z.string().trim().max(120).optional().default(''),
  location: z.string().trim().max(160).optional().default(''),
  clientType: z.string().trim().max(160).optional().default(''),
  description: z.string().trim().min(10).max(4000),
  creativeConcept: z.string().trim().max(2500).optional().default(''),
  materialsUsed: z.string().trim().max(500).optional().default(''),
  artisticTechniques: z.string().trim().max(500).optional().default(''),
  challengesAndExecution: z.string().trim().max(2500).optional().default(''),
  finalOutcome: z.string().trim().max(2500).optional().default(''),
  images: z.array(imageItemSchema).min(1, 'At least one project image is required'),
  beforeImage: z
    .object({
      url: z.string().trim().optional().default(''),
      publicId: z.string().trim().optional().default(''),
      alt: z.string().trim().optional().default(''),
    })
    .optional(),
  afterImage: z
    .object({
      url: z.string().trim().optional().default(''),
      publicId: z.string().trim().optional().default(''),
      alt: z.string().trim().optional().default(''),
    })
    .optional(),
  featured: z.boolean().optional().default(false),
  status: z.enum(['published', 'draft']).optional().default('published'),
  isPlaceholder: z.boolean().optional().default(false),
});

export const serviceSchema = z.object({
  title: z.string().trim().min(2).max(140),
  shortDescription: z.string().trim().min(10).max(500),
  fullDescription: z.string().trim().max(3000).optional().default(''),
  benefits: z.array(z.string().trim().min(1)).optional().default([]),
  customizationOptions: z.array(z.string().trim().min(1)).optional().default([]),
  image: z
    .object({
      url: z.string().trim().optional().default(''),
      publicId: z.string().trim().optional().default(''),
      alt: z.string().trim().optional().default(''),
    })
    .optional(),
  displayOrder: z.number().int().optional().default(0),
  status: z.enum(['published', 'draft']).optional().default('published'),
  isPlaceholder: z.boolean().optional().default(false),
});

export const inquiryCreateSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name').max(120),
  email: z.string().trim().email('Please enter a valid email address').max(160),
  phone: z
    .string()
    .trim()
    .min(7, 'Please enter a valid phone number')
    .max(40),
  serviceInterestedIn: z.string().trim().min(2, 'Please choose a service').max(140),
  projectType: z.string().trim().min(2, 'Please specify project type').max(120),
  budgetRange: z.string().trim().max(100).optional().default(''),
  projectDescription: z
    .string()
    .trim()
    .min(15, 'Please share a brief description of your space or idea (min 15 characters)')
    .max(4000),
  website: z.string().optional().default(''), // honeypot field
});

export const inquiryUpdateSchema = z.object({
  status: z.enum(['pending', 'contacted', 'completed']),
  adminNotes: z.string().trim().max(2000).optional().default(''),
});

export const testimonialSchema = z.object({
  quote: z.string().trim().min(10).max(1000),
  authorLabel: z.string().trim().min(2).max(140),
  projectContext: z.string().trim().max(160).optional().default(''),
  location: z.string().trim().max(120).optional().default(''),
  isPlaceholder: z.boolean().optional().default(false),
  status: z.enum(['published', 'draft']).optional().default('published'),
});

export const settingsUpdateSchema = z.object({
  artistName: z.string().trim().min(2).max(120).optional(),
  tagline: z.string().trim().max(200).optional(),
  location: z.string().trim().max(160).optional(),
  heroTitle: z.string().trim().max(200).optional(),
  heroSubtitle: z.string().trim().max(250).optional(),
  heroImage: z
    .object({
      url: z.string().trim().optional().default(''),
      publicId: z.string().trim().optional().default(''),
      alt: z.string().trim().optional().default(''),
    })
    .optional(),
  profileImage: z
    .object({
      url: z.string().trim().optional().default(''),
      publicId: z.string().trim().optional().default(''),
      alt: z.string().trim().optional().default(''),
    })
    .optional(),
  shortIntro: z.string().trim().max(1500).optional(),
  aboutHeadline: z.string().trim().max(250).optional(),
  biography: z.string().trim().max(4000).optional(),
  artistStatement: z.string().trim().max(2500).optional(),
  artisticPhilosophy: z.string().trim().max(2500).optional(),
  creativeInspiration: z.string().trim().max(2500).optional(),
  artisticApproach: z.string().trim().max(2500).optional(),
  materialsAndTechniques: z.string().trim().max(2500).optional(),
  creativeJourney: z.string().trim().max(2500).optional(),
  contact: z
    .object({
      email: z.string().trim().max(160).optional().default(''),
      phone: z.string().trim().max(50).optional().default(''),
      whatsappNumber: z.string().trim().max(40).optional().default(''),
      googleMapsUrl: z.string().trim().max(500).optional().default(''),
      studioAddressNote: z.string().trim().max(240).optional().default(''),
    })
    .optional(),
  socialLinks: z
    .object({
      instagram: z.string().trim().max(300).optional().default(''),
      facebook: z.string().trim().max(300).optional().default(''),
      pinterest: z.string().trim().max(300).optional().default(''),
      youtube: z.string().trim().max(300).optional().default(''),
    })
    .optional(),
  seo: z
    .object({
      siteTitle: z.string().trim().max(180).optional().default(''),
      metaDescription: z.string().trim().max(350).optional().default(''),
      ogImage: z.string().trim().max(500).optional().default(''),
    })
    .optional(),
});
