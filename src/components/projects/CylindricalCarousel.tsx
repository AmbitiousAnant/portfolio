'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  MoveHorizontal,
} from 'lucide-react';
import { GitHubIcon } from '@/components/shared/BrandIcons';
import type { ProjectItem } from '@/types/portfolio';
import {
  useIsCompactViewport,
  useReducedMotionPreference,
} from '@/hooks/useViewportAndMotion';
import { cn, wrapCircularOffset } from '@/lib/utils';
import { ProjectVisualMockup } from './ProjectVisualMockup';

interface CylindricalCarouselProps {
  projects: ProjectItem[];
  activeIndex: number;
  onSelectIndex: (index: number, triggerDetailPulse?: boolean) => void;
}

const CYLINDER_RADIUS = 500;
const ARC_STEP_DEG = 56;

export function CylindricalCarousel({
  projects,
  activeIndex,
  onSelectIndex,
}: CylindricalCarouselProps) {
  const isCompact = useIsCompactViewport();
  const reducedMotion = useReducedMotionPreference();
  const count = projects.length;

  // Continuous rotation state for silky inertia & drag physics
  const rotationRef = useRef<number>(activeIndex);
  const targetRef = useRef<number>(activeIndex);
  const velocityRef = useRef<number>(0);
  const draggingRef = useRef<boolean>(false);
  const dragMovedRef = useRef<boolean>(false);
  const lastPointerXRef = useRef<number>(0);
  const lastPointerTimeRef = useRef<number>(0);
  const [renderRotation, setRenderRotation] = useState<number>(activeIndex);

  // Sync external index changes cleanly
  useEffect(() => {
    if (isCompact || reducedMotion) {
      rotationRef.current = activeIndex;
      targetRef.current = activeIndex;
      return;
    }
    if (!draggingRef.current) {
      const diff = wrapCircularOffset(activeIndex, rotationRef.current, count);
      targetRef.current = rotationRef.current + diff;
    }
  }, [activeIndex, count, isCompact, reducedMotion]);

  // Animation loop with spring + inertia
  useEffect(() => {
    if (isCompact || reducedMotion) return;

    let rafId = 0;

    const tick = () => {
      if (!draggingRef.current) {
        if (Math.abs(velocityRef.current) > 0.002) {
          rotationRef.current += velocityRef.current;
          velocityRef.current *= 0.92;
          const snapped = Math.round(rotationRef.current);
          targetRef.current = snapped;
        } else {
          velocityRef.current = 0;
          const delta = targetRef.current - rotationRef.current;
          if (Math.abs(delta) > 0.0008) {
            rotationRef.current += delta * 0.14;
          } else {
            rotationRef.current = targetRef.current;
          }
        }
      }
      setRenderRotation(rotationRef.current);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [activeIndex, isCompact, reducedMotion]);

  const stepBy = useCallback(
    (delta: number) => {
      const next = ((activeIndex + delta) % count + count) % count;
      onSelectIndex(next, false);
    },
    [activeIndex, count, onSelectIndex]
  );

  // Pointer Drag Handlers (Desktop Cylinder)
  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isCompact || reducedMotion) return;
    if ((e.target as HTMLElement).closest('a, button')) return;
    draggingRef.current = true;
    dragMovedRef.current = false;
    velocityRef.current = 0;
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || isCompact || reducedMotion) return;
    const now = performance.now();
    const dx = e.clientX - lastPointerXRef.current;
    const dt = Math.max(8, now - lastPointerTimeRef.current);

    if (Math.abs(dx) > 2) {
      dragMovedRef.current = true;
    }

    const rotationDelta = -dx / 280;
    rotationRef.current += rotationDelta;
    velocityRef.current = (rotationDelta / dt) * 14;

    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = now;
  };

  const handlePointerUp = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false;

    const projected = Math.round(rotationRef.current + velocityRef.current * 4.5);
    const normalized = ((projected % count) + count) % count;
    targetRef.current = projected;
    onSelectIndex(normalized, false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepBy(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === 'Enter') {
      const detail = document.getElementById('project-detail-stage');
      detail?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'nearest' });
    }
  };

  const displayedRotation = isCompact || reducedMotion ? activeIndex : renderRotation;

  // Mobile Lightweight Perspective Deck
  if (isCompact) {
    return (
      <div className="space-y-5">
        <div
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2"
          role="region"
          aria-label="Projects Carousel"
        >
          {projects.map((project, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={project.id}
                onClick={() => onSelectIndex(idx, true)}
                className={cn(
                  'lab-panel w-[86vw] max-w-sm shrink-0 snap-center rounded-2xl p-5 transition-all',
                  isActive ? 'border-cyan-400/50' : 'opacity-75'
                )}
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-cyan-300">
                  <span>{project.number}</span>
                  <span className="rounded border border-slate-700 bg-slate-900/70 px-2 py-0.5 text-[10px] text-slate-300">
                    {project.status}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-slate-50">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                  {project.category}
                </p>
                <div className="mt-4">
                  <ProjectVisualMockup type={project.visualType} compact />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-slate-300">
                  {project.shortDescription}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.cardTech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded border border-slate-800 bg-[#050811] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-slate-800/80 pt-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectIndex(idx, true);
                      document
                        .getElementById('project-detail-stage')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="rounded-lg border border-cyan-400/40 bg-cyan-400/15 px-3 py-1.5 font-mono text-[11px] text-cyan-200"
                  >
                    Explore Project
                  </button>
                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700 bg-slate-900 text-slate-200"
                      aria-label={`${project.title} GitHub`}
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                    </a>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/40 bg-cyan-400/10 text-cyan-300"
                        aria-label={`${project.title} Live Demo`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Previous project"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-[#070b14] px-3 py-2 font-mono text-xs text-slate-200"
          >
            <ChevronLeft className="h-4 w-4" /> PREV
          </button>
          <span className="font-mono text-xs text-cyan-300">
            0{activeIndex + 1} / 0{count}
          </span>
          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Next project"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-[#070b14] px-3 py-2 font-mono text-xs text-slate-200"
          >
            NEXT <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    );
  }

  return (
    <div
      tabIndex={0}
      onKeyDown={handleKeyDown}
      role="region"
      aria-label="Interactive 3D Cylindrical Project Carousel. Use left and right arrow keys or drag to rotate."
      className="relative rounded-3xl border border-slate-800/80 bg-[#050811]/70 px-4 pt-6 pb-8 focus-visible:outline-2 focus-visible:outline-cyan-400"
    >
      {/* Top Cylinder Telemetry & Drag Hint */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-4 px-2 font-mono text-[11px] tracking-[0.16em] text-slate-400 uppercase">
        <div className="inline-flex items-center gap-2 text-cyan-300">
          <MoveHorizontal className="h-3.5 w-3.5" />
          <span>DRAG CYLINDER OR USE ARROW KEYS</span>
        </div>
        <div className="flex items-center gap-3">
          <span>
            ACTIVE NODE: 0{activeIndex + 1} / 0{count}
          </span>
          <span className="text-slate-600">|</span>
          <span className="text-slate-300">{projects[activeIndex]?.title}</span>
        </div>
      </div>

      {/* 3D Cylindrical Perspective Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative mx-auto h-[490px] w-full cursor-grab overflow-hidden select-none active:cursor-grabbing"
        style={{
          perspective: '1650px',
          perspectiveOrigin: '50% 48%',
        }}
      >
        {/* Architectural Cylinder Top & Bottom Orbit Rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          <div
            className="absolute h-[540px] w-[540px] rounded-full border border-cyan-400/15"
            style={{
              transform: `translate3d(0, -215px, -${CYLINDER_RADIUS * 0.65}px) rotateX(82deg) rotateZ(${(-displayedRotation * ARC_STEP_DEG).toFixed(2)}deg)`,
            }}
          />
          <div
            className="absolute h-[580px] w-[580px] rounded-full border border-violet-400/15"
            style={{
              transform: `translate3d(0, 215px, -${CYLINDER_RADIUS * 0.65}px) rotateX(82deg) rotateZ(${(-displayedRotation * ARC_STEP_DEG).toFixed(2)}deg)`,
            }}
          />
        </div>

        {/* 3D Orbital Cards */}
        <div
          className="relative flex h-full w-full items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {projects.map((project, idx) => {
            const offset = wrapCircularOffset(idx, displayedRotation, count);
            const absOffset = Math.abs(offset);
            const thetaDeg = offset * ARC_STEP_DEG;
            const thetaRad = (thetaDeg * Math.PI) / 180;

            const tx = Math.sin(thetaRad) * CYLINDER_RADIUS;
            const tz = Math.cos(thetaRad) * CYLINDER_RADIUS - CYLINDER_RADIUS;
            const scale = Math.max(0.64, 1 - absOffset * 0.14);
            // Smoothly hide rear wrap zone around ±2
            const opacity =
              absOffset > 1.55
                ? Math.max(0.06, 1 - (absOffset - 1.55) * 2.1)
                : Math.max(0.45, 1 - absOffset * 0.28);

            const isCentered = idx === activeIndex && absOffset < 0.35;
            const zIndex = Math.round(100 - absOffset * 25);

            return (
              <div
                key={project.id}
                onClick={() => {
                  if (dragMovedRef.current) return;
                  if (idx === activeIndex) {
                    onSelectIndex(idx, true);
                    document
                      .getElementById('project-detail-stage')
                      ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
                  } else {
                    onSelectIndex(idx, false);
                  }
                }}
                style={{
                  transform: `translate3d(${tx.toFixed(2)}px, 0px, ${tz.toFixed(2)}px) rotateY(${thetaDeg.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
                  opacity: Number(opacity.toFixed(3)),
                  zIndex,
                  pointerEvents: absOffset > 1.45 ? 'none' : 'auto',
                  backfaceVisibility: 'hidden',
                }}
                className={cn(
                  'lab-panel absolute w-[390px] max-w-[88vw] rounded-2xl p-6 transition-[border-color,box-shadow] duration-300',
                  isCentered
                    ? 'border-cyan-400/55 shadow-[0_32px_80px_-22px_rgba(34,211,238,0.28)]'
                    : 'cursor-pointer border-slate-700/50 hover:border-cyan-400/35'
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs tracking-[0.2em] text-cyan-300">
                    PROJECT {project.number}
                  </span>
                  <span className="rounded-full border border-slate-700/80 bg-slate-900/90 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-slate-200">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-slate-50">
                  {project.title}
                </h3>
                <p className="mt-0.5 truncate font-mono text-[10px] tracking-[0.14em] text-slate-400 uppercase">
                  {project.category}
                </p>

                <div className="mt-4">
                  <ProjectVisualMockup type={project.visualType} compact />
                </div>

                <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-slate-300">
                  {project.shortDescription}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {project.cardTech.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-800 bg-[#050811] px-2 py-0.5 font-mono text-[10px] text-slate-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-800/80 pt-3.5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectIndex(idx, true);
                      document
                        .getElementById('project-detail-stage')
                        ?.scrollIntoView({
                          behavior: reducedMotion ? 'auto' : 'smooth',
                          block: 'start',
                        });
                    }}
                    className={cn(
                      'inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors',
                      isCentered
                        ? 'bg-cyan-400 text-[#030508] hover:bg-cyan-300'
                        : 'border border-slate-700 bg-slate-900/80 text-slate-200 hover:border-cyan-400/50'
                    )}
                  >
                    <Layers className="h-3.5 w-3.5" />
                    <span>Explore Project</span>
                  </button>

                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} GitHub Repository`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-700/80 bg-slate-900/80 text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-300"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                    </a>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} Live Deployment`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/35 bg-cyan-400/10 text-cyan-300 transition-colors hover:bg-cyan-400/20"
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Controls + Pagination */}
      <div className="mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-slate-800/70 pt-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Rotate cylinder to previous project"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-[#080d1a] px-3.5 py-2 font-mono text-xs tracking-[0.14em] text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>PREV</span>
          </button>
          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Rotate cylinder to next project"
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-700/80 bg-[#080d1a] px-3.5 py-2 font-mono text-xs tracking-[0.14em] text-slate-200 transition-colors hover:border-cyan-400/50 hover:text-cyan-200"
          >
            <span>NEXT</span>
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center gap-2" role="tablist" aria-label="Select project">
          {projects.map((p, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={p.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectIndex(idx, true)}
                className={cn(
                  'h-2.5 rounded-full transition-all',
                  active
                    ? 'w-8 bg-cyan-400'
                    : 'w-2.5 bg-slate-700 hover:bg-slate-500'
                )}
                aria-label={`Select ${p.title}`}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}
