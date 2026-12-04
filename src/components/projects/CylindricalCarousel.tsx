'use client';

import React, { Component, useCallback, useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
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
  useIsTabletViewport,
  useReducedMotionPreference,
  useWebGLSupport,
} from '@/hooks/useViewportAndMotion';
import { GitHubIcon } from '@/components/shared/BrandIcons';
import { cn, wrapCircularOffset } from '@/lib/utils';
import { ProjectVisualMockup } from './ProjectVisualMockup';
import { ScatterCylinderFallbackCanvas } from './ScatterCylinderFallbackCanvas';

const ScatterCylinderCanvas = dynamic(() => import('./ScatterCylinderCanvas'), {
  ssr: false,
});

class ScatterErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

interface CylindricalCarouselProps {
  projects: ProjectItem[];
  activeIndex: number;
  onSelectIndex: (index: number, triggerDetailPulse?: boolean) => void;
}

const ARC_STEP_DEG = 54;

export function CylindricalCarousel({
  projects,
  activeIndex,
  onSelectIndex,
}: CylindricalCarouselProps) {
  const isCompact = useIsCompactViewport();
  const isTablet = useIsTabletViewport();
  const reducedMotion = useReducedMotionPreference();
  const webglSupported = useWebGLSupport();
  const count = projects.length;

  const cylinderRadius = isTablet ? 355 : 475;

  const rotationRef = useRef<number>(activeIndex);
  const velocityRef = useRef<number>(0);
  const modeRef = useRef<'idle' | 'drag' | 'coast' | 'snap'>('idle');
  const snapTargetRef = useRef<number>(activeIndex);
  const dragMovedRef = useRef<boolean>(false);
  const dragTotalDxRef = useRef<number>(0);
  const dragStartIndexRef = useRef<number>(activeIndex);
  const lastPointerXRef = useRef<number>(0);
  const lastPointerTimeRef = useRef<number>(0);
  const mobileStripRef = useRef<HTMLDivElement>(null);

  const [renderRotation, setRenderRotation] = useState<number>(activeIndex);
  const [isDraggingUI, setIsDraggingUI] = useState<boolean>(false);
  const [scatterPulse, setScatterPulse] = useState<number>(0);
  const [cardSpot, setCardSpot] = useState<{
    active: boolean;
    x: number;
    y: number;
    rx: number;
    ry: number;
  }>({ active: false, x: 50, y: 50, rx: 0, ry: 0 });

  const triggerScatter = useCallback(() => {
    if (reducedMotion) return;
    setScatterPulse(1);
    window.setTimeout(() => setScatterPulse(0), 420);
  }, [reducedMotion]);

  // Mobile strip scroll sync
  useEffect(() => {
    if (!isCompact || !mobileStripRef.current) return;
    const container = mobileStripRef.current;
    const card = container.children[activeIndex] as HTMLElement | undefined;
    if (!card) return;
    const targetLeft =
      card.offsetLeft - (container.clientWidth - card.clientWidth) / 2;
    container.scrollTo({
      left: Math.max(0, targetLeft),
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [activeIndex, isCompact, reducedMotion]);

  // Desktop sync toward external activeIndex changes
  useEffect(() => {
    if (isCompact) {
      rotationRef.current = activeIndex;
      snapTargetRef.current = activeIndex;
      modeRef.current = 'idle';
      return;
    }

    if (modeRef.current === 'drag') return;

    if (reducedMotion) {
      rotationRef.current = activeIndex;
      snapTargetRef.current = activeIndex;
      modeRef.current = 'idle';
      return;
    }

    const currentNearest =
      ((Math.round(rotationRef.current) % count) + count) % count;
    if (currentNearest !== activeIndex || modeRef.current === 'idle') {
      const diff = wrapCircularOffset(activeIndex, rotationRef.current, count);
      if (Math.abs(diff) > 0.001) {
        snapTargetRef.current = rotationRef.current + diff;
        velocityRef.current = 0;
        modeRef.current = 'snap';
      }
    }
  }, [activeIndex, count, isCompact, reducedMotion]);

  // Physics loop (only animates continuously when !reducedMotion; manual drag updates renderRotation directly)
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

  // Window-level drag tracking works reliably across 3D preserve-3d card layers & automated tests
  const startDragSession = (clientX: number, target: EventTarget | null) => {
    if (isCompact) return;
    if ((target as HTMLElement | null)?.closest('a, button')) return;

    modeRef.current = 'drag';
    setIsDraggingUI(true);
    setCardSpot({ active: false, x: 50, y: 50, rx: 0, ry: 0 });
    dragMovedRef.current = false;
    dragTotalDxRef.current = 0;
    dragStartIndexRef.current = activeIndex;
    velocityRef.current = 0;
    lastPointerXRef.current = clientX;
    lastPointerTimeRef.current = performance.now();

    const handleWindowMove = (moveClientX: number) => {
      if (modeRef.current !== 'drag') return;
      const now = performance.now();
      const dx = moveClientX - lastPointerXRef.current;
      const dt = Math.max(8, now - lastPointerTimeRef.current);

      dragTotalDxRef.current += dx;
      if (Math.abs(dragTotalDxRef.current) > 4) {
        dragMovedRef.current = true;
      }

      const rotationDelta = -dx / 150;
      rotationRef.current += rotationDelta;
      velocityRef.current = Math.max(
        -0.24,
        Math.min(0.24, (rotationDelta / dt) * 14)
      );
      setRenderRotation(rotationRef.current);

      lastPointerXRef.current = moveClientX;
      lastPointerTimeRef.current = now;
    };

    const onPointerMove = (ev: PointerEvent) => handleWindowMove(ev.clientX);
    const onMouseMove = (ev: MouseEvent) => handleWindowMove(ev.clientX);

    const endDrag = () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('pointerup', endDrag);
      window.removeEventListener('mouseup', endDrag);
      window.removeEventListener('pointercancel', endDrag);

      if (modeRef.current !== 'drag') return;
      setIsDraggingUI(false);

      if (!reducedMotion && Math.abs(velocityRef.current) >= 0.025) {
        modeRef.current = 'coast';
        return;
      }

      let snapped = Math.round(rotationRef.current);
      const startIdx = dragStartIndexRef.current;
      const currentNormalized = ((snapped % count) + count) % count;

      if (
        Math.abs(dragTotalDxRef.current) >= 42 &&
        currentNormalized === startIdx
      ) {
        snapped =
          Math.round(rotationRef.current) +
          (dragTotalDxRef.current < 0 ? 1 : -1);
      }

      const normalized = ((snapped % count) + count) % count;
      if (reducedMotion) {
        rotationRef.current = normalized;
        snapTargetRef.current = normalized;
        modeRef.current = 'idle';
        setRenderRotation(normalized);
      } else {
        snapTargetRef.current = snapped;
        modeRef.current = 'snap';
      }

      triggerScatter();
      onSelectIndex(normalized, false);
    };

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('pointerup', endDrag);
    window.addEventListener('mouseup', endDrag);
    window.addEventListener('pointercancel', endDrag);
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (isCompact) return;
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

  const displayedRotation = isCompact
    ? activeIndex
    : isDraggingUI
      ? renderRotation
      : reducedMotion
        ? activeIndex
        : renderRotation;

  if (isCompact) {
    return (
      <div className="space-y-5">
        <div
          ref={mobileStripRef}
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
                  isActive ? 'border-[#65E7F5]/45' : 'opacity-75'
                )}
              >
                <div className="flex items-center justify-between font-mono text-[11px] text-[#65E7F5]">
                  <span>{project.number}</span>
                  <span className="rounded border border-white/[0.11] bg-[#10182A] px-2 py-0.5 text-[10px] text-[#F5F7FF]">
                    {project.status}
                  </span>
                </div>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#F5F7FF]">
                  {project.title}
                </h3>
                <p className="mt-1 font-mono text-[10px] tracking-[0.14em] text-[#727E95] uppercase">
                  {project.category}
                </p>
                <div className="mt-4">
                  <ProjectVisualMockup type={project.visualType} compact />
                </div>
                <p className="mt-4 text-sm leading-relaxed text-[#A8B1C5]">
                  {project.shortDescription}
                </p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.cardTech.slice(0, 4).map((t) => (
                    <span
                      key={t}
                      className="rounded border border-white/[0.08] bg-[#070912] px-2 py-0.5 font-mono text-[10px] text-[#F5F7FF]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/[0.08] pt-3">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      onSelectIndex(idx, true);
                      document
                        .getElementById('project-detail-stage')
                        ?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
                    }}
                    className="rounded-lg bg-[#F5F7FF] px-3.5 py-1.5 font-mono text-[11px] font-semibold text-[#070912]"
                  >
                    Explore Project
                  </button>
                  <div className="flex items-center gap-2">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.12] bg-[#10182A] text-[#F5F7FF]"
                      aria-label={`${project.title} GitHub`}
                    >
                      <GitHubIcon className="h-3.5 w-3.5" />
                    </a>
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#65E7F5]/35 bg-[#65E7F5]/10 text-[#65E7F5]"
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
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#0B1020] px-3 py-2 font-mono text-xs text-[#F5F7FF]"
          >
            <ChevronLeft className="h-4 w-4" /> PREV
          </button>
          <span className="font-mono text-xs text-[#65E7F5]">
            0{activeIndex + 1} / 0{count}
          </span>
          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Next project"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#0B1020] px-3 py-2 font-mono text-xs text-[#F5F7FF]"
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
      className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-[#0B1020]/65 px-4 pt-6 pb-7 shadow-[0_32px_90px_-30px_rgba(2,4,12,0.95)] backdrop-blur-xl focus-visible:outline-2 focus-visible:outline-[#65E7F5]"
    >
      {/* Scatter Cylinder Canvas (animated when !reducedMotion, calm static lattice when reducedMotion) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 opacity-85"
      >
        {!reducedMotion && webglSupported ? (
          <ScatterErrorBoundary
            fallback={
              <ScatterCylinderFallbackCanvas
                rotationValue={displayedRotation}
                scatterPulse={scatterPulse}
                isDragging={isDraggingUI}
              />
            }
          >
            <ScatterCylinderCanvas
              rotationValue={displayedRotation}
              scatterPulse={scatterPulse}
              isDragging={isDraggingUI}
              isCompact={isTablet}
            />
          </ScatterErrorBoundary>
        ) : (
          <ScatterCylinderFallbackCanvas
            rotationValue={displayedRotation}
            scatterPulse={scatterPulse}
            isDragging={isDraggingUI}
            staticMode={reducedMotion}
          />
        )}
      </div>

      {/* Top Cylinder Telemetry & Scatter Pulse */}
      <div className="relative z-10 mb-3 flex flex-wrap items-center justify-between gap-4 px-2 font-mono text-[11px] tracking-[0.16em] text-[#727E95] uppercase">
        <div className="inline-flex items-center gap-2 text-[#91BFFF]">
          <MoveHorizontal className="h-3.5 w-3.5" />
          <span>DRAG CYLINDER · SHIFT+WHEEL · ARROW KEYS</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={triggerScatter}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.11] bg-[#10182A]/85 px-2.5 py-1 text-[10px] text-[#65E7F5] transition-colors hover:border-[#65E7F5]/45"
          >
            <Sparkles className="h-3 w-3" />
            <span>SCATTER PULSE</span>
          </button>
          <span className="text-white/15">|</span>
          <span className="text-[#A8B1C5]">
            0{activeIndex + 1} / 0{count} · {projects[activeIndex]?.title}
          </span>
        </div>
      </div>

      {/* 3D Cylindrical Perspective Stage */}
      <div
        onPointerDown={(e) => startDragSession(e.clientX, e.target)}
        onDragStart={(e) => e.preventDefault()}
        className="relative z-10 mx-auto h-[505px] w-full cursor-grab overflow-visible select-none active:cursor-grabbing"
        style={{
          perspective: '1600px',
          perspectiveOrigin: '50% 48%',
          touchAction: 'pan-y',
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

            const scatterRadialBoost = isDraggingUI ? 44 : scatterPulse * 34;
            const radius = cylinderRadius + scatterRadialBoost;

            const tx = Math.sin(thetaRad) * radius;
            const tz = Math.cos(thetaRad) * radius - radius;
            const scale = Math.max(0.68, 1 - absOffset * 0.13);
            const opacity =
              absOffset > 1.5
                ? Math.max(0.08, 1 - (absOffset - 1.5) * 1.9)
                : Math.max(0.5, 1 - absOffset * 0.24);

            const isCentered = idx === activeIndex && absOffset < 0.35;
            const zIndex = Math.round(100 - absOffset * 25);

            const tiltRx =
              isCentered && cardSpot.active && !isTablet && !reducedMotion
                ? cardSpot.rx
                : 0;
            const tiltRy =
              isCentered && cardSpot.active && !isTablet && !reducedMotion
                ? cardSpot.ry
                : 0;

            return (
              <div
                key={project.id}
                onMouseMove={(e) => {
                  if (!isCentered || isTablet || reducedMotion || isDraggingUI)
                    return;
                  const rect = e.currentTarget.getBoundingClientRect();
                  const px = ((e.clientX - rect.left) / rect.width) * 100;
                  const py = ((e.clientY - rect.top) / rect.height) * 100;
                  setCardSpot({
                    active: true,
                    x: px,
                    y: py,
                    rx: ((py - 50) / 50) * -2.2,
                    ry: ((px - 50) / 50) * 2.2,
                  });
                }}
                onMouseLeave={() => {
                  if (isCentered) {
                    setCardSpot({ active: false, x: 50, y: 50, rx: 0, ry: 0 });
                  }
                }}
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
                  transform: `translate3d(${tx.toFixed(2)}px, 0px, ${tz.toFixed(2)}px) rotateY(${(thetaDeg + tiltRy).toFixed(2)}deg) rotateX(${tiltRx.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
                  opacity: Number(opacity.toFixed(3)),
                  zIndex,
                  pointerEvents: absOffset > 1.45 ? 'none' : 'auto',
                  backfaceVisibility: 'hidden',
                }}
                className={cn(
                  'lab-panel absolute overflow-hidden rounded-2xl p-6 transition-[border-color,box-shadow] duration-300',
                  isTablet ? 'w-[345px]' : 'w-[400px] max-w-[88vw]',
                  isCentered
                    ? 'border-[#91BFFF]/45 shadow-[0_32px_90px_-20px_rgba(101,231,245,0.2)]'
                    : 'cursor-pointer border-white/[0.08] hover:border-[#91BFFF]/35'
                )}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#65E7F5]/55 to-transparent"
                  style={{ opacity: isCentered ? 1 : 0.25 }}
                />
                {isCentered && cardSpot.active && !reducedMotion ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0"
                    style={{
                      background: `radial-gradient(340px circle at ${cardSpot.x}% ${cardSpot.y}%, rgba(101, 231, 245, 0.11), rgba(136, 117, 255, 0.06) 45%, transparent 72%)`,
                    }}
                  />
                ) : null}

                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs tracking-[0.2em] text-[#65E7F5]">
                      PROJECT {project.number}
                    </span>
                    <span className="rounded-full border border-white/[0.1] bg-[#10182A]/90 px-2.5 py-0.5 font-mono text-[10px] tracking-[0.12em] text-[#F5F7FF]">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#F5F7FF]">
                    {project.title}
                  </h3>
                  <p className="mt-0.5 truncate font-mono text-[10px] tracking-[0.14em] text-[#727E95] uppercase">
                    {project.category}
                  </p>

                  <div className="mt-4">
                    <ProjectVisualMockup type={project.visualType} compact />
                  </div>

                  <p className="mt-4 line-clamp-2 text-sm leading-relaxed text-[#A8B1C5]">
                    {project.shortDescription}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {project.cardTech.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.08] bg-[#070912]/80 px-2 py-0.5 font-mono text-[10px] text-[#F5F7FF]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-white/[0.08] pt-3.5">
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
                        'inline-flex items-center gap-2 rounded-xl px-3.5 py-2 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase transition-colors duration-200',
                        isCentered
                          ? 'bg-[#F5F7FF] text-[#070912] hover:bg-[#E0ECFF]'
                          : 'border border-white/[0.12] bg-[#10182A]/80 text-[#F5F7FF] hover:border-[#65E7F5]/45'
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
                        aria-label={`${project.title} Source Code`}
                        title="Source Code (GitHub)"
                        className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.11] bg-[#10182A]/80 text-[#F5F7FF] transition-colors hover:border-[#65E7F5]/45"
                      >
                        <GitHubIcon className="h-3.5 w-3.5" />
                      </a>
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} Live Demo`}
                          title="Open Live Demo"
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#65E7F5]/35 bg-[#65E7F5]/10 text-[#65E7F5] transition-colors hover:bg-[#65E7F5]/20"
                        >
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Controls + Pagination */}
      <div className="relative z-10 mt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => stepBy(-1)}
            aria-label="Rotate cylinder to previous project"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#10182A]/75 px-3.5 py-2 font-mono text-xs tracking-[0.14em] text-[#F5F7FF] transition-colors hover:border-[#65E7F5]/45"
          >
            <ChevronLeft className="h-4 w-4" />
            <span>PREV</span>
          </button>
          <button
            type="button"
            onClick={() => stepBy(1)}
            aria-label="Rotate cylinder to next project"
            className="inline-flex items-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#10182A]/75 px-3.5 py-2 font-mono text-xs tracking-[0.14em] text-[#F5F7FF] transition-colors hover:border-[#65E7F5]/45"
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
                  'h-2.5 rounded-full transition-all duration-200',
                  active
                    ? 'w-8 bg-[#65E7F5]'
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
