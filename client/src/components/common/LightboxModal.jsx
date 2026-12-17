import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { getCoverImage, resolveImageUrl } from '../../utils/imageUrl';

export default function LightboxModal({
  items = [],
  currentIndex = -1,
  onClose,
  onNavigate,
}) {
  const isOpen = currentIndex >= 0 && currentIndex < items.length;
  const current = isOpen ? items[currentIndex] : null;

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((currentIndex + 1) % items.length);
      if (e.key === 'ArrowLeft')
        onNavigate((currentIndex - 1 + items.length) % items.length);
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, currentIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !current) return null;

  const cover = getCoverImage(current);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={current.title}
      className="fixed inset-0 z-[80] flex flex-col bg-[#242321]/95 text-[#F7F4EE] backdrop-blur-sm"
    >
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#A9684D]">
            {current.category}
            {current.isPlaceholder ? ' · Illustrative Placeholder' : ''}
          </p>
          <h2 className="font-serif text-xl sm:text-2xl text-white">
            {current.title}
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close full-screen preview"
          className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-white transition hover:border-[#A9684D] hover:bg-[#A9684D]"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <div className="relative flex-1 flex items-center justify-center p-4 sm:p-10 overflow-hidden">
        {items.length > 1 && (
          <button
            type="button"
            onClick={() =>
              onNavigate((currentIndex - 1 + items.length) % items.length)
            }
            aria-label="Previous artwork"
            className="absolute left-4 sm:left-8 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#242321]/70 text-white transition hover:bg-[#A9684D]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
        )}

        <img
          src={resolveImageUrl(cover?.url, { width: 1600 })}
          alt={cover?.alt || current.title}
          className="max-h-[72vh] max-w-full object-contain shadow-2xl"
        />

        {items.length > 1 && (
          <button
            type="button"
            onClick={() => onNavigate((currentIndex + 1) % items.length)}
            aria-label="Next artwork"
            className="absolute right-4 sm:right-8 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#242321]/70 text-white transition hover:bg-[#A9684D]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-6 py-4 border-t border-white/10 bg-[#242321]">
        <div className="max-w-2xl">
          <p className="text-sm text-[#EAE2D5]/90 line-clamp-2">
            {current.shortDescription || current.description}
          </p>
          <p className="mt-1 text-xs text-[#EAE2D5]/60">
            {[current.materials, current.dimensions, current.projectLocation]
              .filter(Boolean)
              .join(' · ')}
          </p>
        </div>
        <div className="flex items-center gap-4 shrink-0">
          <span className="text-xs tracking-[0.2em] text-[#EAE2D5]/60">
            {currentIndex + 1} / {items.length}
          </span>
          <Link
            to={`/artwork/${current.slug}`}
            onClick={onClose}
            className="inline-flex items-center gap-2 border border-[#A9684D] bg-[#A9684D] px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-white transition hover:bg-transparent"
          >
            View Details <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
