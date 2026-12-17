import { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  CheckCircle2,
  MapPin,
  MessageCircle,
  Upload,
  AlertCircle,
} from 'lucide-react';
import { api } from '../services/api';
import { useSettings } from '../context/SettingsContext';
import SeoHead from '../components/common/SeoHead';
import Reveal from '../components/common/Reveal';

const SERVICE_OPTIONS = [
  'Custom Sculpture Design',
  'Handmade Sculpture',
  'Canvas Painting',
  'Custom Painting',
  'Interior Wall Painting',
  'Wall Murals',
  'Residential Wall Art',
  'Commercial Wall Art',
  'Decorative Art Installations',
  'Customized Art Commissions',
];

const PROJECT_TYPES = [
  'Residential Home / Villa / Apartment',
  'Living Room / Bedroom Feature Wall',
  'Hotel / Hospitality Space',
  'Restaurant / Café',
  'Corporate Office / Workspace',
  'Art Gallery / Private Collection',
  'Other Custom Project',
];

const contactFormSchema = z.object({
  fullName: z.string().trim().min(2, 'Please enter your full name'),
  email: z.string().trim().email('Please enter a valid email address'),
  phone: z.string().trim().min(7, 'Please enter a valid phone number'),
  serviceInterestedIn: z.string().min(2, 'Please select a service'),
  projectType: z.string().min(2, 'Please select a project type'),
  budgetRange: z.string().optional().default(''),
  projectDescription: z
    .string()
    .trim()
    .min(15, 'Please share at least 15 characters about your project or space'),
  website: z.string().optional().default(''), // honeypot
});

export default function ContactPage() {
  const { settings } = useSettings();
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';
  const preselectedArtwork = searchParams.get('artwork') || '';

  const [files, setFiles] = useState([]);
  const [submitState, setSubmitState] = useState({
    status: 'idle', // 'idle' | 'submitting' | 'success' | 'error'
    message: '',
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      fullName: '',
      email: '',
      phone: '',
      serviceInterestedIn: SERVICE_OPTIONS.includes(preselectedService)
        ? preselectedService
        : SERVICE_OPTIONS[0],
      projectType: PROJECT_TYPES[0],
      budgetRange: '',
      projectDescription: preselectedArtwork
        ? `Inquiry regarding inspiration/commission related to: ${preselectedArtwork}. `
        : '',
      website: '',
    },
  });

  const handleFilesChange = (e) => {
    const selected = Array.from(e.target.files || []).slice(0, 5);
    setFiles(selected);
  };

  const onSubmit = async (values) => {
    setSubmitState({ status: 'submitting', message: '' });
    try {
      const formData = new FormData();
      Object.entries(values).forEach(([k, v]) => formData.append(k, v ?? ''));
      files.forEach((file) => formData.append('referenceImages', file));

      const { data } = await api.post('/inquiries', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      setSubmitState({
        status: 'success',
        message:
          data?.message ||
          'Thank you. Your inquiry has been received by the studio.',
      });
      setFiles([]);
      reset();
    } catch (err) {
      setSubmitState({
        status: 'error',
        message: err.message || 'Unable to submit your inquiry right now.',
      });
    }
  };

  const whatsappDigits = (settings.contact?.whatsappNumber || '').replace(
    /[^\d]/g,
    ''
  );

  return (
    <>
      <SeoHead
        title="Contact & Commissions"
        description="Inquire about custom sculptures, paintings, interior wall art, or wall murals with Suraj Manjhi in Arjangarh, Delhi, India."
        path="/contact"
      />

      <section className="pt-36 pb-24 lg:pt-44 lg:pb-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.28em] text-[#A9684D]">
              Studio Inquiries
            </p>
            <h1 className="mt-4 max-w-3xl font-serif text-4xl sm:text-6xl text-[#242321]">
              Let&apos;s Create Together
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#594638]">
              Share your space, dimensions, or creative vision. Whether you are
              an interior designer, architect, homeowner, or collector, we
              welcome thoughtful collaborations.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-14 lg:grid-cols-12">
            {/* Studio Details Column */}
            <Reveal className="lg:col-span-4 space-y-8">
              <div className="border-t border-[#594638]/20 pt-6">
                <p className="text-xs uppercase tracking-[0.22em] text-[#A9684D]">
                  Artist &amp; Studio
                </p>
                <h2 className="mt-2 font-serif text-2xl text-[#242321]">
                  {settings.artistName || 'Suraj Manjhi'}
                </h2>
                <p className="mt-1 text-sm text-[#594638]">
                  {settings.tagline}
                </p>
                <div className="mt-4 flex items-start gap-2.5 text-sm text-[#242321]">
                  <MapPin className="h-4 w-4 shrink-0 text-[#A9684D] mt-0.5" />
                  <span>
                    {settings.contact?.studioAddressNote ||
                      settings.location ||
                      'Arjangarh, Delhi, India'}
                  </span>
                </div>
              </div>

              <div className="border-t border-[#594638]/20 pt-6 space-y-4 text-sm">
                <p className="text-xs uppercase tracking-[0.22em] text-[#A9684D]">
                  Direct Contact Details
                </p>
                <div>
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-[#594638]/75">
                    Email
                  </span>
                  {settings.contact?.email ? (
                    <a
                      href={`mailto:${settings.contact.email}`}
                      className="text-[#242321] hover:text-[#A9684D]"
                    >
                      {settings.contact.email}
                    </a>
                  ) : (
                    <span className="text-[#594638]/75 italic">
                      Configurable via Admin Studio Settings
                    </span>
                  )}
                </div>

                <div>
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-[#594638]/75">
                    Phone
                  </span>
                  {settings.contact?.phone ? (
                    <a
                      href={`tel:${settings.contact.phone}`}
                      className="text-[#242321] hover:text-[#A9684D]"
                    >
                      {settings.contact.phone}
                    </a>
                  ) : (
                    <span className="text-[#594638]/75 italic">
                      Configurable via Admin Studio Settings
                    </span>
                  )}
                </div>

                <div>
                  <span className="block text-[11px] uppercase tracking-[0.18em] text-[#594638]/75">
                    Instagram &amp; Location Map
                  </span>
                  <div className="mt-1 flex flex-wrap gap-4">
                    {settings.socialLinks?.instagram ? (
                      <a
                        href={settings.socialLinks.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[#A9684D] underline-offset-4 hover:text-[#A9684D]"
                      >
                        Instagram
                      </a>
                    ) : (
                      <span className="text-[#594638]/75 italic">
                        Instagram link configurable in Admin
                      </span>
                    )}
                    {settings.contact?.googleMapsUrl && (
                      <a
                        href={settings.contact.googleMapsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline decoration-[#A9684D] underline-offset-4 hover:text-[#A9684D]"
                      >
                        Open Google Maps
                      </a>
                    )}
                  </div>
                </div>
              </div>

              <div className="border border-[#594638]/15 bg-[#EAE2D5]/55 p-6">
                <p className="text-xs uppercase tracking-[0.22em] text-[#A9684D]">
                  WhatsApp Inquiry
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#594638]">
                  Prefer sharing room dimensions or inspiration quickly over
                  WhatsApp?
                </p>
                {whatsappDigits.length >= 8 ? (
                  <a
                    href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
                      'Hello Suraj Manjhi Studio, I would like to discuss a custom art project.'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex items-center gap-2 bg-[#242321] px-5 py-3 text-xs uppercase tracking-[0.18em] text-white transition hover:bg-[#A9684D]"
                  >
                    <MessageCircle className="h-4 w-4" /> Message on WhatsApp
                  </a>
                ) : (
                  <p className="mt-3 text-xs italic text-[#594638]/80">
                    WhatsApp number can be added in Admin Studio Settings to
                    activate one-click WhatsApp chat. Use the inquiry form
                    alongside in the meantime.
                  </p>
                )}
              </div>
            </Reveal>

            {/* Inquiry Form Column */}
            <Reveal delay={0.1} className="lg:col-span-8">
              <form
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="space-y-6 bg-white/80 p-8 sm:p-10 border border-[#594638]/12"
              >
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    {...register('website')}
                  />
                </div>

                {submitState.status === 'success' && (
                  <div
                    role="status"
                    className="flex items-start gap-3 border border-[#A9684D]/40 bg-[#F7F4EE] p-4 text-sm text-[#242321]"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#A9684D]" />
                    <p>{submitState.message}</p>
                  </div>
                )}

                {submitState.status === 'error' && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 border border-red-300 bg-red-50 p-4 text-sm text-red-900"
                  >
                    <AlertCircle className="h-5 w-5 shrink-0" />
                    <p>{submitState.message}</p>
                  </div>
                )}

                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-xs uppercase tracking-[0.18em] text-[#594638]"
                    >
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      {...register('fullName')}
                      className="mt-2 w-full border-b border-[#594638]/30 bg-transparent py-2.5 text-sm text-[#242321] focus:border-[#A9684D] focus:outline-none"
                      placeholder="Your full name"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-700">
                        {errors.fullName.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-xs uppercase tracking-[0.18em] text-[#594638]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      {...register('email')}
                      className="mt-2 w-full border-b border-[#594638]/30 bg-transparent py-2.5 text-sm text-[#242321] focus:border-[#A9684D] focus:outline-none"
                      placeholder="you@example.com"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs text-red-700">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block text-xs uppercase tracking-[0.18em] text-[#594638]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      {...register('phone')}
                      className="mt-2 w-full border-b border-[#594638]/30 bg-transparent py-2.5 text-sm text-[#242321] focus:border-[#A9684D] focus:outline-none"
                      placeholder="+91 ..."
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs text-red-700">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="serviceInterestedIn"
                      className="block text-xs uppercase tracking-[0.18em] text-[#594638]"
                    >
                      Service Interested In *
                    </label>
                    <select
                      id="serviceInterestedIn"
                      {...register('serviceInterestedIn')}
                      className="mt-2 w-full border-b border-[#594638]/30 bg-transparent py-2.5 text-sm text-[#242321] focus:border-[#A9684D] focus:outline-none"
                    >
                      {SERVICE_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="projectType"
                      className="block text-xs uppercase tracking-[0.18em] text-[#594638]"
                    >
                      Project Type *
                    </label>
                    <select
                      id="projectType"
                      {...register('projectType')}
                      className="mt-2 w-full border-b border-[#594638]/30 bg-transparent py-2.5 text-sm text-[#242321] focus:border-[#A9684D] focus:outline-none"
                    >
                      {PROJECT_TYPES.map((type) => (
                        <option key={type} value={type}>
                          {type}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="budgetRange"
                      className="block text-xs uppercase tracking-[0.18em] text-[#594638]"
                    >
                      Estimated Budget Range (Optional)
                    </label>
                    <input
                      id="budgetRange"
                      type="text"
                      {...register('budgetRange')}
                      className="mt-2 w-full border-b border-[#594638]/30 bg-transparent py-2.5 text-sm text-[#242321] focus:border-[#A9684D] focus:outline-none"
                      placeholder="Optional — quoted after design discussion"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="projectDescription"
                    className="block text-xs uppercase tracking-[0.18em] text-[#594638]"
                  >
                    Project Description *
                  </label>
                  <textarea
                    id="projectDescription"
                    rows={4}
                    {...register('projectDescription')}
                    className="mt-2 w-full border border-[#594638]/25 bg-transparent p-3.5 text-sm text-[#242321] focus:border-[#A9684D] focus:outline-none"
                    placeholder="Share room dimensions, wall size, preferred medium or style, location, and desired timeline..."
                  />
                  {errors.projectDescription && (
                    <p className="mt-1 text-xs text-red-700">
                      {errors.projectDescription.message}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="referenceImages"
                    className="block text-xs uppercase tracking-[0.18em] text-[#594638]"
                  >
                    Upload Reference Images (Optional · up to 5 images)
                  </label>
                  <label
                    htmlFor="referenceImages"
                    className="mt-2 flex cursor-pointer items-center justify-between border border-dashed border-[#594638]/35 bg-[#F7F4EE]/60 px-4 py-4 text-sm text-[#594638] transition hover:border-[#A9684D]"
                  >
                    <span className="flex items-center gap-2.5">
                      <Upload className="h-4 w-4 text-[#A9684D]" />
                      {files.length > 0
                        ? `${files.length} image(s) selected`
                        : 'Attach wall photos, room elevation, or inspiration images'}
                    </span>
                    <span className="text-xs uppercase tracking-[0.16em] text-[#242321]">
                      Browse
                    </span>
                  </label>
                  <input
                    id="referenceImages"
                    type="file"
                    multiple
                    accept="image/jpeg,image/png,image/webp,image/avif"
                    onChange={handleFilesChange}
                    className="sr-only"
                  />
                  {files.length > 0 && (
                    <ul className="mt-2 flex flex-wrap gap-2 text-xs text-[#594638]">
                      {files.map((file, idx) => (
                        <li
                          key={`${file.name}-${idx}`}
                          className="bg-[#EAE2D5] px-2.5 py-1"
                        >
                          {file.name}
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={submitState.status === 'submitting'}
                    className="inline-flex items-center justify-center bg-[#242321] px-9 py-4 text-xs uppercase tracking-[0.22em] text-[#F7F4EE] transition hover:bg-[#A9684D] disabled:opacity-60"
                  >
                    {submitState.status === 'submitting'
                      ? 'Sending Inquiry...'
                      : 'Submit Commission Inquiry'}
                  </button>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
