import { useEffect, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { api } from '../../services/api';

const EMPTY = {
  quote: '',
  authorLabel: '',
  projectContext: '',
  location: '',
  isPlaceholder: false,
  status: 'published',
};

export default function AdminTestimonialsPage() {
  const [items, setItems] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [showForm, setShowForm] = useState(false);

  const load = () => {
    api
      .get('/testimonials/admin/all')
      .then((res) => setItems(res.data?.data || []))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const handleSave = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/testimonials/${editingId}`, form);
    } else {
      await api.post('/testimonials', form);
    }
    setShowForm(false);
    load();
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this testimonial?')) return;
    await api.delete(`/testimonials/${id}`);
    load();
  };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl text-[#242321]">Testimonials</h1>
          <p className="mt-1 text-sm text-[#594638]">
            Replace placeholder entries with verified client feedback as
            commissions complete.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingId(null);
            setForm(EMPTY);
            setShowForm(true);
          }}
          className="inline-flex items-center gap-2 bg-[#242321] px-5 py-3 text-xs uppercase tracking-[0.18em] text-white"
        >
          <Plus className="h-4 w-4" /> Add Testimonial
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="space-y-4 border border-[#594638]/20 bg-white p-6"
        >
          <textarea
            required
            rows={3}
            placeholder="Client quote"
            value={form.quote}
            onChange={(e) => setForm({ ...form, quote: e.target.value })}
            className="w-full border border-[#594638]/25 p-3 text-sm"
          />
          <div className="grid gap-4 sm:grid-cols-3">
            <input
              required
              placeholder="Client name or role"
              value={form.authorLabel}
              onChange={(e) =>
                setForm({ ...form, authorLabel: e.target.value })
              }
              className="border border-[#594638]/25 px-3 py-2 text-sm"
            />
            <input
              placeholder="Project context"
              value={form.projectContext}
              onChange={(e) =>
                setForm({ ...form, projectContext: e.target.value })
              }
              className="border border-[#594638]/25 px-3 py-2 text-sm"
            />
            <input
              placeholder="Location"
              value={form.location}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="border border-[#594638]/25 px-3 py-2 text-sm"
            />
          </div>
          <div className="flex gap-4 items-center">
            <label className="inline-flex items-center gap-2 text-sm">
              <input
                type="checkbox"
                checked={form.isPlaceholder}
                onChange={(e) =>
                  setForm({ ...form, isPlaceholder: e.target.checked })
                }
              />
              Placeholder entry
            </label>
            <button
              type="submit"
              className="bg-[#242321] px-6 py-2.5 text-xs uppercase tracking-[0.18em] text-white"
            >
              Save
            </button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item._id}
            className="flex items-start justify-between gap-4 border border-[#594638]/15 bg-white p-5"
          >
            <div>
              <p className="text-sm italic text-[#242321]">“{item.quote}”</p>
              <p className="mt-2 text-xs text-[#594638]">
                {item.authorLabel} · {item.projectContext}
              </p>
            </div>
            <div className="flex gap-3 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setEditingId(item._id);
                  setForm(item);
                  setShowForm(true);
                }}
                className="text-xs uppercase text-[#242321]"
              >
                <Pencil className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => handleDelete(item._id)}
                className="text-xs uppercase text-red-700"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
