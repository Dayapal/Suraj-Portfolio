import { Link, NavLink, Navigate, Outlet } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import {
  LayoutDashboard,
  Image as ImageIcon,
  FolderKanban,
  Briefcase,
  Mail,
  MessageSquareQuote,
  Settings,
  LogOut,
  ExternalLink,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';

const ADMIN_NAV = [
  { to: '/admin', label: 'Dashboard', icon: LayoutDashboard, end: true },
  { to: '/admin/artworks', label: 'Artworks', icon: ImageIcon },
  { to: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { to: '/admin/services', label: 'Services', icon: Briefcase },
  { to: '/admin/inquiries', label: 'Inquiries', icon: Mail },
  { to: '/admin/testimonials', label: 'Testimonials', icon: MessageSquareQuote },
  { to: '/admin/settings', label: 'Website Settings', icon: Settings },
];

export default function AdminLayout() {
  const { admin, authLoading, logout } = useAuth();

  if (authLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F7F4EE] text-sm text-[#594638]">
        Verifying studio session...
      </div>
    );
  }

  if (!admin) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#242321] lg:flex">
      <Helmet>
        <title>Studio CMS | Suraj Manjhi</title>
        <meta name="robots" content="noindex,nofollow" />
      </Helmet>
      <aside className="w-full border-b border-[#594638]/15 bg-[#242321] text-[#F7F4EE] lg:w-64 lg:shrink-0 lg:border-b-0 lg:border-r">
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/10">
          <div>
            <p className="font-serif text-lg tracking-[0.08em] uppercase text-white">
              Suraj Manjhi
            </p>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#A9684D]">
              Studio CMS
            </p>
          </div>
          <Link
            to="/"
            target="_blank"
            rel="noopener noreferrer"
            title="View Public Gallery"
            className="text-[#EAE2D5]/70 hover:text-white"
          >
            <ExternalLink className="h-4 w-4" />
          </Link>
        </div>

        <nav
          aria-label="Admin Navigation"
          className="flex gap-1 overflow-x-auto px-3 py-4 lg:flex-col"
        >
          {ADMIN_NAV.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `flex shrink-0 items-center gap-3 px-3.5 py-2.5 text-xs uppercase tracking-[0.16em] transition ${
                    isActive
                      ? 'bg-[#A9684D] text-white'
                      : 'text-[#EAE2D5]/80 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="hidden lg:block border-t border-white/10 px-6 py-5 mt-auto">
          <p className="text-xs text-[#EAE2D5]/70 truncate">{admin.email}</p>
          <button
            type="button"
            onClick={logout}
            className="mt-3 inline-flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-[#EAE2D5] hover:text-[#A9684D]"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign Out
          </button>
        </div>
      </aside>

      <div className="flex-1 min-w-0">
        <header className="flex items-center justify-between border-b border-[#594638]/15 bg-white/75 px-6 py-4 lg:px-10">
          <p className="text-xs uppercase tracking-[0.2em] text-[#594638]">
            Signed in as <strong className="text-[#242321]">{admin.name}</strong>
          </p>
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="text-xs uppercase tracking-[0.18em] text-[#594638] hover:text-[#A9684D]"
            >
              Public Site
            </Link>
            <button
              type="button"
              onClick={logout}
              className="lg:hidden inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.18em] text-[#242321]"
            >
              <LogOut className="h-3.5 w-3.5" /> Sign Out
            </button>
          </div>
        </header>

        <main className="p-6 lg:p-10">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
