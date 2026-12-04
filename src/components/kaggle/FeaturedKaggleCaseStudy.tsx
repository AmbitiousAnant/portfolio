'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  Layers,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import type { KaggleCompetition } from '@/types/portfolio';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion';
import { useReducedMotionPreference } from '@/hooks/useViewportAndMotion';
import { GitHubIcon, KaggleIcon } from '@/components/shared/BrandIcons';
import { SpotlightCard } from '@/components/shared/SpotlightCard';
import { cn } from '@/lib/utils';

interface FeaturedKaggleCaseStudyProps {
  competition: KaggleCompetition;
  onOpenModal: (competition: KaggleCompetition) => void;
}

const BADGE_STYLE_MAP = {
  cyan: 'border-[#65E7F5]/30 bg-[#65E7F5]/10 text-[#65E7F5]',
  ice: 'border-[#91BFFF]/30 bg-[#91BFFF]/10 text-[#91BFFF]',
  violet: 'border-[#8875FF]/35 bg-[#8875FF]/12 text-[#B9A8FF]',
} as const;

function scaleScorePercent(scoreStr?: string): number {
  if (!scoreStr || scoreStr === '—') return 0;
  const num = Number.parseFloat(scoreStr);
  if (Number.isNaN(num)) return 0;
  // Normalize 0.55..0.85 into 12%..100% bar width for crisp visual delta legibility
  return Math.max(12, Math.min(100, ((num - 0.55) / 0.3) * 100));
}

export function FeaturedKaggleCaseStudy({
  competition,
  onOpenModal,
}: FeaturedKaggleCaseStudyProps) {
  const reducedMotion = useReducedMotionPreference();
  const [inlineExpanded, setInlineExpanded] = useState(false);

  const { caseStudy } = competition;
  if (!caseStudy) return null;

  return (
    <motion.div
      initial={reducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: MOTION_DURATION.component, ease: MOTION_EASE }}
      className="mt-8"
    >
      <SpotlightCard className="rounded-3xl border-[#65E7F5]/22 p-6 sm:p-8 lg:p-10">
        <div className="relative z-10 space-y-8">
          {/* Top Header */}
          <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-start">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#65E7F5]/35 bg-[#65E7F5]/12 px-3 py-0.5 font-mono text-[10px] tracking-[0.16em] text-[#65E7F5] uppercase">
                  <Sparkles className="h-3 w-3" />
                  FLAGSHIP CASE STUDY · {competition.year}
                </span>
                <span className="rounded-full border border-[#8875FF]/35 bg-[#8875FF]/12 px-3 py-0.5 font-mono text-[10px] tracking-[0.14em] text-[#B9A8FF] uppercase">
                  {competition.category}
                </span>
              </div>

              <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#F5F7FF] sm:text-3xl lg:text-[2rem]">
                {competition.title}
              </h3>

              <p className="mt-1.5 font-mono text-xs tracking-[0.14em] text-[#91BFFF] uppercase">
                Domain: {caseStudy.domain}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#A8B1C5] sm:text-base">
                {competition.summary}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex shrink-0 flex-wrap items-center gap-2.5">
              <a
                href={competition.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#10182A]/85 px-3.5 py-2.5 font-mono text-xs tracking-[0.12em] text-[#F5F7FF] uppercase transition-colors hover:border-[#65E7F5]/45 hover:bg-[#10182A]"
              >
                <GitHubIcon className="h-4 w-4 text-[#65E7F5]" />
                <span>GitHub Repo / README</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[#727E95]" />
              </a>

              <a
                href={competition.kaggleUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-[#65E7F5]/30 bg-[#65E7F5]/10 px-3.5 py-2.5 font-mono text-xs tracking-[0.12em] text-[#65E7F5] uppercase transition-colors hover:bg-[#65E7F5]/20"
              >
                <KaggleIcon className="h-4 w-4" />
                <span>Kaggle Profile</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={() => onOpenModal(competition)}
                className="inline-flex items-center gap-2 rounded-xl bg-[#F5F7FF] px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.12em] text-[#070912] uppercase transition-colors hover:bg-[#E0ECFF]"
              >
                <Layers className="h-3.5 w-3.5" />
                <span>Full Case Study</span>
              </button>
            </div>
          </div>

          {/* Key Metric Badges */}
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {caseStudy.metricsBadges.map((badge) => (
              <div
                key={badge.label}
                className={cn(
                  'rounded-2xl border bg-[#070912]/70 p-4 sm:p-5',
                  BADGE_STYLE_MAP[badge.tone]
                )}
              >
                <div className="font-mono text-[10px] tracking-[0.18em] uppercase opacity-85">
                  {badge.label}
                </div>
                <div className="mt-1.5 font-display text-2xl font-bold text-[#F5F7FF] sm:text-[1.65rem]">
                  {badge.value}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#A8B1C5]">
                  {badge.sublabel}
                </p>
              </div>
            ))}
          </div>

          {/* 3 Concise Visual Engineering Pillars */}
          <div>
            <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#65E7F5] uppercase">
              <Activity className="h-4 w-4" />
              <span>ENGINEERING BREAKTHROUGH · 3 FORENSIC PILLARS</span>
            </div>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
              {caseStudy.pillars.map((pillar) => (
                <div
                  key={pillar.step}
                  className="flex flex-col justify-between rounded-2xl border border-white/[0.09] bg-[#070912]/72 p-5 transition-colors hover:border-[#65E7F5]/30"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[11px] tracking-[0.18em] text-[#65E7F5]">
                        PILLAR {pillar.step}
                      </span>
                      <span className="rounded-md border border-[#91BFFF]/25 bg-[#91BFFF]/10 px-2 py-0.5 font-mono text-[10px] text-[#91BFFF]">
                        {pillar.highlightMetric}
                      </span>
                    </div>
                    <h4 className="mt-3 font-display text-lg font-semibold text-[#F5F7FF]">
                      {pillar.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#A8B1C5]">
                      {pillar.summary}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Progression Mini-Table / Visual Bar */}
          <div className="rounded-2xl border border-white/[0.09] bg-[#070912]/78 p-5 sm:p-6">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-[#91BFFF] uppercase">
                <TrendingUp className="h-4 w-4 text-[#65E7F5]" />
                <span>SUBMISSION PROGRESSION · NARROW NOTCH TO WIDESTOP CV WINNER</span>
              </div>

              <div className="flex flex-wrap items-center gap-4 font-mono text-[10px] text-[#A8B1C5] uppercase">
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#91BFFF]" />
                  Public LB (34%)
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#65E7F5]" />
                  Private LB (66%)
                </span>
              </div>
            </div>

            <div className="mt-5 space-y-3.5">
              {caseStudy.progression.map((step) => {
                const publicWidth = scaleScorePercent(step.publicLb);
                const privateWidth = scaleScorePercent(step.privateLb);
                return (
                  <div
                    key={step.version}
                    className={cn(
                      'rounded-xl border p-3.5 transition-colors',
                      step.highlight
                        ? 'border-[#65E7F5]/30 bg-[#10182A]/80'
                        : 'border-white/[0.06] bg-[#0B1020]/60'
                    )}
                  >
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          className={cn(
                            'rounded px-2 py-0.5 font-mono text-[11px] font-semibold',
                            step.highlight
                              ? 'bg-[#65E7F5]/18 text-[#65E7F5]'
                              : 'bg-white/[0.06] text-[#A8B1C5]'
                          )}
                        >
                          {step.version}
                        </span>
                        <span className="font-display text-sm font-semibold text-[#F5F7FF]">
                          {step.label}
                        </span>
                        {step.note ? (
                          <span className="rounded-md border border-[#8875FF]/35 bg-[#8875FF]/12 px-2 py-0.5 font-mono text-[10px] text-[#B9A8FF]">
                            {step.note}
                          </span>
                        ) : null}
                      </div>

                      <div className="flex flex-wrap items-center gap-3 font-mono text-xs">
                        {step.cvScore ? (
                          <span className="text-[#727E95]">
                            CV <span className="text-[#A8B1C5]">{step.cvScore}</span>
                          </span>
                        ) : null}
                        <span className="text-[#91BFFF]">
                          Pub <span className="font-semibold">{step.publicLb}</span>
                        </span>
                        <span className="text-[#65E7F5]">
                          Priv{' '}
                          <span className="font-semibold">
                            {step.privateLb ?? '—'}
                          </span>
                        </span>
                      </div>
                    </div>

                    {/* Comparative Visual Score Bars */}
                    <div className="mt-2.5 grid grid-cols-1 gap-1.5 sm:grid-cols-2 sm:gap-4">
                      <div className="flex items-center gap-2">
                        <span className="w-10 shrink-0 font-mono text-[10px] text-[#727E95]">
                          PUB
                        </span>
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-[#91BFFF]/70 to-[#91BFFF]"
                            style={{ width: `${publicWidth}%` }}
                          />
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-10 shrink-0 font-mono text-[10px] text-[#727E95]">
                          PRIV
                        </span>
                        <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                          {privateWidth > 0 ? (
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#65E7F5]/75 to-[#8875FF]"
                              style={{ width: `${privateWidth}%` }}
                            />
                          ) : null}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Inline Expandable Forensic & 7-Model Drawer Preview */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#0B1020]/60">
            <button
              type="button"
              onClick={() => setInlineExpanded((prev) => !prev)}
              aria-expanded={inlineExpanded}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-mono text-xs tracking-[0.14em] text-[#F5F7FF] uppercase transition-colors hover:text-[#65E7F5]"
            >
              <span>
                {inlineExpanded
                  ? 'Hide Inline Forensic Audit & 7-Model Breakdown'
                  : 'Inspect Inline Forensic Audits, Equation & 7-Model Breakdown'}
              </span>
              {inlineExpanded ? (
                <ChevronUp className="h-4 w-4 shrink-0 text-[#65E7F5]" />
              ) : (
                <ChevronDown className="h-4 w-4 shrink-0 text-[#65E7F5]" />
              )}
            </button>

            {inlineExpanded ? (
              <div className="space-y-5 border-t border-white/[0.08] px-5 py-5">
                {caseStudy.filterEquation ? (
                  <div className="rounded-xl border border-[#65E7F5]/20 bg-[#070912]/80 p-3.5">
                    <div className="font-mono text-[10px] tracking-[0.14em] text-[#727E95] uppercase">
                      Super-Gaussian Transfer G(f) · Adv AUC 0.8428 -&gt; 0.8159
                    </div>
                    <code className="mt-1.5 block overflow-x-auto font-mono text-xs text-[#65E7F5]">
                      {caseStudy.filterEquation}
                    </code>
                  </div>
                ) : null}

                {caseStudy.rejectedTraps ? (
                  <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                    {caseStudy.rejectedTraps.map((trap) => (
                      <div
                        key={trap.featureOrMethod}
                        className="rounded-xl border border-amber-300/20 bg-[#10182A]/70 p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2 font-mono text-[11px]">
                          <span className="font-semibold text-[#F5F7FF]">
                            {trap.featureOrMethod}
                          </span>
                          <span className="text-rose-300">{trap.verdict}</span>
                        </div>
                        <p className="mt-1.5 text-xs leading-relaxed text-[#A8B1C5]">
                          {trap.shiftEvidence} — {trap.whyItFailed}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex flex-wrap gap-1.5">
                    {competition.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.09] bg-[#070912]/75 px-2.5 py-1 font-mono text-[11px] text-[#A8B1C5]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenModal(competition)}
                    className="inline-flex items-center gap-1.5 font-mono text-xs tracking-[0.12em] text-[#65E7F5] uppercase hover:underline"
                  >
                    <span>Open Full Forensic Modal</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </SpotlightCard>
    </motion.div>
  );
}
