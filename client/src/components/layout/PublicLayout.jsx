import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import CustomCursor from '../common/CustomCursor';
import BackToTopButton from '../common/BackToTopButton';
import FloatingWhatsAppButton from '../common/FloatingWhatsAppButton';
import LoadingScreen from '../common/LoadingScreen';
import ScrollProgressBar from '../3d/ScrollProgressBar';

export default function PublicLayout() {
  const { pathname, search } = useLocation();
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, search]);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#171614] text-[#F4EDE2] obsidian-atmosphere">
      {/* Subtle architectural gallery grain */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 gallery-grain opacity-75"
      />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:rounded-lg focus:bg-[#C6A77B] focus:px-4 focus:py-2 focus:text-[#171614] focus:font-medium"
      >
        Skip to main content
      </a>

      <ScrollProgressBar />
      <LoadingScreen />
      <CustomCursor />
      <Navbar />

      <main id="main-content" className="relative z-10 flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            <Outlet />
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer />
      <BackToTopButton />
      <FloatingWhatsAppButton />
    </div>
  );
}
