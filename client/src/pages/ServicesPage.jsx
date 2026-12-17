import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import { api } from '../services/api';
import SeoHead from '../components/common/SeoHead';
import Reveal from '../components/common/Reveal';
import GalleryImage from '../components/common/GalleryImage';
import ArtisticProcessSection from '../sections/ArtisticProcessSection';
import ContactCtaSection from '../sections/ContactCtaSection';

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/services')
      .then((res) => setServices(res.data?.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <SeoHead
        title="Artistic Services"
        description="Custom sculpture design, handmade sculptures, canvas paintings, interior wall paintings, wall murals, and architectural commissions by Suraj Manjhi."
        path="/services"
      />

      <section className="pt-36 pb-16 lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.28em] text-[#A9684D]">
              Studio Capabilities
            </p>
            <h1 className="mt-4 max-w-4xl font-serif text-4xl sm:text-6xl text-[#242321]">
              Custom Art Services &amp; Commissions
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#594638]">
              Every artwork and wall installation is quoted individually based on
              dimensions, surface preparation, materials, and site location.
              Share your architectural drawings or room photographs to receive a
              tailored proposal.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl space-y-20 px-6 lg:px-10">
          {loading ? (
            <div className="space-y-8">
              {[1, 2, 3].map((n) => (
                <div
                  key={n}
                  className="h-64 animate-pulse bg-[#EAE2D5]/70"
                />
              ))}
            </div>
          ) : (
            services.map((service, idx) => (
              <Reveal key={service._id}>
                <article className="grid items-center gap-10 border-t border-[#594638]/15 pt-14 lg:grid-cols-12 lg:gap-14">
                  <div
                    className={`lg:col-span-6 ${
                      idx % 2 === 1 ? 'lg:order-2' : ''
                    }`}
                  >
                    <GalleryImage
                      src={service.image?.url}
                      alt={service.image?.alt || service.title}
                      aspectClass="aspect-[16/10]"
                    />
                  </div>

                  <div className="lg:col-span-6 space-y-5">
                    <span className="text-xs uppercase tracking-[0.24em] text-[#A9684D]">
                      Service {String(idx + 1).padStart(2, '0')}
                    </span>
                    <h2 className="font-serif text-3xl sm:text-4xl text-[#242321]">
                      {service.title}
                    </h2>
                    <p className="text-base leading-relaxed text-[#594638]">
                      {service.fullDescription || service.shortDescription}
                    </p>

                    <div className="grid gap-6 sm:grid-cols-2 pt-2">
                      {service.benefits?.length > 0 && (
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.2em] text-[#242321] font-medium mb-2.5">
                            Key Benefits
                          </p>
                          <ul className="space-y-2 text-sm text-[#594638]">
                            {service.benefits.map((b) => (
                              <li key={b} className="flex items-start gap-2">
                                <Check className="h-4 w-4 shrink-0 text-[#A9684D] mt-0.5" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {service.customizationOptions?.length > 0 && (
                        <div>
                          <p className="text-[11px] uppercase tracking-[0.2em] text-[#242321] font-medium mb-2.5">
                            Customization Options
                          </p>
                          <ul className="space-y-2 text-sm text-[#594638]">
                            {service.customizationOptions.map((opt) => (
                              <li key={opt} className="flex items-start gap-2">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A9684D]" />
                                <span>{opt}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>

                    <div className="pt-3">
                      <Link
                        to={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center gap-3 bg-[#242321] px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F7F4EE] transition hover:bg-[#A9684D]"
                      >
                        Request Custom Quotation{' '}
                        <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))
          )}
        </div>
      </section>

      <ArtisticProcessSection />
      <ContactCtaSection />
    </>
  );
}
