'use client';

import { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  FileEdit,
  Filter,
  FlaskConical,
  Trophy,
} from 'lucide-react';
import {
  KAGGLE_COMPETITIONS,
  KAGGLE_COMPETITION_CATEGORIES,
  KAGGLE_PROFILE,
} from '@/data/kaggleCompetitions';
import type { KaggleCategory, KaggleCompetition } from '@/types/portfolio';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion';
import { useReducedMotionPreference } from '@/hooks/useViewportAndMotion';
import { usePortfolioNavigation } from '@/components/navigation/NavigationContext';
import { GitHubIcon, KaggleIcon } from '@/components/shared/BrandIcons';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { FeaturedKaggleCaseStudy } from './FeaturedKaggleCaseStudy';
import { KaggleCaseStudyModal } from './KaggleCaseStudyModal';
import { cn } from '@/lib/utils';

export function KaggleSection() {
  const { pulsingSection } = usePortfolioNavigation();
  const reducedMotion = useReducedMotionPreference();
  const [selectedCategory, setSelectedCategory] = useState<'All' | KaggleCategory>(
    'All'
  );
  const [modalCompetition, setModalCompetition] =
    useState<KaggleCompetition | null>(null);

  const featuredCompetition = useMemo(
    () => KAGGLE_COMPETITIONS.find((c) => c.featured) ?? KAGGLE_COMPETITIONS[0],
    []
  );

  const verifiedCount = useMemo(
    () => KAGGLE_COMPETITIONS.filter((c) => !c.isTemplate).length,
    []
  );
  const draftCount = KAGGLE_COMPETITIONS.length - verifiedCount;

  const filteredCompetitions = useMemo(() => {
    if (selectedCategory === 'All') return KAGGLE_COMPETITIONS;
    return KAGGLE_COMPETITIONS.filter((c) => c.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section
      id="kaggle"
      className={cn(
        'relative py-24 sm:py-32',
        pulsingSection === 'kaggle' && 'section-route-pulse'
      )}
    >
      {/* Subtle atmospheric top divider */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          eyebrow="COMPETITIVE ML · SIGNAL FORENSICS"
          title="KAGGLE COMPETITIONS & ML RESEARCH JOURNEY"
          description="Applied machine learning competitions anchored in adversarial distribution shift audits, physics-aware biosignal filtering, strict Nested Group-CV, and multi-modal deep learning ensembles."
        />

        {/* Kaggle Profile Summary Bar */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: MOTION_DURATION.component, ease: MOTION_EASE }}
          className="lab-panel mt-10 rounded-2xl p-5 sm:p-6"
        >
          <div className="flex flex-col justify-between gap-6 xl:flex-row xl:items-center">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 xl:flex-1">
              <div className="rounded-xl border border-white/[0.08] bg-[#070912]/70 px-4 py-3">
                <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#727E95] uppercase">
                  <Trophy className="h-3.5 w-3.5 text-[#65E7F5]" />
                  <span>COMPETITIONS ATTENDED</span>
                </div>
                <div className="mt-1.5 flex items-baseline gap-2">
                  <span className="font-display text-2xl font-bold text-[#F5F7FF]">
                    {verifiedCount}
                  </span>
                  <span className="font-mono text-[11px] text-[#65E7F5]">
                    Verified
                  </span>
                  {draftCount > 0 ? (
                    <span className="font-mono text-[10px] text-[#727E95]">
                      + {draftCount} draft slots
                    </span>
                  ) : null}
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#070912]/70 px-4 py-3">
                <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#727E95] uppercase">
                  <BarChart3 className="h-3.5 w-3.5 text-[#91BFFF]" />
                  <span>BEST PUBLIC LB</span>
                </div>
                <div className="mt-1.5 font-display text-xl font-bold text-[#F5F7FF] sm:text-2xl">
                  0.80248
                </div>
                <div className="font-mono text-[10px] text-[#91BFFF]">
                  {KAGGLE_PROFILE.bestPublicLb}
                </div>
              </div>

              <div className="rounded-xl border border-white/[0.08] bg-[#070912]/70 px-4 py-3">
                <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#727E95] uppercase">
                  <FlaskConical className="h-3.5 w-3.5 text-[#B9A8FF]" />
                  <span>BEST PRIVATE LB</span>
                </div>
                <div className="mt-1.5 font-display text-lg font-bold text-[#F5F7FF] sm:text-xl">
                  {KAGGLE_PROFILE.bestPrivateLb}
                </div>
                <div className="font-mono text-[10px] text-[#B9A8FF]">
                  {KAGGLE_PROFILE.bestOfficialStanding}
                </div>
              </div>
            </div>

            {/* Specialties & Profile Link */}
            <div className="flex flex-col justify-between gap-4 border-t border-white/[0.08] pt-4 xl:max-w-md xl:border-t-0 xl:border-l xl:pt-0 xl:pl-6">
              <div>
                <div className="font-mono text-[10px] tracking-[0.18em] text-[#727E95] uppercase">
                  CORE SPECIALTIES
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {KAGGLE_PROFILE.specialties.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[#65E7F5]/20 bg-[#65E7F5]/8 px-2.5 py-1 font-mono text-[11px] text-[#F5F7FF]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={KAGGLE_PROFILE.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#F5F7FF] px-4 py-2 font-mono text-xs font-semibold tracking-[0.14em] text-[#070912] uppercase transition-colors hover:bg-[#E0ECFF]"
                >
                  <KaggleIcon className="h-3.5 w-3.5" />
                  <span>KAGGLE PROFILE (@{KAGGLE_PROFILE.handle})</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Flagship Case Study Card */}
        {featuredCompetition ? (
          <FeaturedKaggleCaseStudy
            competition={featuredCompetition}
            onOpenModal={setModalCompetition}
          />
        ) : null}

        {/* Filterable All Kaggle Competitions Attended Grid */}
        <div className="mt-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <div className="flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#91BFFF] uppercase">
                <Filter className="h-4 w-4 text-[#65E7F5]" />
                <span>COMPETITION ARCHIVE · MODULAR CATALOG</span>
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F5F7FF]">
                All Kaggle Competitions Attended
              </h3>
            </div>

            <div
              role="group"
              aria-label="Filter Kaggle competitions by category"
              className="flex flex-wrap gap-2"
            >
              {KAGGLE_COMPETITION_CATEGORIES.map((category) => {
                const count =
                  category === 'All'
                    ? KAGGLE_COMPETITIONS.length
                    : KAGGLE_COMPETITIONS.filter((c) => c.category === category).length;
                const active = selectedCategory === category;

                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={cn(
                      'inline-flex items-center gap-1.5 rounded-xl border px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] uppercase transition-colors',
                      active
                        ? 'border-[#F5F7FF] bg-[#F5F7FF] font-semibold text-[#070912]'
                        : 'border-white/[0.1] bg-[#0B1020]/75 text-[#A8B1C5] hover:border-white/[0.22] hover:text-[#F5F7FF]'
                    )}
                  >
                    <span>{category}</span>
                    <span
                      className={cn(
                        'rounded px-1.5 py-0.5 text-[10px]',
                        active
                          ? 'bg-[#070912]/12 text-[#070912]'
                          : 'bg-white/[0.06] text-[#727E95]'
                      )}
                    >
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredCompetitions.map((comp, idx) => {
              const isTemplate = Boolean(comp.isTemplate);
              return (
                <motion.article
                  key={comp.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: MOTION_DURATION.component,
                    delay: reducedMotion ? 0 : idx * 0.04,
                    ease: MOTION_EASE,
                  }}
                  className={cn(
                    'flex flex-col justify-between rounded-2xl p-6 transition-colors',
                    isTemplate
                      ? 'border border-dashed border-white/[0.16] bg-[#0B1020]/55 hover:border-white/[0.28]'
                      : 'lab-panel lab-panel-interactive border-[#65E7F5]/22'
                  )}
                >
                  <div>
                    {/* Top Row: Category + Year + Verification Status */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md border border-[#91BFFF]/30 bg-[#91BFFF]/10 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-[#91BFFF] uppercase">
                          {comp.category}
                        </span>
                        <span className="font-mono text-xs text-[#727E95]">
                          {comp.year}
                        </span>
                      </div>

                      {isTemplate ? (
                        <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-amber-200 uppercase">
                          <FileEdit className="h-3 w-3" />
                          DRAFT TEMPLATE SLOT
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 rounded-full border border-[#65E7F5]/30 bg-[#65E7F5]/10 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[#65E7F5] uppercase">
                          <CheckCircle2 className="h-3 w-3" />
                          VERIFIED
                        </span>
                      )}
                    </div>

                    <h4 className="mt-3.5 font-display text-xl font-semibold text-[#F5F7FF]">
                      {comp.title}
                    </h4>

                    {/* Rank / Score Metrics Strip */}
                    <div className="mt-3 flex flex-wrap items-center gap-2 font-mono text-[11px]">
                      <span className="rounded-lg border border-white/[0.09] bg-[#070912]/80 px-2.5 py-1 text-[#F5F7FF]">
                        Rank: {comp.rank}
                      </span>
                      <span className="rounded-lg border border-white/[0.08] bg-[#070912]/70 px-2.5 py-1 text-[#91BFFF]">
                        Pub: {comp.publicScore}
                      </span>
                      <span className="rounded-lg border border-white/[0.08] bg-[#070912]/70 px-2.5 py-1 text-[#65E7F5]">
                        Priv: {comp.privateScore}
                      </span>
                    </div>

                    <p className="mt-3.5 font-mono text-xs leading-relaxed text-[#65E7F5]/90">
                      Technique: <span className="text-[#A8B1C5]">{comp.keyTechnique}</span>
                    </p>

                    <p className="mt-2 text-sm leading-relaxed text-[#A8B1C5]">
                      {comp.summary}
                    </p>
                  </div>

                  {/* Tech Stack Pills & Actions */}
                  <div className="mt-5 border-t border-white/[0.08] pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {comp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.08] bg-[#070912]/75 px-2.5 py-0.5 font-mono text-[11px] text-[#A8B1C5]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                      {isTemplate ? (
                        <span className="font-mono text-[10px] tracking-[0.12em] text-[#727E95] uppercase">
                          Update in src/data/kaggleCompetitions.ts
                        </span>
                      ) : (
                        <div className="flex flex-wrap items-center gap-2">
                          {comp.caseStudy ? (
                            <button
                              type="button"
                              onClick={() => setModalCompetition(comp)}
                              className="inline-flex items-center gap-1.5 rounded-lg border border-[#65E7F5]/35 bg-[#65E7F5]/12 px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] text-[#65E7F5] uppercase transition-colors hover:bg-[#65E7F5]/20"
                            >
                              <span>Inspect Case Study</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </button>
                          ) : null}

                          {comp.githubUrl ? (
                            <a
                              href={comp.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.12] bg-[#10182A] px-3 py-1.5 font-mono text-[11px] tracking-[0.12em] text-[#F5F7FF] uppercase transition-colors hover:border-[#65E7F5]/45"
                            >
                              <GitHubIcon className="h-3 w-3 text-[#65E7F5]" />
                              <span>Repo</span>
                            </a>
                          ) : null}
                        </div>
                      )}

                      <a
                        href={comp.kaggleUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 font-mono text-[11px] tracking-[0.12em] text-[#91BFFF] uppercase transition-colors hover:text-[#65E7F5]"
                      >
                        <KaggleIcon className="h-3 w-3" />
                        <span>Kaggle Profile</span>
                        <ArrowUpRight className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>

      <KaggleCaseStudyModal
        competition={modalCompetition}
        onClose={() => setModalCompetition(null)}
      />
    </section>
  );
}
