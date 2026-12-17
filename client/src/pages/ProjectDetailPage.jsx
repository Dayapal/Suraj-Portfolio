import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { api } from '../services/api';
import SeoHead from '../components/common/SeoHead';
import GalleryImage from '../components/common/GalleryImage';
import BeforeAfterSlider from '../components/common/BeforeAfterSlider';
import ContactCtaSection from '../sections/ContactCtaSection';
import { getCoverImage } from '../utils/imageUrl';

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const [project, setProject] = useState(null);
  const [otherProjects, setOtherProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    api
      .get(`/projects/${slug}`)
      .then((res) => {
        setProject(res.data?.data?.project || null);
        setOtherProjects(res.data?.data?.otherProjects || []);
      })
      .catch(() => setProject(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) {
    return (
      <div className="mx-auto max-w-5xl px-6 pt-36 pb-24">
        <div className="h-[460px] rounded-2xl animate-pulse bg-[#25221F]" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-6 pt-40 pb-28 text-center">
        <div className="glass-surface rounded-3xl p-10">
          <h1 className="font-serif text-4xl text-[#FFFFFF]">
            Project Not Found
          </h1>
          <Link
            to="/projects"
            className="glass-cta-primary mt-8 inline-flex items-center gap-2 rounded-full px-6 py-3 text-xs font-medium uppercase tracking-[0.2em]"
          >
            <ArrowLeft className="h-4 w-4" /> Back to Projects
          </Link>
        </div>
      </div>
    );
  }

  const cover = getCoverImage(project);

  return (
    <>
      <SeoHead
        title={project.title}
        description={project.description}
        path={`/projects/${project.slug}`}
        image={cover?.url}
      />

      <article className="pt-32 pb-24 lg:pt-40">
        <div className="mx-auto max-w-6xl px-6 lg:px-10">
          <Link
            to="/projects"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#B7ADA0] transition hover:text-[#D9BB91]"
          >
            <ArrowLeft className="h-3.5 w-3.5 text-[#C6A77B]" /> Back to Projects
          </Link>

          <header className="mt-8 max-w-4xl">
            <p className="text-xs uppercase tracking-[0.26em] text-[#C6A77B]">
              {project.category}
              {project.isPlaceholder ? ' · Illustrative Case Study' : ''}
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-6xl leading-[1.08] text-[#FFFFFF]">
              {project.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#B7ADA0]">
              {project.description}
            </p>
          </header>

          <dl className="glass-surface mt-10 grid gap-6 rounded-2xl p-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
            {project.location && (
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-[#C6A77B]">
                  Location
                </dt>
                <dd className="mt-1 text-[#F4EDE2]">{project.location}</dd>
              </div>
            )}
            {project.clientType && (
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-[#C6A77B]">
                  Client / Project Type
                </dt>
                <dd className="mt-1 text-[#F4EDE2]">{project.clientType}</dd>
              </div>
            )}
            {project.roomOrSpaceType && (
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-[#C6A77B]">
                  Space
                </dt>
                <dd className="mt-1 text-[#F4EDE2]">
                  {project.roomOrSpaceType}
                </dd>
              </div>
            )}
            {project.materialsUsed && (
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-[#C6A77B]">
                  Materials
                </dt>
                <dd className="mt-1 text-[#F4EDE2]">{project.materialsUsed}</dd>
              </div>
            )}
          </dl>

          <div className="gallery-frame mt-12 rounded-2xl p-2.5 sm:p-3">
            <div className="overflow-hidden rounded-xl">
              <GalleryImage
                src={cover?.url}
                alt={cover?.alt || project.title}
                aspectClass="aspect-[16/9]"
                eager
              />
            </div>
          </div>

          <div className="mt-14 grid gap-8 lg:grid-cols-2">
            {project.creativeConcept && (
              <div className="glass-surface rounded-2xl p-7">
                <h2 className="text-xs uppercase tracking-[0.24em] text-[#C6A77B]">
                  Creative Concept
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#F4EDE2]/90">
                  {project.creativeConcept}
                </p>
              </div>
            )}
            {project.artisticTechniques && (
              <div className="glass-surface rounded-2xl p-7">
                <h2 className="text-xs uppercase tracking-[0.24em] text-[#C6A77B]">
                  Artistic Techniques
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#F4EDE2]/90">
                  {project.artisticTechniques}
                </p>
              </div>
            )}
            {project.challengesAndExecution && (
              <div className="glass-surface rounded-2xl p-7">
                <h2 className="text-xs uppercase tracking-[0.24em] text-[#C6A77B]">
                  Challenges &amp; Execution
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#F4EDE2]/90">
                  {project.challengesAndExecution}
                </p>
              </div>
            )}
            {project.finalOutcome && (
              <div className="glass-surface rounded-2xl p-7">
                <h2 className="text-xs uppercase tracking-[0.24em] text-[#C6A77B]">
                  Final Outcome
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#F4EDE2]/90">
                  {project.finalOutcome}
                </p>
              </div>
            )}
          </div>

          {project.beforeImage?.url && project.afterImage?.url && (
            <div className="mt-16">
              <h2 className="mb-5 font-serif text-3xl text-[#FFFFFF]">
                Space Transformation
              </h2>
              <div className="glass-surface-strong rounded-2xl p-3">
                <BeforeAfterSlider
                  beforeImage={project.beforeImage}
                  afterImage={project.afterImage}
                />
              </div>
            </div>
          )}

          {project.images?.length > 1 && (
            <div className="mt-16 grid gap-8 md:grid-cols-2">
              {project.images.slice(1).map((img, i) => (
                <figure key={img._id || i} className="gallery-frame rounded-2xl p-2.5">
                  <div className="overflow-hidden rounded-xl">
                    <GalleryImage
                      src={img.url}
                      alt={img.alt || project.title}
                      aspectClass="aspect-[4/3]"
                    />
                  </div>
                  {img.caption && (
                    <figcaption className="mt-3 px-2 pb-1 text-xs text-[#B7ADA0]">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}

          {otherProjects.length > 0 && (
            <div className="mt-24 border-t border-white/[0.12] pt-14">
              <h2 className="font-serif text-3xl text-[#FFFFFF]">
                More Case Studies
              </h2>
              <div className="mt-8 grid gap-10 md:grid-cols-2">
                {otherProjects.map((item) => {
                  const itemCover = getCoverImage(item);
                  return (
                    <Link
                      key={item._id}
                      to={`/projects/${item.slug}`}
                      className="group block"
                    >
                      <div className="gallery-frame rounded-2xl p-2.5 transition group-hover:border-[#C6A77B]/45">
                        <div className="overflow-hidden rounded-xl">
                          <GalleryImage
                            src={itemCover?.url}
                            alt={itemCover?.alt || item.title}
                            aspectClass="aspect-[16/10]"
                            imgClassName="group-hover:scale-[1.03]"
                          />
                        </div>
                      </div>
                      <h3 className="mt-4 font-serif text-2xl text-[#F4EDE2] transition group-hover:text-[#D9BB91]">
                        {item.title}
                      </h3>
                      <span className="mt-1 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#B7ADA0] group-hover:text-[#C6A77B]">
                        Explore <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </article>

      <ContactCtaSection />
    </>
  );
}
