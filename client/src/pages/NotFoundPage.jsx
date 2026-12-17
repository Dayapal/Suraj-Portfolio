import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';

export default function NotFoundPage() {
  return (
    <>
      <SeoHead title="Page Not Found" path="/404" />
      <section className="flex min-h-[75vh] items-center justify-center px-6 pt-28 pb-16 text-center">
        <div className="glass-surface max-w-lg rounded-3xl p-8 sm:p-12 space-y-6">
          <p className="text-xs uppercase tracking-[0.3em] text-[#C6A77B]">
            404 · Exhibition Room Unavailable
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#FFFFFF]">
            Page Not Found
          </h1>
          <p className="text-base leading-relaxed text-[#B7ADA0]">
            The page or artwork you are looking for may have moved or been
            archived. Return to the main gallery to continue exploring.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-2">
            <Link
              to="/"
              className="glass-cta-primary inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em]"
            >
              <ArrowLeft className="h-4 w-4" /> Return Home
            </Link>
            <Link
              to="/gallery"
              className="glass-cta-secondary inline-flex items-center rounded-full px-7 py-3.5 text-xs uppercase tracking-[0.2em]"
            >
              Explore Gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
