import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../components/common/Reveal';

export default function ContactCtaSection({
  eyebrow = 'Private & Commercial Commissions',
  heading = "Let's Create Something Meaningful for Your Space.",
  body = 'Collaborate with Suraj Manjhi for custom sculptures, bespoke canvas paintings, residential murals, and architectural wall installations.',
  buttonText = "Let's Create Together",
  to = '/contact',
}) {
  return (
    <section className="relative overflow-hidden bg-[#1C1B19] py-24 lg:py-28 text-[#F7F4EE]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C79367]/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#A9684D]/12 blur-3xl"
      />
      <div className="relative z-10 mx-auto max-w-5xl px-6 text-center lg:px-10">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-[#C79367]">
            {eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-3xl sm:text-5xl lg:text-6xl leading-[1.12] text-white">
            {heading}
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#EAE2D5]/80">
            {body}
          </p>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
            <Link
              to={to}
              className="inline-flex items-center gap-3 bg-[#A9684D] px-8 py-4 text-xs uppercase tracking-[0.22em] text-white shadow-[0_14px_35px_-10px_rgba(169,104,77,0.55)] transition hover:bg-[#C79367]"
            >
              {buttonText} <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-3 border border-[#EAE2D5]/30 px-8 py-4 text-xs uppercase tracking-[0.22em] text-[#F7F4EE] transition hover:border-[#F7F4EE]"
            >
              Explore Gallery
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
