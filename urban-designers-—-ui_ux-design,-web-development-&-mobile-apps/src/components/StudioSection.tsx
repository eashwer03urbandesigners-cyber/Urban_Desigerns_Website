import { STUDIO_STORY, StudioRoute } from '../data/studioData';
import { BrandMarkCompact, LogoAsterisk, NotchArrow, PillNotchButton, SlitDivider } from './BrandLogo';

interface StudioSectionProps {
  onNavigate?: (route: StudioRoute) => void;
  showFullDetails?: boolean;
}

export function StudioSection({ onNavigate, showFullDetails = false }: StudioSectionProps) {
  return (
    <section id="studio" className="bg-[var(--white)] text-[var(--black)]">
      <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-14 lg:py-28">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="rounded-none border-2 border-[var(--black)] bg-[var(--cobalt)] p-8 text-[var(--yellow)]">
              <div className="flex items-center justify-between border-b-2 border-[var(--yellow)]/35 pb-4 text-[11px] font-bold uppercase tracking-[0.2em]">
                <span>Studio Identity</span>
                <LogoAsterisk className="h-4 w-4" strokeWidth={11} />
              </div>

              <div className="my-10 flex justify-center">
                <BrandMarkCompact
                  monolithColor="var(--yellow)"
                  slitColor="var(--cobalt)"
                  asteriskColor="var(--yellow)"
                  className="w-full max-w-[230px]"
                />
              </div>

              <div className="border-t-2 border-[var(--yellow)]/35 pt-4 font-script text-2xl font-bold text-[var(--white)]">
                “{STUDIO_STORY.tagline}”
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--cobalt)]">
              Studio Philosophy
            </p>
            <h2
              className="mt-4 font-display font-black uppercase text-[var(--black)]"
              style={{
                fontSize: 'var(--text-h2)',
                lineHeight: 0.94,
              }}
            >
              Clarity before complexity. Craft built to last.
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-[var(--black)]/85 sm:text-lg">
              {STUDIO_STORY.story}
            </p>

            <div className="mt-10 grid grid-cols-1 gap-8 border-t-2 border-[var(--black)] pt-8 sm:grid-cols-2">
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--cobalt)]">
                  Vision
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--black)]/85 sm:text-base">
                  {STUDIO_STORY.vision}
                </p>
              </div>
              <div>
                <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--cobalt)]">
                  Mission
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--black)]/85 sm:text-base">
                  {STUDIO_STORY.mission}
                </p>
              </div>
            </div>

            {!showFullDetails && onNavigate && (
              <div className="mt-9">
                <PillNotchButton
                  type="button"
                  variant="cobalt"
                  onClick={() => onNavigate('/about')}
                  data-cursor="action"
                >
                  Explore studio overview
                </PillNotchButton>
              </div>
            )}
          </div>
        </div>

        {/* 4-Pillar Approach Strip */}
        <div className="mt-20 grid grid-cols-1 gap-10 border-t-2 border-[var(--cobalt)] pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {STUDIO_STORY.approach.map((pillar) => (
            <div key={pillar.index} className="group">
              <div className="flex items-center justify-between">
                <span className="font-condensed text-3xl text-[var(--cobalt)]">{pillar.index}</span>
                <NotchArrow className="h-4 w-4 text-[var(--cobalt)] opacity-0 transition-opacity group-hover:opacity-100" />
              </div>
              <h3 className="mt-3 font-display text-lg font-extrabold uppercase text-[var(--black)]">
                {pillar.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--black)]/80">{pillar.detail}</p>
            </div>
          ))}
        </div>
      </div>
      <SlitDivider variant="yellow" />
    </section>
  );
}
