import mongoose from 'mongoose';

const testimonialSchema = new mongoose.Schema(
  {
    quote: {
      type: String,
      required: [true, 'Quote is required'],
      trim: true,
      maxlength: 1000,
    },
    authorLabel: {
      type: String,
      required: [true, 'Author label is required'],
      trim: true,
      maxlength: 140,
    },
    projectContext: {
      type: String,
      trim: true,
      maxlength: 160,
      default: '',
    },
    location: {
      type: String,
      trim: true,
      maxlength: 120,
      default: '',
    },
    isPlaceholder: {
      type: Boolean,
      default: true,
    },
    status: {
      type: String,
      enum: ['published', 'draft'],
      default: 'published',
      index: true,
    },
  },
  { timestamps: true }
);

export const Testimonial = mongoose.model('Testimonial', testimonialSchema);
