import gsap from 'gsap';
import { useEffect, useRef } from 'react';
import { STUDIO_SERVICES, STUDIO_STORY, StudioRoute } from '../data/studioData';
import { LogoAsterisk, PillNotchButton, SlitDivider, StudioLogoLockup } from './BrandLogo';

/**
 * Single configurable background colour for the Hero & Intro handoff.
 * Edit this one value to change the hero background colour.
 */
export const HERO_BACKGROUND = '#1645FF';

interface HeroSectionProps {
  introActive?: boolean;
  onNavigate: (route: StudioRoute) => void;
  onViewWork: () => void;
  onReplayIntro: () => void;
}

const HERO_WORDS = [
  { text: 'DESIGN.', tone: 'yellow' as const },
  { text: 'DEFINE.', tone: 'white' as const },
  { text: 'DELIVER.', tone: 'yellow' as const },
];

export function HeroSection({
  introActive = false,
  onNavigate,
  onViewWork,
  onReplayIntro,
}: HeroSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const tickerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (introActive) return;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const words = headlineRef.current?.querySelectorAll('[data-hero-word]');
      if (words && words.length > 0) {
        gsap.from(words, {
          yPercent: 105,
          opacity: 0,
          duration: 0.62,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [introActive]);

  // Smooth hardware-accelerated bottom services ticker inside the hero viewport
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const track = tickerRef.current;
    if (prefersReduced || !track) return;

    let offset = 0;
    let rafId = 0;

    const tick = () => {
      offset -= 0.045;
      if (offset <= -50) offset += 50;
      track.style.transform = `translate3d(${offset.toFixed(3)}%, 0, 0)`;
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const serviceLabels = STUDIO_SERVICES.map((s) => s.title.toUpperCase());
  const repeatedTicker = [...serviceLabels, ...serviceLabels];

  return (
    <section
      ref={sectionRef}
      data-cursor-contrast="cobalt"
      style={{ backgroundColor: HERO_BACKGROUND }}
      className="relative flex min-h-[calc(100dvh-4.75rem)] flex-col justify-between overflow-hidden text-[var(--white)] sm:min-h-[calc(100dvh-5.25rem)]"
    >
      {/* Main Grid: Mobile puts Lockup First (order-1), Desktop places Copy Left / Lockup Right */}
      <div className="mx-auto grid w-full max-w-[1440px] flex-1 grid-cols-1 items-center gap-4 px-5 py-4 sm:gap-6 sm:px-10 sm:py-6 lg:grid-cols-12 lg:gap-10 lg:px-14 lg:py-6">
        {/* Right Column (Desktop) / Top Lockup (Mobile): Identical Canonical StudioLogoLockup */}
        <div className="order-1 flex w-full items-center justify-center lg:order-2 lg:col-span-6 lg:justify-end">
          <div
            data-hero-logo-slot
            className="relative aspect-[468/336] w-[min(66vw,224px)] sm:w-[min(60vw,390px)] lg:w-[min(42vw,520px)]"
            style={{ opacity: introActive ? 0 : 1 }}
          >
            <StudioLogoLockup
              data-testid="hero-lockup"
              monolithColor="var(--yellow)"
              asteriskColor="var(--yellow)"
              spinAsterisks={!introActive}
              className="h-full w-full"
            />
            {typeof window !== 'undefined' &&
              window.location.search.includes('dev_check=overlay') && (
                <div
                  data-testid="dev-overlay-check"
                  className="pointer-events-none absolute inset-0 opacity-50 mix-blend-multiply"
                >
                  <StudioLogoLockup
                    monolithColor="var(--black)"
                    asteriskColor="var(--black)"
                    spinAsterisks={false}
                    className="h-full w-full"
                  />
                </div>
              )}
          </div>
        </div>

        {/* Left Column (Desktop) / Second Row (Mobile): Clean Copy + CTAs */}
        <div className="order-2 lg:order-1 lg:col-span-6">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[var(--yellow)] sm:text-xs">
            Digital product studio · UI/UX · Web · Mobile
          </p>

          <h1
            ref={headlineRef}
            className="mt-2 font-display font-black uppercase tracking-[0.025em] sm:mt-3"
            style={{
              fontSize: 'clamp(1.75rem, 5.2vw, 4.8rem)',
              lineHeight: 0.96,
            }}
          >
            {HERO_WORDS.map((word) => (
              <span key={word.text} className="block overflow-hidden py-0.5">
                <span
                  data-hero-word
                  className={`inline-block ${
                    word.tone === 'yellow' ? 'text-[var(--yellow)]' : 'text-[var(--white)]'
                  }`}
                >
                  {word.text}
                </span>
              </span>
            ))}
          </h1>

          <p className="mt-3 max-w-md text-xs font-medium leading-snug text-[var(--white)] sm:mt-5 sm:text-base sm:leading-relaxed">
            {STUDIO_STORY.story.split('.')[0]}.
          </p>

          <div className="mt-4 flex flex-wrap items-center gap-3 sm:mt-7 sm:gap-4">
            <PillNotchButton
              type="button"
              variant="yellow"
              onClick={onViewWork}
              data-cursor="explore"
              className="focus-visible:outline-[var(--yellow)]"
            >
              View work
            </PillNotchButton>

            <PillNotchButton
              type="button"
              variant="outline-black"
              onClick={() => onNavigate('/contact')}
              data-cursor="action"
              className="hover:!bg-[var(--yellow)] hover:!text-[var(--black)] focus-visible:outline-[var(--yellow)]"
            >
              Start a project
            </PillNotchButton>
          </div>
        </div>
      </div>

      {/* Bottom Services Ticker Ribbon — Black contrast strip with Replay intro anchored on the left */}
      <div className="relative z-10 w-full border-t-2 border-[var(--yellow)] bg-[var(--black)] text-[var(--yellow)]">
        <div className="mx-auto flex max-w-[1440px] items-center gap-4 px-5 py-2.5 sm:px-10 sm:py-3 lg:px-14">
          <button
            type="button"
            onClick={onReplayIntro}
            className="shrink-0 cursor-pointer border-r border-[var(--white)]/25 pr-4 text-[10px] font-bold uppercase tracking-[0.14em] whitespace-nowrap text-[var(--white)] underline decoration-[var(--yellow)] decoration-2 underline-offset-4 transition-colors hover:text-[var(--yellow)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--yellow)] sm:text-xs"
          >
            Replay intro
          </button>

          <div className="min-w-0 flex-1 overflow-hidden">
            <div ref={tickerRef} className="flex w-max items-center gap-5 will-change-transform sm:gap-7">
              {repeatedTicker.map((label, idx) => (
                <span
                  key={`${label}-${idx}`}
                  className="inline-flex items-center gap-5 whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.18em] sm:gap-7 sm:text-xs"
                >
                  <span className={idx % 2 === 0 ? 'text-[var(--yellow)]' : 'text-[var(--white)]'}>
                    {label}
                  </span>
                  <LogoAsterisk className="h-3 w-3 text-[var(--yellow)]" strokeWidth={12} />
                </span>
              ))}
            </div>
          </div>
        </div>
        <SlitDivider variant="yellow" />
      </div>
    </section>
  );
}
