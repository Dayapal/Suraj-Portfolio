import { Artwork } from '../models/Artwork.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { generateUniqueSlug } from '../utils/slugifyUnique.js';
import { deleteUploadedImage } from '../services/uploadService.js';
import { artworkSchema } from '../validators/schemas.js';

function normalizeImagesCover(images) {
  if (!images || images.length === 0) return [];
  const hasCover = images.some((img) => img.isCover);
  if (hasCover) return images;
  return images.map((img, idx) => ({ ...img, isCover: idx === 0 }));
}

export const getPublicArtworks = asyncHandler(async (req, res) => {
  const { category, subcategory, featured, limit, search } = req.query;
  const query = { status: 'published' };

  if (category && category !== 'All Artwork' && category !== 'All') {
    query.category = category;
  }
  if (subcategory) {
    query.subcategory = subcategory;
  }
  if (featured === 'true') {
    query.featured = true;
  }
  if (search) {
    const safeRegex = new RegExp(
      String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
      'i'
    );
    query.$or = [
      { title: safeRegex },
      { shortDescription: safeRegex },
      { materials: safeRegex },
      { category: safeRegex },
    ];
  }

  let dbQuery = Artwork.find(query).sort({
    featured: -1,
    displayOrder: 1,
    createdAt: -1,
  });

  if (limit && Number(limit) > 0) {
    dbQuery = dbQuery.limit(Math.min(Number(limit), 100));
  }

  const artworks = await dbQuery.lean();
  res.json({ success: true, data: artworks });
});

export const getArtworkBySlug = asyncHandler(async (req, res) => {
  const artwork = await Artwork.findOne({
    slug: req.params.slug,
    status: 'published',
  }).lean();

  if (!artwork) {
    throw new ApiError(404, 'Artwork not found.');
  }

  const related = await Artwork.find({
    _id: { $ne: artwork._id },
    category: artwork.category,
    status: 'published',
  })
    .limit(3)
    .lean();

  res.json({ success: true, data: { artwork, related } });
});

export const getAdminArtworks = asyncHandler(async (_req, res) => {
  const artworks = await Artwork.find()
    .sort({ displayOrder: 1, createdAt: -1 })
    .lean();
  res.json({ success: true, data: artworks });
});

export const createArtwork = asyncHandler(async (req, res) => {
  const parsed = artworkSchema.parse(req.body);
  const slug = await generateUniqueSlug(Artwork, parsed.title);

  const artwork = await Artwork.create({
    ...parsed,
    slug,
    images: normalizeImagesCover(parsed.images),
  });

  res.status(201).json({ success: true, data: artwork });
});

export const updateArtwork = asyncHandler(async (req, res) => {
  const existing = await Artwork.findById(req.params.id);
  if (!existing) {
    throw new ApiError(404, 'Artwork not found.');
  }

  const parsed = artworkSchema.parse(req.body);
  let slug = existing.slug;
  if (parsed.title !== existing.title) {
    slug = await generateUniqueSlug(Artwork, parsed.title, existing._id);
  }

  Object.assign(existing, {
    ...parsed,
    slug,
    images: normalizeImagesCover(parsed.images),
  });
  await existing.save();

  res.json({ success: true, data: existing });
});

export const deleteArtwork = asyncHandler(async (req, res) => {
  const artwork = await Artwork.findById(req.params.id);
  if (!artwork) {
    throw new ApiError(404, 'Artwork not found.');
  }

  for (const img of artwork.images || []) {
    if (img.publicId) {
      await deleteUploadedImage(img.publicId);
    }
  }

  await artwork.deleteOne();
  res.json({ success: true, message: 'Artwork deleted successfully.' });
});
