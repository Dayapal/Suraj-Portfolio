import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { api } from '../services/api';
import SeoHead from '../components/common/SeoHead';
import Reveal from '../components/common/Reveal';
import GalleryImage from '../components/common/GalleryImage';
import BeforeAfterSlider from '../components/common/BeforeAfterSlider';
import TiltCard3D from '../components/3d/TiltCard3D';
import ContactCtaSection from '../sections/ContactCtaSection';

const WALL_CATEGORIES = [
  'Residential Wall Art',
  'Living Room Wall Art',
  'Bedroom Wall Art',
  'Office Wall Art',
  'Restaurant & Cafe Wall Art',
  'Hotel Wall Art',
  'Commercial Murals',
  '3D Wall Designs',
  'Decorative Wall Paintings',
];

export default function InteriorWallArtPage() {
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    api
      .get('/projects')
      .then((res) => setProjects(res.data?.data || []))
      .catch(() => {});
  }, []);

  const beforeAfterProject = projects.find(
    (p) => p.beforeImage?.url && p.afterImage?.url
  );

  return (
    <>
      <SeoHead
        title="Interior Wall Art & Murals"
        description="Bespoke residential and commercial wall murals, 3D plaster wall designs, and hand-painted interior wall art in Delhi by Suraj Manjhi."
        path="/interior-wall-art"
      />

      <section className="pt-36 pb-16 lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.28em] text-[#C6A77B]">
              Architectural Surface Design
            </p>
            <h1 className="mt-4 max-w-4xl font-serif text-4xl sm:text-6xl leading-[1.08] text-[#FFFFFF]">
              Interior Wall Art &amp; Murals
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#B7ADA0]">
              Site-specific hand-painted murals, breathable lime-wash textures,
              and sculpted 3D wall reliefs conceived for residences, hotels,
              restaurants, cafés, and executive spaces.
            </p>
          </Reveal>

          <div className="mt-10 flex flex-wrap gap-2.5">
            {WALL_CATEGORIES.map((cat) => (
              <span
                key={cat}
                className="glass-pill rounded-full px-4 py-2 text-xs uppercase tracking-[0.16em] text-[#F4EDE2]/90"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Before & After Comparison */}
      <section className="border-y border-white/[0.1] bg-[#25221F]/65 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <div className="glass-surface-strong rounded-2xl p-3">
                  <BeforeAfterSlider
                    beforeImage={
                      beforeAfterProject?.beforeImage || {
                        url: '/images/placeholders/wall-before.jpg',
                        alt: 'Plain bare living room wall before artwork',
                      }
                    }
                    afterImage={
                      beforeAfterProject?.afterImage || {
                        url: '/images/placeholders/wall-after.jpg',
                        alt: 'Living room wall after 3D sculptural relief mural',
                      }
                    }
                  />
                </div>
              </div>
              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs uppercase tracking-[0.25em] text-[#C6A77B]">
                  Before &amp; After Transformation · Studio Study
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#FFFFFF]">
                  From Bare Plaster to Living Texture
                </h2>
                <p className="text-base leading-relaxed text-[#B7ADA0]">
                  A blank feature wall holds quiet architectural potential. By
                  sculpting organic relief directly onto the wall plane and
                  finishing with mineral pigment washes, daylight turns the
                  surface into an evolving artwork.
                </p>
                <ul className="glass-surface space-y-2.5 rounded-2xl p-5 text-sm text-[#F4EDE2]/90">
                  <li>
                    <span className="text-[#C6A77B] mr-2">•</span>
                    Room Type: Living Room &amp; Feature Wall
                  </li>
                  <li>
                    <span className="text-[#C6A77B] mr-2">•</span>
                    Techniques: Hand-carved sculptural plaster &amp; mineral
                    pigment washes
                  </li>
                  <li>
                    <span className="text-[#C6A77B] mr-2">•</span>
                    Custom Options: Scale, relief depth, and interior palette
                    matching
                  </li>
                </ul>
                <Link
                  to="/contact?service=Interior+Wall+Painting"
                  className="glass-cta-primary inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em]"
                >
                  Discuss Your Wall Art Project{' '}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Large Interior Showcase */}
      <section className="py-20 lg:py-28">
        <div className="mx-auto max-w-7xl space-y-20 px-6 lg:px-10">
          {[
            {
              title: 'Residential Living & Bedroom Murals',
              roomType: 'Living Rooms, Bedrooms & Stairwells',
              technique: 'Breathable Lime Plaster & Hand-Painted Botanicals',
              image: '/images/placeholders/mural-living.jpg',
              description:
                'Calm, custom-scaled wall murals crafted to harmonize with natural stone, linen, and timber—bringing quiet artistic depth without visual clutter.',
            },
            {
              title: 'Commercial, Hotel & Restaurant Wall Installations',
              roomType: 'Hotel Lobbies, Cafés, Restaurants & Offices',
              technique: 'Sculpted 3D Relief & Commercial Matte Sealers',
              image: '/images/placeholders/mural-commercial.jpg',
              description:
                'Monumental tactile surfaces and curated murals built for high-traffic hospitality and workplace environments where lighting and atmosphere matter.',
            },
          ].map((showcase, idx) => (
            <Reveal key={showcase.title}>
              <div className="grid items-center gap-12 lg:grid-cols-12">
                <TiltCard3D
                  maxTilt={4}
                  className={`lg:col-span-7 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <div className="gallery-frame rounded-2xl p-2.5">
                    <div className="overflow-hidden rounded-xl">
                      <GalleryImage
                        src={showcase.image}
                        alt={showcase.title}
                        aspectClass="aspect-[16/10]"
                      />
                    </div>
                  </div>
                </TiltCard3D>
                <div className="lg:col-span-5 space-y-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-[#C6A77B]">
                    {showcase.roomType}
                  </p>
                  <h2 className="font-serif text-3xl text-[#FFFFFF]">
                    {showcase.title}
                  </h2>
                  <p className="text-base leading-relaxed text-[#B7ADA0]">
                    {showcase.description}
                  </p>
                  <p className="glass-pill inline-block rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.16em] text-[#F4EDE2]/85">
                    Technique: {showcase.technique}
                  </p>
                  <div>
                    <Link
                      to="/projects"
                      className="inline-flex items-center gap-2 pt-2 text-xs uppercase tracking-[0.2em] text-[#C6A77B] transition hover:text-[#D9BB91]"
                    >
                      Explore Project Case Studies{' '}
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <ContactCtaSection
        eyebrow="Interior Wall Art & Murals"
        heading="Transform Your Walls Into Works of Art."
        buttonText="Discuss Your Wall Art Project"
        to="/contact?service=Interior+Wall+Painting"
      />
    </>
  );
}
