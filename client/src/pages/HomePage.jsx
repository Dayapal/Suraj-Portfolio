import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowDown, ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';
import { api } from '../services/api';
import { useSettings } from '../context/SettingsContext';
import SeoHead from '../components/common/SeoHead';
import Reveal from '../components/common/Reveal';
import GalleryImage from '../components/common/GalleryImage';
import ArtworkCard from '../components/gallery/ArtworkCard';
import LightboxModal from '../components/common/LightboxModal';
import BeforeAfterSlider from '../components/common/BeforeAfterSlider';
import TiltCard3D from '../components/3d/TiltCard3D';
import ArtisticProcessSection from '../sections/ArtisticProcessSection';
import ContactCtaSection from '../sections/ContactCtaSection';
import { getCoverImage, resolveImageUrl } from '../utils/imageUrl';

const Sculpture3DCanvas = lazy(() =>
  import('../components/3d/Sculpture3DCanvas')
);

const PRIMARY_CATEGORIES = [
  { name: 'Sculpture Art', link: '/sculptures' },
  { name: 'Painting Art', link: '/paintings' },
  { name: 'Interior Wall Art', link: '/interior-wall-art' },
  { name: 'Wall Murals', link: '/gallery?category=Wall+Murals' },
  { name: 'Modern Abstract Art', link: '/gallery?category=Abstract+Art' },
  { name: 'Traditional Indian Art', link: '/gallery?category=Traditional+Art' },
  { name: 'Custom Canvas Painting', link: '/paintings' },
  { name: 'Decorative Art', link: '/sculptures' },
  { name: '3D Wall Art', link: '/interior-wall-art' },
  {
    name: 'Customized Artistic Projects',
    link: '/gallery?category=Custom+Projects',
  },
  { name: 'Residential Interior Art', link: '/projects' },
  { name: 'Commercial Interior Art', link: '/projects' },
];

export default function HomePage() {
  const { settings } = useSettings();
  const prefersReduced = useReducedMotion();
  const [featuredArtworks, setFeaturedArtworks] = useState([]);
  const [projects, setProjects] = useState([]);
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [lightboxIdx, setLightboxIdx] = useState(-1);

  useEffect(() => {
    let active = true;
    Promise.all([
      api.get('/artworks?featured=true&limit=6'),
      api.get('/projects?featured=true&limit=3'),
      api.get('/services'),
      api.get('/testimonials'),
    ])
      .then(([artRes, projRes, servRes, testRes]) => {
        if (!active) return;
        setFeaturedArtworks(artRes.data?.data || []);
        setProjects(projRes.data?.data || []);
        setServices((servRes.data?.data || []).slice(0, 6));
        setTestimonials(testRes.data?.data || []);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  const beforeAfterProject = projects.find(
    (p) => p.beforeImage?.url && p.afterImage?.url
  );

  return (
    <>
      <SeoHead
        path="/"
        schemaData={{
          '@context': 'https://schema.org',
          '@type': 'ArtGallery',
          name: `${settings.artistName} Studio & Gallery`,
          description: settings.seo?.metaDescription,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Arjangarh, New Delhi',
            addressRegion: 'Delhi',
            addressCountry: 'IN',
          },
        }}
      />

      {/* Full-Screen 3D Luxury Gallery Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-[#1C1B19] text-[#F7F4EE]">
        {/* Architectural studio background photo at atmospheric depth */}
        <img
          src={resolveImageUrl(
            settings.heroImage?.url || '/images/placeholders/hero-atelier.jpg',
            { width: 1920 }
          )}
          alt={
            settings.heroImage?.alt ||
            'Contemporary sculpture and textured canvas painting in sunlit atelier'
          }
          className="absolute inset-0 h-full w-full object-cover opacity-40 scale-105"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#1C1B19] via-[#1C1B19]/85 to-[#1C1B19]/65"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-96 w-96 rounded-full bg-[#A9684D]/15 blur-3xl"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 pb-14 lg:px-10 lg:pt-32">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Editorial Copy Column */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 26 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2.5 border border-[#C79367]/35 bg-white/5 px-4 py-1.5 text-[11px] uppercase tracking-[0.28em] text-[#E6C7A8] backdrop-blur-sm">
                <Sparkles className="h-3 w-3 text-[#C79367]" />
                <span>
                  {settings.artistName || 'SURAJ MANJHI'} ·{' '}
                  {settings.location || 'Arjangarh, Delhi, India'}
                </span>
              </div>

              <h1 className="mt-6 font-serif text-4xl sm:text-6xl lg:text-[4.35rem] leading-[1.04] text-white">
                {settings.heroTitle || 'Art That Gives Life to Spaces.'}
              </h1>

              <p className="mt-5 max-w-xl font-editorial text-xl sm:text-2xl text-[#EAE2D5]/90">
                {settings.heroSubtitle ||
                  'Sculpture, Painting & Interior Wall Art.'}
              </p>

              <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#EAE2D5]/70">
                Hand-sculpted forms, textured canvas works, and site-specific
                architectural murals tailored for private residences, collectors,
                interior designers, and luxury hospitality spaces.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-3 bg-[#A9684D] px-8 py-4 text-xs uppercase tracking-[0.22em] text-white shadow-[0_14px_35px_-10px_rgba(169,104,77,0.65)] transition hover:bg-[#C79367]"
                >
                  Explore My Work <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-3 border border-[#EAE2D5]/40 bg-white/5 px-8 py-4 text-xs uppercase tracking-[0.22em] text-[#F7F4EE] backdrop-blur-sm transition hover:border-[#F7F4EE] hover:bg-[#F7F4EE] hover:text-[#1C1B19]"
                >
                  Let&apos;s Create Together
                </Link>
              </div>
            </motion.div>

            {/* Interactive 3D Sculpture Atelier Frame */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 1,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="lg:col-span-5"
            >
              <Suspense
                fallback={
                  <div className="h-[380px] sm:h-[460px] lg:h-[520px] border border-[#C79367]/25 dark-alcove animate-pulse" />
                }
              >
                <Sculpture3DCanvas
                  heightClass="h-[340px] sm:h-[420px] lg:h-[460px]"
                  compactControls
                />
              </Suspense>
            </motion.div>
          </div>

          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6 text-[11px] uppercase tracking-[0.22em] text-[#EAE2D5]/65">
            <span>Sculpture · Painting · Wall Murals · 3D Wall Art</span>
            <a
              href="#artist-intro"
              className="inline-flex items-center gap-2 text-[#C79367] hover:text-white"
            >
              Enter Gallery <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
            </a>
          </div>
        </div>
      </section>

      {/* 1. Short Artist Introduction */}
      <section id="artist-intro" className="py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <Reveal className="lg:col-span-5">
            <TiltCard3D maxTilt={5}>
              <div className="museum-frame p-3 sm:p-4">
                <GalleryImage
                  src={
                    settings.profileImage?.url ||
                    '/images/placeholders/artist-studio.jpg'
                  }
                  alt={
                    settings.profileImage?.alt ||
                    'Suraj Manjhi in his Delhi studio'
                  }
                  aspectClass="aspect-[4/5]"
                />
              </div>
            </TiltCard3D>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-7 space-y-6">
            <p className="text-xs uppercase tracking-[0.28em] text-[#A9684D]">
              The Artist · Arjangarh, Delhi
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl leading-[1.12] text-[#242321]">
              {settings.aboutHeadline ||
                'Every Creation Begins With an Imagination.'}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#594638]">
              {settings.shortIntro}
            </p>
            <blockquote className="border-l-2 border-[#C79367] pl-6 font-editorial text-xl italic leading-relaxed text-[#594638]/95">
              “{settings.artistStatement}”
            </blockquote>
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-3 border-b border-[#242321] pb-1.5 text-xs uppercase tracking-[0.22em] text-[#242321] transition hover:border-[#A9684D] hover:text-[#A9684D]"
              >
                Read the Artist&apos;s Story <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Featured Artwork Gallery (3D Museum-Matted Cards) */}
      <section className="bg-white/75 py-24 lg:py-32 border-y border-[#594638]/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-[#A9684D]">
                  Curated Exhibition
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#242321]">
                  Featured Artwork Gallery
                </h2>
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#242321] hover:text-[#A9684D]"
              >
                View Full Gallery <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {featuredArtworks.map((artwork, index) => (
              <Reveal key={artwork._id} delay={index * 0.05}>
                <ArtworkCard
                  artwork={artwork}
                  aspectClass={index % 3 === 1 ? 'aspect-[4/4]' : 'aspect-[4/5]'}
                  onOpenLightbox={() => setLightboxIdx(index)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Spatial Wall Transformation Showcase (Interactive Before & After) */}
      <section className="bg-[#1C1B19] py-24 lg:py-32 text-[#F7F4EE]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5 space-y-6">
              <p className="text-xs uppercase tracking-[0.28em] text-[#C79367]">
                3D Wall Art &amp; Spatial Murals
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl leading-[1.1] text-white">
                Transform Bare Architecture Into Living Art
              </h2>
              <p className="text-base leading-relaxed text-[#EAE2D5]/80">
                Drag across the studio comparison to witness how sculpted 3D
                plaster relief and warm mineral terracotta pigments elevate a
                blank living room wall into an architectural focal centerpiece.
              </p>
              <div className="pt-2">
                <Link
                  to="/interior-wall-art"
                  className="inline-flex items-center gap-3 bg-[#A9684D] px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-white transition hover:bg-[#C79367]"
                >
                  Explore Interior Wall Art <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
              <div className="border border-[#C79367]/30 p-3 bg-[#242321] shadow-[0_32px_70px_-20px_rgba(0,0,0,0.6)]">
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
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Art Categories */}
      <section className="py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.28em] text-[#A9684D]">
                Disciplines &amp; Mediums
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#242321]">
                Twelve Expressions of Form, Surface &amp; Space
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-x-8 gap-y-4 sm:grid-cols-2 lg:grid-cols-3">
            {PRIMARY_CATEGORIES.map((cat, idx) => (
              <Reveal key={cat.name} delay={idx * 0.025}>
                <Link
                  to={cat.link}
                  className="group flex items-center justify-between border-b border-[#594638]/20 py-5 transition hover:border-[#A9684D]"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs tracking-[0.18em] text-[#A9684D]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-serif text-xl text-[#242321] transition group-hover:text-[#A9684D]">
                      {cat.name}
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#594638]/60 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#A9684D]" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Selected Projects */}
      <section className="bg-[#EAE2D5]/55 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-[#A9684D]">
                  Spatial Case Studies
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#242321]">
                  Selected Architectural Projects
                </h2>
              </div>
              <Link
                to="/projects"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#242321] hover:text-[#A9684D]"
              >
                All Case Studies <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-12 lg:grid-cols-3">
            {projects.map((project, idx) => {
              const cover = getCoverImage(project);
              return (
                <Reveal key={project._id} delay={idx * 0.08}>
                  <article className="group">
                    <TiltCard3D maxTilt={5}>
                      <div className="museum-frame p-3">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="block overflow-hidden"
                          data-cursor="artwork"
                        >
                          <GalleryImage
                            src={cover?.url}
                            alt={cover?.alt || project.title}
                            aspectClass="aspect-[5/4]"
                            imgClassName="group-hover:scale-[1.04]"
                          />
                        </Link>
                      </div>
                    </TiltCard3D>
                    <div className="mt-5 px-1">
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[#A9684D]">
                        {project.category}
                        {project.roomOrSpaceType
                          ? ` · ${project.roomOrSpaceType}`
                          : ''}
                      </p>
                      <h3 className="mt-2 font-serif text-2xl text-[#242321]">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="hover:text-[#A9684D]"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#594638] line-clamp-2">
                        {project.description}
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Artistic Philosophy */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-5xl px-6 text-center lg:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.28em] text-[#A9684D]">
              Artistic Philosophy
            </p>
            <blockquote className="mt-6 font-serif text-2xl sm:text-4xl lg:text-5xl leading-[1.25] text-[#242321]">
              “{settings.artisticPhilosophy}”
            </blockquote>
            <div className="mx-auto mt-8 h-px w-20 bg-[#C79367]" />
            <p className="mt-5 text-xs uppercase tracking-[0.24em] text-[#594638]">
              — {settings.artistName}, {settings.location}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 7. Custom Artwork Services */}
      <section className="bg-white/75 py-24 lg:py-32 border-t border-[#594638]/10">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-[#A9684D]">
                  Bespoke Services
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#242321]">
                  Crafted Around Your Architecture
                </h2>
              </div>
              <Link
                to="/services"
                className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#242321] hover:text-[#A9684D]"
              >
                Explore All 10 Services <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => (
              <Reveal key={service._id} delay={idx * 0.05}>
                <div className="group flex h-full flex-col justify-between border-b border-[#594638]/15 pb-8">
                  <div>
                    <TiltCard3D maxTilt={4}>
                      <div className="museum-frame p-2.5">
                        <GalleryImage
                          src={service.image?.url}
                          alt={service.image?.alt || service.title}
                          aspectClass="aspect-[16/10]"
                          imgClassName="group-hover:scale-[1.03]"
                        />
                      </div>
                    </TiltCard3D>
                    <h3 className="mt-5 font-serif text-2xl text-[#242321]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#594638]">
                      {service.shortDescription}
                    </p>
                  </div>
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#A9684D] hover:text-[#242321]"
                  >
                    Request Quotation <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Work Process */}
      <ArtisticProcessSection />

      {/* 9. Testimonials (Honest / Placeholder-aware) */}
      {testimonials.length > 0 && (
        <section className="py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.28em] text-[#A9684D]">
                  Collector &amp; Partner Notes
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#242321]">
                  Words From Collaborators
                </h2>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-10 lg:grid-cols-3">
              {testimonials.map((item, idx) => (
                <Reveal key={item._id} delay={idx * 0.06}>
                  <figure className="flex h-full flex-col justify-between border-l-2 border-[#C79367]/60 bg-white/60 p-6">
                    <blockquote className="font-editorial text-xl leading-relaxed text-[#242321]">
                      “{item.quote}”
                    </blockquote>
                    <figcaption className="mt-6">
                      <p className="text-sm font-medium text-[#242321]">
                        {item.authorLabel}
                      </p>
                      <p className="mt-0.5 text-xs text-[#594638]">
                        {[item.projectContext, item.location]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 10. Contact CTA */}
      <ContactCtaSection />

      <LightboxModal
        items={featuredArtworks}
        currentIndex={lightboxIdx}
        onClose={() => setLightboxIdx(-1)}
        onNavigate={setLightboxIdx}
      />
    </>
  );
}
