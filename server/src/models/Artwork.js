import mongoose from 'mongoose';

export const ARTWORK_CATEGORIES = [
  'Sculptures',
  'Paintings',
  'Interior Wall Art',
  'Wall Murals',
  'Abstract Art',
  'Traditional Art',
  'Custom Projects',
];

const imageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    publicId: { type: String, default: '', trim: true },
    alt: { type: String, default: '', trim: true },
    isCover: { type: Boolean, default: false },
  },
  { _id: true }
);

const artworkSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Artwork title is required'],
      trim: true,
      maxlength: 160,
    },
    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      index: true,
    },
    shortDescription: {
      type: String,
      trim: true,
      maxlength: 300,
      default: '',
    },
    description: {
      type: String,
      required: [true, 'Artwork description is required'],
      trim: true,
      maxlength: 4000,
    },
    category: {
      type: String,
      required: [true, 'Category is required'],
      enum: ARTWORK_CATEGORIES,
      index: true,
    },
    subcategory: {
      type: String,
      trim: true,
      maxlength: 120,
      default: '',
    },
    images: {
      type: [imageSchema],
      default: [],
    },
    materials: {
      type: String,
      trim: true,
      maxlength: 250,
      default: '',
    },
    dimensions: {
      type: String,
      trim: true,
      maxlength: 120,
      default: '',
    },
    orientation: {
      type: String,
      enum: ['Portrait', 'Landscape', 'Square', '3D / Free-standing', 'Site-specific'],
      default: 'Portrait',
    },
    availability: {
      type: String,
      enum: ['Available', 'Commission Available', 'Sold', 'Private Collection'],
      default: 'Commission Available',
    },
    customizable: {
      type: Boolean,
      default: true,
    },
    creationDetails: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: '',
    },
    projectLocation: {
      type: String,
      trim: true,
      maxlength: 160,
      default: '',
    },
    featured: {
      type: Boolean,
      default: false,
      index: true,
    },
    status: {
      type: String,
      enum: ['published', 'draft'],
      default: 'published',
      index: true,
    },
    isPlaceholder: {
      type: Boolean,
      default: false,
    },
    displayOrder: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export const Artwork = mongoose.model('Artwork', artworkSchema);
