import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { api } from '../services/api';
import SeoHead from '../components/common/SeoHead';
import Reveal from '../components/common/Reveal';
import GalleryImage from '../components/common/GalleryImage';
import LightboxModal from '../components/common/LightboxModal';
import TiltCard3D from '../components/3d/TiltCard3D';
import ContactCtaSection from '../sections/ContactCtaSection';
import { getCoverImage } from '../utils/imageUrl';

const PAINTING_SUBCATEGORIES = [
  'All Paintings',
  'Abstract',
  'Modern',
  'Traditional Indian',
  'Canvas',
  'Decorative',
  'Custom',
];

export default function PaintingsPage() {
  const [paintings, setPaintings] = useState([]);
  const [activeTab, setActiveTab] = useState('All Paintings');
  const [lightboxIdx, setLightboxIdx] = useState(-1);

  useEffect(() => {
    api
      .get('/artworks')
      .then((res) => {
        const list = (res.data?.data || []).filter((item) =>
          ['Paintings', 'Abstract Art', 'Traditional Art'].includes(item.category)
        );
        setPaintings(list);
      })
      .catch(() => {});
  }, []);

  const filtered =
    activeTab === 'All Paintings'
      ? paintings
      : paintings.filter((p) =>
          `${p.category} ${p.subcategory} ${p.title}`
            .toLowerCase()
            .includes(activeTab.toLowerCase())
        );

  const displayed = filtered.length > 0 ? filtered : paintings;

  return (
    <>
      <SeoHead
        title="Painting Art"
        description="Original abstract, modern, traditional Indian, and custom canvas paintings by Suraj Manjhi in Delhi."
        path="/paintings"
      />

      <section className="pt-36 pb-16 lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.28em] text-[#A9684D]">
              Pigment, Texture &amp; Canvas
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-6xl text-[#242321]">
              Painting Art
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#594638]">
              Original works on canvas spanning tactile impasto abstracts,
              contemporary minimalism, and traditional Indian heritage
              compositions tailored to collectors and curated interiors.
            </p>
          </Reveal>

          <div className="mt-10 flex flex-wrap gap-2.5 border-b border-[#594638]/15 pb-6">
            {PAINTING_SUBCATEGORIES.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 text-xs uppercase tracking-[0.18em] transition ${
                  activeTab === tab
                    ? 'bg-[#242321] text-[#F7F4EE]'
                    : 'border border-[#594638]/20 text-[#594638] hover:border-[#A9684D]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {displayed.map((painting, idx) => {
              const cover = getCoverImage(painting);
              return (
                <Reveal key={painting._id} delay={idx * 0.05}>
                  <article className="flex h-full flex-col justify-between border-b border-[#594638]/15 pb-8">
                    <div>
                      <TiltCard3D maxTilt={6}>
                        <button
                          type="button"
                          onClick={() => setLightboxIdx(idx)}
                          className="museum-frame p-3 block w-full overflow-hidden text-left"
                          data-cursor="artwork"
                        >
                          <GalleryImage
                            src={cover?.url}
                            alt={cover?.alt || painting.title}
                            aspectClass="aspect-[4/5]"
                          />
                        </button>
                      </TiltCard3D>

                      <div className="mt-5">
                        <p className="text-[11px] uppercase tracking-[0.2em] text-[#A9684D]">
                          {painting.subcategory || painting.category}
                          {painting.isPlaceholder ? ' · Placeholder' : ''}
                        </p>
                        <h2 className="mt-1.5 font-serif text-2xl text-[#242321]">
                          <Link
                            to={`/artwork/${painting.slug}`}
                            className="hover:text-[#A9684D]"
                          >
                            {painting.title}
                          </Link>
                        </h2>
                        <p className="mt-2.5 text-sm leading-relaxed text-[#594638]">
                          {painting.shortDescription || painting.description}
                        </p>
                      </div>
                    </div>

                    <div className="mt-6 space-y-4">
                      <dl className="grid grid-cols-2 gap-3 border-t border-[#594638]/15 pt-4 text-xs">
                        <div>
                          <dt className="uppercase tracking-[0.16em] text-[#594638]/70">
                            Medium
                          </dt>
                          <dd className="mt-0.5 text-[#242321]">
                            {painting.materials || 'Mixed Media on Canvas'}
                          </dd>
                        </div>
                        <div>
                          <dt className="uppercase tracking-[0.16em] text-[#594638]/70">
                            Dimensions
                          </dt>
                          <dd className="mt-0.5 text-[#242321]">
                            {painting.dimensions || 'Custom Sizes'}
                          </dd>
                        </div>
                        <div>
                          <dt className="uppercase tracking-[0.16em] text-[#594638]/70">
                            Orientation
                          </dt>
                          <dd className="mt-0.5 text-[#242321]">
                            {painting.orientation}
                          </dd>
                        </div>
                        <div>
                          <dt className="uppercase tracking-[0.16em] text-[#594638]/70">
                            Availability
                          </dt>
                          <dd className="mt-0.5 text-[#242321]">
                            {painting.availability}
                          </dd>
                        </div>
                      </dl>

                      <div className="flex items-center justify-between pt-1">
                        <Link
                          to={`/artwork/${painting.slug}`}
                          className="text-xs uppercase tracking-[0.2em] text-[#242321] hover:text-[#A9684D]"
                        >
                          Details
                        </Link>
                        <Link
                          to={`/contact?service=${encodeURIComponent(
                            'Custom Painting'
                          )}&artwork=${encodeURIComponent(painting.title)}`}
                          className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#A9684D] hover:text-[#242321]"
                        >
                          Custom Order Inquiry{' '}
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <ContactCtaSection
        heading="Commission an Original Painting Tailored to Your Room."
        buttonText="Request Custom Painting"
      />

      <LightboxModal
        items={displayed}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(-1)}
        onNavigate={setLightboxIdx}
      />
    </>
  );
}
