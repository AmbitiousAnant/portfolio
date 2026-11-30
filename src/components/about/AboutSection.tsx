'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Database, GraduationCap, Layers, Sparkles } from 'lucide-react';
import { ABOUT_CONTENT, IDENTITY } from '@/data/portfolio';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion';
import { useReducedMotionPreference } from '@/hooks/useViewportAndMotion';
import { usePortfolioNavigation } from '@/components/navigation/NavigationContext';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { SpotlightCard } from '@/components/shared/SpotlightCard';
import { cn } from '@/lib/utils';

const CAPABILITY_ICONS = [Cpu, Sparkles, Database, Layers] as const;

export function AboutSection() {
  const { pulsingSection } = usePortfolioNavigation();
  const reducedMotion = useReducedMotionPreference();
  const [hoveredIndex, setHoveredIndex] = useState<number>(0);

  return (
    <section
      id="about"
      className={cn(
        'relative py-24 sm:py-32',
        pulsingSection === 'about' && 'section-route-pulse'
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="ENGINEERING IDENTITY"
          title={ABOUT_CONTENT.heading}
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Editorial Bio Narrative + Education */}
          <div className="space-y-6 lg:col-span-5">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: MOTION_DURATION.component, ease: MOTION_EASE }}
              className="lab-panel rounded-2xl p-6 sm:p-8"
            >
              <div className="space-y-4 text-base leading-relaxed text-[#A8B1C5]">
                {ABOUT_CONTENT.paragraphs.map((para, idx) => (
                  <p key={idx} className={idx === 0 ? 'text-[#F5F7FF]' : undefined}>
                    {para}
                  </p>
                ))}
              </div>
            </motion.div>

            {/* Education Card */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: MOTION_DURATION.component,
                delay: reducedMotion ? 0 : 0.08,
                ease: MOTION_EASE,
              }}
            >
              <SpotlightCard className="rounded-2xl p-6">
                <div className="relative z-10">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#65E7F5]/30 bg-[#65E7F5]/10 text-[#65E7F5]">
                        <GraduationCap className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.2em] text-[#91BFFF] uppercase">
                          ACADEMIC FOUNDATION
                        </span>
                        <h3 className="font-display text-lg font-semibold text-[#F5F7FF]">
                          {IDENTITY.education.institution}
                        </h3>
                      </div>
                    </div>
                    <span className="rounded-lg border border-white/[0.1] bg-[#070912]/70 px-2.5 py-1 font-mono text-xs text-[#A8B1C5]">
                      {IDENTITY.education.period}
                    </span>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
                    <div>
                      <div className="text-sm font-medium text-[#F5F7FF]">
                        {IDENTITY.education.shortDegree}
                      </div>
                      <div className="mt-0.5 font-mono text-xs text-[#727E95]">
                        {IDENTITY.education.city}, India
                      </div>
                    </div>
                    <div className="rounded-xl border border-[#65E7F5]/25 bg-[#65E7F5]/10 px-3.5 py-2 text-right">
                      <div className="font-mono text-[10px] tracking-[0.18em] text-[#65E7F5] uppercase">
                        CGPA
                      </div>
                      <div className="font-display text-lg font-bold text-[#F5F7FF]">
                        {IDENTITY.education.cgpa}
                      </div>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            </motion.div>
          </div>

          {/* Right Capability Panels + System Topology */}
          <div className="space-y-6 lg:col-span-7">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {ABOUT_CONTENT.capabilities.map((cap, idx) => {
                const Icon = CAPABILITY_ICONS[idx];
                const isActive = hoveredIndex === idx;
                return (
                  <motion.div
                    key={cap.code}
                    initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{
                      duration: MOTION_DURATION.component,
                      delay: reducedMotion ? 0 : idx * 0.06,
                      ease: MOTION_EASE,
                    }}
                  >
                    <SpotlightCard
                      onMouseEnter={() => setHoveredIndex(idx)}
                      onFocus={() => setHoveredIndex(idx)}
                      tabIndex={0}
                      className={cn(
                        'group h-full cursor-default rounded-2xl p-6 focus-visible:outline-2 focus-visible:outline-[#65E7F5]',
                        isActive && 'border-[#91BFFF]/35'
                      )}
                    >
                      <div className="relative z-10">
                        <div className="flex items-center justify-between">
                          <span className="font-mono text-xs tracking-[0.2em] text-[#65E7F5]">
                            {cap.code}
                          </span>
                          <div
                            className={cn(
                              'flex h-9 w-9 items-center justify-center rounded-xl border transition-colors duration-200',
                              isActive
                                ? 'border-[#65E7F5]/45 bg-[#65E7F5]/12 text-[#65E7F5]'
                                : 'border-white/[0.1] bg-[#070912]/60 text-[#727E95]'
                            )}
                          >
                            <Icon className="h-4 w-4" />
                          </div>
                        </div>

                        <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-[#F5F7FF]">
                          {cap.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#A8B1C5]">
                          {cap.summary}
                        </p>

                        <div className="mt-4 flex flex-wrap gap-1.5 border-t border-white/[0.08] pt-3">
                          {cap.modules.map((mod) => (
                            <span
                              key={mod}
                              className="rounded-md border border-white/[0.08] bg-[#070912]/70 px-2 py-0.5 font-mono text-[11px] text-[#A8B1C5]"
                            >
                              {mod}
                            </span>
                          ))}
                        </div>
                      </div>
                    </SpotlightCard>
                  </motion.div>
                );
              })}
            </div>

            {/* Connected System Pipeline Visualization */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: MOTION_DURATION.component, ease: MOTION_EASE }}
              className="lab-panel rounded-2xl p-5 sm:p-6"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] tracking-[0.2em] text-[#727E95] uppercase">
                  SYSTEM TOPOLOGY // FULL-STACK AI FLOW
                </span>
                <span className="font-mono text-[11px] text-[#65E7F5]">
                  ACTIVE NODE: {ABOUT_CONTENT.capabilities[hoveredIndex]?.code} —{' '}
                  {ABOUT_CONTENT.capabilities[hoveredIndex]?.title}
                </span>
              </div>

              <svg
                viewBox="0 0 760 120"
                className="w-full overflow-visible"
                role="img"
                aria-label="Connected architecture pipeline from AI Systems to Generative AI, Backend Engineering, and Product Development"
              >
                <defs>
                  <linearGradient id="aboutPipeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#65e7f5" />
                    <stop offset="50%" stopColor="#91bfff" />
                    <stop offset="100%" stopColor="#8875ff" />
                  </linearGradient>
                </defs>

                <line
                  x1="90"
                  y1="52"
                  x2="670"
                  y2="52"
                  stroke="rgba(255, 255, 255, 0.12)"
                  strokeWidth="2"
                  strokeDasharray="5 5"
                />
                <line
                  x1="90"
                  y1="52"
                  x2={90 + hoveredIndex * 193}
                  y2="52"
                  stroke="url(#aboutPipeGrad)"
                  strokeWidth="2.5"
                />

                {ABOUT_CONTENT.capabilities.map((cap, idx) => {
                  const cx = 90 + idx * 193;
                  const active = idx === hoveredIndex;
                  return (
                    <g
                      key={cap.code}
                      onMouseEnter={() => setHoveredIndex(idx)}
                      className="cursor-pointer"
                    >
                      <circle
                        cx={cx}
                        cy="52"
                        r={active ? 22 : 16}
                        fill={active ? 'rgba(101, 231, 245, 0.14)' : '#0b1020'}
                        stroke={active ? '#65e7f5' : 'rgba(255, 255, 255, 0.2)'}
                        strokeWidth={active ? 2 : 1.2}
                      />
                      <text
                        x={cx}
                        y="56"
                        textAnchor="middle"
                        fill={active ? '#65e7f5' : '#a8b1c5'}
                        fontSize="11"
                        fontFamily="monospace"
                        fontWeight="600"
                      >
                        {cap.code}
                      </text>
                      <text
                        x={cx}
                        y="98"
                        textAnchor="middle"
                        fill={active ? '#f5f7ff' : '#727e95'}
                        fontSize="11"
                        fontFamily="monospace"
                        letterSpacing="0.08em"
                      >
                        {cap.title}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
