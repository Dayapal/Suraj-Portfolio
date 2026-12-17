import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Expand } from 'lucide-react';
import { api } from '../services/api';
import SeoHead from '../components/common/SeoHead';
import GalleryImage from '../components/common/GalleryImage';
import ArtworkCard from '../components/gallery/ArtworkCard';
import LightboxModal from '../components/common/LightboxModal';
import { getCoverImage } from '../utils/imageUrl';

export default function ArtworkDetailPage() {
  const { slug } = useParams();
  const [artwork, setArtwork] = useState(null);
  const [related, setRelated] = useState([]);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError('');
    setActiveImageIdx(0);
    api
      .get(`/artworks/${slug}`)
      .then((res) => {
        if (!active) return;
        setArtwork(res.data?.data?.artwork || null);
        setRelated(res.data?.data?.related || []);
      })
      .catch((err) => {
        if (!active) return;
        setError(err.message || 'Artwork not found.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-6 pt-36 pb-24 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7 aspect-[4/5] rounded-2xl animate-pulse bg-[#25221F]" />
          <div className="lg:col-span-5 space-y-4">
            <div className="h-8 w-3/4 rounded animate-pulse bg-[#25221F]" />
            <div className="h-4 w-full rounded animate-pulse bg-[#25221F]" />
            <div className="h-4 w-5/6 rounded animate-pulse bg-[#25221F]" />
          </div>
        </div>
      </div>
    );
  }

  if (error || !artwork) {
    return (
      <div className="mx-auto max-w-3xl px-6 pt-40 pb-28 text-center">
        <div className="glass-surface rounded-3xl p-10">
          <h1 className="font-serif text-4xl text-[#FFFFFF]">
            Artwork Not Found
          </h1>
          <p className="mt-4 text-[#B7ADA0]">{error}</p>
          <Link
            to="/gallery"
            className="glass-cta-primary mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-medium uppercase tracking-[0.2em]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Gallery
          </Link>
        </div>
      </div>
    );
  }

  const images = artwork.images?.length
    ? artwork.images
    : [getCoverImage(artwork)].filter(Boolean);
  const currentImg = images[activeImageIdx] || images[0];

  const visualArtworkSchema = {
    '@context': 'https://schema.org',
    '@type': 'VisualArtwork',
    name: artwork.title,
    artform: artwork.category,
    artMedium: artwork.materials,
    description: artwork.shortDescription || artwork.description,
    creator: {
      '@type': 'Person',
      name: 'Suraj Manjhi',
    },
  };

  return (
    <>
      <SeoHead
        title={artwork.title}
        description={artwork.shortDescription || artwork.description}
        path={`/artwork/${artwork.slug}`}
        image={currentImg?.url}
        schemaData={visualArtworkSchema}
      />

      <section className="pt-32 pb-24 lg:pt-40">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#B7ADA0] transition hover:text-[#D9BB91]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#C6A77B]" /> Back to Gallery
          </Link>

          <div className="mt-8 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            {/* Unobstructed Image Showcase */}
            <div className="lg:col-span-7 space-y-4">
              <div className="gallery-frame relative group rounded-2xl p-2.5 sm:p-3">
                <div className="relative overflow-hidden rounded-xl bg-[#25221F]">
                  <GalleryImage
                    src={currentImg?.url}
                    alt={currentImg?.alt || artwork.title}
                    aspectClass="aspect-[4/4]"
                    eager
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    aria-label="Open full-screen artwork view"
                    className="glass-surface-strong absolute right-4 bottom-4 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs uppercase tracking-[0.18em] text-[#F4EDE2] transition hover:border-[#C6A77B] hover:bg-[#C6A77B] hover:text-[#171614]"
                  >
                    <Expand className="h-3.5 w-3.5" /> Full View
                  </button>
                </div>
              </div>

              {images.length > 1 && (
                <div className="flex flex-wrap gap-3">
                  {images.map((img, idx) => (
                    <button
                      key={img._id || idx}
                      type="button"
                      onClick={() => setActiveImageIdx(idx)}
                      className={`h-20 w-20 overflow-hidden rounded-xl border-2 transition ${
                        idx === activeImageIdx
                          ? 'border-[#C6A77B] shadow-[0_0_20px_rgba(198,167,123,0.3)]'
                          : 'border-white/[0.12] opacity-65 hover:opacity-100'
                      }`}
                    >
                      <GalleryImage
                        src={img.url}
                        alt={img.alt || `${artwork.title} view ${idx + 1}`}
                        aspectClass="aspect-square"
                        width={400}
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Glass Metadata & Storytelling Panel */}
            <div className="glass-surface lg:col-span-5 rounded-3xl p-7 sm:p-9 space-y-7">
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <span className="text-xs uppercase tracking-[0.24em] text-[#C6A77B]">
                    {artwork.category}
                  </span>
                  {artwork.isPlaceholder && (
                    <span className="glass-pill rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.18em] text-[#F4EDE2]/85">
                      Studio Study
                    </span>
                  )}
                </div>
                <h1 className="mt-3 font-serif text-3xl sm:text-5xl text-[#FFFFFF]">
                  {artwork.title}
                </h1>
              </div>

              <p className="text-base leading-relaxed text-[#B7ADA0]">
                {artwork.description}
              </p>

              {artwork.creationDetails && (
                <div className="border-t border-white/[0.12] pt-5">
                  <p className="text-xs uppercase tracking-[0.22em] text-[#C6A77B]">
                    Craftsmanship &amp; Creation
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#F4EDE2]/85">
                    {artwork.creationDetails}
                  </p>
                </div>
              )}

              <dl className="grid grid-cols-1 gap-4 border-y border-white/[0.12] py-6 text-sm sm:grid-cols-2">
                {artwork.materials && (
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-[#B7ADA0]/80">
                      Materials / Medium
                    </dt>
                    <dd className="mt-1 text-[#F4EDE2]">{artwork.materials}</dd>
                  </div>
                )}
                {artwork.dimensions && (
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-[#B7ADA0]/80">
                      Dimensions
                    </dt>
                    <dd className="mt-1 text-[#F4EDE2]">{artwork.dimensions}</dd>
                  </div>
                )}
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-[#B7ADA0]/80">
                    Orientation
                  </dt>
                  <dd className="mt-1 text-[#F4EDE2]">{artwork.orientation}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-[#B7ADA0]/80">
                    Availability
                  </dt>
                  <dd className="mt-1 text-[#C6A77B]">{artwork.availability}</dd>
                </div>
                <div>
                  <dt className="text-[11px] uppercase tracking-[0.2em] text-[#B7ADA0]/80">
                    Customization
                  </dt>
                  <dd className="mt-1 text-[#F4EDE2]">
                    {artwork.customizable
                      ? 'Custom sizes & palettes available'
                      : 'Original edition'}
                  </dd>
                </div>
                {artwork.projectLocation && (
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-[#B7ADA0]/80">
                      Context / Location
                    </dt>
                    <dd className="mt-1 text-[#F4EDE2]">
                      {artwork.projectLocation}
                    </dd>
                  </div>
                )}
              </dl>

              <div className="flex flex-wrap gap-4 pt-1">
                <Link
                  to={`/contact?service=${encodeURIComponent(
                    artwork.category === 'Sculptures'
                      ? 'Custom Sculpture Design'
                      : artwork.category === 'Wall Murals'
                      ? 'Wall Murals'
                      : 'Custom Painting'
                  )}&artwork=${encodeURIComponent(artwork.title)}`}
                  className="glass-cta-primary inline-flex items-center gap-3 rounded-full px-7 py-4 text-xs font-medium uppercase tracking-[0.22em]"
                >
                  Inquire / Commission Similar{' '}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          {related.length > 0 && (
            <div className="mt-24 border-t border-white/[0.12] pt-16">
              <h2 className="font-serif text-3xl text-[#FFFFFF]">
                Related Works
              </h2>
              <div className="mt-10 grid gap-10 md:grid-cols-3">
                {related.map((item) => (
                  <ArtworkCard key={item._id} artwork={item} />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      <LightboxModal
        items={lightboxOpen ? [artwork] : []}
        currentIndex={lightboxOpen ? 0 : -1}
        onClose={() => setLightboxOpen(false)}
        onNavigate={() => {}}
      />
    </>
  );
}
