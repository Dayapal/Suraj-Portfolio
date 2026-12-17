import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { api } from '../services/api';
import SeoHead from '../components/common/SeoHead';
import Reveal from '../components/common/Reveal';
import GalleryImage from '../components/common/GalleryImage';
import TiltCard3D from '../components/3d/TiltCard3D';
import ContactCtaSection from '../sections/ContactCtaSection';
import { getCoverImage } from '../utils/imageUrl';

export default function ProjectsPage() {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get('/projects')
      .then((res) => setProjects(res.data?.data || []))
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <>
      <SeoHead
        title="Projects & Case Studies"
        description="Architectural art projects, residential wall reliefs, and commercial mural case studies by Suraj Manjhi."
        path="/projects"
      />

      <section className="pt-36 pb-16 lg:pt-44">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.28em] text-[#A9684D]">
              Editorial Case Studies
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-6xl text-[#242321]">
              Selected Projects
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#594638]">
              An inside look at how sculpture, canvas, and wall art are
              conceptualized, materialized, and integrated into living spaces.
              Illustrative case studies below can be updated with real project
              documentation via Admin.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl space-y-20 px-6 lg:px-10">
          {loading ? (
            <div className="grid gap-10 md:grid-cols-2">
              {[1, 2].map((n) => (
                <div key={n} className="h-96 animate-pulse bg-[#EAE2D5]" />
              ))}
            </div>
          ) : (
            projects.map((project, idx) => {
              const cover = getCoverImage(project);
              return (
                <Reveal key={project._id}>
                  <article className="grid items-center gap-10 border-t border-[#594638]/15 pt-14 lg:grid-cols-12 lg:gap-14">
                    <TiltCard3D
                      maxTilt={5}
                      className={`lg:col-span-7 ${
                        idx % 2 === 1 ? 'lg:order-2' : ''
                      }`}
                    >
                      <Link
                        to={`/projects/${project.slug}`}
                        className="museum-frame p-3 block overflow-hidden"
                        data-cursor="artwork"
                      >
                        <GalleryImage
                          src={cover?.url}
                          alt={cover?.alt || project.title}
                          aspectClass="aspect-[16/10]"
                        />
                      </Link>
                    </TiltCard3D>

                    <div className="lg:col-span-5 space-y-4">
                      <p className="text-xs uppercase tracking-[0.24em] text-[#A9684D]">
                        {project.category}
                        {project.isPlaceholder ? ' · Placeholder Study' : ''}
                      </p>
                      <h2 className="font-serif text-3xl sm:text-4xl text-[#242321]">
                        <Link
                          to={`/projects/${project.slug}`}
                          className="hover:text-[#A9684D]"
                        >
                          {project.title}
                        </Link>
                      </h2>
                      <p className="text-xs uppercase tracking-[0.18em] text-[#594638]">
                        {[project.roomOrSpaceType, project.location]
                          .filter(Boolean)
                          .join(' · ')}
                      </p>
                      <p className="text-base leading-relaxed text-[#594638]">
                        {project.description}
                      </p>
                      <Link
                        to={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-3 pt-2 text-xs uppercase tracking-[0.22em] text-[#242321] hover:text-[#A9684D]"
                      >
                        Read Case Study <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </article>
                </Reveal>
              );
            })
          )}
        </div>
      </section>

      <ContactCtaSection />
    </>
  );
}
