import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function CustomCursor() {
  const prefersReduced = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hoverType, setHoverType] = useState('default'); // 'default' | 'link' | 'artwork'

  useEffect(() => {
    if (prefersReduced || typeof window === 'undefined') return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;
    setEnabled(true);

    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
      const target = e.target;
      if (target?.closest?.('[data-cursor="artwork"]')) {
        setHoverType('artwork');
      } else if (target?.closest?.('a, button, [role="button"]')) {
        setHoverType('link');
      } else {
        setHoverType('default');
      }
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [prefersReduced]);

  if (!enabled) return null;

  const size =
    hoverType === 'artwork' ? 64 : hoverType === 'link' ? 40 : 20;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[90] hidden lg:flex items-center justify-center rounded-full border border-[#A9684D]/70 transition-[width,height,background-color,transform] duration-200 ease-out"
      style={{
        width: size,
        height: size,
        transform: `translate3d(${pos.x - size / 2}px, ${pos.y - size / 2}px, 0)`,
        backgroundColor:
          hoverType === 'artwork'
            ? 'rgba(169, 104, 77, 0.14)'
            : hoverType === 'link'
            ? 'rgba(36, 35, 33, 0.06)'
            : 'transparent',
      }}
    >
      {hoverType === 'artwork' && (
        <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#242321]">
          View
        </span>
      )}
    </div>
  );
}
