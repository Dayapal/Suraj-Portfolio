import { useEffect, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { api } from '../../services/api';
import MediaUploader from '../../components/admin/MediaUploader';

const EMPTY_SERVICE = {
  title: '',
  shortDescription: '',
  fullDescription: '',
  benefitsText: '',
  optionsText: '',
  image: { url: '', publicId: '', alt: '' },
  displayOrder: 0,
  status: 'published',
};

export default function AdminServicesPage() {
  const [services, setServices] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_SERVICE);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = () => {
    api
      .get('/services/admin/all')
      .then((res) => setServices(res.data?.data || []))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const openEdit = (svc) => {
    setEditingId(svc._id);
    setForm({
      title: svc.title || '',
      shortDescription: svc.shortDescription || '',
      fullDescription: svc.fullDescription || '',
      benefitsText: (svc.benefits || []).join('\n'),
      optionsText: (svc.customizationOptions || []).join('\n'),
      image: svc.image || { url: '', publicId: '', alt: '' },
      displayOrder: svc.displayOrder || 0,
      status: svc.status || 'published',
    });
    setShowForm(true);
    setError('');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    const payload = {
      title: form.title,
      shortDescription: form.shortDescription,
      fullDescription: form.fullDescription,
      benefits: form.benefitsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      customizationOptions: form.optionsText
        .split('\n')
        .map((s) => s.trim())
        .filter(Boolean),
      image: form.image,
      displayOrder: Number(form.displayOrder) || 0,
      status: form.status,
    };

    try {
      if (editingId) {
        await api.put(`/services/${editingId}`, payload);
      } else {
        await api.post('/services', payload);
      }
      setShowForm(false);
      load();
    } catch (err) {
      setError(err.message || 'Unable to save service.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    await api.delete(`/services/${id}`);
    load();
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-[#242321]">
            Services Management
          </h1>
          <p className="mt-1 text-sm text-[#594638]">
            Manage offered art services, descriptions, benefits, and service
            images.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingId(null);
            setForm(EMPTY_SERVICE);
            setShowForm(true);
            setError('');
          }}
          className="inline-flex items-center gap-2 bg-[#242321] px-5 py-3 text-xs uppercase tracking-[0.18em] text-white hover:bg-[#A9684D]"
        >
          <Plus className="h-4 w-4" /> Add Service
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="space-y-5 border border-[#594638]/20 bg-white p-6 sm:p-8"
        >
          <div className="flex items-center justify-between border-b border-[#594638]/15 pb-4">
            <h2 className="font-serif text-2xl text-[#242321]">
              {editingId ? 'Edit Service' : 'New Service'}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-xs uppercase tracking-[0.18em] text-[#594638]"
            >
              Cancel
            </button>
          </div>

          {error && (
            <p className="border border-red-300 bg-red-50 p-3 text-sm text-red-800">
              {error}
            </p>
          )}

          <MediaUploader
            images={form.image?.url ? [form.image] : []}
            onChange={(imgs) =>
              setForm((f) => ({
                ...f,
                image: imgs[0] || { url: '', publicId: '', alt: '' },
              }))
            }
            folder="services"
            multiple={false}
            label="Service Featured Image"
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
                Service Title *
              </label>
              <input
                type="text"
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
                Status
              </label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
              Short Explanation *
            </label>
            <textarea
              rows={2}
              required
              value={form.shortDescription}
              onChange={(e) =>
                setForm({ ...form, shortDescription: e.target.value })
              }
              className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
              Full Description
            </label>
            <textarea
              rows={3}
              value={form.fullDescription}
              onChange={(e) =>
                setForm({ ...form, fullDescription: e.target.value })
              }
              className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
                Benefits (One per line)
              </label>
              <textarea
                rows={3}
                value={form.benefitsText}
                onChange={(e) =>
                  setForm({ ...form, benefitsText: e.target.value })
                }
                className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
                Customization Options (One per line)
              </label>
              <textarea
                rows={3}
                value={form.optionsText}
                onChange={(e) =>
                  setForm({ ...form, optionsText: e.target.value })
                }
                className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="bg-[#242321] px-7 py-3 text-xs uppercase tracking-[0.2em] text-white hover:bg-[#A9684D]"
          >
            {saving ? 'Saving...' : 'Save Service'}
          </button>
        </form>
      )}

      <div className="overflow-x-auto border border-[#594638]/15 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#594638]/15 bg-[#EAE2D5]/50 text-xs uppercase tracking-[0.16em] text-[#594638]">
            <tr>
              <th className="px-4 py-3">Service</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#594638]/10">
            {services.map((svc) => (
              <tr key={svc._id}>
                <td className="px-4 py-3">
                  <p className="font-medium text-[#242321]">{svc.title}</p>
                  <p className="text-xs text-[#594638] line-clamp-1">
                    {svc.shortDescription}
                  </p>
                </td>
                <td className="px-4 py-3">
                  <span className="bg-[#EAE2D5] px-2.5 py-1 text-[10px] uppercase tracking-[0.16em]">
                    {svc.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right space-x-3">
                  <button
                    type="button"
                    onClick={() => openEdit(svc)}
                    className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] hover:text-[#A9684D]"
                  >
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(svc._id)}
                    className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] text-red-700"
                  >
                    <Trash2 className="h-3.5 w-3.5" /> Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
