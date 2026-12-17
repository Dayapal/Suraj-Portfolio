import { lazy, Suspense, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Box,
  Image as ImageIcon,
  MapPin,
} from 'lucide-react';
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
  const [heroShowcaseMode, setHeroShowcaseMode] = useState('photography'); // 'photography' | '3d'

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

  const heroHeadline =
    settings.heroTitle && settings.heroTitle !== 'Art That Gives Life to Spaces.'
      ? settings.heroTitle
      : 'Art Beyond Imagination.';

  const primaryShowcaseArtwork = featuredArtworks[0];
  const secondaryShowcaseArtwork = featuredArtworks[2] || featuredArtworks[1];

  return (
    <>
      <SeoHead
        path="/"
        schemaData={{
          '@context': 'https://schema.org',
          '@type': 'ArtGallery',
          name: `${settings.artistName || 'Suraj Manjhi'} Studio & Gallery`,
          description: settings.seo?.metaDescription,
          address: {
            '@type': 'PostalAddress',
            addressLocality: 'Arjangarh, New Delhi',
            addressRegion: 'Delhi',
            addressCountry: 'IN',
          },
        }}
      />

      {/* Full-Screen Cinematic Obsidian Champagne Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-[#171614] text-[#F4EDE2]">
        {/* Large atmospheric studio background artwork photography */}
        <motion.img
          initial={prefersReduced ? false : { scale: 1.08, opacity: 0.25 }}
          animate={{ scale: 1.03, opacity: 0.36 }}
          transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
          src={resolveImageUrl(
            settings.heroImage?.url || '/images/placeholders/hero-atelier.jpg',
            { width: 1920 }
          )}
          alt={
            settings.heroImage?.alt ||
            'Contemporary sculpture and textured canvas painting in sunlit atelier'
          }
          className="absolute inset-0 h-full w-full object-cover"
        />

        {/* Dark cinematic gradient & champagne ambient lighting */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#171614] via-[#171614]/88 to-[#171614]/55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#171614] via-transparent to-[#171614]/50"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-1/4 h-[28rem] w-[28rem] rounded-full bg-[#C6A77B]/[0.1] blur-3xl"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 pb-12 lg:px-10 lg:pt-32">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Editorial Copy Column */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-7"
            >
              <div className="glass-pill inline-flex flex-wrap items-center gap-2.5 rounded-full px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-[#F4EDE2]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#C6A77B]" />
                <span className="font-medium text-[#FFFFFF]">
                  {(settings.artistName || 'SURAJ MANJHI').toUpperCase()}
                </span>
                <span className="text-[#C6A77B]">·</span>
                <span className="inline-flex items-center gap-1.5 text-[#B7ADA0]">
                  <MapPin className="h-3 w-3 text-[#C6A77B]" />
                  {settings.location || 'Arjangarh, Delhi, India.'}
                </span>
              </div>

              <h1 className="mt-7 font-serif text-5xl sm:text-6xl lg:text-[4.75rem] xl:text-[5.25rem] leading-[1.01] tracking-[-0.02em] text-[#FFFFFF]">
                {heroHeadline}
              </h1>

              <p className="mt-6 max-w-xl font-editorial text-2xl sm:text-3xl italic text-[#C6A77B]">
                {settings.heroSubtitle ||
                  'Sculpture, Painting & Interior Wall Art.'}
              </p>

              <p className="mt-4 max-w-lg text-sm sm:text-base leading-relaxed text-[#B7ADA0]">
                Hand-sculpted forms, mineral-textured canvases, and bespoke
                architectural murals shaped in Arjangarh, Delhi for discerning
                collectors, residences, and luxury hospitality spaces.
              </p>

              {/* Glass CTA Surfaces */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <Link
                  to="/gallery"
                  className="glass-cta-primary inline-flex items-center gap-3 rounded-full px-8 py-4 text-xs font-medium uppercase tracking-[0.22em]"
                >
                  Explore Artwork <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="glass-cta-secondary inline-flex items-center gap-3 rounded-full px-8 py-4 text-xs uppercase tracking-[0.22em]"
                >
                  Start a Project
                </Link>
              </div>
            </motion.div>

            {/* Asymmetric Artwork Composition / Optional 3D Studio Toggle */}
            <motion.div
              initial={prefersReduced ? false : { opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                duration: 0.95,
                delay: 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="lg:col-span-5"
            >
              {/* Subtle Glass Mode Switcher */}
              <div className="mb-3 flex items-center justify-end">
                <div className="glass-pill inline-flex rounded-full p-1 text-[10px] uppercase tracking-[0.18em]">
                  <button
                    type="button"
                    onClick={() => setHeroShowcaseMode('photography')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 transition ${
                      heroShowcaseMode === 'photography'
                        ? 'bg-[#C6A77B] text-[#171614] font-medium'
                        : 'text-[#B7ADA0] hover:text-[#F4EDE2]'
                    }`}
                  >
                    <ImageIcon className="h-3 w-3" /> Gallery View
                  </button>
                  <button
                    type="button"
                    onClick={() => setHeroShowcaseMode('3d')}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 transition ${
                      heroShowcaseMode === '3d'
                        ? 'bg-[#C6A77B] text-[#171614] font-medium'
                        : 'text-[#B7ADA0] hover:text-[#F4EDE2]'
                    }`}
                  >
                    <Box className="h-3 w-3" /> 3D Study
                  </button>
                </div>
              </div>

              {heroShowcaseMode === '3d' ? (
                <Suspense
                  fallback={
                    <div className="h-[360px] sm:h-[430px] rounded-2xl border border-white/[0.16] dark-alcove animate-pulse" />
                  }
                >
                  <Sculpture3DCanvas
                    heightClass="h-[340px] sm:h-[400px] lg:h-[440px]"
                    compactControls
                  />
                </Suspense>
              ) : (
                <div className="relative pb-10 sm:pr-6">
                  {/* Primary tall artwork photograph */}
                  <TiltCard3D maxTilt={4} glare>
                    <div className="gallery-frame overflow-hidden rounded-2xl p-2">
                      <Link
                        to={
                          primaryShowcaseArtwork
                            ? `/artwork/${primaryShowcaseArtwork.slug}`
                            : '/gallery'
                        }
                        data-cursor="artwork"
                        className="block overflow-hidden rounded-xl"
                      >
                        <GalleryImage
                          src={
                            getCoverImage(primaryShowcaseArtwork)?.url ||
                            '/images/placeholders/sculpture-modern.jpg'
                          }
                          alt={
                            getCoverImage(primaryShowcaseArtwork)?.alt ||
                            'Contemporary sculpture by Suraj Manjhi'
                          }
                          aspectClass="aspect-[4/5]"
                          eager
                          imgClassName="hover:scale-[1.03]"
                        />
                      </Link>
                    </div>
                  </TiltCard3D>

                  {/* Asymmetric overlapping secondary artwork plate */}
                  <div className="hidden sm:block absolute -bottom-2 -right-2 w-44 md:w-52">
                    <div className="glass-surface-strong rounded-2xl p-2">
                      <Link
                        to={
                          secondaryShowcaseArtwork
                            ? `/artwork/${secondaryShowcaseArtwork.slug}`
                            : '/paintings'
                        }
                        className="block overflow-hidden rounded-xl"
                      >
                        <GalleryImage
                          src={
                            getCoverImage(secondaryShowcaseArtwork)?.url ||
                            '/images/placeholders/painting-abstract.jpg'
                          }
                          alt={
                            getCoverImage(secondaryShowcaseArtwork)?.alt ||
                            'Textured abstract canvas painting'
                          }
                          aspectClass="aspect-[4/3]"
                          eager
                        />
                      </Link>
                      <p className="mt-2 px-1 text-[10px] uppercase tracking-[0.2em] text-[#C6A77B] truncate">
                        {secondaryShowcaseArtwork?.category || 'Atelier Study'}
                      </p>
                    </div>
                  </div>

                  {/* Minimal bottom-left glass caption */}
                  <div className="glass-surface mt-4 sm:mt-0 sm:absolute sm:bottom-2 sm:left-4 sm:max-w-[14rem] rounded-xl px-4 py-2.5">
                    <p className="text-[10px] uppercase tracking-[0.22em] text-[#C6A77B]">
                      Featured Discipline
                    </p>
                    <p className="mt-0.5 font-serif text-sm text-[#F4EDE2] truncate">
                      {primaryShowcaseArtwork?.title ||
                        'Sculpture & Architectural Relief'}
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>

          {/* Bottom Hero Strip & Smooth Scroll Indicator */}
          <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.12] pt-6 text-[11px] uppercase tracking-[0.24em] text-[#B7ADA0]">
            <span>Sculpture · Painting · Wall Murals · 3D Wall Art</span>
            <a
              href="#artist-intro"
              className="group inline-flex items-center gap-2.5 text-[#C6A77B] transition hover:text-[#D9BB91]"
            >
              <span>Enter Gallery</span>
              <span className="glass-pill flex h-7 w-7 items-center justify-center rounded-full">
                <ArrowDown className="h-3.5 w-3.5 animate-bounce" />
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* 1. Short Artist Introduction */}
      <section id="artist-intro" className="relative py-24 lg:py-32 bg-[#171614]">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-12 lg:gap-16 lg:px-10">
          <Reveal className="lg:col-span-5">
            <TiltCard3D maxTilt={4}>
              <div className="gallery-frame rounded-2xl p-2.5 sm:p-3">
                <div className="overflow-hidden rounded-xl">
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
              </div>
            </TiltCard3D>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-7 space-y-6">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C6A77B]">
              The Artist · Arjangarh, Delhi
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl leading-[1.1] text-[#FFFFFF]">
              {settings.aboutHeadline ||
                'Every Creation Begins With an Imagination.'}
            </h2>
            <p className="text-base sm:text-lg leading-relaxed text-[#B7ADA0]">
              {settings.shortIntro}
            </p>
            {settings.artistStatement && (
              <blockquote className="glass-surface rounded-2xl border-l-2 border-l-[#C6A77B] p-6 sm:p-7 font-editorial text-xl italic leading-relaxed text-[#F4EDE2]">
                “{settings.artistStatement}”
              </blockquote>
            )}
            <div className="pt-2">
              <Link
                to="/about"
                className="inline-flex items-center gap-3 border-b border-[#C6A77B]/60 pb-1.5 text-xs uppercase tracking-[0.22em] text-[#F4EDE2] transition hover:border-[#D9BB91] hover:text-[#D9BB91]"
              >
                Read the Artist&apos;s Story <ArrowRight className="h-3.5 w-3.5 text-[#C6A77B]" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Featured Artwork Gallery */}
      <section className="relative border-y border-white/[0.1] bg-[#25221F]/70 py-24 lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-1/4 h-72 w-72 rounded-full bg-[#C6A77B]/[0.06] blur-3xl"
        />
        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-[#C6A77B]">
                  Curated Exhibition
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#FFFFFF]">
                  Featured Artwork Gallery
                </h2>
              </div>
              <Link
                to="/gallery"
                className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.22em] text-[#F4EDE2] transition hover:border-[#C6A77B] hover:text-[#D9BB91]"
              >
                View Full Gallery <ArrowRight className="h-4 w-4 text-[#C6A77B]" />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3 lg:gap-12">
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
      <section className="relative bg-[#171614] py-24 lg:py-32 text-[#F4EDE2]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5 space-y-6">
              <p className="text-xs uppercase tracking-[0.28em] text-[#C6A77B]">
                3D Wall Art &amp; Spatial Murals
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl leading-[1.1] text-[#FFFFFF]">
                Transform Bare Architecture Into Living Art
              </h2>
              <p className="text-base leading-relaxed text-[#B7ADA0]">
                Drag across the studio comparison to witness how sculpted 3D
                plaster relief and warm mineral pigments elevate a blank living
                room wall into an architectural focal centerpiece.
              </p>
              <div className="pt-2">
                <Link
                  to="/interior-wall-art"
                  className="glass-cta-primary inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em]"
                >
                  Explore Interior Wall Art <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7">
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
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. Art Categories */}
      <section className="border-t border-white/[0.1] bg-[#25221F]/40 py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs uppercase tracking-[0.28em] text-[#C6A77B]">
                Disciplines &amp; Mediums
              </p>
              <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#FFFFFF]">
                Twelve Expressions of Form, Surface &amp; Space
              </h2>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-x-8 gap-y-2 sm:grid-cols-2 lg:grid-cols-3">
            {PRIMARY_CATEGORIES.map((cat, idx) => (
              <Reveal key={cat.name} delay={idx * 0.025}>
                <Link
                  to={cat.link}
                  className="group flex items-center justify-between border-b border-white/[0.12] py-5 transition-colors duration-300 hover:border-[#C6A77B]"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs tracking-[0.18em] text-[#C6A77B]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span className="font-serif text-xl text-[#F4EDE2] transition-colors group-hover:text-[#D9BB91]">
                      {cat.name}
                    </span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#B7ADA0] transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C6A77B]" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Selected Projects */}
      <section className="border-t border-white/[0.1] bg-[#25221F]/80 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-[#C6A77B]">
                  Spatial Case Studies
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#FFFFFF]">
                  Selected Architectural Projects
                </h2>
              </div>
              <Link
                to="/projects"
                className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.22em] text-[#F4EDE2] transition hover:border-[#C6A77B] hover:text-[#D9BB91]"
              >
                All Case Studies <ArrowRight className="h-4 w-4 text-[#C6A77B]" />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-12 lg:grid-cols-3">
            {projects.map((project, idx) => {
              const cover = getCoverImage(project);
              return (
                <Reveal key={project._id} delay={idx * 0.08}>
                  <article className="group">
                    <TiltCard3D maxTilt={4}>
                      <div className="gallery-frame rounded-2xl p-2.5 transition-colors duration-300 group-hover:border-[#C6A77B]/45">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="block overflow-hidden rounded-xl"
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
                      <p className="text-[11px] uppercase tracking-[0.22em] text-[#C6A77B]">
                        {project.category}
                        {project.roomOrSpaceType
                          ? ` · ${project.roomOrSpaceType}`
                          : ''}
                      </p>
                      <h3 className="mt-2 font-serif text-2xl text-[#F4EDE2]">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="transition hover:text-[#D9BB91]"
                        >
                          {project.title}
                        </Link>
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#B7ADA0] line-clamp-2">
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
      <section className="relative overflow-hidden bg-[#171614] py-24 lg:py-32">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C6A77B]/[0.07] blur-3xl"
        />
        <div className="relative z-10 mx-auto max-w-5xl px-6 text-center lg:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.28em] text-[#C6A77B]">
              Artistic Philosophy
            </p>
            <blockquote className="mt-6 font-serif text-2xl sm:text-4xl lg:text-5xl leading-[1.24] text-[#F4EDE2]">
              “{settings.artisticPhilosophy}”
            </blockquote>
            <div className="mx-auto mt-8 h-px w-24 bg-gradient-to-r from-transparent via-[#C6A77B] to-transparent" />
            <p className="mt-5 text-xs uppercase tracking-[0.24em] text-[#B7ADA0]">
              — {settings.artistName || 'Suraj Manjhi'},{' '}
              {settings.location || 'Arjangarh, Delhi, India'}
            </p>
          </Reveal>
        </div>
      </section>

      {/* 7. Custom Artwork Services */}
      <section className="border-t border-white/[0.1] bg-[#25221F]/55 py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-12">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-[#C6A77B]">
                  Bespoke Services
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#FFFFFF]">
                  Crafted Around Your Architecture
                </h2>
              </div>
              <Link
                to="/services"
                className="glass-pill inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.22em] text-[#F4EDE2] transition hover:border-[#C6A77B] hover:text-[#D9BB91]"
              >
                Explore All Services <ArrowRight className="h-4 w-4 text-[#C6A77B]" />
              </Link>
            </div>
          </Reveal>

          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => (
              <Reveal key={service._id} delay={idx * 0.05}>
                <div className="group flex h-full flex-col justify-between border-b border-white/[0.12] pb-8">
                  <div>
                    <TiltCard3D maxTilt={4}>
                      <div className="gallery-frame rounded-2xl p-2 transition-colors duration-300 group-hover:border-[#C6A77B]/45">
                        <div className="overflow-hidden rounded-xl">
                          <GalleryImage
                            src={service.image?.url}
                            alt={service.image?.alt || service.title}
                            aspectClass="aspect-[16/10]"
                            imgClassName="group-hover:scale-[1.03]"
                          />
                        </div>
                      </div>
                    </TiltCard3D>
                    <h3 className="mt-5 font-serif text-2xl text-[#F4EDE2]">
                      {service.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#B7ADA0]">
                      {service.shortDescription}
                    </p>
                  </div>
                  <Link
                    to={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="mt-5 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#C6A77B] transition hover:text-[#D9BB91]"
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

      {/* 9. Testimonials */}
      {testimonials.length > 0 && (
        <section className="bg-[#171614] py-24 lg:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <Reveal>
              <div className="max-w-2xl">
                <p className="text-xs uppercase tracking-[0.28em] text-[#C6A77B]">
                  Collector &amp; Partner Notes
                </p>
                <h2 className="mt-3 font-serif text-3xl sm:text-5xl text-[#FFFFFF]">
                  Words From Collaborators
                </h2>
              </div>
            </Reveal>

            <div className="mt-12 grid gap-8 lg:grid-cols-3">
              {testimonials.map((item, idx) => (
                <Reveal key={item._id} delay={idx * 0.06}>
                  <figure className="glass-surface flex h-full flex-col justify-between rounded-2xl border-l-2 border-l-[#C6A77B] p-7">
                    <blockquote className="font-editorial text-xl leading-relaxed text-[#F4EDE2]">
                      “{item.quote}”
                    </blockquote>
                    <figcaption className="mt-6 border-t border-white/[0.1] pt-4">
                      <p className="text-sm font-medium text-[#FFFFFF]">
                        {item.authorLabel}
                      </p>
                      <p className="mt-0.5 text-xs text-[#B7ADA0]">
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
