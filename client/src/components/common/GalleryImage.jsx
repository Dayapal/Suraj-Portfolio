import { useState } from 'react';
import { resolveImageUrl } from '../../utils/imageUrl';

export default function GalleryImage({
  src,
  alt = 'Artwork by Suraj Manjhi',
  width = 1200,
  className = '',
  imgClassName = '',
  eager = false,
  aspectClass = '',
}) {
  const [loaded, setLoaded] = useState(false);
  const resolvedSrc = resolveImageUrl(src, { width });

  return (
    <div
      className={`relative overflow-hidden bg-[#EAE2D5]/60 ${aspectClass} ${className}`}
    >
      {!loaded && (
        <div
          aria-hidden="true"
          className="absolute inset-0 animate-pulse bg-[#EAE2D5]"
        />
      )}
      <img
        src={resolvedSrc}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={`h-full w-full object-cover transition-all duration-700 ease-out ${
          loaded ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.02]'
        } ${imgClassName}`}
      />
    </div>
  );
}
