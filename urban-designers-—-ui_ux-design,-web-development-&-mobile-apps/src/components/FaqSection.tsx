import { useId, useState } from 'react';
import { STUDIO_FAQS } from '../data/studioData';
import { SlitDivider } from './BrandLogo';

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(STUDIO_FAQS[0]?.id ?? null);
  const baseId = useId();

  return (
    <section id="faq" className="bg-[var(--yellow)] text-[#101010]">
      <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-10 lg:px-14 lg:py-28">
        <div
          className="grid grid-cols-1 items-start min-[900px]:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]"
          style={{ gap: 'clamp(2rem, 4vw, 4rem)' }}
        >
          {/* Left Column: Heading lives strictly in its own column and never sits under the FAQ card */}
          <div className="min-w-0">
            <p className="inline-block -rotate-1 border-2 border-[#101010] bg-[var(--white)] px-4 py-1.5 text-[0.8125rem] font-bold uppercase tracking-[0.16em] text-[var(--cobalt)] shadow-[4px_4px_0_#101010]">
              Questions &amp; clarity
            </p>
            <h2
              className="mt-6 font-display font-black text-[#101010]"
              style={{
                fontSize: 'clamp(2rem, 4.5vw, 4.25rem)',
                lineHeight: 1.05,
                letterSpacing: 'normal',
                overflowWrap: 'break-word',
              }}
            >
              Common answers before kickoff.
            </h2>
            <p
              className="mt-5 max-w-prose font-medium text-[#101010]"
              style={{
                fontSize: '1.125rem',
                lineHeight: 1.6,
              }}
            >
              Clear answers on design and source code ownership, direct previews, and ongoing
              support.
            </p>
          </div>

          {/* Right Column: High-contrast White FAQ Card */}
          <div className="min-w-0">
            <div className="divide-y-2 divide-[#101010]/15 border-2 border-[#101010] bg-[var(--white)] px-5 shadow-[8px_8px_0_var(--cobalt)] sm:px-8">
              {STUDIO_FAQS.map((faq, idx) => {
                const isOpen = openId === faq.id;
                const triggerId = `${baseId}-trigger-${faq.id}`;
                const panelId = `${baseId}-panel-${faq.id}`;

                return (
                  <div key={faq.id} className="min-w-0">
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenId(isOpen ? null : faq.id)}
                      className="group flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cobalt)] sm:gap-6"
                    >
                      <div className="flex min-w-0 items-baseline gap-4 sm:gap-5">
                        <span className="shrink-0 font-condensed text-3xl leading-none text-[var(--cobalt)] tabular-nums sm:text-4xl">
                          0{idx + 1}
                        </span>
                        <span
                          className="min-w-0 font-display font-bold text-[#101010] transition-colors group-hover:text-[var(--cobalt)]"
                          style={{
                            fontSize: 'clamp(1.25rem, 2vw, 1.5rem)',
                            lineHeight: 1.25,
                            overflowWrap: 'break-word',
                          }}
                        >
                          {faq.question}
                        </span>
                      </div>

                      <span
                        className={`relative inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-[#101010] transition-[background-color,color,transform] duration-300 ease-[cubic-bezier(0.7,0,0.2,1)] ${
                          isOpen
                            ? 'rotate-180 bg-[var(--cobalt)] text-[var(--yellow)]'
                            : 'rotate-0 bg-[var(--yellow)] text-[#101010] group-hover:bg-[var(--cobalt)] group-hover:text-[var(--yellow)]'
                        }`}
                        aria-hidden="true"
                      >
                        <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4">
                          <path
                            d="M4 12h16"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="square"
                          />
                          <path
                            d="M12 4v16"
                            stroke="currentColor"
                            strokeWidth="2.6"
                            strokeLinecap="square"
                            className={`origin-center transition-transform duration-300 ease-[cubic-bezier(0.7,0,0.2,1)] ${
                              isOpen ? 'scale-y-0 opacity-0' : 'scale-y-100 opacity-100'
                            }`}
                          />
                        </svg>
                      </span>
                    </button>

                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={triggerId}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.7,0,0.2,1)] ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div
                          className="pb-6 pl-0 pr-2 font-normal text-[#101010] sm:pl-12 sm:pr-4"
                          style={{
                            fontSize: 'clamp(1.0625rem, 1.3vw, 1.125rem)',
                            lineHeight: 1.7,
                          }}
                        >
                          {faq.answer}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
      <SlitDivider variant="black" />
    </section>
  );
}
