import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../components/common/Reveal';

const PROCESS_STEPS = [
  {
    number: '01',
    title: 'Initial Discussion',
    description:
      "Understand the client's requirements, ideas, space, and artistic preferences.",
  },
  {
    number: '02',
    title: 'Concept Development',
    description:
      'Develop creative concepts and discuss the proposed direction in harmony with the interior.',
  },
  {
    number: '03',
    title: 'Design & Planning',
    description:
      'Finalize artwork design, materials, dimensions, timeline, and estimated quotation.',
  },
  {
    number: '04',
    title: 'Creation',
    description:
      'Create the artwork with dedicated attention to tactile craftsmanship and artistic detail.',
  },
  {
    number: '05',
    title: 'Final Delivery',
    description:
      'Complete the project and coordinate careful delivery or on-site installation as agreed.',
  },
];

export default function ArtisticProcessSection({ compact = false }) {
  return (
    <section
      aria-labelledby="process-heading"
      className={`${compact ? 'py-20' : 'py-24 lg:py-32'} relative border-y border-white/[0.1] bg-[#25221F]/65`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 border-b border-white/[0.12] pb-10">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-[#C6A77B]">
                Artistic Process
              </p>
              <h2
                id="process-heading"
                className="mt-3 font-serif text-3xl sm:text-5xl text-[#F4EDE2]"
              >
                From Imagination to Installation
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#B7ADA0]">
              Every custom sculpture, painting, and architectural wall piece
              follows a transparent, collaborative studio workflow.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-5">
          {PROCESS_STEPS.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.06}>
              <div className="glass-surface flex h-full flex-col justify-between rounded-2xl p-6 transition duration-300 hover:border-[#C6A77B]/45">
                <div>
                  <span className="font-serif text-3xl text-[#C6A77B]">
                    {step.number}
                  </span>
                  <h3 className="mt-4 font-serif text-xl text-[#F4EDE2]">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#B7ADA0]">
                    {step.description}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-14 flex flex-wrap items-center justify-between gap-6 border-t border-white/[0.1] pt-8">
            <p className="font-editorial text-xl italic text-[#B7ADA0]">
              Have a wall, residence, or architectural vision in mind?
            </p>
            <Link
              to="/contact"
              className="glass-cta-primary inline-flex items-center gap-3 rounded-full px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em]"
            >
              Start a Custom Project <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
