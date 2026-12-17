import { Artwork } from '../models/Artwork.js';
import { Project } from '../models/Project.js';
import { Service } from '../models/Service.js';
import { Inquiry } from '../models/Inquiry.js';
import { asyncHandler } from '../utils/asyncHandler.js';

export const getDashboardStats = asyncHandler(async (_req, res) => {
  const [
    totalArtworks,
    publishedArtworks,
    totalProjects,
    totalServices,
    totalInquiries,
    pendingInquiries,
    recentInquiries,
    categoryBreakdown,
  ] = await Promise.all([
    Artwork.countDocuments(),
    Artwork.countDocuments({ status: 'published' }),
    Project.countDocuments(),
    Service.countDocuments(),
    Inquiry.countDocuments(),
    Inquiry.countDocuments({ status: 'pending' }),
    Inquiry.find().sort({ createdAt: -1 }).limit(6).lean(),
    Artwork.aggregate([
      { $group: { _id: '$category', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]),
  ]);

  res.json({
    success: true,
    data: {
      totalArtworks,
      publishedArtworks,
      totalProjects,
      totalServices,
      totalInquiries,
      pendingInquiries,
      recentInquiries,
      categoryBreakdown: categoryBreakdown.map((item) => ({
        category: item._id,
        count: item.count,
      })),
    },
  });
});
