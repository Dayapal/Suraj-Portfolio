import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { api } from '../services/api';
import SeoHead from '../components/common/SeoHead';
import Reveal from '../components/common/Reveal';
import GalleryImage from '../components/common/GalleryImage';
import LightboxModal from '../components/common/LightboxModal';
import TiltCard3D from '../components/3d/TiltCard3D';
import ContactCtaSection from '../sections/ContactCtaSection';

const Sculpture3DCanvas = lazy(() =>
  import('../components/3d/Sculpture3DCanvas')
);

const SCULPTURE_CATEGORIES = [
  'All Sculptures',
  'Modern Sculptures',
  'Traditional Sculptures',
  'Decorative Sculptures',
  'Abstract Sculptures',
  'Custom Sculpture Projects',
];

export default function SculpturesPage() {
  const [sculptures, setSculptures] = useState([]);
  const [filter, setFilter] = useState('All Sculptures');
  const [lightboxIdx, setLightboxIdx] = useState(-1);

  useEffect(() => {
    api
      .get('/artworks?category=Sculptures')
      .then((res) => setSculptures(res.data?.data || []))
      .catch(() => {});
  }, []);

  const visibleSculptures =
    filter === 'All Sculptures'
      ? sculptures
      : sculptures.filter((s) =>
          (s.subcategory || '')
            .toLowerCase()
            .includes(filter.split(' ')[0].toLowerCase())
        );

  const displayedList =
    visibleSculptures.length > 0 ? visibleSculptures : sculptures;

  return (
    <>
      <SeoHead
        title="Sculpture Art"
        description="Handcrafted modern, traditional, decorative, and custom sculptures by Suraj Manjhi in Arjangarh, Delhi."
        path="/sculptures"
      />

      <section className="pt-36 pb-16 lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-6">
              <p className="text-xs uppercase tracking-[0.28em] text-[#C6A77B]">
                Three-Dimensional Craftsmanship
              </p>
              <h1 className="mt-4 font-serif text-4xl sm:text-6xl text-[#FFFFFF]">
                Sculpture Art
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#B7ADA0]">
                From intimate pedestal forms to architectural focal pieces, each
                sculpture is hand-modeled and finished in stone, clay,
                terracotta, patinated bronze, or bespoke mixed media.
              </p>
              <p className="mt-4 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C6A77B]">
                Interactive 3D Studio Preview — Orbit &amp; Compare Finishes
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <Suspense
                fallback={
                  <div className="h-[360px] rounded-2xl dark-alcove animate-pulse" />
                }
              >
                <Sculpture3DCanvas heightClass="h-[320px] sm:h-[380px]" />
              </Suspense>
            </Reveal>
          </div>

          <div className="glass-surface mt-12 flex flex-wrap gap-2 rounded-2xl p-2.5 sm:p-3">
            {SCULPTURE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`rounded-full px-4 py-2 text-xs uppercase tracking-[0.18em] transition duration-300 ${
                  filter === cat
                    ? 'bg-[#C6A77B] text-[#171614] font-medium'
                    : 'text-[#B7ADA0] hover:bg-white/[0.06] hover:text-[#F4EDE2]'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl space-y-20 px-6 lg:px-10">
          {displayedList.map((item, idx) => (
            <Reveal key={item._id}>
              <article className="grid items-center gap-10 border-b border-white/[0.1] pb-16 lg:grid-cols-12 lg:gap-14">
                <div
                  className={`lg:col-span-7 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="grid gap-4 sm:grid-cols-12">
                    <TiltCard3D maxTilt={4} className="sm:col-span-9">
                      <button
                        type="button"
                        onClick={() => setLightboxIdx(idx)}
                        className="gallery-frame block w-full overflow-hidden rounded-2xl p-2.5 text-left transition hover:border-[#C6A77B]/45"
                        data-cursor="artwork"
                      >
                        <div className="overflow-hidden rounded-xl">
                          <GalleryImage
                            src={item.images?.[0]?.url}
                            alt={item.images?.[0]?.alt || item.title}
                            aspectClass="aspect-[4/4]"
                          />
                        </div>
                      </button>
                    </TiltCard3D>
                    <div className="sm:col-span-3 flex sm:flex-col gap-3">
                      <div className="gallery-frame flex-1 overflow-hidden rounded-2xl p-2">
                        <div className="overflow-hidden rounded-xl">
                          <GalleryImage
                            src={
                              item.images?.[1]?.url ||
                              '/images/placeholders/sculpture-decorative.jpg'
                            }
                            alt={`${item.title} detail view`}
                            aspectClass="aspect-square"
                          />
                        </div>
                      </div>
                      <div className="glass-surface hidden sm:flex flex-1 flex-col justify-end rounded-2xl p-4 text-xs text-[#F4EDE2]">
                        <span className="uppercase tracking-[0.2em] text-[#C6A77B]">
                          Studio Craft
                        </span>
                        <span className="mt-1 text-[#B7ADA0]">
                          {item.customizable
                            ? 'Custom Scale Available'
                            : 'Original Work'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-[#C6A77B]">
                    {item.subcategory || 'Sculpture Art'}
                    {item.isPlaceholder ? ' · Studio Study' : ''}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#FFFFFF]">
                    {item.title}
                  </h2>
                  <p className="text-base leading-relaxed text-[#B7ADA0]">
                    {item.description}
                  </p>
                  <dl className="glass-surface grid grid-cols-2 gap-4 rounded-2xl p-5 text-sm">
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.18em] text-[#B7ADA0]/75">
                        Material
                      </dt>
                      <dd className="mt-1 text-[#F4EDE2]">
                        {item.materials || 'Custom Material Options'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.18em] text-[#B7ADA0]/75">
                        Dimensions
                      </dt>
                      <dd className="mt-1 text-[#F4EDE2]">
                        {item.dimensions || 'Made to Order'}
                      </dd>
                    </div>
                    {item.creationDetails && (
                      <div className="col-span-2 border-t border-white/[0.1] pt-3">
                        <dt className="text-[11px] uppercase tracking-[0.18em] text-[#B7ADA0]/75">
                          Creation Details
                        </dt>
                        <dd className="mt-1 text-[#B7ADA0]">
                          {item.creationDetails}
                        </dd>
                      </div>
                    )}
                  </dl>
                  <div className="flex flex-wrap gap-3 pt-1">
                    <Link
                      to={`/artwork/${item.slug}`}
                      className="glass-cta-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-medium uppercase tracking-[0.2em]"
                    >
                      View Sculpture <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to={`/contact?service=${encodeURIComponent(
                        'Custom Sculpture Design'
                      )}&artwork=${encodeURIComponent(item.title)}`}
                      className="glass-cta-secondary inline-flex items-center rounded-full px-6 py-3 text-xs uppercase tracking-[0.2em]"
                    >
                      Commission Sculpture
                    </Link>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactCtaSection
        heading="Commission a Custom Sculpture for Your Space."
        buttonText="Discuss Sculpture Commission"
      />

      <LightboxModal
        items={displayedList}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(-1)}
        onNavigate={setLightboxIdx}
      />
    </>
  );
}
