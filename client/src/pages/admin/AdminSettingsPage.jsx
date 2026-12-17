import { useEffect, useState } from 'react';
import { api } from '../../services/api';
import { useSettings } from '../../context/SettingsContext';
import MediaUploader from '../../components/admin/MediaUploader';

export default function AdminSettingsPage() {
  const { settings, refreshSettings } = useSettings();
  const [form, setForm] = useState(settings);
  const [saving, setSaving] = useState(false);
  const [savedNotice, setSavedNotice] = useState('');

  useEffect(() => {
    setForm(settings);
  }, [settings]);

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    setSavedNotice('');
    try {
      await api.put('/settings', form);
      await refreshSettings();
      setSavedNotice('Studio settings updated and published.');
    } catch (err) {
      setSavedNotice(err.message || 'Unable to save settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-8 max-w-4xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-3xl text-[#242321]">
            Website Settings
          </h1>
          <p className="mt-1 text-sm text-[#594638]">
            Update biography, hero copy, profile &amp; hero photography, contact
            details, social URLs, and SEO metadata.
          </p>
        </div>
        <button
          type="submit"
          disabled={saving}
          className="bg-[#242321] px-6 py-3 text-xs uppercase tracking-[0.2em] text-white hover:bg-[#A9684D]"
        >
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </div>

      {savedNotice && (
        <div className="border border-[#A9684D]/40 bg-white px-4 py-3 text-sm text-[#242321]">
          {savedNotice}
        </div>
      )}

      <div className="space-y-5 border border-[#594638]/15 bg-white p-6">
        <h2 className="font-serif text-xl text-[#242321]">Hero &amp; Identity</h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
              Artist Name
            </label>
            <input
              value={form.artistName || ''}
              onChange={(e) => setForm({ ...form, artistName: e.target.value })}
              className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
              Location
            </label>
            <input
              value={form.location || ''}
              onChange={(e) => setForm({ ...form, location: e.target.value })}
              className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
              Hero Main Heading
            </label>
            <input
              value={form.heroTitle || ''}
              onChange={(e) => setForm({ ...form, heroTitle: e.target.value })}
              className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
              Hero Supporting Text
            </label>
            <input
              value={form.heroSubtitle || ''}
              onChange={(e) =>
                setForm({ ...form, heroSubtitle: e.target.value })
              }
              className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
            />
          </div>
        </div>

        <MediaUploader
          images={form.heroImage?.url ? [form.heroImage] : []}
          onChange={(imgs) =>
            setForm((f) => ({
              ...f,
              heroImage: imgs[0] || { url: '', publicId: '', alt: '' },
            }))
          }
          folder="settings"
          multiple={false}
          label="Hero Background Image"
        />

        <MediaUploader
          images={form.profileImage?.url ? [form.profileImage] : []}
          onChange={(imgs) =>
            setForm((f) => ({
              ...f,
              profileImage: imgs[0] || { url: '', publicId: '', alt: '' },
            }))
          }
          folder="settings"
          multiple={false}
          label="Artist Portrait Image"
        />
      </div>

      <div className="space-y-5 border border-[#594638]/15 bg-white p-6">
        <h2 className="font-serif text-xl text-[#242321]">
          Biography &amp; Storytelling
        </h2>
        <div>
          <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
            Short Introduction
          </label>
          <textarea
            rows={2}
            value={form.shortIntro || ''}
            onChange={(e) => setForm({ ...form, shortIntro: e.target.value })}
            className="mt-1.5 w-full border border-[#594638]/25 p-3 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
            Biography
          </label>
          <textarea
            rows={4}
            value={form.biography || ''}
            onChange={(e) => setForm({ ...form, biography: e.target.value })}
            className="mt-1.5 w-full border border-[#594638]/25 p-3 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
            Artist Statement
          </label>
          <textarea
            rows={3}
            value={form.artistStatement || ''}
            onChange={(e) =>
              setForm({ ...form, artistStatement: e.target.value })
            }
            className="mt-1.5 w-full border border-[#594638]/25 p-3 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
            Artistic Philosophy
          </label>
          <textarea
            rows={3}
            value={form.artisticPhilosophy || ''}
            onChange={(e) =>
              setForm({ ...form, artisticPhilosophy: e.target.value })
            }
            className="mt-1.5 w-full border border-[#594638]/25 p-3 text-sm"
          />
        </div>
      </div>

      <div className="space-y-5 border border-[#594638]/15 bg-white p-6">
        <h2 className="font-serif text-xl text-[#242321]">
          Contact &amp; Social Media Links
        </h2>
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
              Contact Email
            </label>
            <input
              type="email"
              value={form.contact?.email || ''}
              onChange={(e) =>
                setForm({
                  ...form,
                  contact: { ...form.contact, email: e.target.value },
                })
              }
              className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
              Phone Number
            </label>
            <input
              value={form.contact?.phone || ''}
              onChange={(e) =>
                setForm({
                  ...form,
                  contact: { ...form.contact, phone: e.target.value },
                })
              }
              className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
              WhatsApp Number (with country code, e.g. 9198...)
            </label>
            <input
              value={form.contact?.whatsappNumber || ''}
              onChange={(e) =>
                setForm({
                  ...form,
                  contact: { ...form.contact, whatsappNumber: e.target.value },
                })
              }
              className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
            />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
              Google Maps URL
            </label>
            <input
              value={form.contact?.googleMapsUrl || ''}
              onChange={(e) =>
                setForm({
                  ...form,
                  contact: { ...form.contact, googleMapsUrl: e.target.value },
                })
              }
              className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
            />
          </div>
          {['instagram', 'facebook', 'pinterest', 'youtube'].map((net) => (
            <div key={net}>
              <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
                {net} URL (only shown when filled)
              </label>
              <input
                value={form.socialLinks?.[net] || ''}
                onChange={(e) =>
                  setForm({
                    ...form,
                    socialLinks: {
                      ...form.socialLinks,
                      [net]: e.target.value,
                    },
                  })
                }
                className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
              />
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4 border border-[#594638]/15 bg-white p-6">
        <h2 className="font-serif text-xl text-[#242321]">SEO Information</h2>
        <div>
          <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
            Default Site Title
          </label>
          <input
            value={form.seo?.siteTitle || ''}
            onChange={(e) =>
              setForm({
                ...form,
                seo: { ...form.seo, siteTitle: e.target.value },
              })
            }
            className="mt-1.5 w-full border border-[#594638]/25 px-3 py-2 text-sm"
          />
        </div>
        <div>
          <label className="block text-xs uppercase tracking-[0.16em] text-[#594638]">
            Default Meta Description
          </label>
          <textarea
            rows={2}
            value={form.seo?.metaDescription || ''}
            onChange={(e) =>
              setForm({
                ...form,
                seo: { ...form.seo, metaDescription: e.target.value },
              })
            }
            className="mt-1.5 w-full border border-[#594638]/25 p-3 text-sm"
          />
        </div>
      </div>
    </form>
  );
}
