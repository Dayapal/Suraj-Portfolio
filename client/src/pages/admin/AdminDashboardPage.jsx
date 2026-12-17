import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../../services/api';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/admin/dashboard')
      .then((res) => setStats(res.data?.data || null))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) {
    return <p className="text-sm text-[#594638]">Loading studio overview...</p>;
  }

  const cards = [
    {
      label: 'Total Artworks',
      value: stats?.totalArtworks ?? 0,
      sub: `${stats?.publishedArtworks ?? 0} published`,
      to: '/admin/artworks',
    },
    {
      label: 'Projects / Case Studies',
      value: stats?.totalProjects ?? 0,
      sub: 'Architectural & wall projects',
      to: '/admin/projects',
    },
    {
      label: 'Total Inquiries',
      value: stats?.totalInquiries ?? 0,
      sub: `${stats?.pendingInquiries ?? 0} pending review`,
      to: '/admin/inquiries',
    },
    {
      label: 'Active Services',
      value: stats?.totalServices ?? 0,
      sub: 'Custom commissions',
      to: '/admin/services',
    },
  ];

  return (
    <div className="space-y-10">
      <div>
        <h1 className="font-serif text-3xl text-[#242321]">
          Studio Dashboard
        </h1>
        <p className="mt-1 text-sm text-[#594638]">
          Overview of artworks, projects, categories, and client inquiries.
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {cards.map((card) => (
          <Link
            key={card.label}
            to={card.to}
            className="border border-[#594638]/15 bg-white p-6 transition hover:border-[#A9684D]"
          >
            <p className="text-xs uppercase tracking-[0.18em] text-[#594638]">
              {card.label}
            </p>
            <p className="mt-3 font-serif text-4xl text-[#242321]">
              {card.value}
            </p>
            <p className="mt-1 text-xs text-[#A9684D]">{card.sub}</p>
          </Link>
        ))}
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7 border border-[#594638]/15 bg-white p-6">
          <div className="flex items-center justify-between border-b border-[#594638]/15 pb-4">
            <h2 className="font-serif text-xl text-[#242321]">
              Recent Inquiries
            </h2>
            <Link
              to="/admin/inquiries"
              className="text-xs uppercase tracking-[0.18em] text-[#A9684D]"
            >
              Manage All
            </Link>
          </div>

          {!stats?.recentInquiries?.length ? (
            <p className="py-6 text-sm text-[#594638]">
              No inquiries submitted yet.
            </p>
          ) : (
            <ul className="divide-y divide-[#594638]/10">
              {stats.recentInquiries.map((inq) => (
                <li
                  key={inq._id}
                  className="flex items-center justify-between gap-4 py-4 text-sm"
                >
                  <div>
                    <p className="font-medium text-[#242321]">{inq.fullName}</p>
                    <p className="text-xs text-[#594638]">
                      {inq.serviceInterestedIn} · {inq.projectType}
                    </p>
                  </div>
                  <span className="bg-[#EAE2D5] px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#594638]">
                    {inq.status}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="lg:col-span-5 border border-[#594638]/15 bg-white p-6">
          <h2 className="border-b border-[#594638]/15 pb-4 font-serif text-xl text-[#242321]">
            Artwork Category Overview
          </h2>
          <ul className="mt-4 space-y-3">
            {(stats?.categoryBreakdown || []).map((row) => (
              <li
                key={row.category}
                className="flex items-center justify-between text-sm"
              >
                <span className="text-[#594638]">{row.category}</span>
                <span className="font-medium text-[#242321]">{row.count}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
