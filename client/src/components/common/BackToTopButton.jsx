import { useEffect, useState } from 'react';
import { ArrowUp } from 'lucide-react';

export default function BackToTopButton() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 480);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!show) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Back to top"
      className="fixed bottom-6 left-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-[#594638]/25 bg-[#F7F4EE]/90 text-[#242321] shadow-sm backdrop-blur transition hover:border-[#A9684D] hover:bg-[#242321] hover:text-[#F7F4EE]"
    >
      <ArrowUp className="h-4 w-4" />
    </button>
  );
}
