import { useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import SeoHead from '../../components/common/SeoHead';

export default function AdminLoginPage() {
  const { admin, login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (admin) {
    return <Navigate to="/admin" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);
    try {
      await login({ email, password });
      navigate('/admin', { replace: true });
    } catch (err) {
      setError(err.message || 'Authentication failed.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <SeoHead title="Studio Admin Login" path="/admin/login" />
      <div className="flex min-h-screen items-center justify-center bg-[#F7F4EE] px-6 py-12">
        <div className="w-full max-w-md border border-[#594638]/15 bg-white p-8 sm:p-10 shadow-sm">
          <p className="text-xs uppercase tracking-[0.26em] text-[#A9684D]">
            Suraj Manjhi Studio
          </p>
          <h1 className="mt-2 font-serif text-3xl text-[#242321]">
            Admin Sign In
          </h1>
          <p className="mt-2 text-sm text-[#594638]">
            Manage artworks, architectural projects, services, inquiries, and
            studio settings.
          </p>

          {error && (
            <div
              role="alert"
              className="mt-5 border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
            >
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-6 space-y-5">
            <div>
              <label
                htmlFor="admin-email"
                className="block text-xs uppercase tracking-[0.18em] text-[#594638]"
              >
                Email Address
              </label>
              <input
                id="admin-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full border-b border-[#594638]/30 py-2.5 text-sm text-[#242321] focus:border-[#A9684D] focus:outline-none"
                placeholder="studio@example.com"
              />
            </div>

            <div>
              <label
                htmlFor="admin-password"
                className="block text-xs uppercase tracking-[0.18em] text-[#594638]"
              >
                Password
              </label>
              <input
                id="admin-password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full border-b border-[#594638]/30 py-2.5 text-sm text-[#242321] focus:border-[#A9684D] focus:outline-none"
                placeholder="••••••••••••"
              />
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="w-full bg-[#242321] py-3.5 text-xs uppercase tracking-[0.22em] text-white transition hover:bg-[#A9684D] disabled:opacity-60"
            >
              {submitting ? 'Signing In...' : 'Enter Studio CMS'}
            </button>
          </form>

          <div className="mt-6 text-center">
            <Link
              to="/"
              className="text-xs uppercase tracking-[0.18em] text-[#594638] hover:text-[#A9684D]"
            >
              ← Return to Public Gallery
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
