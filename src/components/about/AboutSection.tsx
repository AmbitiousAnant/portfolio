'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Database, GraduationCap, Layers, Sparkles } from 'lucide-react';
import { ABOUT_CONTENT, IDENTITY } from '@/data/portfolio';
import { useReducedMotionPreference } from '@/hooks/useViewportAndMotion';
import { usePortfolioNavigation } from '@/components/navigation/NavigationContext';
import { SectionHeader } from '@/components/shared/SectionHeader';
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
        'relative border-t border-slate-800/70 bg-[#04070e] py-24 sm:py-32',
        pulsingSection === 'about' && 'section-route-pulse'
      )}
    >
      <div className="bg-lab-grid pointer-events-none absolute inset-0 opacity-35" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="01"
          eyebrow="ENGINEERING IDENTITY"
          title={ABOUT_CONTENT.heading}
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Bio Narrative + Education + Node Schematic */}
          <div className="space-y-8 lg:col-span-5">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="lab-panel rounded-2xl p-6 sm:p-8"
            >
              <div className="space-y-4 text-base leading-relaxed text-slate-300">
                {ABOUT_CONTENT.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            </motion.div>

            {/* Education Card */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: reducedMotion ? 0 : 0.08 }}
              className="lab-panel relative overflow-hidden rounded-2xl p-6"
            >
              <div className="absolute top-0 right-0 h-28 w-28 translate-x-8 -translate-y-8 rounded-full bg-cyan-400/10 blur-2xl" />
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-400/30 bg-cyan-400/10 text-cyan-300">
                    <GraduationCap className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="font-mono text-[10px] tracking-[0.2em] text-cyan-300 uppercase">
                      ACADEMIC FOUNDATION
                    </span>
                    <h3 className="font-display text-lg font-semibold text-slate-100">
                      {IDENTITY.education.institution}
                    </h3>
                  </div>
                </div>
                <span className="rounded-lg border border-slate-700/70 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-slate-300">
                  {IDENTITY.education.period}
                </span>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/80 pt-4">
                <div>
                  <div className="text-sm font-medium text-slate-200">
                    {IDENTITY.education.shortDegree}
                  </div>
                  <div className="mt-0.5 font-mono text-xs text-slate-400">
                    {IDENTITY.education.city}, India
                  </div>
                </div>
                <div className="rounded-xl border border-cyan-400/30 bg-cyan-400/10 px-3.5 py-2 text-right">
                  <div className="font-mono text-[10px] tracking-[0.18em] text-cyan-300 uppercase">
                    CGPA
                  </div>
                  <div className="font-display text-lg font-bold text-slate-50">
                    {IDENTITY.education.cgpa}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right Capability Panels + Connected Architecture Schematic */}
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
                      duration: 0.5,
                      delay: reducedMotion ? 0 : idx * 0.06,
                    }}
                    onMouseEnter={() => setHoveredIndex(idx)}
                    onFocus={() => setHoveredIndex(idx)}
                    tabIndex={0}
                    className={cn(
                      'lab-panel lab-panel-interactive group cursor-default rounded-2xl p-6 focus-visible:outline-2 focus-visible:outline-cyan-400',
                      isActive && 'border-cyan-400/40'
                    )}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs tracking-[0.2em] text-cyan-300">
                        {cap.code}
                      </span>
                      <div
                        className={cn(
                          'flex h-9 w-9 items-center justify-center rounded-xl border transition-colors',
                          isActive
                            ? 'border-cyan-400/45 bg-cyan-400/15 text-cyan-300'
                            : 'border-slate-700/70 bg-slate-900/70 text-slate-400'
                        )}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                    </div>

                    <h3 className="mt-5 font-display text-lg font-semibold tracking-tight text-slate-100">
                      {cap.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {cap.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5 border-t border-slate-800/80 pt-3">
                      {cap.modules.map((mod) => (
                        <span
                          key={mod}
                          className="rounded-md border border-slate-800 bg-[#070b14] px-2 py-0.5 font-mono text-[11px] text-slate-300"
                        >
                          {mod}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Connected System Pipeline Visualization */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55 }}
              className="lab-panel rounded-2xl p-5 sm:p-6"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-[11px] tracking-[0.2em] text-slate-400 uppercase">
                  SYSTEM TOPOLOGY // FULL-STACK AI FLOW
                </span>
                <span className="font-mono text-[11px] text-cyan-300">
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
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="50%" stopColor="#93c5fd" />
                    <stop offset="100%" stopColor="#8b5cf6" />
                  </linearGradient>
                </defs>

                {/* Connecting Bus */}
                <line
                  x1="90"
                  y1="52"
                  x2="670"
                  y2="52"
                  stroke="rgba(148, 163, 184, 0.22)"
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
                        fill={active ? 'rgba(34, 211, 238, 0.14)' : '#070b14'}
                        stroke={active ? '#22d3ee' : 'rgba(148, 163, 184, 0.35)'}
                        strokeWidth={active ? 2 : 1.25}
                      />
                      <text
                        x={cx}
                        y="56"
                        textAnchor="middle"
                        fill={active ? '#67e8f9' : '#94a3b8'}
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
                        fill={active ? '#f8fafc' : '#94a3b8'}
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
