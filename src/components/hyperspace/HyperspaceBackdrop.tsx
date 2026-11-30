'use client';

import React, { Component, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import {
  useIsCompactViewport,
  useReducedMotionPreference,
  useWebGLSupport,
} from '@/hooks/useViewportAndMotion';

const HyperspaceCanvas = dynamic(() => import('./HyperspaceCanvas'), {
  ssr: false,
  loading: () => <HyperspaceStaticFallback />,
});

interface ErrorBoundaryState {
  hasError: boolean;
}

class CanvasErrorBoundary extends Component<
  { children: React.ReactNode; fallback: React.ReactNode },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { hasError: false };

  static getDerivedStateFromError(): ErrorBoundaryState {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback;
    }
    return this.props.children;
  }
}

function HyperspaceStaticFallback() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-[#04050a]">
      <div
        className="fallback-warp-glow absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 64% 44%, rgba(125, 211, 252, 0.22) 0%, rgba(139, 92, 246, 0.14) 26%, rgba(8, 10, 18, 0.9) 58%, #04050a 88%)',
        }}
      />
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-60"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="vanishingGlow" cx="64%" cy="44%" r="55%">
            <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.4" />
            <stop offset="45%" stopColor="#8b5cf6" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#04050a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1200" height="800" fill="url(#vanishingGlow)" />
        {[110, 200, 310, 450].map((r, i) => (
          <circle
            key={r}
            cx="768"
            cy="352"
            r={r}
            fill="none"
            stroke={i % 2 === 0 ? '#7dd3fc' : '#a78bfa'}
            strokeOpacity={0.16 - i * 0.025}
            strokeWidth="1"
            strokeDasharray="6 10"
          />
        ))}
        {Array.from({ length: 48 }).map((_, idx) => {
          const angle = (idx / 48) * Math.PI * 2;
          const x1 = 768 + Math.cos(angle) * 80;
          const y1 = 352 + Math.sin(angle) * 80;
          const x2 = 768 + Math.cos(angle) * 720;
          const y2 = 352 + Math.sin(angle) * 720;
          return (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={idx % 3 === 0 ? '#a78bfa' : '#7dd3fc'}
              strokeOpacity="0.14"
              strokeWidth="1"
            />
          );
        })}
      </svg>
    </div>
  );
}

interface HyperspaceBackdropProps {
  warpBoost: boolean;
  heroRef: React.RefObject<HTMLElement | null>;
}

export function HyperspaceBackdrop({
  warpBoost,
  heroRef,
}: HyperspaceBackdropProps) {
  const isCompact = useIsCompactViewport();
  const reducedMotion = useReducedMotionPreference();
  const webglSupported = useWebGLSupport();
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = heroRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.02 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [heroRef]);

  const shouldRenderWebGL = webglSupported && !reducedMotion;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {shouldRenderWebGL ? (
        <CanvasErrorBoundary fallback={<HyperspaceStaticFallback />}>
          <HyperspaceCanvas
            warpBoost={warpBoost}
            isCompact={isCompact}
            paused={!inView}
          />
        </CanvasErrorBoundary>
      ) : (
        <HyperspaceStaticFallback />
      )}

      {/* Volumetric central glow + directional readability vignette keeping 3D tunnel visible */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 64% 44%, rgba(125, 211, 252, 0.09) 0%, rgba(139, 92, 246, 0.05) 30%, rgba(4, 5, 10, 0.42) 64%, rgba(4, 5, 10, 0.88) 100%), linear-gradient(90deg, rgba(4, 5, 10, 0.72) 0%, rgba(4, 5, 10, 0.34) 48%, rgba(4, 5, 10, 0.14) 100%), linear-gradient(180deg, rgba(4, 5, 10, 0.28) 0%, transparent 45%, #04050a 100%)',
        }}
      />
      <div className="bg-lab-grid absolute inset-0 opacity-25" />
    </div>
  );
}
