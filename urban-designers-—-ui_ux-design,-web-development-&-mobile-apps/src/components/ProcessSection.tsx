import { AnimatePresence, motion } from 'motion/react';
import { useState } from 'react';
import { PROCESS_STAGES } from '../data/studioData';
import { LogoAsterisk, SlitDivider } from './BrandLogo';

export function ProcessSection() {
  const [selectedStage, setSelectedStage] = useState(0);
  const current = PROCESS_STAGES[selectedStage] ?? PROCESS_STAGES[0];
  const progressRatio = ((selectedStage + 1) / PROCESS_STAGES.length) * 100;

  return (
    <section id="process" data-cursor-contrast="cobalt" className="bg-[var(--cobalt)] text-[var(--white)]">
      <div className="mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-14 lg:py-28">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--yellow)]">
              <LogoAsterisk className="h-3.5 w-3.5" strokeWidth={12} />
              <span>Execution Cadence</span>
            </div>
            <h2
              className="mt-4 font-display font-black uppercase text-[var(--white)]"
              style={{
                fontSize: 'var(--text-h2)',
                lineHeight: 0.92,
              }}
            >
              Design. <span className="text-[var(--yellow)]">Define.</span> Deliver.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[var(--white)]/90 sm:text-base">
            Four deliberate stages keep creative direction, visual craft, and production
            engineering synchronized from kickoff to launch.
          </p>
        </div>

        {/* Continuous Yellow Slit Progress Ruler */}
        <div className="mt-14">
          <div className="h-[2px] w-full bg-[var(--white)]/25">
            <motion.div
              animate={{ width: `${progressRatio}%` }}
              transition={{ duration: 0.35, ease: [0.7, 0, 0.2, 1] }}
              className="h-[2px] bg-[var(--yellow)]"
            />
          </div>

          <div className="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {PROCESS_STAGES.map((stage, idx) => {
              const isActive = idx === selectedStage;
              return (
                <button
                  key={stage.index}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setSelectedStage(idx)}
                  className={`cursor-pointer text-left transition-opacity focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--yellow)] ${
                    isActive ? 'opacity-100' : 'opacity-60 hover:opacity-90'
                  }`}
                >
                  <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.2em] text-[var(--yellow)]">
                    <span>{stage.index}</span>
                  </div>
                  <div className="mt-2 font-condensed text-4xl uppercase text-[var(--white)] sm:text-5xl">
                    {stage.phase}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={current.index}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: [0.7, 0, 0.2, 1] }}
            className="mt-12 grid grid-cols-1 gap-8 border-t-2 border-[var(--white)]/30 pt-10 lg:grid-cols-12"
          >
            <div className="lg:col-span-7">
              <h3 className="font-display text-2xl font-extrabold uppercase text-[var(--white)] sm:text-3xl">
                {current.headline}
              </h3>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-[var(--white)]/90">
                {current.description}
              </p>
            </div>

            <div className="lg:col-span-5 lg:border-l-2 lg:border-[var(--yellow)] lg:pl-10">
              <div className="text-[11px] font-bold uppercase tracking-[0.22em] text-[var(--yellow)]">
                Stage artifacts
              </div>
              <p className="mt-3 text-base font-medium leading-relaxed text-[var(--white)]">
                {current.artifacts.join(' · ')}
              </p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <SlitDivider variant="yellow" />
    </section>
  );
}
