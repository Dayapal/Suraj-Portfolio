import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';

export default function LoadingScreen() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    return !sessionStorage.getItem('sm_intro_seen');
  });

  useEffect(() => {
    if (!visible) return;
    const delay = prefersReduced ? 120 : 850;
    const timer = setTimeout(() => {
      setVisible(false);
      sessionStorage.setItem('sm_intro_seen', '1');
    }, delay);
    return () => clearTimeout(timer);
  }, [visible, prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#F7F4EE] text-[#242321]"
        >
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center px-6"
          >
            <p className="text-xs uppercase tracking-[0.35em] text-[#A9684D] mb-3">
              Arjangarh · Delhi
            </p>
            <p className="font-serif text-3xl sm:text-4xl tracking-[0.06em] uppercase">
              Suraj Manjhi
            </p>
            <div className="mx-auto mt-5 h-px w-16 bg-[#594638]/40" />
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
