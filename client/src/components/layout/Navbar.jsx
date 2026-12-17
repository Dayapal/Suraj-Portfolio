import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { useSettings } from '../../context/SettingsContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/sculptures', label: 'Sculptures' },
  { to: '/paintings', label: 'Paintings' },
  { to: '/interior-wall-art', label: 'Wall Art' },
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

  const isHomeHero = pathname === '/' && !scrolled;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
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
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isHomeHero
            ? 'bg-gradient-to-b from-[#242321]/55 to-transparent text-[#F7F4EE]'
            : 'bg-[#F7F4EE]/95 text-[#242321] border-b border-[#594638]/12 backdrop-blur-md'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 lg:px-10">
          <Link
            to="/"
            className="group shrink-0 flex flex-col"
            aria-label={`${settings.artistName} — Home`}
          >
            <span className="font-serif text-lg sm:text-xl tracking-[0.12em] uppercase">
              {settings.artistName}
            </span>
            <span
              className={`text-[10px] tracking-[0.26em] uppercase transition-colors ${
                isHomeHero ? 'text-[#EAE2D5]/80' : 'text-[#594638]/80'
              }`}
            >
              Arjangarh · Delhi
            </span>
          </Link>

          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-5 2xl:gap-7 ml-8"
          >
            {NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `relative text-xs uppercase tracking-[0.18em] transition-colors py-1 ${
                    isActive
                      ? 'text-[#A9684D] font-medium'
                      : isHomeHero
                      ? 'text-[#F7F4EE]/90 hover:text-white'
                      : 'text-[#242321]/80 hover:text-[#A9684D]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <Link
              to="/contact"
              className={`hidden sm:inline-flex items-center px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] transition ${
                isHomeHero
                  ? 'border border-[#F7F4EE]/50 text-[#F7F4EE] hover:bg-[#F7F4EE] hover:text-[#242321]'
                  : 'border border-[#242321] text-[#242321] hover:bg-[#242321] hover:text-[#F7F4EE]'
              }`}
            >
              Commission
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="xl:hidden flex h-10 w-10 items-center justify-center rounded-full border border-current/25 transition hover:border-[#A9684D]"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="fixed inset-0 z-[70] flex flex-col justify-between bg-[#242321] px-6 py-6 text-[#F7F4EE] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-serif text-xl tracking-[0.12em] uppercase">
                  {settings.artistName}
                </p>
                <p className="text-[10px] tracking-[0.26em] uppercase text-[#EAE2D5]/60">
                  {settings.location}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 text-white hover:border-[#A9684D]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav
              aria-label="Mobile Menu Links"
              className="my-10 flex flex-col gap-4"
            >
              {NAV_LINKS.map((item, idx) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `font-serif text-3xl sm:text-4xl transition ${
                      isActive
                        ? 'text-[#A9684D] italic'
                        : 'text-[#F7F4EE] hover:text-[#EAE2D5]'
                    }`
                  }
                >
                  <span className="mr-4 font-sans text-xs tracking-[0.2em] text-[#EAE2D5]/40">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  {item.label}
                </NavLink>
              ))}
            </nav>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-[#EAE2D5]/70">
              <p>{settings.tagline}</p>
              <Link
                to="/contact"
                onClick={() => setMobileOpen(false)}
                className="inline-flex w-fit items-center border border-[#A9684D] bg-[#A9684D] px-5 py-2.5 uppercase tracking-[0.18em] text-white"
              >
                Let&apos;s Create Together
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
