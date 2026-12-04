'use client';

import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Cpu,
  FlaskConical,
  Layers,
  ShieldAlert,
  Trophy,
  X,
} from 'lucide-react';
import type { KaggleCompetition } from '@/types/portfolio';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion';
import { useReducedMotionPreference } from '@/hooks/useViewportAndMotion';
import { GitHubIcon, KaggleIcon } from '@/components/shared/BrandIcons';

interface KaggleCaseStudyModalProps {
  competition: KaggleCompetition | null;
  onClose: () => void;
}

export function KaggleCaseStudyModal({
  competition,
  onClose,
}: KaggleCaseStudyModalProps) {
  const reducedMotion = useReducedMotionPreference();
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!competition) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 20);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [competition, onClose]);

  const caseStudy = competition?.caseStudy;

  return (
    <AnimatePresence>
      {competition && caseStudy ? (
        <motion.div
          key={competition.id}
          initial={reducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reducedMotion ? undefined : { opacity: 0 }}
          transition={{ duration: reducedMotion ? 0 : MOTION_DURATION.micro }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#04060D]/82 p-3 backdrop-blur-md sm:p-6"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="kaggle-case-study-title"
        >
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reducedMotion ? undefined : { opacity: 0, y: 10, scale: 0.99 }}
            transition={{
              duration: reducedMotion ? 0 : MOTION_DURATION.component,
              ease: MOTION_EASE,
            }}
            onClick={(e) => e.stopPropagation()}
            className="lab-panel relative flex max-h-[90vh] w-full max-w-5xl flex-col overflow-hidden rounded-3xl border border-[#65E7F5]/25 bg-[#070912]/96 shadow-[0_32px_96px_-18px_rgba(2,4,14,0.96)]"
          >
            {/* Header Bar */}
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] bg-[#0B1020]/90 px-5 py-4 sm:px-8 sm:py-5">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[#65E7F5] uppercase">
                  <span className="rounded border border-[#65E7F5]/30 bg-[#65E7F5]/10 px-2 py-0.5">
                    TECHNICAL CASE STUDY REPORT
                  </span>
                  <span className="text-[#727E95]">{competition.year}</span>
                  <span className="text-[#91BFFF]">{caseStudy.domain}</span>
                </div>
                <h3
                  id="kaggle-case-study-title"
                  className="mt-2 font-display text-xl font-bold tracking-tight text-[#F5F7FF] sm:text-2xl"
                >
                  {competition.title}
                </h3>
              </div>

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close case study details"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/[0.12] bg-[#10182A] text-[#A8B1C5] transition-colors hover:border-[#65E7F5]/45 hover:text-[#F5F7FF]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="space-y-8 overflow-y-auto px-5 py-6 sm:px-8 sm:py-7">
              <p className="text-sm leading-relaxed text-[#A8B1C5] sm:text-base">
                {caseStudy.executiveSummary}
              </p>

              {/* Explicitly Separated Official Competition Result vs Post-Deadline Research */}
              <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
                <div className="rounded-2xl border border-[#65E7F5]/30 bg-[#0B1020]/85 p-5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] text-[#65E7F5] uppercase">
                    <span className="inline-flex items-center gap-1.5">
                      <Trophy className="h-3.5 w-3.5" />
                      OFFICIAL COMPETITION RESULT
                    </span>
                    <span className="rounded border border-amber-300/30 bg-amber-300/10 px-2 py-0.5 text-amber-200">
                      RANK CHECK PENDING
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-3 gap-2.5">
                    <div className="rounded-xl border border-white/[0.08] bg-[#070912]/80 p-3">
                      <div className="font-mono text-[10px] text-[#727E95] uppercase">
                        Public LB
                      </div>
                      <div className="mt-1 font-display text-lg font-bold text-[#91BFFF]">
                        {caseStudy.officialResult.publicLb}
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/[0.08] bg-[#070912]/80 p-3">
                      <div className="font-mono text-[10px] text-[#727E95] uppercase">
                        Private LB
                      </div>
                      <div className="mt-1 font-display text-lg font-bold text-[#65E7F5]">
                        {caseStudy.officialResult.privateLb}
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/[0.08] bg-[#070912]/80 p-3">
                      <div className="font-mono text-[10px] text-[#727E95] uppercase">
                        Submissions
                      </div>
                      <div className="mt-1 font-display text-lg font-bold text-[#F5F7FF]">
                        {caseStudy.officialResult.submissionsCount}
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 rounded-xl border border-amber-300/20 bg-amber-400/[0.07] p-3 text-xs leading-relaxed text-amber-100/90">
                    <div className="font-mono text-[11px] font-semibold text-amber-200">
                      Standing across records: {caseStudy.officialResult.rankDisplay}
                    </div>
                    <p className="mt-1 text-[#A8B1C5]">
                      {caseStudy.officialResult.rankConflictNote}
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-[#8875FF]/35 bg-[#0B1020]/85 p-5">
                  <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] text-[#B9A8FF] uppercase">
                    <span className="inline-flex items-center gap-1.5">
                      <FlaskConical className="h-3.5 w-3.5" />
                      POST-DEADLINE EXPERIMENTS
                    </span>
                    <span className="rounded border border-[#8875FF]/35 bg-[#8875FF]/15 px-2 py-0.5 text-[#B9A8FF]">
                      NON-OFFICIAL
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2.5">
                    <div className="rounded-xl border border-white/[0.08] bg-[#070912]/80 p-3">
                      <div className="font-mono text-[10px] text-[#727E95] uppercase">
                        V50 Private Eval
                      </div>
                      <div className="mt-1 font-display text-lg font-bold text-[#B9A8FF]">
                        {caseStudy.postDeadlineResearch.privateScore}
                      </div>
                    </div>
                    <div className="rounded-xl border border-white/[0.08] bg-[#070912]/80 p-3">
                      <div className="font-mono text-[10px] text-[#727E95] uppercase">
                        Nested Group-CV
                      </div>
                      <div className="mt-1 font-display text-sm font-bold text-[#F5F7FF]">
                        {caseStudy.postDeadlineResearch.nestedCv}
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#A8B1C5]">
                    {caseStudy.postDeadlineResearch.improvementSummary}
                  </p>
                </div>
              </div>

              {/* Super-Gaussian WideStop Filter Equation & A/B Hardware Shift Table */}
              {caseStudy.filterEquation && caseStudy.filterComparison ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-[#65E7F5] uppercase">
                    <Activity className="h-4 w-4" />
                    <span>01 // SIGNAL FORENSICS &amp; WIDESTOP TRANSFER FUNCTION</span>
                  </div>

                  <div className="rounded-2xl border border-[#65E7F5]/20 bg-[#0B1020]/90 p-4">
                    <div className="font-mono text-[10px] tracking-[0.16em] text-[#727E95] uppercase">
                      6th-Order Super-Gaussian Band-Stop Filter (43–67 Hz &amp; 93–127 Hz)
                    </div>
                    <code className="mt-2 block overflow-x-auto font-mono text-xs leading-relaxed text-[#65E7F5] sm:text-sm">
                      {caseStudy.filterEquation}
                    </code>
                  </div>

                  <div className="overflow-x-auto rounded-2xl border border-white/[0.08] bg-[#0B1020]/70">
                    <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
                      <thead>
                        <tr className="border-b border-white/[0.08] font-mono text-[10px] tracking-[0.14em] text-[#727E95] uppercase">
                          <th className="px-4 py-3">Filter Mode</th>
                          <th className="px-4 py-3">2D STFT Adv AUC</th>
                          <th className="px-4 py-3">Muscle Band (18–52 Hz)</th>
                          <th className="px-4 py-3">Mains Wall (b10)</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.06]">
                        {caseStudy.filterComparison.map((row) => (
                          <tr
                            key={row.mode}
                            className={
                              row.isWinner
                                ? 'bg-[#65E7F5]/[0.06] text-[#F5F7FF]'
                                : 'text-[#A8B1C5]'
                            }
                          >
                            <td className="px-4 py-3 font-mono text-xs font-medium">
                              {row.mode}
                            </td>
                            <td className="px-4 py-3 font-mono text-xs">
                              <span
                                className={
                                  row.isWinner ? 'font-semibold text-[#65E7F5]' : undefined
                                }
                              >
                                {row.advAuc}
                              </span>
                            </td>
                            <td className="px-4 py-3 font-mono text-xs">
                              {row.muscleBandShift}
                            </td>
                            <td className="px-4 py-3 font-mono text-xs">
                              {row.mainsWall}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : null}

              {/* Rejected Feature & Normalization Shift Traps */}
              {caseStudy.rejectedTraps && caseStudy.rejectedTraps.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-[#B9A8FF] uppercase">
                    <ShieldAlert className="h-4 w-4" />
                    <span>02 // CONTROLLED A/B FORENSIC AUDITS (WHAT WE REJECTED)</span>
                  </div>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {caseStudy.rejectedTraps.map((trap) => (
                      <div
                        key={trap.featureOrMethod}
                        className="rounded-2xl border border-amber-300/20 bg-[#10182A]/75 p-4"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-display text-sm font-semibold text-[#F5F7FF]">
                            {trap.featureOrMethod}
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-md border border-rose-400/35 bg-rose-400/10 px-2 py-0.5 font-mono text-[10px] text-rose-200 uppercase">
                            <AlertTriangle className="h-3 w-3" />
                            {trap.verdict}
                          </span>
                        </div>
                        <div className="mt-2.5 flex flex-wrap gap-2 font-mono text-[11px]">
                          <span className="rounded border border-white/[0.08] bg-[#070912]/80 px-2 py-0.5 text-[#A8B1C5]">
                            Local: {trap.localGain}
                          </span>
                          <span className="rounded border border-amber-300/25 bg-amber-300/10 px-2 py-0.5 text-amber-200">
                            {trap.shiftEvidence}
                          </span>
                        </div>
                        <p className="mt-2.5 text-xs leading-relaxed text-[#A8B1C5]">
                          {trap.whyItFailed}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {/* 7-Model Multi-Modal Architecture */}
              {caseStudy.modelStack && caseStudy.modelStack.length > 0 ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-[#91BFFF] uppercase">
                    <Cpu className="h-4 w-4" />
                    <span>03 // 7-MODEL MULTI-MODAL ARCHITECTURE &amp; OPTIMAL TRANSPORT</span>
                  </div>

                  <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
                    {caseStudy.modelStack.map((group) => (
                      <div
                        key={group.family}
                        className="rounded-2xl border border-white/[0.09] bg-[#0B1020]/75 p-4"
                      >
                        <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#65E7F5] uppercase">
                          <Layers className="h-3.5 w-3.5 shrink-0" />
                          <span>{group.family}</span>
                        </div>
                        <div className="mt-3 space-y-3">
                          {group.models.map((m) => (
                            <div
                              key={m.name}
                              className="rounded-xl border border-white/[0.06] bg-[#070912]/80 p-3"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="font-mono text-xs font-semibold text-[#F5F7FF]">
                                  {m.name}
                                </span>
                                <span className="rounded bg-[#10182A] px-1.5 py-0.5 font-mono text-[10px] text-[#91BFFF]">
                                  {m.code}
                                </span>
                              </div>
                              <p className="mt-1.5 text-xs leading-relaxed text-[#A8B1C5]">
                                {m.detail}
                              </p>
                              {m.score ? (
                                <div className="mt-1.5 font-mono text-[10px] text-[#65E7F5]">
                                  {m.score}
                                </div>
                              ) : null}
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>

                  {caseStudy.postProcessing ? (
                    <div className="rounded-2xl border border-[#8875FF]/25 bg-[#8875FF]/10 p-4 text-xs leading-relaxed text-[#F5F7FF]/90 sm:text-sm">
                      <span className="font-mono text-[11px] tracking-[0.14em] text-[#B9A8FF] uppercase">
                        Post-Processing &amp; Calibration:{' '}
                      </span>
                      {caseStudy.postProcessing}
                    </div>
                  ) : null}
                </div>
              ) : null}

              {/* Takeaways */}
              {caseStudy.takeaways && caseStudy.takeaways.length > 0 ? (
                <div className="space-y-3">
                  <div className="font-mono text-xs tracking-[0.18em] text-[#65E7F5] uppercase">
                    04 // KEY ENGINEERING TAKEAWAYS
                  </div>
                  <ul className="space-y-2">
                    {caseStudy.takeaways.map((tip) => (
                      <li
                        key={tip}
                        className="flex items-start gap-2.5 rounded-xl border border-white/[0.07] bg-[#0B1020]/60 p-3 text-xs leading-relaxed text-[#A8B1C5] sm:text-sm"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#65E7F5]" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>

            {/* Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] bg-[#0B1020]/90 px-5 py-4 sm:px-8">
              <div className="flex flex-wrap items-center gap-3">
                {competition.githubUrl ? (
                  <a
                    href={competition.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#10182A] px-3.5 py-2 font-mono text-xs tracking-[0.12em] text-[#F5F7FF] uppercase transition-colors hover:border-[#65E7F5]/45"
                  >
                    <GitHubIcon className="h-3.5 w-3.5 text-[#65E7F5]" />
                    <span>GitHub Repo</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#727E95]" />
                  </a>
                ) : null}

                <a
                  href={competition.kaggleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#65E7F5]/30 bg-[#65E7F5]/10 px-3.5 py-2 font-mono text-xs tracking-[0.12em] text-[#65E7F5] uppercase transition-colors hover:bg-[#65E7F5]/20"
                >
                  <KaggleIcon className="h-3.5 w-3.5" />
                  <span>Kaggle Profile</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-[#F5F7FF] px-4 py-2 font-mono text-xs font-semibold tracking-[0.14em] text-[#070912] uppercase transition-colors hover:bg-[#E0ECFF]"
              >
                Close Report
              </button>
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
