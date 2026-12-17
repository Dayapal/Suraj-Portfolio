import { Link } from 'react-router-dom';
import { ArrowRight, MapPin } from 'lucide-react';
import { useSettings } from '../context/SettingsContext';
import SeoHead from '../components/common/SeoHead';
import Reveal from '../components/common/Reveal';
import GalleryImage from '../components/common/GalleryImage';
import TiltCard3D from '../components/3d/TiltCard3D';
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
            <p className="text-xs uppercase tracking-[0.28em] text-[#C6A77B]">
              About Suraj Manjhi
            </p>
            <h1 className="mt-4 max-w-4xl font-serif text-4xl sm:text-6xl leading-[1.06] text-[#FFFFFF]">
              {settings.aboutHeadline ||
                'Every Creation Begins With an Imagination.'}
            </h1>
          </Reveal>

          <div className="mt-14 grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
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
                        'Suraj Manjhi working inside his Delhi art studio'
                      }
                      aspectClass="aspect-[4/5]"
                      eager
                    />
                  </div>
                </div>
              </TiltCard3D>
              <div className="glass-pill mt-5 inline-flex items-center gap-2.5 rounded-full px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#F4EDE2]">
                <MapPin className="h-4 w-4 text-[#C6A77B]" />
                <span>
                  Working Base: {settings.location || 'Arjangarh, Delhi, India'}
                </span>
              </div>
            </Reveal>

            <Reveal delay={0.1} className="lg:col-span-7 space-y-8">
              <div>
                <h2 className="text-xs uppercase tracking-[0.25em] text-[#C6A77B]">
                  Biography
                </h2>
                <div className="mt-4 space-y-4 text-base sm:text-lg leading-relaxed text-[#B7ADA0] whitespace-pre-line">
                  {settings.biography}
                </div>
              </div>

              {settings.artistStatement && (
                <div className="glass-surface rounded-2xl border-l-2 border-l-[#C6A77B] p-8">
                  <p className="text-xs uppercase tracking-[0.24em] text-[#C6A77B]">
                    Artist Statement
                  </p>
                  <p className="mt-3 font-editorial text-2xl italic leading-relaxed text-[#F4EDE2]">
                    “{settings.artistStatement}”
                  </p>
                </div>
              )}

              {settings.creativeJourney && (
                <div>
                  <h2 className="text-xs uppercase tracking-[0.25em] text-[#C6A77B]">
                    Creative Journey
                  </h2>
                  <p className="mt-3 text-base leading-relaxed text-[#B7ADA0] whitespace-pre-line">
                    {settings.creativeJourney}
                  </p>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-t border-white/[0.1] bg-[#25221F]/60 py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid gap-8 md:grid-cols-2">
            {pillars.map((pillar, idx) => (
              <Reveal key={pillar.label} delay={idx * 0.06}>
                <div className="glass-surface h-full rounded-2xl p-8 transition duration-300 hover:border-[#C6A77B]/40">
                  <p className="text-xs uppercase tracking-[0.24em] text-[#C6A77B]">
                    {pillar.label}
                  </p>
                  <p className="mt-4 text-base leading-relaxed text-[#F4EDE2]/90">
                    {pillar.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.2}>
            <div className="glass-surface-strong mt-14 flex flex-wrap items-center justify-between gap-6 rounded-2xl p-8">
              <div>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#FFFFFF]">
                  Studio Base — Arjangarh, New Delhi
                </h3>
                <p className="mt-1.5 text-sm text-[#B7ADA0]">
                  Available for residential, commercial, and collector
                  commissions across Delhi NCR and India.
                </p>
              </div>
              <Link
                to="/gallery"
                className="glass-cta-primary inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em]"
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
