import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import SeoHead from '../components/common/SeoHead';

export default function NotFoundPage() {
  return (
    <>
      <SeoHead title="Page Not Found" path="/404" />
      <section className="flex min-h-[75vh] items-center justify-center px-6 pt-24 text-center">
        <div className="max-w-lg space-y-6">
          <p className="text-xs uppercase tracking-[0.3em] text-[#A9684D]">
            404 · Exhibition Room Unavailable
          </p>
          <h1 className="font-serif text-5xl sm:text-6xl text-[#242321]">
            Page Not Found
          </h1>
          <p className="text-base leading-relaxed text-[#594638]">
            The page or artwork you are looking for may have moved or been
            archived. Return to the main gallery to continue exploring.
          </p>
          <div className="flex justify-center gap-4 pt-2">
            <Link
              to="/"
              className="inline-flex items-center gap-2 bg-[#242321] px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F7F4EE] hover:bg-[#A9684D]"
            >
              <ArrowLeft className="h-4 w-4" /> Return Home
            </Link>
            <Link
              to="/gallery"
              className="inline-flex items-center border border-[#242321] px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#242321] hover:bg-[#242321] hover:text-white"
            >
              Explore Gallery
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
