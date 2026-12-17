import fs from 'fs/promises';
import path from 'path';
import crypto from 'crypto';
import { fileURLToPath } from 'url';
import { cloudinary } from '../config/cloudinary.js';
import { env } from '../config/env.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const UPLOADS_DIR = path.resolve(__dirname, '../../uploads');

const MIME_TO_EXT = {
  'image/jpeg': '.jpg',
  'image/jpg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'image/avif': '.avif',
};

async function ensureUploadsDir(subFolder = '') {
  const targetDir = subFolder ? path.join(UPLOADS_DIR, subFolder) : UPLOADS_DIR;
  await fs.mkdir(targetDir, { recursive: true });
  return targetDir;
}

function uploadBufferToCloudinary(buffer, folder) {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      {
        folder,
        resource_type: 'image',
        transformation: [{ quality: 'auto', fetch_format: 'auto' }],
      },
      (error, result) => {
        if (error) return reject(error);
        resolve(result);
      }
    );
    stream.end(buffer);
  });
}

export async function uploadImageFile(file, subFolder = 'general') {
  if (!file || !file.buffer) {
    throw new Error('No file buffer provided for upload.');
  }

  if (env.isCloudinaryConfigured()) {
    const folder = `${env.cloudinary.folder}/${subFolder}`;
    const result = await uploadBufferToCloudinary(file.buffer, folder);
    return {
      url: result.secure_url,
      publicId: result.public_id,
      originalName: file.originalname,
    };
  }

  if (process.env.VERCEL) {
    throw new Error(
      'Image uploads in serverless production require Cloudinary credentials (CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, CLOUDINARY_API_SECRET).'
    );
  }

  // Local fallback storage when Cloudinary credentials are not yet configured
  const safeFolder = subFolder.replace(/[^a-zA-Z0-9_-]/g, '');
  const dir = await ensureUploadsDir(safeFolder);
  const ext = MIME_TO_EXT[file.mimetype] || '.jpg';
  const filename = `${Date.now()}-${crypto.randomBytes(6).toString('hex')}${ext}`;
  const filePath = path.join(dir, filename);
  await fs.writeFile(filePath, file.buffer);

  return {
    url: `/uploads/${safeFolder ? `${safeFolder}/` : ''}${filename}`,
    publicId: `local:${safeFolder ? `${safeFolder}/` : ''}${filename}`,
    originalName: file.originalname,
  };
}

export async function deleteUploadedImage(publicId) {
  if (!publicId) return;

  if (publicId.startsWith('local:')) {
    const relativePath = publicId.slice('local:'.length);
    const resolved = path.resolve(UPLOADS_DIR, relativePath);
    if (resolved.startsWith(UPLOADS_DIR)) {
      await fs.unlink(resolved).catch(() => {});
    }
    return;
  }

  if (env.isCloudinaryConfigured()) {
    await cloudinary.uploader.destroy(publicId).catch(() => {});
  }
}
