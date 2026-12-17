import mongoose from 'mongoose';

export const PROJECT_CATEGORIES = [
  'Residential Interior Art',
  'Commercial Interior Art',
  'Wall Murals',
  '3D Wall Art',
  'Sculpture Installation',
  'Custom Canvas Commission',
];

const projectImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    publicId: { type: String, default: '', trim: true },
    alt: { type: String, default: '', trim: true },
    caption: { type: String, default: '', trim: true },
    isCover: { type: Boolean, default: false },
  },
  { _id: true }
);

const singleImageSchema = new mongoose.Schema(
  {
    url: { type: String, default: '', trim: true },
    publicId: { type: String, default: '', trim: true },
    alt: { type: String, default: '', trim: true },
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Project title is required'],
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
    category: {
      type: String,
      required: [true, 'Project category is required'],
      enum: PROJECT_CATEGORIES,
      index: true,
    },
    roomOrSpaceType: {
      type: String,
      trim: true,
      maxlength: 120,
      default: '',
    },
    location: {
      type: String,
      trim: true,
      maxlength: 160,
      default: '',
    },
    clientType: {
      type: String,
      trim: true,
      maxlength: 160,
      default: '',
    },
    description: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
      maxlength: 4000,
    },
    creativeConcept: {
      type: String,
      trim: true,
      maxlength: 2500,
      default: '',
    },
    materialsUsed: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },
    artisticTechniques: {
      type: String,
      trim: true,
      maxlength: 500,
      default: '',
    },
    challengesAndExecution: {
      type: String,
      trim: true,
      maxlength: 2500,
      default: '',
    },
    finalOutcome: {
      type: String,
      trim: true,
      maxlength: 2500,
      default: '',
    },
    images: {
      type: [projectImageSchema],
      default: [],
    },
    beforeImage: {
      type: singleImageSchema,
      default: () => ({}),
    },
    afterImage: {
      type: singleImageSchema,
      default: () => ({}),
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
  },
  { timestamps: true }
);

export const Project = mongoose.model('Project', projectSchema);
