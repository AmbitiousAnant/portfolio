'use client';

import { motion } from 'framer-motion';
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  FlaskConical,
  Layers,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { GitHubIcon } from '@/components/shared/BrandIcons';
import type { ProjectItem } from '@/types/portfolio';
import { useReducedMotionPreference } from '@/hooks/useViewportAndMotion';
import { ProjectVisualMockup } from './ProjectVisualMockup';
import { cn } from '@/lib/utils';

interface ProjectDetailStageProps {
  project: ProjectItem;
  revealPulseKey: number;
}

const STATUS_BADGE_MAP: Record<ProjectItem['statusTone'], string> = {
  research: 'border-cyan-400/35 bg-cyan-400/10 text-cyan-200',
  live: 'border-emerald-400/35 bg-emerald-400/10 text-emerald-200',
  award: 'border-amber-400/35 bg-amber-400/15 text-amber-200',
  paper: 'border-violet-400/35 bg-violet-400/10 text-violet-200',
};

export function ProjectDetailStage({
  project,
  revealPulseKey,
}: ProjectDetailStageProps) {
  const reducedMotion = useReducedMotionPreference();
  const { detail } = project;

  return (
    <div id="project-detail-stage" className="relative mt-10">
      {/* Luminous SVG Journey Connector from Carousel to Detail Panel */}
      <div
        aria-hidden="true"
        className="mx-auto flex w-full max-w-4xl flex-col items-center"
      >
        <svg viewBox="0 0 320 64" className="h-14 w-64 overflow-visible">
          <defs>
            <linearGradient id="projectJourneyLine" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.85" />
            </linearGradient>
          </defs>
          <path
            d="M 160 2 L 160 28 L 80 40 L 160 60 M 160 28 L 240 40 L 160 60"
            fill="none"
            stroke="rgba(34, 211, 238, 0.16)"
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
            transition={{ duration: reducedMotion ? 0 : 0.55, ease: [0.22, 1, 0.36, 1] }}
          />
          <circle cx="160" cy="4" r="3.5" fill="#22d3ee" />
          <circle cx="160" cy="60" r="4" fill="#8b5cf6" />
        </svg>
      </div>

      {/* Main Architecture Detail Card */}
      <motion.article
        key={project.id}
        initial={
          reducedMotion
            ? false
            : { opacity: 0, y: 16, clipPath: 'inset(0 0 12% 0 round 1rem)' }
        }
        animate={{ opacity: 1, y: 0, clipPath: 'inset(0 0 0% 0 round 1rem)' }}
        transition={{ duration: reducedMotion ? 0 : 0.48, ease: [0.22, 1, 0.36, 1] }}
        className="lab-panel overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10"
      >
        {/* Top Header + Direct Recruiter Links */}
        <div className="flex flex-col justify-between gap-6 border-b border-slate-800/80 pb-6 lg:flex-row lg:items-center">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-mono text-xs tracking-[0.2em] text-cyan-300">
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
            <h3 className="mt-2 font-display text-3xl font-bold tracking-tight text-slate-50 sm:text-4xl">
              {project.title}
            </h3>
            <p className="mt-1 font-mono text-xs tracking-[0.16em] text-slate-400 uppercase">
              {project.category}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900/80 px-4 py-2.5 font-mono text-xs tracking-[0.14em] text-slate-100 uppercase transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
            >
              <GitHubIcon className="h-4 w-4 text-cyan-300" />
              <span>GitHub Repository</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
            </a>

            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-300/40 bg-cyan-400 px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#030508] uppercase transition-colors hover:bg-cyan-300"
              >
                <span>{project.liveLabel ?? 'Live Demo'}</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            ) : null}
          </div>
        </div>

        {/* Collaborative Attribution Banner when applicable */}
        {detail.implementationAndContribution.isCollaborative &&
        detail.implementationAndContribution.attributionNote ? (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-violet-400/30 bg-violet-500/10 p-4">
            <Users className="mt-0.5 h-5 w-5 shrink-0 text-violet-300" />
            <div>
              <div className="font-mono text-[11px] tracking-[0.16em] text-violet-200 uppercase">
                Collaborative Project · Clear Attribution
              </div>
              <p className="mt-1 text-sm leading-relaxed text-slate-200">
                {detail.implementationAndContribution.attributionNote}
              </p>
            </div>
          </div>
        ) : null}

        {/* Grid: Overview + Motivation + Visual Architecture */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div>
              <h4 className="font-mono text-xs tracking-[0.2em] text-cyan-300 uppercase">
                01 // Project Overview
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                {detail.overview}
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs tracking-[0.2em] text-cyan-300 uppercase">
                02 // Problem & Motivation
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-300 sm:text-base">
                {detail.problemAndMotivation}
              </p>
            </div>

            {/* Architecture Pipeline Steps */}
            <div>
              <h4 className="font-mono text-xs tracking-[0.2em] text-cyan-300 uppercase">
                03 // System Architecture
              </h4>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                {detail.architectureSummary}
              </p>
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {detail.architectureNodes.map((node) => (
                  <div
                    key={node.step}
                    className="rounded-xl border border-slate-800/90 bg-[#060a14] p-3.5"
                  >
                    <div className="flex items-center gap-2 font-mono text-[11px] text-cyan-300">
                      <span>{node.step}</span>
                      <span className="text-slate-600">/</span>
                      <span className="font-semibold text-slate-100">
                        {node.label}
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-400">
                      {node.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Technical Visual + Stack + Evaluation */}
          <div className="space-y-6 lg:col-span-5">
            <ProjectVisualMockup type={project.visualType} />

            {/* Technology Stack */}
            <div className="rounded-2xl border border-slate-800/90 bg-[#060a14] p-5">
              <div className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-cyan-300 uppercase">
                <Layers className="h-4 w-4" />
                <span>04 // Technology Stack</span>
              </div>
              <div className="mt-4 space-y-3.5">
                {detail.technologyStack.map((group) => (
                  <div key={group.group}>
                    <div className="font-mono text-[10px] tracking-[0.16em] text-slate-500 uppercase">
                      {group.group}
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {group.items.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono text-[11px] text-slate-200"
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

        {/* Implementation vs Under Development + Results & Honest Evaluation */}
        <div className="mt-8 grid grid-cols-1 gap-6 border-t border-slate-800/80 pt-8 lg:grid-cols-12">
          {/* Implementation & Contribution */}
          <div className="rounded-2xl border border-slate-800/90 bg-[#060a14] p-5 sm:p-6 lg:col-span-6">
            <div className="flex items-center gap-2 font-mono text-xs tracking-[0.18em] text-cyan-300 uppercase">
              <ShieldCheck className="h-4 w-4" />
              <span>05 // Implementation & Contribution</span>
            </div>

            <div className="mt-4">
              <div className="font-mono text-[10px] tracking-[0.16em] text-emerald-300 uppercase">
                Implemented & Documented
              </div>
              <ul className="mt-2.5 space-y-2.5">
                {detail.implementationAndContribution.implemented.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {detail.implementationAndContribution.underDevelopment?.length ? (
              <div className="mt-5 border-t border-slate-800/80 pt-4">
                <div className="font-mono text-[10px] tracking-[0.16em] text-amber-300 uppercase">
                  Under Active Development (R&D)
                </div>
                <ul className="mt-2.5 space-y-2">
                  {detail.implementationAndContribution.underDevelopment.map(
                    (item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2.5 text-sm text-slate-300"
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

          {/* Results & Evaluation */}
          <div className="rounded-2xl border border-slate-800/90 bg-[#060a14] p-5 sm:p-6 lg:col-span-6">
            <div className="font-mono text-xs tracking-[0.18em] text-cyan-300 uppercase">
              06 // Results & Evaluation
            </div>
            <p className="mt-2 font-display text-lg font-semibold text-slate-100">
              {detail.resultsAndEvaluation.headline}
            </p>

            <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {detail.resultsAndEvaluation.metrics.map((m) => (
                <div
                  key={m.label}
                  className="rounded-xl border border-slate-800 bg-[#0a101f] p-3.5"
                >
                  <div className="font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                    {m.label}
                  </div>
                  <div className="mt-1 font-display text-lg font-bold text-cyan-300">
                    {m.value}
                  </div>
                  <div className="mt-1 text-xs leading-snug text-slate-400">
                    {m.note}
                  </div>
                </div>
              ))}
            </div>

            {detail.resultsAndEvaluation.disclaimer ? (
              <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-amber-400/30 bg-amber-400/10 p-3.5 text-xs leading-relaxed text-amber-100">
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
