'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, Cpu, Megaphone } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '@/data/portfolio';
import { useReducedMotionPreference } from '@/hooks/useViewportAndMotion';
import { usePortfolioNavigation } from '@/components/navigation/NavigationContext';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { cn } from '@/lib/utils';

export function ExperienceSection() {
  const { pulsingSection } = usePortfolioNavigation();
  const reducedMotion = useReducedMotionPreference();
  const timelineRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 78%', 'end 62%'],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className={cn(
        'relative border-t border-slate-800/70 bg-[#04070e] py-24 sm:py-32',
        pulsingSection === 'experience' && 'section-route-pulse'
      )}
    >
      <div className="bg-lab-grid pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="LEADERSHIP & EXECUTION"
          title="EXPERIENCE BEYOND CODE"
          description="Combining technical multi-agent systems leadership in competitive engineering arenas with cross-functional campus entrepreneurship outreach."
        />

        <div ref={timelineRef} className="relative mt-14 pl-8 sm:pl-12">
          {/* Static Background Track */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-px bg-slate-800 sm:left-5"
          />

          {/* Glowing Scroll-Driven Vertical Connector */}
          <motion.div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-px origin-top bg-gradient-to-b from-cyan-400 via-sky-300 to-violet-500 shadow-[0_0_16px_rgba(34,211,238,0.65)] sm:left-5"
            style={reducedMotion ? undefined : { scaleY: smoothProgress }}
          />

          <div className="space-y-8">
            {EXPERIENCE_ITEMS.map((item, idx) => {
              const isTechnical = item.kind === 'technical';
              return (
                <motion.article
                  key={item.id}
                  initial={reducedMotion ? false : { opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: 0.55,
                    delay: reducedMotion ? 0 : idx * 0.1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="relative"
                >
                  {/* Animated Milestone Node */}
                  <div
                    aria-hidden="true"
                    className={cn(
                      'absolute top-7 -left-8 flex h-6 w-6 items-center justify-center rounded-full border bg-[#04070e] sm:-left-10',
                      isTechnical
                        ? 'border-cyan-400/70 shadow-[0_0_20px_rgba(34,211,238,0.45)]'
                        : 'border-violet-400/70 shadow-[0_0_20px_rgba(139,92,246,0.45)]'
                    )}
                  >
                    <span
                      className={cn(
                        'h-2 w-2 rounded-full',
                        isTechnical ? 'bg-cyan-400' : 'bg-violet-400'
                      )}
                    />
                  </div>

                  <div
                    className={cn(
                      'lab-panel lab-panel-interactive rounded-2xl p-6 sm:p-8',
                      isTechnical
                        ? 'border-cyan-400/20'
                        : 'border-violet-400/25'
                    )}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-800/80 pb-5">
                      <div className="flex items-start gap-4">
                        <div
                          className={cn(
                            'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border',
                            isTechnical
                              ? 'border-cyan-400/35 bg-cyan-400/10 text-cyan-300'
                              : 'border-violet-400/35 bg-violet-400/10 text-violet-300'
                          )}
                        >
                          {isTechnical ? (
                            <Cpu className="h-5 w-5" />
                          ) : (
                            <Megaphone className="h-5 w-5" />
                          )}
                        </div>
                        <div>
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="font-mono text-xs tracking-[0.18em] text-slate-400">
                              ENTRY {item.number}
                            </span>
                            <span
                              className={cn(
                                'rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] uppercase',
                                isTechnical
                                  ? 'border-cyan-400/35 bg-cyan-400/10 text-cyan-200'
                                  : 'border-violet-400/35 bg-violet-400/10 text-violet-200'
                              )}
                            >
                              {item.track}
                            </span>
                          </div>
                          <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-slate-50 sm:text-2xl">
                            {item.role}
                          </h3>
                          <p className="mt-0.5 font-mono text-xs tracking-[0.14em] text-slate-300 uppercase">
                            {item.organization}
                          </p>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/80 px-3.5 py-1.5 font-mono text-xs tracking-[0.16em] text-slate-200">
                        <Briefcase className="h-3.5 w-3.5 text-cyan-300" />
                        <span>{item.period}</span>
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2.5">
                      {item.highlights.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-3 text-sm text-slate-300"
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              'mt-2 h-1.5 w-1.5 shrink-0 rounded-full',
                              isTechnical ? 'bg-cyan-400' : 'bg-violet-400'
                            )}
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
