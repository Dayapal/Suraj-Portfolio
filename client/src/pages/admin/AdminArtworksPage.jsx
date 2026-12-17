import { useEffect, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { api } from '../../services/api';
import MediaUploader from '../../components/admin/MediaUploader';
import { getCoverImage, resolveImageUrl } from '../../utils/imageUrl';

const CATEGORIES = [
  'Sculptures',
  'Paintings',
  'Interior Wall Art',
  'Wall Murals',
  'Abstract Art',
  'Traditional Art',
  'Custom Projects',
];

const EMPTY_FORM = {
  title: '',
  shortDescription: '',
  description: '',
  category: 'Sculptures',
  subcategory: '',
  materials: '',
  dimensions: '',
  orientation: 'Portrait',
  availability: 'Commission Available',
  customizable: true,
  creationDetails: '',
  projectLocation: '',
  featured: false,
  status: 'published',
  isPlaceholder: false,
  images: [],
};

export default function AdminArtworksPage() {
  const [artworks, setArtworks] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState('');

  const loadArtworks = () => {
    api
      .get('/artworks/admin/all')
      .then((res) => setArtworks(res.data?.data || []))
      .catch(() => {});
  };

  useEffect(() => {
    loadArtworks();
  }, []);

  const openNew = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setShowForm(true);
    setMessage('');
  };

  const openEdit = (art) => {
    setEditingId(art._id);
    setForm({
      title: art.title || '',
      shortDescription: art.shortDescription || '',
      description: art.description || '',
      category: art.category || 'Sculptures',
      subcategory: art.subcategory || '',
      materials: art.materials || '',
      dimensions: art.dimensions || '',
      orientation: art.orientation || 'Portrait',
      availability: art.availability || 'Commission Available',
      customizable: art.customizable ?? true,
      creationDetails: art.creationDetails || '',
      projectLocation: art.projectLocation || '',
      featured: Boolean(art.featured),
      status: art.status || 'published',
      isPlaceholder: Boolean(art.isPlaceholder),
      images: art.images || [],
    });
    setShowForm(true);
    setMessage('');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setMessage('');
    try {
      if (editingId) {
        await api.put(`/artworks/${editingId}`, form);
      } else {
        await api.post('/artworks', form);
      }
      setShowForm(false);
      loadArtworks();
    } catch (err) {
      setMessage(err.message || 'Could not save artwork.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this artwork permanently?')) return;
    await api.delete(`/artworks/${id}`);
    loadArtworks();
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-[#242321]">
            Artwork Management
          </h1>
          <p className="mt-1 text-sm text-[#594638]">
            Add, edit, feature, publish/unpublish, and replace placeholder
            works.
          </p>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 bg-[#242321] px-5 py-3 text-xs uppercase tracking-[0.18em] text-white hover:bg-[#A9684D]"
        >
          <Plus className="h-4 w-4" /> Add Artwork
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="space-y-6 border border-[#594638]/20 bg-white p-6 sm:p-8"
        >
          <div className="flex items-center justify-between border-b border-[#594638]/15 pb-4">
            <h2 className="font-serif text-2xl text-[#242321]">
              {editingId ? 'Edit Artwork' : 'New Artwork'}
            </h2>
            <button
              type="button"
              onClick={() => setShowForm(false)}
              className="text-xs uppercase tracking-[0.18em] text-[#594638]"
            >
              Cancel
            </button>
          </div>

          {message && (
            <p className="border border-red-300 bg-red-50 p-3 text-sm text-red-800">
              {message}
            </p>
          )}

          <MediaUploader
            images={form.images}
            onChange={(imgs) => setForm((f) => ({ ...f, images: imgs }))}
            folder="artworks"
            label="Artwork Photographs (Upload multiple & choose cover)"
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
                Title *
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
                Category *
              </label>
              <select
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
                Subcategory
              </label>
              <input
                type="text"
                value={form.subcategory}
                onChange={(e) =>
                  setForm({ ...form, subcategory: e.target.value })
                }
                placeholder="e.g., Modern Sculptures, Canvas Paintings"
                className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
                Materials / Medium
              </label>
              <input
                type="text"
                value={form.materials}
                onChange={(e) =>
                  setForm({ ...form, materials: e.target.value })
                }
                className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
                Dimensions
              </label>
              <input
                type="text"
                value={form.dimensions}
                onChange={(e) =>
                  setForm({ ...form, dimensions: e.target.value })
                }
                className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
                Orientation
              </label>
              <select
                value={form.orientation}
                onChange={(e) =>
                  setForm({ ...form, orientation: e.target.value })
                }
                className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
              >
                {[
                  'Portrait',
                  'Landscape',
                  'Square',
                  '3D / Free-standing',
                  'Site-specific',
                ].map((o) => (
                  <option key={o} value={o}>
                    {o}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
                Availability
              </label>
              <select
                value={form.availability}
                onChange={(e) =>
                  setForm({ ...form, availability: e.target.value })
                }
                className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
              >
                {[
                  'Available',
                  'Commission Available',
                  'Sold',
                  'Private Collection',
                ].map((a) => (
                  <option key={a} value={a}>
                    {a}
                  </option>
                ))}
              </select>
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
                <option value="draft">Draft (Unpublished)</option>
              </select>
            </div>
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
              Short Description
            </label>
            <input
              type="text"
              value={form.shortDescription}
              onChange={(e) =>
                setForm({ ...form, shortDescription: e.target.value })
              }
              className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
            />
          </div>

          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
              Full Description *
            </label>
            <textarea
              rows={4}
              required
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
            />
          </div>

          <div className="flex flex-wrap gap-6 text-sm">
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.featured}
                onChange={(e) =>
                  setForm({ ...form, featured: e.target.checked })
                }
              />
              <span>Featured on Home Page</span>
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.customizable}
                onChange={(e) =>
                  setForm({ ...form, customizable: e.target.checked })
                }
              />
              <span>Customizable Commission</span>
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.isPlaceholder}
                onChange={(e) =>
                  setForm({ ...form, isPlaceholder: e.target.checked })
                }
              />
              <span>Mark as Placeholder</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="bg-[#242321] px-7 py-3 text-xs uppercase tracking-[0.2em] text-white hover:bg-[#A9684D]"
          >
            {saving ? 'Saving...' : 'Save Artwork'}
          </button>
        </form>
      )}

      <div className="overflow-x-auto border border-[#594638]/15 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#594638]/15 bg-[#EAE2D5]/50 text-xs uppercase tracking-[0.16em] text-[#594638]">
            <tr>
              <th className="px-4 py-3">Artwork</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3">Featured</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#594638]/10">
            {artworks.map((art) => {
              const cover = getCoverImage(art);
              return (
                <tr key={art._id}>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      {cover?.url && (
                        <img
                          src={resolveImageUrl(cover.url, { width: 160 })}
                          alt={art.title}
                          className="h-12 w-12 object-cover bg-[#EAE2D5]"
                        />
                      )}
                      <div>
                        <p className="font-medium text-[#242321]">
                          {art.title}
                        </p>
                        <p className="text-xs text-[#594638]">
                          {art.dimensions || art.materials}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[#594638]">{art.category}</td>
                  <td className="px-4 py-3">
                    <span className="bg-[#EAE2D5] px-2.5 py-1 text-[10px] uppercase tracking-[0.16em] text-[#242321]">
                      {art.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-xs">
                    {art.featured ? 'Featured' : '—'}
                  </td>
                  <td className="px-4 py-3 text-right space-x-3">
                    <button
                      type="button"
                      onClick={() => openEdit(art)}
                      className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] text-[#242321] hover:text-[#A9684D]"
                    >
                      <Pencil className="h-3.5 w-3.5" /> Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(art._id)}
                      className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] text-red-700 hover:text-red-900"
                    >
                      <Trash2 className="h-3.5 w-3.5" /> Delete
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
