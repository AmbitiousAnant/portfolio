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
        'relative border-t border-white/8 bg-[#04050a] py-24 sm:py-32',
        pulsingSection === 'projects' && 'section-route-pulse'
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 22%, rgba(125, 211, 252, 0.08) 0%, rgba(139, 92, 246, 0.06) 36%, transparent 70%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="02"
            eyebrow="SIGNATURE WORK · 3D SCATTER CYLINDER"
            title="ENGINEERED SYSTEMS & PRODUCTS"
            description="Drag or rotate the 3D scatter cylinder to explore architecture, verified GitHub repositories, live deployments, and honest evaluation boundaries."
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
                      ? 'border-sky-300/50 bg-white text-[#04050a] font-semibold'
                      : 'border-white/10 bg-white/[0.04] text-[#a1acc2] hover:border-white/25 hover:text-white'
                  )}
                >
                  {project.number} · {project.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Immediate Recruiter Quick-Access Bar */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.map((proj, idx) => {
            const active = idx === activeIndex;
            return (
              <div
                key={proj.id}
                className={cn(
                  'flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-colors',
                  active
                    ? 'border-sky-300/40 bg-sky-300/[0.08]'
                    : 'border-white/8 bg-[#080a12]/90'
                )}
              >
                <button
                  type="button"
                  onClick={() => handleSelectIndex(idx, true)}
                  className="min-w-0 text-left"
                >
                  <div className="font-mono text-[10px] tracking-[0.14em] text-sky-300">
                    {`${proj.number} // ${proj.status}`}
                  </div>
                  <div className="truncate font-display text-sm font-semibold text-white">
                    {proj.title}
                  </div>
                </button>
                <div className="flex shrink-0 items-center gap-1.5">
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${proj.title} GitHub`}
                    className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-slate-200 transition-colors hover:border-sky-300/50 hover:text-white"
                  >
                    <GitHubIcon className="h-3.5 w-3.5" />
                  </a>
                  {proj.liveUrl ? (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${proj.title} Live Demo`}
                      className="inline-flex h-7 w-7 items-center justify-center rounded-lg border border-sky-300/35 bg-sky-300/10 text-sky-200 transition-colors hover:bg-sky-300/20"
                    >
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>

        {/* 3D Scatter Cylinder Carousel */}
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
