import SeoHead from '../components/common/SeoHead';

export default function LegalPage({ mode = 'privacy' }) {
  const isPrivacy = mode === 'privacy';
  const title = isPrivacy ? 'Privacy Policy' : 'Terms & Conditions';

  return (
    <>
      <SeoHead
        title={title}
        description={`${title} for Suraj Manjhi Artist Portfolio Studio.`}
        path={isPrivacy ? '/privacy-policy' : '/terms-and-conditions'}
      />
      <section className="pt-36 pb-24 lg:pt-44">
        <div className="mx-auto max-w-3xl px-6 lg:px-10">
          <div className="glass-surface rounded-3xl p-8 sm:p-12 space-y-6">
            <p className="text-xs uppercase tracking-[0.26em] text-[#C6A77B]">
              Studio Information
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl text-[#FFFFFF]">
              {title}
            </h1>
            {isPrivacy ? (
              <div className="space-y-4 text-base leading-relaxed text-[#B7ADA0]">
                <p>
                  When you submit a commission or project inquiry through this
                  website, the contact details, project notes, and reference
                  images you provide are used solely to review your request and
                  communicate regarding your artistic project.
                </p>
                <p>
                  Inquiry data is never sold or shared with third-party marketing
                  lists. You may request removal of your submitted inquiry details
                  at any time by contacting the studio.
                </p>
              </div>
            ) : (
              <div className="space-y-4 text-base leading-relaxed text-[#B7ADA0]">
                <p>
                  All original artworks, sculptures, paintings, wall murals, and
                  custom designs displayed on this portfolio remain the
                  intellectual property of Suraj Manjhi unless explicitly agreed
                  otherwise in writing.
                </p>
                <p>
                  Custom commissions, dimensions, timelines, and delivery or
                  installation schedules are finalized through a written studio
                  proposal following the initial discussion and concept approval
                  stages.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
