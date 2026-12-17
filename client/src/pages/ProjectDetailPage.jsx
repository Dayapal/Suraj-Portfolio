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
        <div className="h-[460px] animate-pulse bg-[#EAE2D5]" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-6 pt-40 pb-28 text-center">
        <h1 className="font-serif text-4xl text-[#242321]">
          Project Not Found
        </h1>
        <Link
          to="/projects"
          className="mt-8 inline-flex items-center gap-2 bg-[#242321] px-6 py-3 text-xs uppercase tracking-[0.2em] text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Projects
        </Link>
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
            className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#594638] hover:text-[#A9684D]"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to Projects
          </Link>

          <header className="mt-8 max-w-4xl">
            <p className="text-xs uppercase tracking-[0.26em] text-[#A9684D]">
              {project.category}
              {project.isPlaceholder ? ' · Illustrative Case Study' : ''}
            </p>
            <h1 className="mt-4 font-serif text-4xl sm:text-6xl leading-[1.08] text-[#242321]">
              {project.title}
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-[#594638]">
              {project.description}
            </p>
          </header>

          <dl className="mt-10 grid gap-6 border-y border-[#594638]/15 py-6 text-sm sm:grid-cols-2 lg:grid-cols-4">
            {project.location && (
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-[#594638]/75">
                  Location
                </dt>
                <dd className="mt-1 text-[#242321]">{project.location}</dd>
              </div>
            )}
            {project.clientType && (
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-[#594638]/75">
                  Client / Project Type
                </dt>
                <dd className="mt-1 text-[#242321]">{project.clientType}</dd>
              </div>
            )}
            {project.roomOrSpaceType && (
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-[#594638]/75">
                  Space
                </dt>
                <dd className="mt-1 text-[#242321]">
                  {project.roomOrSpaceType}
                </dd>
              </div>
            )}
            {project.materialsUsed && (
              <div>
                <dt className="text-[11px] uppercase tracking-[0.2em] text-[#594638]/75">
                  Materials
                </dt>
                <dd className="mt-1 text-[#242321]">{project.materialsUsed}</dd>
              </div>
            )}
          </dl>

          <div className="mt-12">
            <GalleryImage
              src={cover?.url}
              alt={cover?.alt || project.title}
              aspectClass="aspect-[16/9]"
              eager
            />
          </div>

          <div className="mt-16 grid gap-12 lg:grid-cols-2">
            {project.creativeConcept && (
              <div className="border-t border-[#594638]/15 pt-6">
                <h2 className="text-xs uppercase tracking-[0.24em] text-[#A9684D]">
                  Creative Concept
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#242321]/90">
                  {project.creativeConcept}
                </p>
              </div>
            )}
            {project.artisticTechniques && (
              <div className="border-t border-[#594638]/15 pt-6">
                <h2 className="text-xs uppercase tracking-[0.24em] text-[#A9684D]">
                  Artistic Techniques
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#242321]/90">
                  {project.artisticTechniques}
                </p>
              </div>
            )}
            {project.challengesAndExecution && (
              <div className="border-t border-[#594638]/15 pt-6">
                <h2 className="text-xs uppercase tracking-[0.24em] text-[#A9684D]">
                  Challenges &amp; Execution
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#242321]/90">
                  {project.challengesAndExecution}
                </p>
              </div>
            )}
            {project.finalOutcome && (
              <div className="border-t border-[#594638]/15 pt-6">
                <h2 className="text-xs uppercase tracking-[0.24em] text-[#A9684D]">
                  Final Outcome
                </h2>
                <p className="mt-3 text-base leading-relaxed text-[#242321]/90">
                  {project.finalOutcome}
                </p>
              </div>
            )}
          </div>

          {project.beforeImage?.url && project.afterImage?.url && (
            <div className="mt-16">
              <h2 className="mb-5 font-serif text-3xl text-[#242321]">
                Space Transformation
              </h2>
              <BeforeAfterSlider
                beforeImage={project.beforeImage}
                afterImage={project.afterImage}
              />
            </div>
          )}

          {project.images?.length > 1 && (
            <div className="mt-16 grid gap-8 md:grid-cols-2">
              {project.images.slice(1).map((img, i) => (
                <figure key={img._id || i}>
                  <GalleryImage
                    src={img.url}
                    alt={img.alt || project.title}
                    aspectClass="aspect-[4/3]"
                  />
                  {img.caption && (
                    <figcaption className="mt-2 text-xs text-[#594638]">
                      {img.caption}
                    </figcaption>
                  )}
                </figure>
              ))}
            </div>
          )}

          {otherProjects.length > 0 && (
            <div className="mt-24 border-t border-[#594638]/15 pt-14">
              <h2 className="font-serif text-3xl text-[#242321]">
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
                      <GalleryImage
                        src={itemCover?.url}
                        alt={itemCover?.alt || item.title}
                        aspectClass="aspect-[16/10]"
                        imgClassName="group-hover:scale-[1.03]"
                      />
                      <h3 className="mt-4 font-serif text-2xl text-[#242321] group-hover:text-[#A9684D]">
                        {item.title}
                      </h3>
                      <span className="mt-1 inline-flex items-center gap-2 text-xs uppercase tracking-[0.2em] text-[#594638]">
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
