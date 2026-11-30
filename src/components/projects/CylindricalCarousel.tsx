'use client';

import dynamic from 'next/dynamic';
import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Layers,
  MoveHorizontal,
  Sparkles,
} from 'lucide-react';
import type { ProjectItem } from '@/types/portfolio';
import {
  useIsCompactViewport,
  useReducedMotionPreference,
  useWebGLSupport,
} from '@/hooks/useViewportAndMotion';
import { GitHubIcon } from '@/components/shared/BrandIcons';
import { cn, wrapCircularOffset } from '@/lib/utils';
import { ProjectVisualMockup } from './ProjectVisualMockup';

const ScatterCylinderCanvas = dynamic(() => import('./ScatterCylinderCanvas'), {
  ssr: false,
});

interface CylindricalCarouselProps {
  projects: ProjectItem[];
  activeIndex: number;
  onSelectIndex: (index: number, triggerDetailPulse?: boolean) => void;
}

const CYLINDER_RADIUS = 470;
const ARC_STEP_DEG = 54;

export function CylindricalCarousel({
  projects,
  activeIndex,
  onSelectIndex,
}: CylindricalCarouselProps) {
  const isCompact = useIsCompactViewport();
  const reducedMotion = useReducedMotionPreference();
  const webglSupported = useWebGLSupport();
  const count = projects.length;

  const rotationRef = useRef<number>(activeIndex);
  const velocityRef = useRef<number>(0);
  const modeRef = useRef<'idle' | 'drag' | 'coast' | 'snap'>('idle');
  const snapTargetRef = useRef<number>(activeIndex);
  const dragMovedRef = useRef<boolean>(false);
  const lastPointerXRef = useRef<number>(0);
  const lastPointerTimeRef = useRef<number>(0);

  const [renderRotation, setRenderRotation] = useState<number>(activeIndex);
  const [isDraggingUI, setIsDraggingUI] = useState<boolean>(false);
  const [scatterPulse, setScatterPulse] = useState<number>(0);

  const triggerScatter = useCallback(() => {
    if (reducedMotion) return;
    setScatterPulse(1);
    window.setTimeout(() => setScatterPulse(0), 420);
  }, [reducedMotion]);

  // Smoothly animate toward external activeIndex selections (button clicks, tabs, keyboard)
  useEffect(() => {
    if (isCompact || reducedMotion) {
      rotationRef.current = activeIndex;
      snapTargetRef.current = activeIndex;
      modeRef.current = 'idle';
      return;
    }

    if (modeRef.current === 'drag') return;

    const currentNearest = ((Math.round(rotationRef.current) % count) + count) % count;
    if (currentNearest !== activeIndex || modeRef.current === 'idle') {
      const diff = wrapCircularOffset(activeIndex, rotationRef.current, count);
      if (Math.abs(diff) > 0.001) {
        snapTargetRef.current = rotationRef.current + diff;
        velocityRef.current = 0;
        modeRef.current = 'snap';
      }
    }
  }, [activeIndex, count, isCompact, reducedMotion]);

  // Unified physics loop: Drag -> Coast Inertia -> Clean Spring Snap
  useEffect(() => {
    if (isCompact || reducedMotion) return;

    let rafId = 0;

    const tick = () => {
      const mode = modeRef.current;

      if (mode === 'coast') {
        rotationRef.current += velocityRef.current;
        velocityRef.current *= 0.91;

        if (Math.abs(velocityRef.current) < 0.012) {
          velocityRef.current = 0;
          const snapped = Math.round(rotationRef.current);
          snapTargetRef.current = snapped;
          modeRef.current = 'snap';
          const normalized = ((snapped % count) + count) % count;
          onSelectIndex(normalized, false);
        }
      } else if (mode === 'snap') {
        const delta = snapTargetRef.current - rotationRef.current;
        if (Math.abs(delta) < 0.001) {
          rotationRef.current = snapTargetRef.current;
          modeRef.current = 'idle';
        } else {
          rotationRef.current += delta * 0.16;
        }
      }

      setRenderRotation(rotationRef.current);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [count, isCompact, onSelectIndex, reducedMotion]);

  const stepBy = useCallback(
    (delta: number) => {
      const next = ((activeIndex + delta) % count + count) % count;
      triggerScatter();
      onSelectIndex(next, false);
    },
    [activeIndex, count, onSelectIndex, triggerScatter]
  );

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (isCompact || reducedMotion) return;
    if ((e.target as HTMLElement).closest('a, button')) return;
    modeRef.current = 'drag';
    setIsDraggingUI(true);
    dragMovedRef.current = false;
    velocityRef.current = 0;
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (modeRef.current !== 'drag' || isCompact || reducedMotion) return;
    const now = performance.now();
    const dx = e.clientX - lastPointerXRef.current;
    const dt = Math.max(8, now - lastPointerTimeRef.current);

    if (Math.abs(dx) > 2) {
      dragMovedRef.current = true;
    }

    const rotationDelta = -dx / 260;
    rotationRef.current += rotationDelta;
    velocityRef.current = Math.max(-0.22, Math.min(0.22, (rotationDelta / dt) * 14));

    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = now;
  };

  const handlePointerUp = () => {
    if (modeRef.current !== 'drag') return;
    setIsDraggingUI(false);

    if (Math.abs(velocityRef.current) >= 0.014) {
      modeRef.current = 'coast';
    } else {
      const snapped = Math.round(rotationRef.current);
      snapTargetRef.current = snapped;
      modeRef.current = 'snap';
      const normalized = ((snapped % count) + count) % count;
      onSelectIndex(normalized, false);
    }
  };

  // Horizontal trackpad/shift-wheel rotation — NEVER traps vertical page scrolling
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (isCompact || reducedMotion) return;
    const horizontalIntent =
      Math.abs(e.deltaX) > Math.abs(e.deltaY) || e.shiftKey;
    if (!horizontalIntent) return;
    e.preventDefault();
    const raw = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
    if (Math.abs(raw) > 22) {
      stepBy(raw > 0 ? 1 : -1);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      stepBy(-1);
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      stepBy(1);
    } else if (e.key === 'Enter') {
      document
        .getElementById('project-detail-stage')
        ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    }
  };

  const displayedRotation = isCompact || reducedMotion ? activeIndex : renderRotation;

  // Mobile Lightweight Perspective Carousel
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
                  isActive ? 'border-sky-300/45' : 'opacity-75'
                )}
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-sky-300">
                  <span>{project.number}</span>
                  <span className="rounded border border-white/12 bg-white/[0.04] px-2 py-0.5 text-[10px] text-slate-200">
                    {project.status}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-white">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-[#8e9ab2] uppercase">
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
                      className="rounded border border-white/10 bg-[#04050a] px-2 py-0.5 font-mono text-[10px] text-slate-200"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/8 pt-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectIndex(idx, true);
                      document
                        .getElementById('project-detail-stage')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="rounded-lg bg-white px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#04050a]"
                  >
                    Explore Project
                  </button>
                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/[0.04] text-slate-100"
                      aria-label={`${project.title} GitHub`}
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                    </a>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-sky-300/40 bg-sky-300/10 text-sky-200"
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
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-[#080a12] px-3 py-2 font-mono text-xs text-slate-100"
          >
            <ChevronLeft className="h-4 w-4" /> PREV
          </button>
          <span className="font-mono text-xs text-sky-300">
            0{activeIndex + 1} / 0{count}
          </span>
          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Next project"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-[#080a12] px-3 py-2 font-mono text-xs text-slate-100"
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
      onWheel={handleWheel}
      role="region"
      aria-label="Interactive 3D Scatter Cylinder Project Carousel. Drag horizontally, press arrow keys, or click Scatter."
      className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#060811]/85 px-4 pt-6 pb-7 shadow-[0_32px_90px_-30px_rgba(0,0,0,0.95)] focus-visible:outline-2 focus-visible:outline-sky-300"
    >
      {/* Live WebGL 3D Scatter Cylinder Lattice Backdrop */}
      {webglSupported && !reducedMotion ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0 opacity-85"
        >
          <ScatterCylinderCanvas
            rotationValue={displayedRotation}
            scatterPulse={scatterPulse}
            isDragging={isDraggingUI}
            isCompact={isCompact}
          />
        </div>
      ) : null}

      {/* Top Cylinder Telemetry & Scatter Action */}
      <div className="relative z-10 mb-3 flex flex-wrap items-center justify-between gap-4 px-2 font-mono text-[11px] tracking-[0.16em] text-[#8e9ab2] uppercase">
        <div className="inline-flex items-center gap-2 text-sky-300">
          <MoveHorizontal className="h-3.5 w-3.5" />
          <span>DRAG CYLINDER · SHIFT+WHEEL · ARROW KEYS</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={triggerScatter}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/12 bg-white/[0.05] px-2.5 py-1 text-[10px] text-sky-200 transition-colors hover:border-sky-300/45 hover:bg-sky-300/10"
          >
            <Sparkles className="h-3 w-3" />
            <span>SCATTER PULSE</span>
          </button>
          <span className="text-white/20">|</span>
          <span>
            0{activeIndex + 1} / 0{count} · {projects[activeIndex]?.title}
          </span>
        </div>
      </div>

      {/* 3D Cylindrical Perspective Stage */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative z-10 mx-auto h-[500px] w-full cursor-grab overflow-visible select-none active:cursor-grabbing"
        style={{
          perspective: '1600px',
          perspectiveOrigin: '50% 48%',
        }}
      >
        <div
          className="relative flex h-full w-full items-center justify-center"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {projects.map((project, idx) => {
            const offset = wrapCircularOffset(idx, displayedRotation, count);
            const absOffset = Math.abs(offset);
            const thetaDeg = offset * ARC_STEP_DEG;
            const thetaRad = (thetaDeg * Math.PI) / 180;

            const scatterRadialBoost = isDraggingUI ? 45 : scatterPulse * 35;
            const radius = CYLINDER_RADIUS + scatterRadialBoost;

            const tx = Math.sin(thetaRad) * radius;
            const tz = Math.cos(thetaRad) * radius - radius;
            const scale = Math.max(0.68, 1 - absOffset * 0.13);
            const opacity =
              absOffset > 1.5
                ? Math.max(0.08, 1 - (absOffset - 1.5) * 1.9)
                : Math.max(0.52, 1 - absOffset * 0.24);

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
                      ?.scrollIntoView({
                        behavior: reducedMotion ? 'auto' : 'smooth',
                        block: 'start',
                      });
                  } else {
                    triggerScatter();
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
                  'lab-panel absolute w-[396px] max-w-[88vw] rounded-2xl p-6 transition-[border-color,box-shadow] duration-300',
                  isCentered
                    ? 'border-sky-300/45 shadow-[0_32px_90px_-20px_rgba(125,211,252,0.22)]'
                    : 'cursor-pointer border-white/10 hover:border-sky-300/35'
                )}
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs tracking-[0.2em] text-sky-300">
                    PROJECT {project.number}
                  </span>
                  <span className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-slate-200">
                    {project.status}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white">
                  {project.title}
                </h3>
                <p className="mt-0.5 truncate font-mono text-[10px] tracking-[0.14em] text-[#8e9ab2] uppercase">
                  {project.category}
                </p>

                <div className="mt-4">
                  <ProjectVisualMockup type={project.visualType} compact />
                </div>

                <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-[#b2bdd1]">
                  {project.shortDescription}
                </p>

                <div className="mt-3.5 flex flex-wrap gap-1.5">
                  {project.cardTech.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/10 bg-[#04050a]/80 px-2 py-0.5 font-mono text-[10px] text-slate-200"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/8 pt-3.5">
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
                        ? 'bg-white text-[#04050a] hover:bg-sky-100'
                        : 'border border-white/15 bg-white/[0.05] text-slate-100 hover:border-sky-300/45'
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
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/12 bg-white/[0.04] text-slate-200 transition-colors hover:border-sky-300/50 hover:text-white"
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                    </a>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.title} Live Deployment`}
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-sky-300/35 bg-sky-300/10 text-sky-200 transition-colors hover:bg-sky-300/20"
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
      <div className="relative z-10 mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/8 pt-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Rotate cylinder to previous project"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.05] px-3.5 py-2 font-mono text-xs tracking-[0.14em] text-slate-100 transition-colors hover:border-sky-300/50 hover:bg-white/[0.09]"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>PREV</span>
          </button>
          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Rotate cylinder to next project"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/12 bg-white/[0.05] px-3.5 py-2 font-mono text-xs tracking-[0.14em] text-slate-100 transition-colors hover:border-sky-300/50 hover:bg-white/[0.09]"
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
                onClick={() => {
                  triggerScatter();
                  onSelectIndex(idx, true);
                }}
                className={cn(
                  'h-2.5 rounded-full transition-all',
                  active
                    ? 'w-8 bg-sky-300'
                    : 'w-2.5 bg-white/20 hover:bg-white/45'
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
