import { useEffect, useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { api } from '../../services/api';
import MediaUploader from '../../components/admin/MediaUploader';

const PROJECT_CATEGORIES = [
  'Residential Interior Art',
  'Commercial Interior Art',
  'Wall Murals',
  '3D Wall Art',
  'Sculpture Installation',
  'Custom Canvas Commission',
];

const EMPTY_PROJECT = {
  title: '',
  category: 'Residential Interior Art',
  roomOrSpaceType: '',
  location: '',
  clientType: '',
  description: '',
  creativeConcept: '',
  materialsUsed: '',
  artisticTechniques: '',
  challengesAndExecution: '',
  finalOutcome: '',
  images: [],
  featured: false,
  status: 'published',
  isPlaceholder: false,
};

export default function AdminProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_PROJECT);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  const load = () => {
    api
      .get('/projects/admin/all')
      .then((res) => setProjects(res.data?.data || []))
      .catch(() => {});
  };

  useEffect(() => {
    load();
  }, []);

  const openEdit = (p) => {
    setEditingId(p._id);
    setForm({
      ...EMPTY_PROJECT,
      ...p,
      images: p.images || [],
    });
    setShowForm(true);
    setError('');
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setError('');
    try {
      if (editingId) {
        await api.put(`/projects/${editingId}`, form);
      } else {
        await api.post('/projects', form);
      }
      setShowForm(false);
      load();
    } catch (err) {
      setError(err.message || 'Unable to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this project?')) return;
    await api.delete(`/projects/${id}`);
    load();
  };

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-3xl text-[#242321]">
            Project &amp; Case Study Management
          </h1>
          <p className="mt-1 text-sm text-[#594638]">
            Create, edit, publish, or unpublish architectural art projects.
          </p>
        </div>
        <button
          type="button"
          onClick={() => {
            setEditingId(null);
            setForm(EMPTY_PROJECT);
            setShowForm(true);
            setError('');
          }}
          className="inline-flex items-center gap-2 bg-[#242321] px-5 py-3 text-xs uppercase tracking-[0.18em] text-white hover:bg-[#A9684D]"
        >
          <Plus className="h-4 w-4" /> Add Project
        </button>
      </div>

      {showForm && (
        <form
          onSubmit={handleSave}
          className="space-y-5 border border-[#594638]/20 bg-white p-6 sm:p-8"
        >
          <div className="flex items-center justify-between border-b border-[#594638]/15 pb-4">
            <h2 className="font-serif text-2xl text-[#242321]">
              {editingId ? 'Edit Project' : 'New Project'}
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
            images={form.images}
            onChange={(imgs) => setForm((f) => ({ ...f, images: imgs }))}
            folder="projects"
            label="Project Photographs"
          />

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
                Project Title *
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
                {PROJECT_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
                Room / Space Type
              </label>
              <input
                type="text"
                value={form.roomOrSpaceType}
                onChange={(e) =>
                  setForm({ ...form, roomOrSpaceType: e.target.value })
                }
                className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
                Location
              </label>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
                Client / Project Type
              </label>
              <input
                type="text"
                value={form.clientType}
                onChange={(e) =>
                  setForm({ ...form, clientType: e.target.value })
                }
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
              Description *
            </label>
            <textarea
              rows={3}
              required
              value={form.description}
              onChange={(e) =>
                setForm({ ...form, description: e.target.value })
              }
              className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
                Creative Concept
              </label>
              <textarea
                rows={2}
                value={form.creativeConcept}
                onChange={(e) =>
                  setForm({ ...form, creativeConcept: e.target.value })
                }
                className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
                Materials Used
              </label>
              <textarea
                rows={2}
                value={form.materialsUsed}
                onChange={(e) =>
                  setForm({ ...form, materialsUsed: e.target.value })
                }
                className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
                Challenges &amp; Execution
              </label>
              <textarea
                rows={2}
                value={form.challengesAndExecution}
                onChange={(e) =>
                  setForm({ ...form, challengesAndExecution: e.target.value })
                }
                className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
                Final Outcome
              </label>
              <textarea
                rows={2}
                value={form.finalOutcome}
                onChange={(e) =>
                  setForm({ ...form, finalOutcome: e.target.value })
                }
                className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
              />
            </div>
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
              <span>Featured on Home</span>
            </label>
            <label className="inline-flex items-center gap-2">
              <input
                type="checkbox"
                checked={form.isPlaceholder}
                onChange={(e) =>
                  setForm({ ...form, isPlaceholder: e.target.checked })
                }
              />
              <span>Placeholder Case Study</span>
            </label>
          </div>

          <button
            type="submit"
            disabled={saving}
            className="bg-[#242321] px-7 py-3 text-xs uppercase tracking-[0.2em] text-white hover:bg-[#A9684D]"
          >
            {saving ? 'Saving...' : 'Save Project'}
          </button>
        </form>
      )}

      <div className="overflow-x-auto border border-[#594638]/15 bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#594638]/15 bg-[#EAE2D5]/50 text-xs uppercase tracking-[0.16em] text-[#594638]">
            <tr>
              <th className="px-4 py-3">Title</th>
              <th className="px-4 py-3">Category</th>
              <th className="px-4 py-3">Location</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#594638]/10">
            {projects.map((p) => (
              <tr key={p._id}>
                <td className="px-4 py-3 font-medium text-[#242321]">
                  {p.title}
                </td>
                <td className="px-4 py-3 text-[#594638]">{p.category}</td>
                <td className="px-4 py-3 text-[#594638]">{p.location || '—'}</td>
                <td className="px-4 py-3">
                  <span className="bg-[#EAE2D5] px-2.5 py-1 text-[10px] uppercase tracking-[0.16em]">
                    {p.status}
                  </span>
                </td>
                <td className="px-4 py-3 text-right space-x-3">
                  <button
                    type="button"
                    onClick={() => openEdit(p)}
                    className="inline-flex items-center gap-1 text-xs uppercase tracking-[0.14em] hover:text-[#A9684D]"
                  >
                    <Pencil className="h-3.5 w-3.5" /> Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(p._id)}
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
