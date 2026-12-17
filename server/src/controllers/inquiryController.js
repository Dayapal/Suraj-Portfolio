import { Inquiry } from '../models/Inquiry.js';
import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import {
  deleteUploadedImage,
  uploadImageFile,
} from '../services/uploadService.js';
import {
  inquiryCreateSchema,
  inquiryUpdateSchema,
} from '../validators/schemas.js';

export const submitInquiry = asyncHandler(async (req, res) => {
  const parsed = inquiryCreateSchema.parse(req.body);

  // Silent honeypot rejection for automated spam bots
  if (parsed.website && parsed.website.trim().length > 0) {
    return res.status(201).json({
      success: true,
      message: 'Thank you. Your inquiry has been received.',
    });
  }

  const uploadedRefs = [];
  if (Array.isArray(req.files) && req.files.length > 0) {
    for (const file of req.files.slice(0, 5)) {
      const uploaded = await uploadImageFile(file, 'inquiries');
      uploadedRefs.push(uploaded);
    }
  }

  const inquiry = await Inquiry.create({
    fullName: parsed.fullName,
    email: parsed.email,
    phone: parsed.phone,
    serviceInterestedIn: parsed.serviceInterestedIn,
    projectType: parsed.projectType,
    budgetRange: parsed.budgetRange,
    projectDescription: parsed.projectDescription,
    referenceImages: uploadedRefs,
  });

  res.status(201).json({
    success: true,
    message:
      'Thank you for reaching out. Suraj Manjhi’s studio will review your project details and respond shortly.',
    data: { id: inquiry._id },
  });
});

export const getAdminInquiries = asyncHandler(async (req, res) => {
  const { status } = req.query;
  const query = {};
  if (status && ['pending', 'contacted', 'completed'].includes(status)) {
    query.status = status;
  }

  const inquiries = await Inquiry.find(query).sort({ createdAt: -1 }).lean();
  res.json({ success: true, data: inquiries });
});

export const updateInquiryStatus = asyncHandler(async (req, res) => {
  const parsed = inquiryUpdateSchema.parse(req.body);
  const inquiry = await Inquiry.findById(req.params.id);
  if (!inquiry) {
    throw new ApiError(404, 'Inquiry not found.');
  }

  inquiry.status = parsed.status;
  if (typeof parsed.adminNotes === 'string') {
    inquiry.adminNotes = parsed.adminNotes;
  }
  await inquiry.save();

  res.json({ success: true, data: inquiry });
});

export const deleteInquiry = asyncHandler(async (req, res) => {
  const inquiry = await Inquiry.findById(req.params.id);
  if (!inquiry) {
    throw new ApiError(404, 'Inquiry not found.');
  }

  for (const ref of inquiry.referenceImages || []) {
    if (ref.publicId) {
      await deleteUploadedImage(ref.publicId);
    }
  }

  await inquiry.deleteOne();
  res.json({ success: true, message: 'Inquiry deleted successfully.' });
});
