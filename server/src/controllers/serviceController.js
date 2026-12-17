import { Service } from '../models/Service.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { generateUniqueSlug } from '../utils/slugifyUnique.js';
import { deleteUploadedImage } from '../services/uploadService.js';
import { serviceSchema } from '../validators/schemas.js';

export const getPublicServices = asyncHandler(async (_req, res) => {
  const services = await Service.find({ status: 'published' })
    .sort({ displayOrder: 1, createdAt: 1 })
    .lean();
  res.json({ success: true, data: services });
});

export const getAdminServices = asyncHandler(async (_req, res) => {
  const services = await Service.find()
    .sort({ displayOrder: 1, createdAt: 1 })
    .lean();
  res.json({ success: true, data: services });
});

export const createService = asyncHandler(async (req, res) => {
  const parsed = serviceSchema.parse(req.body);
  const slug = await generateUniqueSlug(Service, parsed.title);
  const service = await Service.create({ ...parsed, slug });
  res.status(201).json({ success: true, data: service });
});

export const updateService = asyncHandler(async (req, res) => {
  const existing = await Service.findById(req.params.id);
  if (!existing) {
    throw new ApiError(404, 'Service not found.');
  }

  const parsed = serviceSchema.parse(req.body);
  let slug = existing.slug;
  if (parsed.title !== existing.title) {
    slug = await generateUniqueSlug(Service, parsed.title, existing._id);
  }

  Object.assign(existing, { ...parsed, slug });
  await existing.save();

  res.json({ success: true, data: existing });
});

export const deleteService = asyncHandler(async (req, res) => {
  const service = await Service.findById(req.params.id);
  if (!service) {
    throw new ApiError(404, 'Service not found.');
  }
  if (service.image?.publicId) {
    await deleteUploadedImage(service.image.publicId);
  }
  await service.deleteOne();
  res.json({ success: true, message: 'Service deleted successfully.' });
});
