'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Activity,
  AlertCircle,
  ArrowUpRight,
  ChevronDown,
  ChevronUp,
  FlaskConical,
  Layers,
  TrendingUp,
  Trophy,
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

function scaleScorePercent(scoreStr?: string): number {
  if (!scoreStr || scoreStr === '—') return 0;
  const num = Number.parseFloat(scoreStr);
  if (Number.isNaN(num)) return 0;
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

  const { officialResult, postDeadlineResearch } = caseStudy;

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
                  DOCUMENTED CASE STUDY · {competition.year}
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

              {/* Accessible Overview for Recruiters */}
              <p className="mt-3 text-sm leading-relaxed text-[#A8B1C5] sm:text-base">
                {caseStudy.recruiterOverview}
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
                <span>GitHub Repo</span>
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

          {/* Strictly Separated Blocks: Official Competition Result vs Post-Deadline Experiments */}
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
            {/* Official Competition Result */}
            <div className="rounded-2xl border border-[#65E7F5]/25 bg-[#070912]/78 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#65E7F5] uppercase">
                  <Trophy className="h-4 w-4" />
                  OFFICIAL COMPETITION RESULT
                </span>
                <span className="rounded-md border border-amber-300/30 bg-amber-300/10 px-2 py-0.5 font-mono text-[10px] text-amber-200 uppercase">
                  Leaderboard Check Pending
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                <div className="rounded-xl border border-white/[0.08] bg-[#0B1020]/85 p-3">
                  <div className="font-mono text-[10px] tracking-[0.12em] text-[#727E95] uppercase">
                    Public LB
                  </div>
                  <div className="mt-1 font-display text-xl font-bold text-[#91BFFF] sm:text-2xl">
                    {officialResult.publicLb}
                  </div>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#0B1020]/85 p-3">
                  <div className="font-mono text-[10px] tracking-[0.12em] text-[#727E95] uppercase">
                    Private LB
                  </div>
                  <div className="mt-1 font-display text-xl font-bold text-[#65E7F5] sm:text-2xl">
                    {officialResult.privateLb}
                  </div>
                </div>
                <div className="rounded-xl border border-white/[0.08] bg-[#0B1020]/85 p-3">
                  <div className="font-mono text-[10px] tracking-[0.12em] text-[#727E95] uppercase">
                    Submissions
                  </div>
                  <div className="mt-1 font-display text-xl font-bold text-[#F5F7FF] sm:text-2xl">
                    {officialResult.submissionsCount}
                  </div>
                </div>
              </div>

              <div className="mt-3.5 flex items-start gap-2.5 rounded-xl border border-amber-300/20 bg-amber-400/[0.06] p-3 text-xs leading-relaxed">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <div>
                  <div className="font-mono text-[11px] font-semibold text-amber-200">
                    Rank across materials: {officialResult.rankDisplay}
                  </div>
                  <p className="mt-0.5 text-[#A8B1C5]">
                    {officialResult.rankConflictNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Post-Deadline Experiments */}
            <div className="rounded-2xl border border-[#8875FF]/30 bg-[#070912]/78 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#B9A8FF] uppercase">
                  <FlaskConical className="h-4 w-4" />
                  POST-DEADLINE EXPERIMENTS
                </span>
                <span className="rounded-md border border-[#8875FF]/35 bg-[#8875FF]/15 px-2 py-0.5 font-mono text-[10px] text-[#B9A8FF] uppercase">
                  Non-Official Research
                </span>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-xl border border-white/[0.08] bg-[#0B1020]/85 p-3">
                  <div className="font-mono text-[10px] tracking-[0.12em] text-[#727E95] uppercase">
                    V50 Private Evaluation
                  </div>
                  <div className="mt-1 font-display text-xl font-bold text-[#B9A8FF] sm:text-2xl">
                    {postDeadlineResearch.privateScore}
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-[#727E95]">
                    Post-deadline check (unranked)
                  </div>
                </div>

                <div className="rounded-xl border border-white/[0.08] bg-[#0B1020]/85 p-3">
                  <div className="font-mono text-[10px] tracking-[0.12em] text-[#727E95] uppercase">
                    Validation Alignment
                  </div>
                  <div className="mt-1 font-display text-lg font-bold text-[#F5F7FF]">
                    0.7046
                  </div>
                  <div className="mt-0.5 font-mono text-[10px] text-[#91BFFF]">
                    Nested 5-Fold Group-CV (within 0.0004)
                  </div>
                </div>
              </div>

              <p className="mt-3.5 text-xs leading-relaxed text-[#A8B1C5]">
                {postDeadlineResearch.improvementSummary}
              </p>
            </div>
          </div>

          {/* High-Level 3 Engineering Pillars */}
          <div>
            <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#65E7F5] uppercase">
              <Activity className="h-4 w-4" />
              <span>PIPELINE HIGHLIGHTS · 3 ENGINEERING PILLARS</span>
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

          {/* Expandable Technical Breakdown (Progression, Signal Filter Equation, Forensic Audits) */}
          <div className="rounded-2xl border border-white/[0.08] bg-[#0B1020]/60">
            <button
              type="button"
              onClick={() => setInlineExpanded((prev) => !prev)}
              aria-expanded={inlineExpanded}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left font-mono text-xs tracking-[0.14em] text-[#F5F7FF] uppercase transition-colors hover:text-[#65E7F5]"
            >
              <span>
                {inlineExpanded
                  ? 'Hide Technical Breakdown, V37–V50 Progression & Forensic Audits'
                  : 'Expand Technical Breakdown, V37–V50 Progression & Forensic Audits'}
              </span>
              {inlineExpanded ? (
                <ChevronUp className="h-4 w-4 shrink-0 text-[#65E7F5]" />
              ) : (
                <ChevronDown className="h-4 w-4 shrink-0 text-[#65E7F5]" />
              )}
            </button>

            {inlineExpanded ? (
              <div className="space-y-6 border-t border-white/[0.08] px-5 py-5">
                {/* Progression Mini-Table / Visual Bar */}
                <div className="rounded-2xl border border-white/[0.09] bg-[#070912]/78 p-4 sm:p-5">
                  <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                    <div className="flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[#91BFFF] uppercase">
                      <TrendingUp className="h-4 w-4 text-[#65E7F5]" />
                      <span>SUBMISSION PROGRESSION · NARROW NOTCH TO WIDESTOP</span>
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

                  <div className="mt-4 space-y-3">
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
