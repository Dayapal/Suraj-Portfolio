import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { getCoverImage, resolveImageUrl } from '../../utils/imageUrl';

export default function LightboxModal({
  items = [],
  currentIndex = -1,
  onClose,
  onNavigate,
}) {
  const prefersReduced = useReducedMotion();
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

  const cover = current ? getCoverImage(current) : null;

  return (
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={current.title}
          initial={prefersReduced ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReduced ? undefined : { opacity: 0 }}
          transition={{ duration: 0.28 }}
          className="fixed inset-0 z-[80] flex flex-col bg-[#171614]/94 text-[#F4EDE2] backdrop-blur-2xl"
        >
          {/* Glass Top Bar */}
          <div className="flex items-center justify-between border-b border-white/[0.12] bg-white/[0.04] px-6 py-4 backdrop-blur-xl">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#C6A77B]">
                {current.category}
                {current.isPlaceholder ? ' · Illustrative Study' : ''}
              </p>
              <h2 className="mt-0.5 font-serif text-xl sm:text-2xl text-[#FFFFFF]">
                {current.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close full-screen preview"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.2] bg-white/[0.07] text-[#F4EDE2] transition hover:border-[#C6A77B] hover:bg-[#C6A77B] hover:text-[#171614]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Unobstructed Center Artwork Canvas */}
          <div className="relative flex-1 flex items-center justify-center p-4 sm:p-10 overflow-hidden">
            {items.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  onNavigate((currentIndex - 1 + items.length) % items.length)
                }
                aria-label="Previous artwork"
                className="glass-surface-strong absolute left-4 sm:left-8 z-10 flex h-11 w-11 items-center justify-center rounded-full text-[#F4EDE2] transition hover:border-[#C6A77B] hover:text-[#D9BB91]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <motion.img
              key={current._id || currentIndex}
              initial={prefersReduced ? false : { opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              src={resolveImageUrl(cover?.url, { width: 1600 })}
              alt={cover?.alt || current.title}
              className="max-h-[72vh] max-w-full rounded-xl border border-white/[0.12] object-contain shadow-[0_32px_80px_-20px_rgba(0,0,0,0.8)]"
            />

            {items.length > 1 && (
              <button
                type="button"
                onClick={() => onNavigate((currentIndex + 1) % items.length)}
                aria-label="Next artwork"
                className="glass-surface-strong absolute right-4 sm:right-8 z-10 flex h-11 w-11 items-center justify-center rounded-full text-[#F4EDE2] transition hover:border-[#C6A77B] hover:text-[#D9BB91]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Glass Bottom Information Panel */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/[0.12] bg-white/[0.05] px-6 py-4 backdrop-blur-xl">
            <div className="max-w-2xl">
              <p className="text-sm text-[#F4EDE2]/90 line-clamp-2">
                {current.shortDescription || current.description}
              </p>
              <p className="mt-1 text-xs text-[#B7ADA0]">
                {[current.materials, current.dimensions, current.projectLocation]
                  .filter(Boolean)
                  .join(' · ')}
              </p>
            </div>
            <div className="flex items-center gap-4 shrink-0">
              <span className="text-xs tracking-[0.22em] text-[#B7ADA0]">
                {currentIndex + 1} / {items.length}
              </span>
              <Link
                to={`/artwork/${current.slug}`}
                onClick={onClose}
                className="glass-cta-primary inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium uppercase tracking-[0.18em]"
              >
                View Details <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
