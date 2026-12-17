import { Link } from 'react-router-dom';
import { Expand, ArrowUpRight } from 'lucide-react';
import GalleryImage from '../common/GalleryImage';
import TiltCard3D from '../3d/TiltCard3D';
import { getCoverImage } from '../../utils/imageUrl';

export default function ArtworkCard({
  artwork,
  onOpenLightbox,
  aspectClass = 'aspect-[4/5]',
}) {
  const cover = getCoverImage(artwork);

  return (
    <article className="group">
      <TiltCard3D maxTilt={5} glare>
        <div
          className="gallery-frame relative rounded-2xl p-2 sm:p-2.5 transition-all duration-500 group-hover:border-[#C6A77B]/45 group-hover:shadow-[0_32px_70px_-20px_rgba(0,0,0,0.75)]"
          data-cursor="artwork"
        >
          <div className="relative overflow-hidden rounded-xl bg-[#25221F]">
            <Link to={`/artwork/${artwork.slug}`} className="block">
              <GalleryImage
                src={cover?.url}
                alt={cover?.alt || artwork.title}
                aspectClass={aspectClass}
                imgClassName="group-hover:scale-[1.04]"
              />
            </Link>

            {/* Subtle edge-only vignette on hover so the artwork stays unobstructed */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-[#171614]/80 via-[#171614]/25 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />

            {artwork.isPlaceholder && (
              <span className="glass-pill pointer-events-none absolute top-3 left-3 rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#F4EDE2]/90">
                Studio Study
              </span>
            )}

            {(artwork.materials || artwork.dimensions) && (
              <div className="pointer-events-none absolute bottom-3 left-3 right-14 translate-y-2 text-[11px] text-[#F4EDE2] opacity-0 transition duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                <p className="truncate">
                  {[artwork.materials, artwork.dimensions]
                    .filter(Boolean)
                    .join(' · ')}
                </p>
              </div>
            )}

            {onOpenLightbox && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  onOpenLightbox(artwork);
                }}
                aria-label={`Open full-screen preview of ${artwork.title}`}
                className="glass-surface-strong absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full text-[#F4EDE2] opacity-0 transition duration-300 group-hover:opacity-100 focus:opacity-100 hover:border-[#C6A77B] hover:bg-[#C6A77B] hover:text-[#171614]"
              >
                <Expand className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </TiltCard3D>

      <div className="mt-5 flex items-start justify-between gap-4 px-1">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#C6A77B]">
            {artwork.category}
            {artwork.subcategory ? ` · ${artwork.subcategory}` : ''}
          </p>
          <h3 className="mt-1.5 font-serif text-xl sm:text-2xl text-[#F4EDE2]">
            <Link
              to={`/artwork/${artwork.slug}`}
              className="transition-colors duration-300 hover:text-[#D9BB91]"
            >
              {artwork.title}
            </Link>
          </h3>
          {(artwork.shortDescription || artwork.description) && (
            <p className="mt-1.5 text-sm leading-relaxed text-[#B7ADA0] line-clamp-2">
              {artwork.shortDescription || artwork.description}
            </p>
          )}
          {artwork.projectLocation && (
            <p className="mt-2 text-xs tracking-wide text-[#B7ADA0]/75">
              {artwork.projectLocation}
            </p>
          )}
        </div>

        <Link
          to={`/artwork/${artwork.slug}`}
          aria-label={`Explore ${artwork.title}`}
          className="mt-1 shrink-0 text-[#B7ADA0] transition duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D9BB91]"
        >
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
