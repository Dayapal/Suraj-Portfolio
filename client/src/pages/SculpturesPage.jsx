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
              <p className="text-xs uppercase tracking-[0.28em] text-[#A9684D]">
                Three-Dimensional Craftsmanship
              </p>
              <h1 className="mt-4 font-serif text-4xl sm:text-6xl text-[#242321]">
                Sculpture Art
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#594638]">
                From intimate pedestal forms to architectural focal pieces, each
                sculpture is hand-modeled and finished in stone, clay,
                terracotta, patinated bronze, or bespoke mixed media.
              </p>
              <p className="mt-3 text-xs uppercase tracking-[0.2em] text-[#A9684D]">
                Interactive 3D Studio Preview — Orbit &amp; Compare Finishes
              </p>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-6">
              <Suspense
                fallback={
                  <div className="h-[360px] dark-alcove animate-pulse" />
                }
              >
                <Sculpture3DCanvas heightClass="h-[320px] sm:h-[380px]" />
              </Suspense>
            </Reveal>
          </div>

          <div className="mt-12 flex flex-wrap gap-2.5 border-b border-[#594638]/15 pb-6">
            {SCULPTURE_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.18em] transition ${
                  filter === cat
                    ? 'bg-[#242321] text-[#F7F4EE]'
                    : 'border border-[#594638]/20 text-[#594638] hover:border-[#A9684D]'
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
              <article className="grid items-center gap-10 border-b border-[#594638]/15 pb-16 lg:grid-cols-12 lg:gap-14">
                <div
                  className={`lg:col-span-7 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="grid gap-4 sm:grid-cols-12">
                    <TiltCard3D maxTilt={5} className="sm:col-span-9">
                      <button
                        type="button"
                        onClick={() => setLightboxIdx(idx)}
                        className="museum-frame p-3 block w-full text-left"
                        data-cursor="artwork"
                      >
                        <GalleryImage
                          src={item.images?.[0]?.url}
                          alt={item.images?.[0]?.alt || item.title}
                          aspectClass="aspect-[4/4]"
                        />
                      </button>
                    </TiltCard3D>
                    <div className="sm:col-span-3 flex sm:flex-col gap-3">
                      <div className="museum-frame p-2 flex-1">
                        <GalleryImage
                          src={
                            item.images?.[1]?.url ||
                            '/images/placeholders/sculpture-decorative.jpg'
                          }
                          alt={`${item.title} detail view`}
                          aspectClass="aspect-square"
                        />
                      </div>
                      <div className="hidden sm:flex flex-1 flex-col justify-end bg-[#1C1B19] p-4 text-xs text-[#EAE2D5]">
                        <span className="uppercase tracking-[0.2em] text-[#C79367]">
                          Studio Craft
                        </span>
                        <span className="mt-1">
                          {item.customizable
                            ? 'Custom Scale Available'
                            : 'Original Work'}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 space-y-5">
                  <p className="text-xs uppercase tracking-[0.24em] text-[#A9684D]">
                    {item.subcategory || 'Sculpture Art'}
                    {item.isPlaceholder ? ' · Illustrative Placeholder' : ''}
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl text-[#242321]">
                    {item.title}
                  </h2>
                  <p className="text-base leading-relaxed text-[#594638]">
                    {item.description}
                  </p>
                  <dl className="grid grid-cols-2 gap-4 border-y border-[#594638]/15 py-4 text-sm">
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.18em] text-[#594638]/75">
                        Material
                      </dt>
                      <dd className="mt-1 text-[#242321]">
                        {item.materials || 'Custom Material Options'}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[11px] uppercase tracking-[0.18em] text-[#594638]/75">
                        Dimensions
                      </dt>
                      <dd className="mt-1 text-[#242321]">
                        {item.dimensions || 'Made to Order'}
                      </dd>
                    </div>
                    <div className="col-span-2">
                      <dt className="text-[11px] uppercase tracking-[0.18em] text-[#594638]/75">
                        Creation Details
                      </dt>
                      <dd className="mt-1 text-[#594638]">
                        {item.creationDetails}
                      </dd>
                    </div>
                  </dl>
                  <div className="flex flex-wrap gap-4">
                    <Link
                      to={`/artwork/${item.slug}`}
                      className="inline-flex items-center gap-2 bg-[#242321] px-6 py-3 text-xs uppercase tracking-[0.2em] text-white hover:bg-[#A9684D]"
                    >
                      View Sculpture <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                    <Link
                      to={`/contact?service=${encodeURIComponent(
                        'Custom Sculpture Design'
                      )}&artwork=${encodeURIComponent(item.title)}`}
                      className="inline-flex items-center border border-[#242321] px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#242321] hover:bg-[#242321] hover:text-white"
                    >
                      Commission Custom Sculpture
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
