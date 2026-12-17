import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { resolveImageUrl } from '../../utils/imageUrl';

export default function BeforeAfterSlider({
  beforeImage,
  afterImage,
  beforeLabel = 'Before Installation',
  afterLabel = 'After Wall Art',
}) {
  const [position, setPosition] = useState(52);
  const containerRef = useRef(null);

  const updateFromClientX = (clientX) => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.min(96, Math.max(4, pct)));
  };

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const handlePointerMove = (e) => {
    if (e.buttons !== 1 && e.pointerType === 'mouse') return;
    updateFromClientX(e.clientX);
  };

  return (
    <div className="space-y-3">
      <div
        ref={containerRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        role="slider"
        tabIndex={0}
        aria-label="Before and after wall art comparison slider"
        aria-valuemin={4}
        aria-valuemax={96}
        aria-valuenow={Math.round(position)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') setPosition((p) => Math.max(4, p - 5));
          if (e.key === 'ArrowRight') setPosition((p) => Math.min(96, p + 5));
        }}
        className="relative aspect-[16/10] w-full cursor-ew-resize select-none overflow-hidden rounded-xl bg-[#25221F]"
      >
        {/* After image (base layer) */}
        <img
          src={resolveImageUrl(afterImage?.url, { width: 1400 })}
          alt={afterImage?.alt || afterLabel}
          className="h-full w-full object-cover"
          draggable={false}
        />

        {/* Before image (clipped overlay) */}
        <div
          className="absolute inset-0 overflow-hidden"
          style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
        >
          <img
            src={resolveImageUrl(beforeImage?.url, { width: 1400 })}
            alt={beforeImage?.alt || beforeLabel}
            className="h-full w-full object-cover"
            draggable={false}
          />
        </div>

        {/* Glass Labels */}
        <span className="glass-pill pointer-events-none absolute top-4 left-4 rounded-full px-3.5 py-1.5 text-[10px] uppercase tracking-[0.18em] text-[#F4EDE2]">
          {beforeLabel}
        </span>
        <span className="pointer-events-none absolute top-4 right-4 rounded-full border border-[#C6A77B]/60 bg-[#171614]/75 px-3.5 py-1.5 text-[10px] uppercase tracking-[0.18em] text-[#D9BB91] backdrop-blur-md">
          {afterLabel}
        </span>

        {/* Divider line & handle */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 bottom-0 w-px bg-[#C6A77B]/85 shadow-[0_0_12px_rgba(198,167,123,0.6)]"
          style={{ left: `${position}%` }}
        >
          <div className="glass-surface-strong absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-[#C6A77B]/70 text-[#F4EDE2]">
            <MoveHorizontal className="h-4 w-4 text-[#C6A77B]" />
          </div>
        </div>
      </div>
      <p className="text-xs text-[#B7ADA0]">
        Drag the handle or use Left / Right arrow keys to compare the bare surface and completed wall art.
      </p>
    </div>
  );
}
