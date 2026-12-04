'use client';

import React, { Component, useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import {
  useIsCompactViewport,
  useReducedMotionPreference,
  useWebGLSupport,
} from '@/hooks/useViewportAndMotion';
import { Hyperspace2DFallback } from './Hyperspace2DFallback';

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
    <div className="relative h-full w-full overflow-hidden bg-[#070912]">
      <div
        className="fallback-warp-glow absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 65% 44%, rgba(101, 231, 245, 0.18) 0%, rgba(136, 117, 255, 0.13) 28%, rgba(11, 16, 32, 0.88) 58%, #070912 88%)',
        }}
      />
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-55"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="vanishingGlow" cx="65%" cy="44%" r="55%">
            <stop offset="0%" stopColor="#65e7f5" stopOpacity="0.34" />
            <stop offset="45%" stopColor="#8875ff" stopOpacity="0.14" />
            <stop offset="100%" stopColor="#070912" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1200" height="800" fill="url(#vanishingGlow)" />
        {[110, 200, 310, 450].map((r, i) => (
          <circle
            key={r}
            cx="780"
            cy="352"
            r={r}
            fill="none"
            stroke={i % 2 === 0 ? '#91bfff' : '#8875ff'}
            strokeOpacity={0.14 - i * 0.02}
            strokeWidth="1"
            strokeDasharray="6 10"
          />
        ))}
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

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
    >
      {reducedMotion ? (
        <Hyperspace2DFallback
          warpBoost={false}
          isCompact={isCompact}
          staticMode
        />
      ) : webglSupported ? (
        <CanvasErrorBoundary
          fallback={
            <Hyperspace2DFallback warpBoost={warpBoost} isCompact={isCompact} />
          }
        >
          <HyperspaceCanvas
            warpBoost={warpBoost}
            isCompact={isCompact}
            paused={!inView}
          />
        </CanvasErrorBoundary>
      ) : (
        <Hyperspace2DFallback warpBoost={warpBoost} isCompact={isCompact} />
      )}

      {/* Subtle ambient illumination + seamless bottom melt into #070912 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 26% 48%, rgba(145, 191, 255, 0.08) 0%, transparent 45%), radial-gradient(circle at 66% 44%, rgba(101, 231, 245, 0.08) 0%, rgba(136, 117, 255, 0.06) 30%, rgba(7, 9, 18, 0.45) 68%, rgba(7, 9, 18, 0.92) 100%), linear-gradient(90deg, rgba(7, 9, 18, 0.72) 0%, rgba(7, 9, 18, 0.34) 48%, rgba(7, 9, 18, 0.12) 100%), linear-gradient(180deg, rgba(7, 9, 18, 0.22) 0%, transparent 45%, #070912 100%)',
        }}
      />
      <div className="bg-lab-grid absolute inset-0 opacity-20" />
    </div>
  );
}
