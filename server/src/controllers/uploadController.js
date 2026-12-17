import { ApiError } from '../utils/apiError.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import {
  deleteUploadedImage,
  uploadImageFile,
} from '../services/uploadService.js';

export const uploadMedia = asyncHandler(async (req, res) => {
  const files = req.files || (req.file ? [req.file] : []);
  if (!files || files.length === 0) {
    throw new ApiError(400, 'Please select at least one image file to upload.');
  }

  const folder = String(req.body?.folder || 'portfolio').replace(
    /[^a-zA-Z0-9_-]/g,
    ''
  );
  const uploaded = [];
  for (const file of files) {
    const result = await uploadImageFile(file, folder || 'portfolio');
    uploaded.push(result);
  }

  res.status(201).json({ success: true, data: uploaded });
});

export const deleteMedia = asyncHandler(async (req, res) => {
  const { publicId } = req.body || {};
  if (!publicId) {
    throw new ApiError(400, 'publicId is required.');
  }
  await deleteUploadedImage(publicId);
  res.json({ success: true, message: 'Media removed.' });
});
