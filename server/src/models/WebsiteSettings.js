import mongoose from 'mongoose';

const imageFieldSchema = new mongoose.Schema(
  {
    url: { type: String, default: '', trim: true },
    publicId: { type: String, default: '', trim: true },
    alt: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const websiteSettingsSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: 'main',
      unique: true,
    },
    artistName: {
      type: String,
      default: 'Suraj Manjhi',
      trim: true,
    },
    tagline: {
      type: String,
      default: 'Artist | Sculptor | Painter | Interior Wall Artist',
      trim: true,
    },
    location: {
      type: String,
      default: 'Arjangarh, Delhi, India',
      trim: true,
    },
    heroTitle: {
      type: String,
      default: 'Art That Gives Life to Spaces.',
      trim: true,
    },
    heroSubtitle: {
      type: String,
      default: 'Sculpture, Painting & Interior Wall Art.',
      trim: true,
    },
    heroImage: {
      type: imageFieldSchema,
      default: () => ({}),
    },
    profileImage: {
      type: imageFieldSchema,
      default: () => ({}),
    },
    shortIntro: {
      type: String,
      default: '',
      trim: true,
    },
    aboutHeadline: {
      type: String,
      default: 'Every Creation Begins With an Imagination.',
      trim: true,
    },
    biography: {
      type: String,
      default: '',
      trim: true,
    },
    artistStatement: {
      type: String,
      default: '',
      trim: true,
    },
    artisticPhilosophy: {
      type: String,
      default: '',
      trim: true,
    },
    creativeInspiration: {
      type: String,
      default: '',
      trim: true,
    },
    artisticApproach: {
      type: String,
      default: '',
      trim: true,
    },
    materialsAndTechniques: {
      type: String,
      default: '',
      trim: true,
    },
    creativeJourney: {
      type: String,
      default: '',
      trim: true,
    },
    contact: {
      email: { type: String, default: '', trim: true },
      phone: { type: String, default: '', trim: true },
      whatsappNumber: { type: String, default: '', trim: true },
      googleMapsUrl: { type: String, default: '', trim: true },
      studioAddressNote: {
        type: String,
        default: 'Arjangarh, New Delhi, India (Studio visits by appointment)',
        trim: true,
      },
    },
    socialLinks: {
      instagram: { type: String, default: '', trim: true },
      facebook: { type: String, default: '', trim: true },
      pinterest: { type: String, default: '', trim: true },
      youtube: { type: String, default: '', trim: true },
    },
    seo: {
      siteTitle: {
        type: String,
        default: 'Suraj Manjhi | Sculptor, Painter & Interior Wall Artist in Delhi',
        trim: true,
      },
      metaDescription: {
        type: String,
        default:
          'Explore bespoke sculptures, custom canvas paintings, interior wall art, and hand-painted murals by Suraj Manjhi in Arjangarh, Delhi, India.',
        trim: true,
      },
      ogImage: { type: String, default: '', trim: true },
    },
  },
  { timestamps: true }
);

export const WebsiteSettings = mongoose.model('WebsiteSettings', websiteSettingsSchema);
