'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import { Briefcase, Cpu, Megaphone } from 'lucide-react';
import { EXPERIENCE_ITEMS } from '@/data/portfolio';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion';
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
        'relative py-24 sm:py-32',
        pulsingSection === 'experience' && 'section-route-pulse'
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="04"
          eyebrow="LEADERSHIP & EXECUTION"
          title="EXPERIENCE BEYOND CODE"
          description="Combining technical multi-agent systems leadership in competitive engineering arenas with cross-functional campus entrepreneurship outreach."
        />

        <div ref={timelineRef} className="relative mt-14 pl-8 sm:pl-12">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-px bg-white/[0.09] sm:left-5"
          />

          <motion.div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-3 w-px origin-top bg-gradient-to-b from-[#65E7F5] via-[#91BFFF] to-[#8875FF] shadow-[0_0_16px_rgba(101,231,245,0.55)] sm:left-5"
            style={reducedMotion ? undefined : { scaleY: smoothProgress }}
          />

          <div className="space-y-8">
            {EXPERIENCE_ITEMS.map((item, idx) => {
              const isTechnical = item.kind === 'technical';
              return (
                <motion.article
                  key={item.id}
                  initial={reducedMotion ? false : { opacity: 0, x: -14 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{
                    duration: MOTION_DURATION.component,
                    delay: reducedMotion ? 0 : idx * 0.08,
                    ease: MOTION_EASE,
                  }}
                  className="relative"
                >
                  <div
                    aria-hidden="true"
                    className={cn(
                      'absolute top-7 -left-8 flex h-6 w-6 items-center justify-center rounded-full border bg-[#070912] sm:-left-10',
                      isTechnical
                        ? 'border-[#65E7F5]/75 shadow-[0_0_16px_rgba(101,231,245,0.4)]'
                        : 'border-[#8875FF]/75 shadow-[0_0_16px_rgba(136,117,255,0.4)]'
                    )}
                  >
                    <span
                      className={cn(
                        'h-2 w-2 rounded-full',
                        isTechnical ? 'bg-[#65E7F5]' : 'bg-[#B9A8FF]'
                      )}
                    />
                  </div>

                  <div
                    className={cn(
                      'lab-panel lab-panel-interactive rounded-2xl p-6 sm:p-8',
                      isTechnical
                        ? 'border-[#65E7F5]/20'
                        : 'border-[#8875FF]/25'
                    )}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-white/[0.08] pb-5">
                      <div className="flex items-start gap-4">
                        <div
                          className={cn(
                            'flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border',
                            isTechnical
                              ? 'border-[#65E7F5]/30 bg-[#65E7F5]/10 text-[#65E7F5]'
                              : 'border-[#8875FF]/35 bg-[#8875FF]/12 text-[#B9A8FF]'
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
                            <span className="font-mono text-xs tracking-[0.18em] text-[#727E95]">
                              ENTRY {item.number}
                            </span>
                            <span
                              className={cn(
                                'rounded-full border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] uppercase',
                                isTechnical
                                  ? 'border-[#65E7F5]/30 bg-[#65E7F5]/10 text-[#65E7F5]'
                                  : 'border-[#8875FF]/35 bg-[#8875FF]/12 text-[#B9A8FF]'
                              )}
                            >
                              {item.track}
                            </span>
                          </div>
                          <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-[#F5F7FF] sm:text-2xl">
                            {item.role}
                          </h3>
                          <p className="mt-0.5 font-mono text-xs tracking-[0.14em] text-[#A8B1C5] uppercase">
                            {item.organization}
                          </p>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#070912]/70 px-3.5 py-1.5 font-mono text-xs tracking-[0.16em] text-[#F5F7FF]">
                        <Briefcase className="h-3.5 w-3.5 text-[#91BFFF]" />
                        <span>{item.period}</span>
                      </div>
                    </div>

                    <p className="mt-5 text-sm leading-relaxed text-[#F5F7FF]/90 sm:text-base">
                      {item.summary}
                    </p>

                    <ul className="mt-4 space-y-2.5">
                      {item.highlights.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-3 text-sm text-[#A8B1C5]"
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              'mt-2 h-1.5 w-1.5 shrink-0 rounded-full',
                              isTechnical ? 'bg-[#65E7F5]' : 'bg-[#B9A8FF]'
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
