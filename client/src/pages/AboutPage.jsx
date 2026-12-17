import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import SeoHead from '../components/common/SeoHead';
import Reveal from '../components/common/Reveal';
import GalleryImage from '../components/common/GalleryImage';
import ArtisticProcessSection from '../sections/ArtisticProcessSection';
import ContactCtaSection from '../sections/ContactCtaSection';

export default function AboutPage() {
  const { settings } = useSettings();

  const pillars = [
    { label: 'Artistic Philosophy', text: settings.artisticPhilosophy },
    { label: 'Creative Inspiration', text: settings.creativeInspiration },
    { label: 'Artistic Approach', text: settings.artisticApproach },
    { label: 'Materials & Techniques', text: settings.materialsAndTechniques },
  ].filter((p) => p.text);

  return (
    <>
      <SeoHead
        title="About the Artist"
        description="Learn about Suraj Manjhi, contemporary Indian sculptor, painter, and interior wall artist based in Arjangarh, Delhi."
        path="/about"
      />

      <section className="pt-36 pb-20 lg:pt-44 lg:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.28em] text-[#A9684D]">
              About Suraj Manjhi
            </p>
            <h1 className="mt-4 max-w-4xl font-serif text-4xl sm:text-6xl leading-[1.08] text-[#242321]">
              {settings.aboutHeadline ||
                'Every Creation Begins With an Imagination.'}
            </h1>
          </Reveal>

          <div className="mt-14 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <GalleryImage
                src={
                  settings.profileImage?.url ||
                  '/images/placeholders/artist-studio.jpg'
                }
                alt={
                  settings.profileImage?.alt ||
                  'Suraj Manjhi working inside his Delhi art studio'
                }
                aspectClass="aspect-[4/5]"
                eager
              />
              <div className="mt-5 flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#594638]">
                <MapPin className="h-4 w-4 text-[#A9684D]" />
                <span>
                  Working Base: {settings.location || 'Arjangarh, Delhi, India'}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="text-xs uppercase tracking-[0.25em] text-[#A9684D]">
                  Biography
                </h2>
                <div className="mt-4 space-y-4 text-base sm:text-lg leading-relaxed text-[#242321]/90 whitespace-pre-line">
                  {settings.biography}
                </div>
              </div>

              <div className="border-l-2 border-[#A9684D] bg-[#EAE2D5]/50 p-8">
                <p className="text-xs uppercase tracking-[0.24em] text-[#A9684D]">
                  Artist Statement
                </p>
                <p className="mt-3 font-editorial text-2xl leading-relaxed text-[#242321]">
                  “{settings.artistStatement}”
                </p>
              </div>

              {settings.creativeJourney && (
                <div>
                  <h2 className="text-xs uppercase tracking-[0.25em] text-[#A9684D]">
                    Creative Journey
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#594638] whitespace-pre-line">
                    {settings.creativeJourney}
                  </p>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="bg-white/65 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-12 md:grid-cols-2">
            {pillars.map((pillar, idx) => (
              <Reveal key={pillar.label} delay={idx * 0.06}>
                <div className="border-t border-[#594638]/20 pt-6">
                  <p className="text-xs uppercase tracking-[0.24em] text-[#A9684D]">
                    {pillar.label}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-[#242321]/85">
                    {pillar.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-[#594638]/15 pt-10">
              <div>
                <h3 className="font-serif text-2xl text-[#242321]">
                  Studio Base — Arjangarh, New Delhi
                </h3>
                <p className="mt-1 text-sm text-[#594638]">
                  Available for residential, commercial, and collector
                  commissions across Delhi NCR and India.
                </p>
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-3 border border-[#242321] px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#242321] transition hover:bg-[#242321] hover:text-[#F7F4EE]"
              >
                Explore Works <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      <ArtisticProcessSection compact />
      <ContactCtaSection />
    </>
  );
}
