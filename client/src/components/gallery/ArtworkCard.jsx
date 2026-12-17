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
      <TiltCard3D maxTilt={6} glare>
        <div
          className="museum-frame relative p-3 sm:p-4 transition-shadow duration-500 group-hover:shadow-[0_32px_70px_-20px_rgba(28,27,25,0.3)]"
          data-cursor="artwork"
        >
          <div className="relative overflow-hidden bg-[#EAE2D5]">
            <Link to={`/artwork/${artwork.slug}`} className="block">
              <GalleryImage
                src={cover?.url}
                alt={cover?.alt || artwork.title}
                aspectClass={aspectClass}
                imgClassName="group-hover:scale-[1.04]"
              />
            </Link>

            {/* Subtle dark museum vignette on hover */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1C1B19]/70 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
            />

            {artwork.isPlaceholder && (
              <span className="pointer-events-none absolute top-3 left-3 bg-[#F7F4EE]/92 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#594638] backdrop-blur-sm">
                Illustrative Placeholder
              </span>
            )}

            {(artwork.materials || artwork.dimensions) && (
              <div className="pointer-events-none absolute bottom-3 left-3 right-14 translate-y-2 text-[11px] text-[#F7F4EE] opacity-0 transition duration-400 group-hover:translate-y-0 group-hover:opacity-100">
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
                className="absolute right-3 bottom-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-[#1C1B19]/80 text-white opacity-0 backdrop-blur-sm transition duration-300 group-hover:opacity-100 focus:opacity-100 hover:border-[#C79367] hover:bg-[#A9684D]"
              >
                <Expand className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>
      </TiltCard3D>

      <div className="mt-5 flex items-start justify-between gap-4 px-1">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#A9684D]">
            {artwork.category}
            {artwork.subcategory ? ` · ${artwork.subcategory}` : ''}
          </p>
          <h3 className="mt-1 font-serif text-xl sm:text-2xl text-[#242321]">
            <Link
              to={`/artwork/${artwork.slug}`}
              className="transition hover:text-[#A9684D]"
            >
              {artwork.title}
            </Link>
          </h3>
          {(artwork.shortDescription || artwork.description) && (
            <p className="mt-1.5 text-sm leading-relaxed text-[#594638] line-clamp-2">
              {artwork.shortDescription || artwork.description}
            </p>
          )}
          {artwork.projectLocation && (
            <p className="mt-1.5 text-xs tracking-wide text-[#594638]/75">
              {artwork.projectLocation}
            </p>
          )}
        </div>

        <Link
          to={`/artwork/${artwork.slug}`}
          aria-label={`Explore ${artwork.title}`}
          className="mt-1 shrink-0 text-[#594638] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A9684D]"
        >
          <ArrowUpRight className="h-4 w-4" />
        </Link>
      </div>
    </article>
  );
}
