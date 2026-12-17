import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../services/api';
import SeoHead from '../components/common/SeoHead';
import Reveal from '../components/common/Reveal';
import ArtworkCard from '../components/gallery/ArtworkCard';
import LightboxModal from '../components/common/LightboxModal';
import ContactCtaSection from '../sections/ContactCtaSection';

const CATEGORIES = [
  'All Artwork',
  'Sculptures',
  'Paintings',
  'Interior Wall Art',
  'Wall Murals',
  'Abstract Art',
  'Traditional Art',
  'Custom Projects',
];

export default function GalleryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All Artwork';
  const [activeCategory, setActiveCategory] = useState(
    CATEGORIES.includes(initialCategory) ? initialCategory : 'All Artwork'
  );
  const [artworks, setArtworks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [lightboxIdx, setLightboxIdx] = useState(-1);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (paramCat && CATEGORIES.includes(paramCat)) {
      setActiveCategory(paramCat);
    }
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

  const handleCategoryChange = (cat) => {
    setActiveCategory(cat);
    setLightboxIdx(-1);
    if (cat === 'All Artwork') {
      setSearchParams({});
    } else {
      setSearchParams({ category: cat });
    }
  };

  return (
    <>
      <SeoHead
        title="Artwork Gallery"
        description="Browse sculptures, canvas paintings, interior wall art, wall murals, abstract works, traditional Indian art, and custom commissions by Suraj Manjhi."
        path="/gallery"
      />

      <section className="pt-36 pb-14 lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.28em] text-[#A9684D]">
              Exhibition Archive
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-6xl text-[#242321]">
              Artwork Gallery
            </h1>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#594638]">
              Explore works across sculpture, canvas painting, and architectural
              wall art. Current entries marked as illustrative placeholders can
              be replaced with new studio photographs at any time via the Admin
              CMS.
            </p>
          </Reveal>

          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Filter artwork by category"
            className="mt-10 flex flex-wrap gap-2.5 border-b border-[#594638]/15 pb-6"
          >
            {CATEGORIES.map((category) => {
              const selected = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={selected}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`px-4 py-2 text-xs uppercase tracking-[0.18em] transition ${
                    selected
                      ? 'bg-[#242321] text-[#F7F4EE]'
                      : 'border border-[#594638]/20 text-[#594638] hover:border-[#A9684D] hover:text-[#242321]'
                  }`}
                >
                  {category}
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
                  <div className="aspect-[4/5] animate-pulse bg-[#EAE2D5]" />
                  <div className="h-4 w-2/3 animate-pulse bg-[#EAE2D5]" />
                </div>
              ))}
            </div>
          ) : filteredArtworks.length === 0 ? (
            <div className="border border-[#594638]/15 bg-white/60 p-12 text-center">
              <p className="font-serif text-2xl text-[#242321]">
                No artworks currently listed in {activeCategory}.
              </p>
              <button
                type="button"
                onClick={() => handleCategoryChange('All Artwork')}
                className="mt-5 inline-flex border border-[#242321] px-6 py-2.5 text-xs uppercase tracking-[0.2em] text-[#242321] hover:bg-[#242321] hover:text-white"
              >
                Show All Artwork
              </button>
            </div>
          ) : (
            <div className="masonry-grid">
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
            </div>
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
