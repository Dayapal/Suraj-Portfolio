import { useState } from 'react';
import { Star, Trash2, Upload } from 'lucide-react';
import { api } from '../../services/api';
import { resolveImageUrl } from '../../utils/imageUrl';

export default function MediaUploader({
  images = [],
  onChange,
  folder = 'artworks',
  multiple = true,
  label = 'Artwork Images',
}) {
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState('');

  const handleUpload = async (e) => {
    const selected = Array.from(e.target.files || []);
    if (selected.length === 0) return;

    setUploading(true);
    setError('');
    try {
      const formData = new FormData();
      formData.append('folder', folder);
      selected.forEach((file) => formData.append('images', file));

      const { data } = await api.post('/upload', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      const newlyUploaded = (data?.data || []).map((item, idx) => ({
        url: item.url,
        publicId: item.publicId || '',
        alt: item.originalName || '',
        isCover: images.length === 0 && idx === 0,
      }));

      if (multiple) {
        onChange([...images, ...newlyUploaded]);
      } else {
        onChange(newlyUploaded.slice(0, 1));
      }
    } catch (err) {
      setError(err.message || 'Image upload failed.');
    } finally {
      setUploading(false);
      e.target.value = '';
    }
  };

  const handleSetCover = (idx) => {
    onChange(
      images.map((img, i) => ({
        ...img,
        isCover: i === idx,
      }))
    );
  };

  const handleRemove = (idx) => {
    const next = images.filter((_, i) => i !== idx);
    if (next.length > 0 && !next.some((img) => img.isCover)) {
      next[0].isCover = true;
    }
    onChange(next);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label className="text-xs uppercase tracking-[0.18em] text-[#594638]">
          {label}
        </label>
        <label className="inline-flex cursor-pointer items-center gap-2 border border-[#242321] px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#242321] transition hover:bg-[#242321] hover:text-white">
          <Upload className="h-3.5 w-3.5" />
          <span>{uploading ? 'Uploading...' : 'Upload Image(s)'}</span>
          <input
            type="file"
            multiple={multiple}
            accept="image/jpeg,image/png,image/webp,image/avif"
            onChange={handleUpload}
            disabled={uploading}
            className="sr-only"
          />
        </label>
      </div>

      {error && <p className="text-xs text-red-700">{error}</p>}

      {images.length > 0 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {images.map((img, idx) => (
            <div
              key={`${img.url}-${idx}`}
              className={`relative border p-1.5 bg-white ${
                img.isCover ? 'border-[#A9684D]' : 'border-[#594638]/20'
              }`}
            >
              <img
                src={resolveImageUrl(img.url, { width: 400 })}
                alt={img.alt || 'Uploaded preview'}
                className="h-24 w-full object-cover"
              />
              <div className="mt-1.5 flex items-center justify-between gap-1">
                {multiple && (
                  <button
                    type="button"
                    onClick={() => handleSetCover(idx)}
                    className={`inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.14em] ${
                      img.isCover ? 'text-[#A9684D] font-medium' : 'text-[#594638]'
                    }`}
                  >
                    <Star className="h-3 w-3" />
                    {img.isCover ? 'Cover' : 'Set Cover'}
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => handleRemove(idx)}
                  aria-label="Remove image"
                  className="ml-auto text-red-700 hover:text-red-900"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
