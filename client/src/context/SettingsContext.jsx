import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../services/api';

const DEFAULT_SETTINGS = {
  artistName: 'Suraj Manjhi',
  tagline: 'Artist | Sculptor | Painter | Interior Wall Artist',
  location: 'Arjangarh, Delhi, India',
  heroTitle: 'Art That Gives Life to Spaces.',
  heroSubtitle: 'Sculpture, Painting & Interior Wall Art.',
  heroImage: {
    url: '/images/placeholders/hero-atelier.jpg',
    alt: 'Contemporary sculpture and textured canvas painting in sunlit atelier',
  },
  profileImage: {
    url: '/images/placeholders/artist-studio.jpg',
    alt: 'Artist working in studio',
  },
  shortIntro:
    'Working from Arjangarh in Delhi, Suraj Manjhi creates sculptures, original canvas paintings, and architectural wall art shaped to converse with light, material, and lived spaces.',
  aboutHeadline: 'Every Creation Begins With an Imagination.',
  biography: '',
  artistStatement: '',
  artisticPhilosophy: '',
  creativeInspiration: '',
  artisticApproach: '',
  materialsAndTechniques: '',
  creativeJourney: '',
  contact: {
    email: '',
    phone: '',
    whatsappNumber: '',
    googleMapsUrl: '',
    studioAddressNote: 'Arjangarh, New Delhi, India (Studio visits by appointment)',
  },
  socialLinks: {
    instagram: '',
    facebook: '',
    pinterest: '',
    youtube: '',
  },
  seo: {
    siteTitle: 'Suraj Manjhi | Sculptor, Painter & Interior Wall Artist in Delhi',
    metaDescription:
      'Contemporary sculptures, custom canvas paintings, interior wall art, and bespoke murals by Suraj Manjhi in Arjangarh, Delhi, India.',
    ogImage: '/images/placeholders/hero-atelier.jpg',
  },
};

const SettingsContext = createContext({
  settings: DEFAULT_SETTINGS,
  loading: true,
  refreshSettings: async () => {},
});

export function SettingsProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [loading, setLoading] = useState(true);

  const refreshSettings = useCallback(async () => {
    try {
      const { data } = await api.get('/settings');
      if (data?.data) {
        setSettings((prev) => ({
          ...prev,
          ...data.data,
          contact: { ...prev.contact, ...(data.data.contact || {}) },
          socialLinks: { ...prev.socialLinks, ...(data.data.socialLinks || {}) },
          seo: { ...prev.seo, ...(data.data.seo || {}) },
        }));
      }
    } catch {
      // Retain default fallback settings if API is temporarily unreachable
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshSettings();
  }, [refreshSettings]);

  return (
    <SettingsContext.Provider value={{ settings, loading, refreshSettings }}>
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
