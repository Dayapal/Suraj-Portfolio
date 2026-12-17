import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../components/common/Reveal';

export default function ContactCtaSection({
  eyebrow = 'Private & Commercial Commissions',
  heading = "Let's Create Something Meaningful for Your Space.",
  body = 'Collaborate with Suraj Manjhi for custom sculptures, bespoke canvas paintings, residential murals, and architectural wall installations.',
  buttonText = 'Start a Project',
  to = '/contact',
}) {
  return (
    <section className="relative overflow-hidden bg-[#171614] py-24 lg:py-28 text-[#F4EDE2]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C6A77B]/45 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#C6A77B]/[0.09] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-6 lg:px-10">
        <Reveal>
          <div className="glass-surface-strong rounded-3xl px-6 py-14 text-center sm:px-12 lg:py-16">
            <p className="text-xs uppercase tracking-[0.28em] text-[#C6A77B]">
              {eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-3xl sm:text-5xl lg:text-6xl leading-[1.1] text-[#FFFFFF]">
              {heading}
            </h2>
            <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#B7ADA0]">
              {body}
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
              <Link
                to={to}
                className="glass-cta-primary inline-flex items-center gap-3 rounded-full px-8 py-4 text-xs font-medium uppercase tracking-[0.22em]"
              >
                {buttonText} <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/gallery"
                className="glass-cta-secondary inline-flex items-center gap-3 rounded-full px-8 py-4 text-xs uppercase tracking-[0.22em]"
              >
                Explore Artwork
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
