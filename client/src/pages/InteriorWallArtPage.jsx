import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { api } from '../services/api';
import SeoHead from '../components/common/SeoHead';
import Reveal from '../components/common/Reveal';
import GalleryImage from '../components/common/GalleryImage';
import BeforeAfterSlider from '../components/common/BeforeAfterSlider';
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
            <p className="text-xs uppercase tracking-[0.28em] text-[#A9684D]">
              Architectural Surface Design
            </p>
            <h1 className="mt-4 max-w-4xl font-serif text-4xl sm:text-6xl leading-[1.08] text-[#242321]">
              Interior Wall Art &amp; Murals
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#594638]">
              Site-specific hand-painted murals, breathable lime-wash textures,
              and sculpted 3D wall reliefs conceived for residences, hotels,
              restaurants, cafés, and executive spaces.
            </p>
          </Reveal>

          <div className="mt-10 flex flex-wrap gap-2.5">
            {WALL_CATEGORIES.map((cat) => (
              <span
                key={cat}
                className="border border-[#594638]/20 bg-white/60 px-3.5 py-2 text-xs uppercase tracking-[0.16em] text-[#594638]"
              >
                {cat}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Before & After Comparison */}
      <section className="bg-white/70 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="grid items-center gap-12 lg:grid-cols-12">
              <div className="lg:col-span-7">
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
              <div className="lg:col-span-5 space-y-5">
                <p className="text-xs uppercase tracking-[0.25em] text-[#A9684D]">
                  Before &amp; After Transformation · Illustrative Study
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl text-[#242321]">
                  From Bare Plaster to Living Texture
                </h2>
                <p className="text-base leading-relaxed text-[#594638]">
                  A blank feature wall holds quiet architectural potential. By
                  sculpting organic relief directly onto the wall plane and
                  finishing with mineral terracotta washes, daylight turns the
                  surface into an evolving artwork.
                </p>
                <ul className="space-y-2 text-sm text-[#594638]">
                  <li>• Room Type: Living Room &amp; Feature Wall</li>
                  <li>
                    • Techniques: Hand-carved sculptural plaster &amp; mineral
                    pigment washes
                  </li>
                  <li>
                    • Custom Options: Scale, relief depth, and interior palette
                    matching
                  </li>
                </ul>
                <Link
                  to="/contact?service=Interior+Wall+Painting"
                  className="inline-flex items-center gap-3 bg-[#242321] px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-[#A9684D]"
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
                <div
                  className={`lg:col-span-7 ${
                    idx % 2 === 1 ? 'lg:order-2' : ''
                  }`}
                >
                  <GalleryImage
                    src={showcase.image}
                    alt={showcase.title}
                    aspectClass="aspect-[16/10]"
                  />
                </div>
                <div className="lg:col-span-5 space-y-4">
                  <p className="text-xs uppercase tracking-[0.24em] text-[#A9684D]">
                    {showcase.roomType}
                  </p>
                  <h2 className="font-serif text-3xl text-[#242321]">
                    {showcase.title}
                  </h2>
                  <p className="text-base leading-relaxed text-[#594638]">
                    {showcase.description}
                  </p>
                  <p className="text-xs uppercase tracking-[0.18em] text-[#594638]/80">
                    Technique: {showcase.technique}
                  </p>
                  <Link
                    to="/projects"
                    className="inline-flex items-center gap-2 pt-2 text-xs uppercase tracking-[0.2em] text-[#A9684D] hover:text-[#242321]"
                  >
                    Explore Project Case Studies{' '}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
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
