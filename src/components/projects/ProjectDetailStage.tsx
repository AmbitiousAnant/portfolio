'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  FlaskConical,
  Image as ImageIcon,
  Layers,
  ShieldCheck,
  Users,
} from 'lucide-react';
import type { ProjectItem } from '@/types/portfolio';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion';
import { useReducedMotionPreference } from '@/hooks/useViewportAndMotion';
import { GitHubIcon } from '@/components/shared/BrandIcons';
import { ProjectVisualMockup } from './ProjectVisualMockup';
import { cn } from '@/lib/utils';

interface ProjectDetailStageProps {
  project: ProjectItem;
  revealPulseKey: number;
}

const STATUS_BADGE_MAP: Record<ProjectItem['statusTone'], string> = {
  research: 'border-[#65E7F5]/30 bg-[#65E7F5]/10 text-[#65E7F5]',
  live: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200',
  award: 'border-amber-300/30 bg-amber-300/10 text-amber-200',
  paper: 'border-[#8875FF]/35 bg-[#8875FF]/12 text-[#B9A8FF]',
};

export function ProjectDetailStage({
  project,
  revealPulseKey,
}: ProjectDetailStageProps) {
  const reducedMotion = useReducedMotionPreference();
  const [viewMode, setViewMode] = useState<'screenshot' | 'schematic'>(
    project.verifiedAsset ? 'screenshot' : 'schematic'
  );
  const { detail } = project;

  const showScreenshot = Boolean(project.verifiedAsset && viewMode === 'screenshot');

  return (
    <div id="project-detail-stage" className="relative mt-10 scroll-mt-24">
      <div
        aria-hidden="true"
        className="mx-auto flex w-full max-w-4xl flex-col items-center"
      >
        <svg viewBox="0 0 320 64" className="h-14 w-64 overflow-visible">
          <defs>
            <linearGradient id="projectJourneyLine" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#65e7f5" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#8875ff" stopOpacity="0.9" />
            </linearGradient>
          </defs>
          <path
            d="M 160 2 L 160 28 L 80 40 L 160 60 M 160 28 L 240 40 L 160 60"
            fill="none"
            stroke="rgba(145, 191, 255, 0.16)"
            strokeWidth="1.2"
          />
          <motion.path
            key={`${project.id}-${revealPulseKey}`}
            d="M 160 2 L 160 60"
            fill="none"
            stroke="url(#projectJourneyLine)"
            strokeWidth="2.2"
            strokeLinecap="round"
            initial={reducedMotion ? false : { pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              duration: reducedMotion ? 0 : MOTION_DURATION.component,
              ease: MOTION_EASE,
            }}
          />
          <circle cx="160" cy="4" r="3.5" fill="#65e7f5" />
          <circle cx="160" cy="60" r="4" fill="#b9a8ff" />
        </svg>
      </div>

      <motion.article
        key={project.id}
        initial={
          reducedMotion
            ? false
            : { opacity: 0, y: 14, clipPath: 'inset(0 0 8% 0 round 1rem)' }
        }
        animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0 round 1rem)' }}
        transition={{
          duration: reducedMotion ? 0 : MOTION_DURATION.component,
          ease: MOTION_EASE,
        }}
        className="lab-panel overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10"
      >
        <div className="flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-6 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs tracking-[0.2em] text-[#65E7F5]">
                PROJECT {project.number}
              </span>
              <span
                className={cn(
                  'rounded-full border px-3 py-0.5 font-mono text-[11px] tracking-[0.12em] uppercase',
                  STATUS_BADGE_MAP[project.statusTone]
                )}
              >
                {project.status}
              </span>
            </div>
            <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#F5F7FF] sm:text-4xl">
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-xs tracking-[0.16em] text-[#727E95] uppercase">
              {project.category}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#10182A]/80 px-4 py-2.5 font-mono text-xs tracking-[0.14em] text-[#F5F7FF] uppercase transition-colors duration-200 hover:border-[#65E7F5]/45 hover:bg-[#10182A]"
            >
              <GitHubIcon className="h-4 w-4 text-[#65E7F5]" />
              <span>SOURCE CODE</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#727E95]" />
            </a>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-[#F5F7FF] px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#070912] uppercase transition-colors duration-200 hover:bg-[#E0ECFF]"
              >
                <span>LIVE DEMO</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : (
              <span className="inline-flex items-center rounded-xl border border-white/[0.08] bg-[#0B1020] px-4 py-2.5 font-mono text-xs tracking-[0.14em] text-[#727E95] uppercase">
                RESEARCH REPO · NO LIVE APP
              </span>
            )}
          </div>
        </div>

        {detail.implementationAndContribution.isCollaborative &&
        detail.implementationAndContribution.attributionNote ? (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-[#8875FF]/30 bg-[#8875FF]/10 p-4">
            <Users className="mt-0.5 h-5 w-5 shrink-0 text-[#B9A8FF]" />
            <div>
              <div className="font-mono text-[11px] tracking-[0.16em] text-[#B9A8FF] uppercase">
                Collaborative Project · Clear Attribution
              </div>
              <p className="mt-1 text-sm leading-relaxed text-[#F5F7FF]/90">
                {detail.implementationAndContribution.attributionNote}
              </p>
            </div>
          </div>
        ) : null}

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div>
              <h4 className="font-mono text-xs tracking-[0.2em] text-[#65E7F5] uppercase">
                01 // Project Overview
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#A8B1C5] sm:text-base">
                {detail.overview}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs tracking-[0.2em] text-[#65E7F5] uppercase">
                02 // Problem & Motivation
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#A8B1C5] sm:text-base">
                {detail.problemAndMotivation}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs tracking-[0.2em] text-[#65E7F5] uppercase">
                03 // System Architecture
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-[#A8B1C5]">
                {detail.architectureSummary}
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {detail.architectureNodes.map((node) => (
                  <div
                    key={node.step}
                    className="rounded-xl border border-white/[0.08] bg-[#070912]/75 p-3.5"
                  >
                    <div className="flex items-center gap-2 font-mono text-[11px] text-[#65E7F5]">
                      <span>{node.step}</span>
                      <span className="text-white/20">/</span>
                      <span className="font-semibold text-[#F5F7FF]">
                        {node.label}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#A8B1C5]">
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6 lg:col-span-5">
            {project.verifiedAsset ? (
              <div className="rounded-2xl border border-white/[0.08] bg-[#070912]/80 p-3.5">
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-[#91BFFF] uppercase">
                    <ImageIcon className="h-3.5 w-3.5" />
                    {showScreenshot ? project.verifiedAsset.label : 'System Schematic'}
                  </span>
                  <div className="inline-flex rounded-lg border border-white/[0.1] bg-[#0B1020] p-0.5 font-mono text-[10px]">
                    <button
                      type="button"
                      onClick={() => setViewMode('screenshot')}
                      className={cn(
                        'rounded-md px-2.5 py-1 transition-colors',
                        showScreenshot
                          ? 'bg-[#F5F7FF] font-semibold text-[#070912]'
                          : 'text-[#A8B1C5] hover:text-[#F5F7FF]'
                      )}
                    >
                      Verified Asset
                    </button>
                    <button
                      type="button"
                      onClick={() => setViewMode('schematic')}
                      className={cn(
                        'rounded-md px-2.5 py-1 transition-colors',
                        !showScreenshot
                          ? 'bg-[#F5F7FF] font-semibold text-[#070912]'
                          : 'text-[#A8B1C5] hover:text-[#F5F7FF]'
                      )}
                    >
                      Architecture
                    </button>
                  </div>
                </div>

                {showScreenshot ? (
                  <div>
                    <div className="overflow-hidden rounded-xl border border-white/[0.08] bg-[#0B1020]">
                      <Image
                        src={project.verifiedAsset.src}
                        alt={project.verifiedAsset.alt}
                        width={1280}
                        height={800}
                        className="h-auto w-full object-cover"
                      />
                    </div>
                    <p className="mt-2 font-mono text-[10px] leading-relaxed text-[#727E95]">
                      {project.verifiedAsset.caption}
                    </p>
                  </div>
                ) : (
                  <ProjectVisualMockup type={project.visualType} />
                )}
              </div>
            ) : (
              <ProjectVisualMockup type={project.visualType} />
            )}

            <div className="rounded-2xl border border-white/[0.08] bg-[#070912]/75 p-5">
              <div className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-[#65E7F5] uppercase">
                <Layers className="h-4 w-4" />
                <span>04 // Technology Stack</span>
              </div>
              <div className="mt-4 space-y-3.5">
                {detail.technologyStack.map((group) => (
                  <div key={group.group}>
                    <div className="font-mono text-[10px] tracking-[0.16em] text-[#727E95] uppercase">
                      {group.group}
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-white/[0.08] bg-[#10182A]/75 px-2.5 py-1 font-mono text-[11px] text-[#F5F7FF]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/[0.08] pt-8 lg:grid-cols-12">
          <div className="rounded-2xl border border-white/[0.08] bg-[#070912]/75 p-5 sm:p-6 lg:col-span-6">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-[#65E7F5] uppercase">
              <ShieldCheck className="h-4 w-4" />
              <span>05 // Implementation & Contribution</span>
            </div>

            <div className="mt-4">
              <div className="font-mono text-[10px] tracking-[0.16em] text-emerald-300 uppercase">
                Implemented & Documented
              </div>
              <ul className="mt-2.5 space-y-2.5">
                {detail.implementationAndContribution.implemented.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-[#A8B1C5]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {detail.implementationAndContribution.underDevelopment?.length ? (
              <div className="mt-5 border-t border-white/[0.08] pt-4">
                <div className="font-mono text-[10px] tracking-[0.16em] text-amber-300 uppercase">
                  Under Active Development (R&D)
                </div>
                <ul className="mt-2.5 space-y-2">
                  {detail.implementationAndContribution.underDevelopment.map(
                    (item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-[#A8B1C5]"
                      >
                        <FlaskConical className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                        <span>{item}</span>
                      </li>
                    )
                  )}
                </ul>
              </div>
            ) : null}
          </div>

          <div className="rounded-2xl border border-white/[0.08] bg-[#070912]/75 p-5 sm:p-6 lg:col-span-6">
            <div className="font-mono text-xs tracking-[0.18em] text-[#65E7F5] uppercase">
              06 // Results & Evaluation
            </div>
            <p className="mt-2 font-display text-lg font-semibold text-[#F5F7FF]">
              {detail.resultsAndEvaluation.headline}
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {detail.resultsAndEvaluation.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-white/[0.08] bg-[#0B1020] p-3.5"
                >
                  <div className="font-mono text-[10px] tracking-[0.14em] text-[#727E95] uppercase">
                    {m.label}
                  </div>
                  <div className="mt-1 font-display text-lg font-bold text-[#65E7F5]">
                    {m.value}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-[#A8B1C5]">
                    {m.note}
                  </div>
                </div>
              ))}
            </div>

            {detail.resultsAndEvaluation.disclaimer ? (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-300/25 bg-amber-400/10 p-3.5 text-xs leading-relaxed text-amber-100">
                <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                <span>{detail.resultsAndEvaluation.disclaimer}</span>
              </div>
            ) : null}
          </div>
        </div>
      </motion.article>
    </div>
  );
}
