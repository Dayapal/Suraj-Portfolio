import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

const FOOTER_LINKS = [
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

export default function Footer() {
  const { settings } = useSettings();
  const currentYear = new Date().getFullYear();

  const socialEntries = [
    { key: 'instagram', label: 'Instagram', url: settings.socialLinks?.instagram },
    { key: 'facebook', label: 'Facebook', url: settings.socialLinks?.facebook },
    { key: 'pinterest', label: 'Pinterest', url: settings.socialLinks?.pinterest },
    { key: 'youtube', label: 'YouTube', url: settings.socialLinks?.youtube },
  ].filter((item) => Boolean(item.url && item.url.trim()));

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.12] bg-[#171614] text-[#F4EDE2]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#C6A77B]/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 left-1/4 h-72 w-72 rounded-full bg-[#C6A77B]/[0.06] blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="font-serif text-3xl sm:text-4xl tracking-[0.12em] uppercase text-[#FFFFFF]">
                {settings.artistName || 'SURAJ MANJHI'}
              </h2>
              <p className="mt-2 text-xs uppercase tracking-[0.22em] text-[#C6A77B]">
                {settings.tagline ||
                  'Artist | Sculptor | Painter | Interior Wall Artist'}
              </p>
              <p className="mt-1.5 text-sm text-[#B7ADA0]">
                {settings.location || 'Arjangarh, Delhi, India.'}
              </p>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#B7ADA0]">
              Contemporary sculptures, custom canvas paintings, interior wall
              art, and bespoke murals created for collectors, residences,
              architects, and luxury hospitality spaces.
            </p>

            <Link
              to="/contact"
              className="glass-cta-secondary inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-xs uppercase tracking-[0.2em]"
            >
              Start a Project <ArrowUpRight className="h-3.5 w-3.5 text-[#C6A77B]" />
            </Link>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#C6A77B] mb-5">
              Gallery Index
            </p>
            <ul className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#B7ADA0] transition-colors duration-200 hover:text-[#D9BB91]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <div className="glass-surface rounded-2xl p-5 space-y-3">
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#C6A77B]">
                Atelier &amp; Inquiries
              </p>
              <p className="text-sm leading-relaxed text-[#F4EDE2]/90">
                {settings.contact?.studioAddressNote ||
                  'Arjangarh, Delhi, India'}
              </p>
              {settings.contact?.email && (
                <a
                  href={`mailto:${settings.contact.email}`}
                  className="block text-sm text-[#F4EDE2] transition hover:text-[#D9BB91] break-all"
                >
                  {settings.contact.email}
                </a>
              )}
              {settings.contact?.phone && (
                <a
                  href={`tel:${settings.contact.phone}`}
                  className="block text-sm text-[#F4EDE2] transition hover:text-[#D9BB91]"
                >
                  {settings.contact.phone}
                </a>
              )}
            </div>

            {socialEntries.length > 0 && (
              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-[#C6A77B] mb-3">
                  Social
                </p>
                <ul className="flex flex-wrap gap-3 text-xs">
                  {socialEntries.map((item) => (
                    <li key={item.key}>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[#F4EDE2] transition hover:border-[#C6A77B] hover:text-[#D9BB91]"
                      >
                        {item.label} <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B7ADA0] transition hover:text-[#D9BB91]"
            >
              Back to top <ArrowUp className="h-3.5 w-3.5 text-[#C6A77B]" />
            </button>
          </div>
        </div>

        <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/[0.1] pt-8 text-xs text-[#B7ADA0]/75">
          <p>
            © {currentYear} {settings.artistName || 'Suraj Manjhi'}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="transition hover:text-[#F4EDE2]">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="transition hover:text-[#F4EDE2]">
              Terms &amp; Conditions
            </Link>
            <Link to="/admin/login" className="transition hover:text-[#C6A77B]">
              Studio CMS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
