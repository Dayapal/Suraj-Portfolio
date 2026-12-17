import { Project } from '../models/Project.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { generateUniqueSlug } from '../utils/slugifyUnique.js';
import { deleteUploadedImage } from '../services/uploadService.js';
import { projectSchema } from '../validators/schemas.js';

function normalizeImagesCover(images) {
  if (!images || images.length === 0) return [];
  const hasCover = images.some((img) => img.isCover);
  if (hasCover) return images;
  return images.map((img, idx) => ({ ...img, isCover: idx === 0 }));
}

export const getPublicProjects = asyncHandler(async (req, res) => {
  const { category, featured, limit } = req.query;
  const query = { status: 'published' };

  if (category && category !== 'All') {
    query.category = category;
  }
  if (featured === 'true') {
    query.featured = true;
  }

  let dbQuery = Project.find(query).sort({ featured: -1, createdAt: -1 });
  if (limit && Number(limit) > 0) {
    dbQuery = dbQuery.limit(Math.min(Number(limit), 50));
  }

  const projects = await dbQuery.lean();
  res.json({ success: true, data: projects });
});

export const getProjectBySlug = asyncHandler(async (req, res) => {
  const project = await Project.findOne({
    slug: req.params.slug,
    status: 'published',
  }).lean();

  if (!project) {
    throw new ApiError(404, 'Project not found.');
  }

  const otherProjects = await Project.find({
    _id: { $ne: project._id },
    status: 'published',
  })
    .limit(2)
    .lean();

  res.json({ success: true, data: { project, otherProjects } });
});

export const getAdminProjects = asyncHandler(async (_req, res) => {
  const projects = await Project.find().sort({ createdAt: -1 }).lean();
  res.json({ success: true, data: projects });
});

export const createProject = asyncHandler(async (req, res) => {
  const parsed = projectSchema.parse(req.body);
  const slug = await generateUniqueSlug(Project, parsed.title);

  const project = await Project.create({
    ...parsed,
    slug,
    images: normalizeImagesCover(parsed.images),
  });

  res.status(201).json({ success: true, data: project });
});

export const updateProject = asyncHandler(async (req, res) => {
  const existing = await Project.findById(req.params.id);
  if (!existing) {
    throw new ApiError(404, 'Project not found.');
  }

  const parsed = projectSchema.parse(req.body);
  let slug = existing.slug;
  if (parsed.title !== existing.title) {
    slug = await generateUniqueSlug(Project, parsed.title, existing._id);
  }

  Object.assign(existing, {
    ...parsed,
    slug,
    images: normalizeImagesCover(parsed.images),
  });
  await existing.save();

  res.json({ success: true, data: existing });
});

export const deleteProject = asyncHandler(async (req, res) => {
  const project = await Project.findById(req.params.id);
  if (!project) {
    throw new ApiError(404, 'Project not found.');
  }

  for (const img of project.images || []) {
    if (img.publicId) await deleteUploadedImage(img.publicId);
  }
  if (project.beforeImage?.publicId) {
    await deleteUploadedImage(project.beforeImage.publicId);
  }
  if (project.afterImage?.publicId) {
    await deleteUploadedImage(project.afterImage.publicId);
  }

  await project.deleteOne();
  res.json({ success: true, message: 'Project deleted successfully.' });
});
