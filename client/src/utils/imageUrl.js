const API_ORIGIN = (import.meta.env.VITE_API_URL || '').replace(/\/api\/?$/, '');

export function resolveImageUrl(url, { width = 1200 } = {}) {
  if (!url) return '';

  // Optimize Cloudinary URLs with responsive width + WebP/AVIF auto-format
  if (url.includes('res.cloudinary.com') && url.includes('/upload/')) {
    return url.replace('/upload/', `/upload/f_auto,q_auto,w_${width},c_limit/`);
  }

  // Resolve backend /uploads path when VITE_API_URL points to a separate origin
  if (url.startsWith('/uploads/') && API_ORIGIN) {
    return `${API_ORIGIN}${url}`;
  }

  return url;
}

export function getCoverImage(item) {
  if (!item?.images || item.images.length === 0) return null;
  return item.images.find((img) => img.isCover) || item.images[0];
}
