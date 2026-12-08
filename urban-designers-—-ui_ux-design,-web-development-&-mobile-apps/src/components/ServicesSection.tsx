import { AnimatePresence, motion } from 'motion/react';
import { useEffect, useRef, useState } from 'react';
import { STUDIO_SERVICES } from '../data/studioData';
import { LogoAsterisk, NotchArrow, PillNotchButton, SlitDivider } from './BrandLogo';

interface ServicesSectionProps {
  onSelectService: (formOption: string) => void;
  compactHeading?: boolean;
}

function InteractiveServiceDemo({ serviceId }: { serviceId: string }) {
  const [viewportMode, setViewportMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [mobileScreen, setMobileScreen] = useState(0);
  const [tokenMode, setTokenMode] = useState<'spacious' | 'compact'>('spacious');
  const [posterInverse, setPosterInverse] = useState(false);
  const [socialSlide, setSocialSlide] = useState(0);
  const [brandScale, setBrandScale] = useState(1);

  if (serviceId === 'web-development') {
    return (
      <div className="border-y-2 border-[var(--black)] py-5">
        <div className="flex flex-wrap items-center justify-between gap-2 pb-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--black)]/75">
            Responsive grid behavior
          </span>
          <div className="flex items-center gap-1 border-2 border-[var(--black)] bg-[var(--black)] p-1">
            {(['desktop', 'tablet', 'mobile'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setViewportMode(mode)}
                className={`cursor-pointer px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] transition-colors ${
                  viewportMode === mode
                    ? 'bg-[var(--yellow)] text-[var(--black)]'
                    : 'text-[var(--white)]/80 hover:text-[var(--yellow)]'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <div className="flex justify-center border-2 border-[var(--black)]/20 bg-[var(--white)] p-5">
          <motion.div
            layout
            transition={{ duration: 0.3, ease: [0.7, 0, 0.2, 1] }}
            className={`border-2 border-[var(--cobalt)] bg-[var(--neutral)] p-4 ${
              viewportMode === 'desktop'
                ? 'w-full'
                : viewportMode === 'tablet'
                  ? 'w-3/4'
                  : 'w-44'
            }`}
          >
            <div className="h-2 w-16 bg-[var(--cobalt)]" />
            <div
              className={`mt-3 grid gap-2 ${
                viewportMode === 'mobile' ? 'grid-cols-1' : 'grid-cols-3'
              }`}
            >
              <div className="h-10 bg-[var(--white)] p-2">
                <div className="h-1.5 w-8 bg-[var(--yellow)]" />
              </div>
              <div className="h-10 bg-[var(--white)] p-2">
                <div className="h-1.5 w-10 bg-[var(--black)]/30" />
              </div>
              <div className="h-10 bg-[var(--cobalt)] p-2">
                <div className="h-1.5 w-8 bg-[var(--yellow)]" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  if (serviceId === 'mobile-app-development') {
    const screens = ['Attendance', 'Approval', 'Task'];
    return (
      <div className="border-y-2 border-[var(--black)] py-5">
        <div className="flex items-center justify-between pb-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--black)]/75">
            Thumb-zone workflow flow
          </span>
          <div className="flex gap-2">
            {screens.map((label, i) => (
              <button
                key={label}
                type="button"
                onClick={() => setMobileScreen(i)}
                className={`cursor-pointer rounded-full border-2 border-[var(--black)] px-3 py-1 text-xs font-bold transition-colors ${
                  mobileScreen === i
                    ? 'bg-[var(--cobalt)] text-[var(--yellow)]'
                    : 'bg-[var(--white)] text-[var(--black)]'
                }`}
              >
                0{i + 1}
              </button>
            ))}
          </div>
        </div>
        <div className="flex items-center justify-between border-2 border-[var(--black)] bg-[var(--cobalt)] p-6 text-[var(--white)]">
          <div>
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--yellow)]">
              0{mobileScreen + 1}
            </div>
            <div className="mt-1 font-display text-lg font-extrabold uppercase">
              {screens[mobileScreen]}
            </div>
          </div>
          <div className="h-9 w-9 rounded-full border-2 border-[var(--black)] bg-[var(--yellow)]" />
        </div>
      </div>
    );
  }

  if (serviceId === 'ui-ux-design') {
    return (
      <div className="border-y-2 border-[var(--black)] py-5">
        <div className="flex items-center justify-between pb-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--black)]/75">
            Spacing &amp; token density
          </span>
          <button
            type="button"
            onClick={() => setTokenMode((prev) => (prev === 'spacious' ? 'compact' : 'spacious'))}
            className="cursor-pointer rounded-full border-2 border-[var(--black)] bg-[var(--cobalt)] px-4 py-1.5 text-xs font-bold text-[var(--yellow)]"
          >
            {tokenMode === 'spacious' ? 'Editorial Air' : 'Compact Grid'}
          </button>
        </div>
        <div
          className={`border-2 border-[var(--black)] bg-[var(--white)] transition-all ${
            tokenMode === 'spacious' ? 'space-y-4 p-6' : 'space-y-2 p-3'
          }`}
        >
          <div className="flex items-center justify-between">
            <span className="font-display text-sm font-extrabold uppercase text-[var(--black)]">
              System Hierarchy
            </span>
            <span className="text-[11px] font-bold uppercase tracking-widest text-[var(--cobalt)]">
              WCAG AA
            </span>
          </div>
          <div className="h-2.5 w-full bg-[var(--neutral)]">
            <div className="h-2.5 w-2/3 bg-[var(--yellow)]" />
          </div>
        </div>
      </div>
    );
  }

  if (serviceId === 'poster-graphic-design') {
    return (
      <div className="border-y-2 border-[var(--black)] py-5">
        <div className="flex items-center justify-between pb-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--black)]/75">
            Poster polarity preview
          </span>
          <button
            type="button"
            onClick={() => setPosterInverse((prev) => !prev)}
            className="cursor-pointer rounded-full border-2 border-[var(--black)] bg-[var(--white)] px-4 py-1 text-xs font-bold text-[var(--black)] hover:bg-[var(--cobalt)] hover:text-[var(--white)]"
          >
            Invert ink
          </button>
        </div>
        <div
          className={`flex items-center justify-between border-2 border-[var(--black)] p-6 transition-colors ${
            posterInverse ? 'bg-[var(--yellow)] text-[var(--cobalt)]' : 'bg-[var(--cobalt)] text-[var(--yellow)]'
          }`}
        >
          <div className="font-display text-2xl font-black uppercase leading-none">
            Design. Define.
          </div>
          <LogoAsterisk className="h-9 w-9" strokeWidth={11} />
        </div>
      </div>
    );
  }

  if (serviceId === 'social-media-management') {
    const slides = ['01 Launch Frame', '02 Editorial Carousel', '03 Motion Cut'];
    return (
      <div className="border-y-2 border-[var(--black)] py-5">
        <div className="flex items-center justify-between pb-4">
          <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--black)]/75">
            Campaign cadence stepper
          </span>
          <button
            type="button"
            onClick={() => setSocialSlide((prev) => (prev + 1) % slides.length)}
            className="cursor-pointer rounded-full border-2 border-[var(--black)] bg-[var(--cobalt)] px-4 py-1.5 text-xs font-bold text-[var(--yellow)]"
          >
            Next frame
          </button>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {slides.map((s, idx) => (
            <button
              key={s}
              type="button"
              onClick={() => setSocialSlide(idx)}
              className={`cursor-pointer border-2 p-3 text-left text-xs font-bold transition-colors ${
                socialSlide === idx
                  ? 'border-[var(--black)] bg-[var(--yellow)] text-[var(--black)]'
                  : 'border-[var(--black)]/25 bg-[var(--white)] text-[var(--black)]/70'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="border-y-2 border-[var(--black)] py-5">
      <div className="flex items-center justify-between pb-4">
        <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--black)]/75">
          Identity scale discipline
        </span>
        <button
          type="button"
          onClick={() => setBrandScale((s) => (s === 1 ? 1.12 : 1))}
          className="cursor-pointer rounded-full border-2 border-[var(--black)] bg-[var(--cobalt)] px-4 py-1.5 text-xs font-bold text-[var(--yellow)]"
        >
          Toggle scale
        </button>
      </div>
      <div className="flex h-24 items-center justify-center border-2 border-[var(--black)] bg-[var(--black)]">
        <motion.div
          animate={{ scale: brandScale }}
          transition={{ duration: 0.3, ease: [0.7, 0, 0.2, 1] }}
          className="font-display text-2xl font-black uppercase text-[var(--white)]"
        >
          URBAN <span className="text-[var(--yellow)]">DESIGNERS</span>
        </motion.div>
      </div>
    </div>
  );
}

export function ServicesSection({
  onSelectService,
  compactHeading = false,
}: ServicesSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [rowsVisible, setRowsVisible] = useState<boolean[]>(() =>
    STUDIO_SERVICES.map(() => true),
  );
  const [tappedId, setTappedId] = useState<string | null>(null);
  const rowRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const tapTimerRef = useRef<number | null>(null);

  const activeService = STUDIO_SERVICES[activeIndex] ?? STUDIO_SERVICES[0];

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setRowsVisible(STUDIO_SERVICES.map(() => true));
      return;
    }

    const rowEls = rowRefs.current;
    const vh = window.innerHeight || 800;
    const initiallyVisible = STUDIO_SERVICES.map((_, idx) => {
      const el = rowEls[idx];
      if (!el) return false;
      const rect = el.getBoundingClientRect();
      return rect.top < vh * 0.94 && rect.bottom > vh * 0.06;
    });

    const timers: number[] = [];
    setRowsVisible(STUDIO_SERVICES.map(() => false));
    if (initiallyVisible.some(Boolean)) {
      const id1 = window.requestAnimationFrame(() => {
        const id2 = window.requestAnimationFrame(() => {
          setRowsVisible((prev) => prev.map((v, i) => (initiallyVisible[i] ? true : v)));
        });
        timers.push(id2);
      });
      timers.push(id1);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        setRowsVisible((prev) => {
          let changed = false;
          const next = [...prev];
          for (const entry of entries) {
            const idxAttr = entry.target.getAttribute('data-services-row');
            const idx = idxAttr ? Number(idxAttr) : -1;
            if (idx >= 0 && idx < next.length && next[idx] !== entry.isIntersecting) {
              next[idx] = entry.isIntersecting;
              changed = true;
            }
          }
          return changed ? next : prev;
        });
      },
      { threshold: 0.15 },
    );

    rowEls.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => {
      observer.disconnect();
      timers.forEach((id) => window.cancelAnimationFrame(id));
    };
  }, []);

  useEffect(() => {
    return () => {
      if (tapTimerRef.current !== null) {
        window.clearTimeout(tapTimerRef.current);
      }
    };
  }, []);

  const handleTouchTap = (id: string) => {
    setTappedId(id);
    if (tapTimerRef.current !== null) {
      window.clearTimeout(tapTimerRef.current);
    }
    tapTimerRef.current = window.setTimeout(() => {
      setTappedId(null);
    }, 520);
  };

  return (
    <section id="services" className="bg-[var(--neutral)] text-[var(--black)]">
      <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-14 lg:py-28">
        <div className="max-w-4xl">
          <p className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--cobalt)]">
            Capabilities &amp; Craft
          </p>
          <h2
            className="mt-4 font-display font-black uppercase text-[var(--black)]"
            style={{
              fontSize: 'var(--text-h2)',
              lineHeight: 0.94,
            }}
          >
            {compactHeading
              ? 'Six disciplines executed under one roof.'
              : 'Design, code, and identity built as one unified system.'}
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div
            role="tablist"
            aria-label="Studio services"
            className="border-b-2 border-[var(--black)] bg-[var(--white)] shadow-[6px_6px_0_var(--black)] lg:col-span-5"
          >
            {STUDIO_SERVICES.map((service, idx) => {
              const isSelected = idx === activeIndex;
              const isVisible = rowsVisible[idx] ?? true;
              const isTapped = tappedId === service.id;
              const lineDelay = `${idx * 80}ms`;
              const textDelay = `${idx * 80 + 130}ms`;

              return (
                <button
                  key={service.id}
                  ref={(el) => {
                    rowRefs.current[idx] = el;
                  }}
                  data-services-row={idx}
                  role="tab"
                  aria-selected={isSelected}
                  type="button"
                  onTouchStart={() => handleTouchTap(service.id)}
                  onClick={() => setActiveIndex(idx)}
                  className="group relative block w-full cursor-pointer overflow-hidden text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--cobalt)]"
                >
                  {/* Animated Slit Hairline */}
                  <span
                    aria-hidden="true"
                    className="block h-[2px] w-full origin-left bg-[var(--black)] transition-transform will-change-transform"
                    style={{
                      transform: isVisible ? 'scaleX(1)' : 'scaleX(0)',
                      transitionDuration: '440ms',
                      transitionTimingFunction: 'cubic-bezier(0.7, 0, 0.2, 1)',
                      transitionDelay: isVisible ? lineDelay : '0ms',
                    }}
                  />

                  {/* Cobalt Left-to-Right Wipe Fill on Hover / Focus / Tap */}
                  <span
                    aria-hidden="true"
                    className={`pointer-events-none absolute inset-0 z-0 origin-left bg-[var(--cobalt)] transition-transform duration-300 ease-[cubic-bezier(0.7,0,0.2,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100 ${
                      isTapped ? 'scale-x-100' : 'scale-x-0'
                    }`}
                  />

                  <div className="relative z-10 flex items-center justify-between gap-4 px-5 py-5">
                    <div className="flex min-w-0 items-baseline gap-4">
                      <span className="overflow-hidden">
                        <span
                          className={`inline-block font-condensed text-2xl tabular-nums transition-[transform,opacity,color] will-change-transform ${
                            isTapped
                              ? 'text-[var(--yellow)]'
                              : isSelected
                                ? 'text-[var(--cobalt)] group-hover:text-[var(--yellow)] group-focus-visible:text-[var(--yellow)]'
                                : 'text-[var(--cobalt)]/75 group-hover:text-[var(--yellow)] group-focus-visible:text-[var(--yellow)]'
                          }`}
                          style={{
                            transform: isVisible
                              ? 'translate3d(0, 0, 0)'
                              : 'translate3d(0, 110%, 0)',
                            opacity: isVisible ? 1 : 0,
                            transitionDuration: '520ms',
                            transitionTimingFunction: 'cubic-bezier(0.7, 0, 0.2, 1)',
                            transitionDelay: isVisible ? textDelay : '0ms',
                          }}
                        >
                          {service.index}
                        </span>
                      </span>
                      <span className="min-w-0 overflow-hidden">
                        <span
                          className={`inline-block font-display text-base font-extrabold uppercase transition-[transform,opacity,color] will-change-transform sm:text-lg ${
                            isTapped
                              ? 'text-[var(--yellow)]'
                              : isSelected
                                ? 'text-[var(--cobalt)] group-hover:text-[var(--yellow)] group-focus-visible:text-[var(--yellow)]'
                                : 'text-[var(--black)] group-hover:text-[var(--yellow)] group-focus-visible:text-[var(--yellow)]'
                          }`}
                          style={{
                            transform: isVisible
                              ? 'translate3d(0, 0, 0)'
                              : 'translate3d(0, 110%, 0)',
                            opacity: isVisible ? 1 : 0,
                            transitionDuration: '520ms',
                            transitionTimingFunction: 'cubic-bezier(0.7, 0, 0.2, 1)',
                            transitionDelay: isVisible ? textDelay : '0ms',
                          }}
                        >
                          {service.title}
                        </span>
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        className={`inline-flex items-center transition-[transform,opacity,color] duration-300 ${
                          isTapped
                            ? 'translate-x-0 text-[var(--yellow)] opacity-100'
                            : isSelected
                              ? 'translate-x-0 text-[var(--cobalt)] opacity-100 group-hover:text-[var(--yellow)] group-focus-visible:text-[var(--yellow)]'
                              : '-translate-x-2 text-[var(--yellow)] opacity-0 group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100'
                        }`}
                      >
                        <NotchArrow className="h-4 w-4" />
                      </span>
                      <LogoAsterisk
                        className={`h-4 w-4 transition-[transform,color] duration-300 ${
                          isTapped
                            ? 'rotate-90 text-[var(--yellow)]'
                            : isSelected
                              ? 'text-[var(--cobalt)] group-hover:rotate-90 group-hover:text-[var(--yellow)] group-focus-visible:rotate-90 group-focus-visible:text-[var(--yellow)]'
                              : 'text-[var(--black)]/40 group-hover:rotate-90 group-hover:text-[var(--yellow)] group-focus-visible:rotate-90 group-focus-visible:text-[var(--yellow)]'
                        }`}
                        strokeWidth={11}
                      />
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-7 lg:border-l-2 lg:border-[var(--cobalt)] lg:pl-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.7, 0, 0.2, 1] }}
                className="space-y-6"
              >
                <div className="flex items-center justify-between text-[11px] font-bold uppercase tracking-[0.2em]">
                  <span className="text-[var(--cobalt)]">
                    {activeService.index} · {activeService.title}
                  </span>
                </div>

                <h3 className="font-display text-2xl font-extrabold uppercase leading-[1.08] text-[var(--black)] sm:text-3xl">
                  {activeService.headline}
                </h3>

                <p className="text-base leading-relaxed text-[var(--black)]/85">
                  {activeService.summary}
                </p>

                <InteractiveServiceDemo serviceId={activeService.id} />

                <div className="grid grid-cols-1 gap-6 text-sm sm:grid-cols-2">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--cobalt)]">
                      Deliverables
                    </div>
                    <p className="mt-2 leading-relaxed text-[var(--black)]/85">
                      {activeService.deliverables.join(' · ')}
                    </p>
                  </div>
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--cobalt)]">
                      Primary Stack
                    </div>
                    <p className="mt-2 leading-relaxed text-[var(--black)]/85">
                      {activeService.stack.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="pt-2">
                  <PillNotchButton
                    type="button"
                    variant="yellow"
                    onClick={() => onSelectService(activeService.formOption)}
                    data-cursor="action"
                  >
                    Scope {activeService.title}
                  </PillNotchButton>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      <SlitDivider variant="cobalt" />
    </section>
  );
}
