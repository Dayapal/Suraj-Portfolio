import mongoose from 'mongoose';

const referenceImageSchema = new mongoose.Schema(
  {
    url: { type: String, required: true, trim: true },
    publicId: { type: String, default: '', trim: true },
    originalName: { type: String, default: '', trim: true },
  },
  { _id: true }
);

const inquirySchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      required: [true, 'Full name is required'],
      trim: true,
      maxlength: 120,
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
      maxlength: 160,
    },
    phone: {
      type: String,
      required: [true, 'Phone number is required'],
      trim: true,
      maxlength: 40,
    },
    serviceInterestedIn: {
      type: String,
      required: [true, 'Service selection is required'],
      trim: true,
      maxlength: 140,
    },
    projectType: {
      type: String,
      required: [true, 'Project type is required'],
      trim: true,
      maxlength: 120,
    },
    budgetRange: {
      type: String,
      trim: true,
      maxlength: 100,
      default: '',
    },
    projectDescription: {
      type: String,
      required: [true, 'Project description is required'],
      trim: true,
      maxlength: 4000,
    },
    referenceImages: {
      type: [referenceImageSchema],
      default: [],
    },
    status: {
      type: String,
      enum: ['pending', 'contacted', 'completed'],
      default: 'pending',
      index: true,
    },
    adminNotes: {
      type: String,
      trim: true,
      maxlength: 2000,
      default: '',
    },
  },
  { timestamps: true }
);

export const Inquiry = mongoose.model('Inquiry', inquirySchema);
