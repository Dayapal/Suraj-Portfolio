import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/sculptures', label: 'Sculpture' },
  { to: '/paintings', label: 'Paintings' },
  { to: '/interior-wall-art', label: 'Interior Art' },
  { to: '/services', label: 'Services' },
  { to: '/projects', label: 'Projects' },
  { to: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const { settings } = useSettings();
  const { pathname } = useLocation();
  const prefersReduced = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [mobileOpen]);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-500">
        <div
          className={`mx-auto transition-all duration-500 ${
            scrolled
              ? 'max-w-7xl px-3 pt-3 sm:px-6'
              : 'max-w-full px-0 pt-0'
          }`}
        >
          <div
            className={`mx-auto flex items-center justify-between transition-all duration-500 ${
              scrolled
                ? 'rounded-2xl border border-white/[0.16] bg-[#171614]/72 px-5 py-3.5 shadow-[0_20px_50px_-14px_rgba(0,0,0,0.65)] backdrop-blur-xl lg:px-7'
                : 'max-w-7xl border-b border-white/[0.08] bg-gradient-to-b from-[#171614]/75 via-[#171614]/35 to-transparent px-6 py-4 lg:px-10'
            }`}
          >
            <Link
              to="/"
              className="group shrink-0 flex flex-col"
              aria-label={`${settings.artistName || 'Suraj Manjhi'} — Home`}
            >
              <span className="font-serif text-lg sm:text-xl tracking-[0.16em] uppercase text-[#F4EDE2] transition-colors group-hover:text-[#D9BB91]">
                {(settings.artistName || 'SURAJ MANJHI').toUpperCase()}
              </span>
              <span className="text-[9px] sm:text-[10px] tracking-[0.28em] uppercase text-[#C6A77B]/85">
                Arjangarh · Delhi
              </span>
            </Link>

            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-4 xl:gap-6 ml-6"
            >
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `relative whitespace-nowrap py-1.5 text-[11px] uppercase tracking-[0.18em] transition-colors duration-300 ${
                      isActive
                        ? 'text-[#C6A77B] font-medium'
                        : 'text-[#F4EDE2]/80 hover:text-[#D9BB91]'
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{item.label}</span>
                      {isActive && (
                        <motion.span
                          layoutId="nav-active-indicator"
                          transition={{
                            type: 'spring',
                            stiffness: 380,
                            damping: 32,
                          }}
                          className="absolute inset-x-0 -bottom-0.5 h-px bg-gradient-to-r from-transparent via-[#C6A77B] to-transparent"
                        />
                      )}
                    </>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <Link
                to="/contact"
                className="hidden sm:inline-flex items-center rounded-full border border-[#C6A77B]/50 bg-white/[0.06] px-5 py-2 text-[11px] uppercase tracking-[0.2em] text-[#F4EDE2] backdrop-blur-md transition duration-300 hover:border-[#D9BB91] hover:bg-[#C6A77B] hover:text-[#171614]"
              >
                Start a Project
              </Link>

              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open navigation menu"
                aria-expanded={mobileOpen}
                className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.18] bg-white/[0.07] text-[#F4EDE2] backdrop-blur-md transition hover:border-[#C6A77B] hover:text-[#D9BB91]"
              >
                <Menu className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#171614]/92 px-6 py-6 text-[#F4EDE2] backdrop-blur-2xl overflow-y-auto"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#C6A77B]/10 blur-3xl"
            />

            <div className="relative z-10 flex items-center justify-between border-b border-white/[0.12] pb-5">
              <div>
                <p className="font-serif text-xl tracking-[0.16em] uppercase text-[#F4EDE2]">
                  {(settings.artistName || 'SURAJ MANJHI').toUpperCase()}
                </p>
                <p className="mt-0.5 text-[10px] tracking-[0.28em] uppercase text-[#C6A77B]">
                  {settings.location || 'Arjangarh, Delhi, India'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/[0.2] bg-white/[0.07] text-[#F4EDE2] transition hover:border-[#C6A77B] hover:text-[#D9BB91]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav
              aria-label="Mobile Menu Links"
              className="relative z-10 my-8 flex flex-col gap-3"
            >
              {NAV_LINKS.map((item, idx) => (
                <motion.div
                  key={item.to}
                  initial={prefersReduced ? false : { opacity: 0, x: -14 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.3, delay: idx * 0.035 }}
                >
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={() => setMobileOpen(false)}
                    className={({ isActive }) =>
                      `flex items-baseline rounded-xl px-3 py-2 font-serif text-2xl sm:text-3xl transition ${
                        isActive
                          ? 'bg-white/[0.07] text-[#C6A77B] italic border border-white/[0.14]'
                          : 'text-[#F4EDE2] hover:text-[#D9BB91]'
                      }`
                    }
                  >
                    <span className="mr-4 font-sans text-[11px] tracking-[0.22em] text-[#C6A77B]/65">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    {item.label}
                  </NavLink>
                </motion.div>
              ))}
            </nav>

            <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-2xl border border-white/[0.14] bg-white/[0.06] p-5 text-xs text-[#B7ADA0]">
              <p className="leading-relaxed">
                {settings.tagline ||
                  'Sculpture, Painting & Interior Wall Art.'}
              </p>
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="glass-cta-primary inline-flex w-fit shrink-0 items-center rounded-full px-6 py-3 text-[11px] font-medium uppercase tracking-[0.2em]"
              >
                Start a Project
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
