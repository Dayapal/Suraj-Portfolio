import { Link } from 'react-router-dom';
import { ArrowUp, ArrowUpRight } from 'lucide-react';
import { useSettings } from '../../context/SettingsContext';

const FOOTER_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/sculptures', label: 'Sculpture' },
  { to: '/paintings', label: 'Paintings' },
  { to: '/interior-wall-art', label: 'Interior Wall Art' },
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
    <footer className="border-t border-[#594638]/15 bg-[#242321] text-[#F7F4EE]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-5">
            <div>
              <h2 className="font-serif text-3xl tracking-[0.08em] uppercase text-white">
                {settings.artistName || 'SURAJ MANJHI'}
              </h2>
              <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#EAE2D5]/75">
                {settings.tagline ||
                  'Artist | Sculptor | Painter | Interior Wall Artist'}
              </p>
              <p className="mt-1 text-sm text-[#EAE2D5]/65">
                {settings.location || 'Arjangarh, Delhi, India.'}
              </p>
            </div>

            <p className="max-w-md text-sm leading-relaxed text-[#EAE2D5]/75">
              Contemporary sculptures, custom canvas paintings, interior wall
              art, and bespoke murals created for collectors, residences,
              architects, and hospitality spaces.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 border border-[#A9684D] px-6 py-3 text-xs uppercase tracking-[0.2em] text-[#F7F4EE] transition hover:bg-[#A9684D] hover:text-white"
            >
              Start a Commission <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="lg:col-span-4">
            <p className="text-[11px] uppercase tracking-[0.25em] text-[#A9684D] mb-5">
              Navigation
            </p>
            <ul className="grid grid-cols-2 gap-y-3 gap-x-6 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[#EAE2D5]/80 transition hover:text-[#A9684D]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.25em] text-[#A9684D] mb-4">
                Studio
              </p>
              <p className="text-sm text-[#EAE2D5]/80">
                {settings.contact?.studioAddressNote ||
                  'Arjangarh, Delhi, India'}
              </p>
              {settings.contact?.email && (
                <a
                  href={`mailto:${settings.contact.email}`}
                  className="mt-2 block text-sm text-[#EAE2D5] hover:text-[#A9684D]"
                >
                  {settings.contact.email}
                </a>
              )}
              {settings.contact?.phone && (
                <a
                  href={`tel:${settings.contact.phone}`}
                  className="mt-1 block text-sm text-[#EAE2D5] hover:text-[#A9684D]"
                >
                  {settings.contact.phone}
                </a>
              )}
            </div>

            {socialEntries.length > 0 && (
              <div>
                <p className="text-[11px] uppercase tracking-[0.25em] text-[#A9684D] mb-3">
                  Social
                </p>
                <ul className="space-y-2 text-sm">
                  {socialEntries.map((item) => (
                    <li key={item.key}>
                      <a
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-[#EAE2D5]/80 hover:text-[#A9684D]"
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
              className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#EAE2D5]/70 transition hover:text-[#A9684D]"
            >
              Back to top <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-14 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#EAE2D5]/55">
          <p>
            © {currentYear} {settings.artistName || 'Suraj Manjhi'}. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy-policy" className="hover:text-[#EAE2D5]">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="hover:text-[#EAE2D5]">
              Terms &amp; Conditions
            </Link>
            <Link to="/admin/login" className="hover:text-[#EAE2D5]">
              Studio CMS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
