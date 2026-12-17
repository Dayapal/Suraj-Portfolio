import { Testimonial } from '../models/Testimonial.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { testimonialSchema } from '../validators/schemas.js';

export const getPublicTestimonials = asyncHandler(async (_req, res) => {
  const testimonials = await Testimonial.find({ status: 'published' })
    .sort({ isPlaceholder: 1, createdAt: -1 })
    .lean();
  res.json({ success: true, data: testimonials });
});

export const getAdminTestimonials = asyncHandler(async (_req, res) => {
  const testimonials = await Testimonial.find().sort({ createdAt: -1 }).lean();
  res.json({ success: true, data: testimonials });
});

export const createTestimonial = asyncHandler(async (req, res) => {
  const parsed = testimonialSchema.parse(req.body);
  const testimonial = await Testimonial.create(parsed);
  res.status(201).json({ success: true, data: testimonial });
});

export const updateTestimonial = asyncHandler(async (req, res) => {
  const existing = await Testimonial.findById(req.params.id);
  if (!existing) {
    throw new ApiError(404, 'Testimonial not found.');
  }
  const parsed = testimonialSchema.parse(req.body);
  Object.assign(existing, parsed);
  await existing.save();
  res.json({ success: true, data: existing });
});

export const deleteTestimonial = asyncHandler(async (req, res) => {
  const testimonial = await Testimonial.findById(req.params.id);
  if (!testimonial) {
    throw new ApiError(404, 'Testimonial not found.');
  }
  await testimonial.deleteOne();
  res.json({ success: true, message: 'Testimonial deleted successfully.' });
});
