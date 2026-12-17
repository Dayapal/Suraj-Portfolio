import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { api } from '../services/api';
import SeoHead from '../components/common/SeoHead';
import Reveal from '../components/common/Reveal';
import ArtworkCard from '../components/gallery/ArtworkCard';
import LightboxModal from '../components/common/LightboxModal';
import ContactCtaSection from '../sections/ContactCtaSection';

const CATEGORIES = [
  { label: 'All Artwork', value: 'All Artwork' },
  { label: 'Sculpture', value: 'Sculptures' },
  { label: 'Painting', value: 'Paintings' },
  { label: 'Interior Wall Art', value: 'Interior Wall Art' },
  { label: 'Wall Murals', value: 'Wall Murals' },
  { label: 'Abstract Art', value: 'Abstract Art' },
  { label: 'Traditional Art', value: 'Traditional Art' },
  { label: 'Custom Projects', value: 'Custom Projects' },
];

function resolveCategoryParam(raw) {
  if (!raw) return 'All Artwork';
  const normalized = raw.trim().toLowerCase();
  const match = CATEGORIES.find(
    (c) =>
      c.value.toLowerCase() === normalized ||
      c.label.toLowerCase() === normalized
  );
  return match ? match.value : 'All Artwork';
}

export default function GalleryPage() {
  const prefersReduced = useReducedMotion();
  const [searchParams, setSearchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState(() =>
    resolveCategoryParam(searchParams.get('category'))
  );
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIdx, setLightboxIdx] = useState(-1);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    setActiveCategory(resolveCategoryParam(paramCat));
  }, [searchParams]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .get('/artworks')
      .then((res) => {
        if (!active) return;
        setArtworks(res.data?.data || []);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const filteredArtworks = useMemo(() => {
    if (activeCategory === 'All Artwork') return artworks;
    return artworks.filter((item) => item.category === activeCategory);
  }, [artworks, activeCategory]);

  const handleCategoryChange = (catValue) => {
    setActiveCategory(catValue);
    setLightboxIdx(-1);
    if (catValue === 'All Artwork') {
      setSearchParams({});
    } else {
      setSearchParams({ category: catValue });
    }
  };

  return (
    <>
      <SeoHead
        title="Artwork Gallery"
        description="Browse sculptures, canvas paintings, interior wall art, wall murals, abstract works, traditional Indian art, and custom commissions by Suraj Manjhi."
        path="/gallery"
      />

      <section className="pt-36 pb-12 lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.28em] text-[#C6A77B]">
              Exhibition Archive
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-6xl text-[#FFFFFF]">
              Artwork Gallery
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#B7ADA0]">
              Explore curated works across sculpture, canvas painting, and
              architectural wall art. Select any piece for an unobstructed
              full-screen inspection or detailed studio specifications.
            </p>
          </Reveal>

          {/* Glass Category Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter artwork by category"
            className="glass-surface mt-10 flex flex-wrap gap-2 rounded-2xl p-2.5 sm:p-3"
          >
            {CATEGORIES.map((category) => {
              const selected = activeCategory === category.value;
              return (
                <button
                  key={category.value}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => handleCategoryChange(category.value)}
                  className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.18em] transition duration-300 ${
                    selected
                      ? 'bg-[#C6A77B] text-[#171614] font-medium shadow-[0_8px_20px_-6px_rgba(198,167,123,0.5)]'
                      : 'text-[#B7ADA0] hover:bg-white/[0.06] hover:text-[#F4EDE2]'
                  }`}
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      <section className="pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          {loading ? (
            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className="space-y-3">
                  <div className="aspect-[4/5] rounded-2xl animate-pulse bg-[#25221F]" />
                  <div className="h-4 w-2/3 rounded animate-pulse bg-[#25221F]" />
                </div>
              ))}
            </div>
          ) : filteredArtworks.length === 0 ? (
            <div className="glass-surface rounded-2xl p-12 text-center">
              <p className="font-serif text-2xl text-[#F4EDE2]">
                No artworks currently listed in{' '}
                {CATEGORIES.find((c) => c.value === activeCategory)?.label ||
                  activeCategory}
                .
              </p>
              <button
                type="button"
                onClick={() => handleCategoryChange('All Artwork')}
                className="glass-cta-secondary mt-5 inline-flex rounded-full px-6 py-2.5 text-xs uppercase tracking-[0.2em]"
              >
                Show All Artwork
              </button>
            </div>
          ) : (
            <motion.div
              key={activeCategory}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="masonry-grid"
            >
              {filteredArtworks.map((artwork, index) => (
                <div key={artwork._id} className="masonry-item">
                  <ArtworkCard
                    artwork={artwork}
                    aspectClass={
                      index % 3 === 0
                        ? 'aspect-[4/5]'
                        : index % 3 === 1
                        ? 'aspect-[4/3]'
                        : 'aspect-square'
                    }
                    onOpenLightbox={() => setLightboxIdx(index)}
                  />
                </div>
              ))}
            </motion.div>
          )}
        </div>
      </section>

      <ContactCtaSection />

      <LightboxModal
        items={filteredArtworks}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(-1)}
        onNavigate={setLightboxIdx}
      />
    </>
  );
}
