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
        'relative py-24 sm:py-32',
        pulsingSection === 'projects' && 'section-route-pulse'
      )}
    >
      {/* Subtle atmospheric illumination transition */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="02"
            eyebrow="SIGNATURE WORK · 3D SCATTER CYLINDER"
            title="ENGINEERED SYSTEMS & PRODUCTS"
            description="Rotate the 3D scatter cylinder or select any node directly to inspect architecture, verified repositories, live deployments, and evaluation boundaries."
          />

          <div className="flex flex-wrap gap-2">
            {PROJECTS.map((project, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => handleSelectIndex(idx, true)}
                  className={cn(
                    'rounded-xl border px-3.5 py-2 font-mono text-xs tracking-[0.14em] uppercase transition-all duration-200',
                    isSelected
                      ? 'border-[#F5F7FF] bg-[#F5F7FF] font-semibold text-[#070912]'
                      : 'border-white/[0.09] bg-[#0B1020]/75 text-[#A8B1C5] hover:border-white/[0.2] hover:text-[#F5F7FF]'
                  )}
                >
                  {project.number} · {project.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Direct Recruiter Access Strip */}
        <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.map((proj, idx) => {
            const active = idx === activeIndex;
            return (
              <div
                key={proj.id}
                className={cn(
                  'flex items-center justify-between gap-3 rounded-xl border px-3.5 py-2.5 transition-colors duration-200',
                  active
                    ? 'border-[#65E7F5]/35 bg-[#10182A]/85'
                    : 'border-white/[0.08] bg-[#0B1020]/65'
                )}
              >
                <button
                  type="button"
                  onClick={() => handleSelectIndex(idx, true)}
                  className="min-w-0 text-left"
                >
                  <div className="font-mono text-[10px] tracking-[0.14em] text-[#65E7F5]">
                    {`${proj.number} // ${proj.status}`}
                  </div>
                  <div className="truncate font-display text-sm font-semibold text-[#F5F7FF]">
                    {proj.title}
                  </div>
                </button>
                <div className="flex shrink-0 items-center gap-1.5">
                  <a
                    href={proj.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${proj.title} Source Code`}
                    title="Source Code (GitHub)"
                    className="inline-flex items-center gap-1 rounded-lg border border-white/[0.11] bg-[#10182A] px-2 py-1 font-mono text-[10px] text-[#F5F7FF] transition-colors hover:border-[#65E7F5]/45"
                  >
                    <GitHubIcon className="h-3 w-3 text-[#65E7F5]" />
                    <span>CODE</span>
                  </a>
                  {proj.liveUrl ? (
                    <a
                      href={proj.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${proj.title} Live Demo`}
                      title="Open Live Demo"
                      className="inline-flex items-center gap-1 rounded-lg border border-[#65E7F5]/30 bg-[#65E7F5]/10 px-2 py-1 font-mono text-[10px] text-[#65E7F5] transition-colors hover:bg-[#65E7F5]/20"
                    >
                      <span>DEMO</span>
                      <ArrowUpRight className="h-3 w-3" />
                    </a>
                  ) : null}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-8">
          <CylindricalCarousel
            projects={PROJECTS}
            activeIndex={activeIndex}
            onSelectIndex={handleSelectIndex}
          />
        </div>

        <ProjectDetailStage
          project={activeProject}
          revealPulseKey={detailPulseKey}
        />
      </div>
    </section>
  );
}
