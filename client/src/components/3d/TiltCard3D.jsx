import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

export default function TiltCard3D({
  children,
  className = '',
  maxTilt = 7,
  glare = true,
}) {
  const cardRef = useRef(null);
  const prefersReduced = useReducedMotion();
  const [finePointer, setFinePointer] = useState(false);
  const [transform, setTransform] = useState(
    'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)'
  );
  const [glarePos, setGlarePos] = useState({ x: 50, y: 50, opacity: 0 });

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReduced) return;
    setFinePointer(window.matchMedia('(pointer: fine)').matches);
  }, [prefersReduced]);

  const handleMove = (e) => {
    if (!finePointer || prefersReduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotY = (px - 0.5) * (maxTilt * 2);
    const rotX = (0.5 - py) * (maxTilt * 2);

    setTransform(
      `rotateX(${rotX.toFixed(2)}deg) rotateY(${rotY.toFixed(2)}deg) scale3d(1.015, 1.015, 1.015)`
    );
    setGlarePos({
      x: Math.round(px * 100),
      y: Math.round(py * 100),
      opacity: 0.22,
    });
  };

  const handleLeave = () => {
    if (!finePointer) return;
    setTransform('rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
    setGlarePos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div className={`perspective-stage ${className}`}>
      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        style={{
          transform: finePointer ? transform : undefined,
          transition: 'transform 280ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="relative preserve-3d will-change-transform"
      >
        {children}
        {glare && finePointer && !prefersReduced && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 rounded-2xl transition-opacity duration-300"
            style={{
              opacity: glarePos.opacity,
              background: `radial-gradient(circle at ${glarePos.x}% ${glarePos.y}%, rgba(217, 187, 145, 0.24), transparent 60%)`,
            }}
          />
        )}
      </div>
    </div>
  );
}
