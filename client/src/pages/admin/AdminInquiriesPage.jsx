import { useEffect, useState } from 'react';
import { Trash2 } from 'lucide-react';
import { api } from '../../services/api';
import { resolveImageUrl } from '../../utils/imageUrl';

export default function AdminInquiriesPage() {
  const [inquiries, setInquiries] = useState([]);
  const [filter, setFilter] = useState('all');

  const load = () => {
    const query = filter === 'all' ? '' : `?status=${filter}`;
    api
      .get(`/inquiries${query}`)
      .then((res) => setInquiries(res.data?.data || []))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, [filter]);

  const handleStatusChange = async (id, status, adminNotes = '') => {
    await api.patch(`/inquiries/${id}`, { status, adminNotes });
    load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this inquiry?')) return;
    await api.delete(`/inquiries/${id}`);
    load();
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-[#242321]">
            Inquiry Management
          </h1>
          <p className="mt-1 text-sm text-[#594638]">
            Review commission inquiries, reference images, and track follow-up
            status.
          </p>
        </div>

        <div className="flex gap-2">
          {['all', 'pending', 'contacted', 'completed'].map((st) => (
            <button
              key={st}
              type="button"
              onClick={() => setFilter(st)}
              className={`px-3.5 py-2 text-xs uppercase tracking-[0.16em] ${
                filter === st
                  ? 'bg-[#242321] text-white'
                  : 'border border-[#594638]/25 text-[#594638]'
              }`}
            >
              {st}
            </button>
          ))}
        </div>
      </div>

      {inquiries.length === 0 ? (
        <div className="border border-[#594638]/15 bg-white p-10 text-center text-sm text-[#594638]">
          No inquiries found for this filter.
        </div>
      ) : (
        <div className="space-y-6">
          {inquiries.map((inq) => (
            <article
              key={inq._id}
              className="border border-[#594638]/15 bg-white p-6 space-y-4"
            >
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#594638]/10 pb-4">
                <div>
                  <h2 className="font-serif text-2xl text-[#242321]">
                    {inq.fullName}
                  </h2>
                  <p className="mt-1 text-sm text-[#594638]">
                    {inq.email} · {inq.phone}
                  </p>
                  <p className="mt-1 text-xs uppercase tracking-[0.16em] text-[#A9684D]">
                    {inq.serviceInterestedIn} · {inq.projectType}
                    {inq.budgetRange ? ` · Budget: ${inq.budgetRange}` : ''}
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <select
                    aria-label={`Status for ${inq.fullName}`}
                    value={inq.status}
                    onChange={(e) =>
                      handleStatusChange(inq._id, e.target.value, inq.adminNotes)
                    }
                    className="border border-[#594638]/25 bg-[#F7F4EE] px-3 py-2 text-xs uppercase tracking-[0.14em]"
                  >
                    <option value="pending">Pending</option>
                    <option value="contacted">Contacted</option>
                    <option value="completed">Completed</option>
                  </select>

                  <button
                    type="button"
                    onClick={() => handleDelete(inq._id)}
                    aria-label="Delete inquiry"
                    className="p-2 text-red-700 hover:text-red-900"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <p className="text-sm leading-relaxed text-[#242321]">
                {inq.projectDescription}
              </p>

              {inq.referenceImages?.length > 0 && (
                <div>
                  <p className="text-xs uppercase tracking-[0.16em] text-[#594638] mb-2">
                    Uploaded Reference Images
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {inq.referenceImages.map((img, idx) => (
                      <a
                        key={img._id || idx}
                        href={resolveImageUrl(img.url, { width: 1600 })}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block border border-[#594638]/20"
                      >
                        <img
                          src={resolveImageUrl(img.url, { width: 320 })}
                          alt={img.originalName || 'Reference'}
                          className="h-20 w-24 object-cover"
                        />
                      </a>
                    ))}
                  </div>
                </div>
              )}

              <p className="text-[11px] text-[#594638]/70">
                Received: {new Date(inq.createdAt).toLocaleString()}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
