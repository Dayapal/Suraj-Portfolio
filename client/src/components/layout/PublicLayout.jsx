import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import CustomCursor from '../common/CustomCursor';
import BackToTopButton from '../common/BackToTopButton';
import FloatingWhatsAppButton from '../common/FloatingWhatsAppButton';
import LoadingScreen from '../common/LoadingScreen';
import ScrollProgressBar from '../3d/ScrollProgressBar';

export default function PublicLayout() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname, search]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EE] text-[#242321]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[110] focus:bg-[#242321] focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <ScrollProgressBar />
      <LoadingScreen />
      <CustomCursor />
      <Navbar />
      <main id="main-content" className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <BackToTopButton />
      <FloatingWhatsAppButton />
    </div>
  );
}
