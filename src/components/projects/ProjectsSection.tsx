'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS } from '@/data/projects';
import { usePortfolioNavigation } from '@/components/navigation/NavigationContext';
import { GitHubIcon } from '@/components/shared/BrandIcons';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { CylindricalCarousel } from './CylindricalCarousel';
import { ProjectDetailStage } from './ProjectDetailStage';
import { cn } from '@/lib/utils';

export function ProjectsSection() {
  const { pulsingSection } = usePortfolioNavigation();
  const [activeIndex, setActiveIndex] = useState(0);
  const [detailPulseKey, setDetailPulseKey] = useState(0);

  const handleSelectIndex = (index: number, triggerDetailPulse = false) => {
    setActiveIndex(index);
    if (triggerDetailPulse || index !== activeIndex) {
      setDetailPulseKey((k) => k + 1);
    }
  };

  const activeProject = PROJECTS[activeIndex];

  return (
    <section
      id="projects"
      className={cn(
        'relative border-t border-slate-800/70 bg-[#030508] py-24 sm:py-32',
        pulsingSection === 'projects' && 'section-route-pulse'
      )}
    >
      {/* Subtle radial atmosphere */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 24%, rgba(34, 211, 238, 0.08) 0%, rgba(139, 92, 246, 0.05) 35%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="02"
            eyebrow="SIGNATURE WORK · 3D ORBITAL STAGE"
            title="ENGINEERED SYSTEMS & PRODUCTS"
            description="Rotate the 3D cylinder or select any node directly to inspect architecture, verified repositories, live deployments, and honest evaluation boundaries."
          />

          {/* Recruiter Direct Project Selector Pills */}
          <div className="flex flex-wrap gap-2">
            {PROJECTS.map((project, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => handleSelectIndex(idx, true)}
                  className={cn(
                    'rounded-xl border px-3.5 py-2 font-mono text-xs tracking-[0.14em] uppercase transition-all',
                    isSelected
                      ? 'border-cyan-400/55 bg-cyan-400/15 text-cyan-200'
                      : 'border-slate-800 bg-[#070b14] text-slate-400 hover:border-slate-600 hover:text-slate-100'
                  )}
                >
                  {project.number} · {project.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Immediate Recruiter Quick-Access Bar (Zero Friction to GitHub / Live Demos) */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.map((proj, idx) => {
            const active = idx === activeIndex;
            return (
              <div
                key={proj.id}
                className={cn(
                  'flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-colors',
                  active
                    ? 'border-cyan-400/40 bg-cyan-400/10'
                    : 'border-slate-800/80 bg-[#070b14]/80'
                )}
              >
                <button
                  type="button"
                  onClick={() => handleSelectIndex(idx, true)}
                  className="min-w-0 text-left"
                >
                  <div className="font-mono text-[10px] tracking-[0.14em] text-cyan-300">
                    {`${proj.number} // ${proj.status}`}
                  </div>
                  <div className="truncate font-display text-sm font-semibold text-slate-100">
                    {proj.title}
                  </div>
                </button>
                <div className="flex shrink-0 items-center gap-1.5">
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${proj.title} GitHub`}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900 text-slate-300 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                  </a>
                  {proj.liveUrl ? (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${proj.title} Live Demo`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-cyan-400/35 bg-cyan-400/10 text-cyan-300 transition-colors hover:bg-cyan-400/20"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>

        {/* 3D Cylindrical Carousel */}
        <div className="mt-8">
          <CylindricalCarousel
            projects={PROJECTS}
            activeIndex={activeIndex}
            onSelectIndex={handleSelectIndex}
          />
        </div>

        {/* Detailed Project Breakdown */}
        <ProjectDetailStage
          project={activeProject}
          revealPulseKey={detailPulseKey}
        />
      </div>
    </section>
  );
}
