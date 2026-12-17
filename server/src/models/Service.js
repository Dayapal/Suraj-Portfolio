import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'Service title is required'],
      trim: true,
      maxlength: 140,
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
      required: [true, 'Short description is required'],
      trim: true,
      maxlength: 500,
    },
    fullDescription: {
      type: String,
      trim: true,
      maxlength: 3000,
      default: '',
    },
    benefits: {
      type: [String],
      default: [],
    },
    customizationOptions: {
      type: [String],
      default: [],
    },
    image: {
      url: { type: String, default: '', trim: true },
      publicId: { type: String, default: '', trim: true },
      alt: { type: String, default: '', trim: true },
    },
    displayOrder: {
      type: Number,
      default: 0,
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

export const Service = mongoose.model('Service', serviceSchema);
