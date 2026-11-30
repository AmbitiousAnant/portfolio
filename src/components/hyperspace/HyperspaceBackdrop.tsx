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
    <div className="relative h-full w-full overflow-hidden bg-[#030508]">
      <div
        className="fallback-warp-glow absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 62% 46%, rgba(34, 211, 238, 0.16) 0%, rgba(139, 92, 246, 0.1) 28%, rgba(7, 11, 20, 0.88) 58%, #030508 88%)',
        }}
      />
      <svg
        viewBox="0 0 1200 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-55"
        aria-hidden="true"
      >
        <defs>
          <radialGradient id="vanishingGlow" cx="62%" cy="46%" r="55%">
            <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.35" />
            <stop offset="45%" stopColor="#8b5cf6" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#030508" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="1200" height="800" fill="url(#vanishingGlow)" />
        {[120, 210, 320, 460].map((r, i) => (
          <circle
            key={r}
            cx="744"
            cy="368"
            r={r}
            fill="none"
            stroke={i % 2 === 0 ? '#22d3ee' : '#8b5cf6'}
            strokeOpacity={0.14 - i * 0.02}
            strokeWidth="1"
            strokeDasharray="6 10"
          />
        ))}
        {Array.from({ length: 42 }).map((_, idx) => {
          const angle = (idx / 42) * Math.PI * 2;
          const x1 = 744 + Math.cos(angle) * 90;
          const y1 = 368 + Math.sin(angle) * 90;
          const x2 = 744 + Math.cos(angle) * 680;
          const y2 = 368 + Math.sin(angle) * 680;
          return (
            <line
              key={idx}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              stroke={idx % 3 === 0 ? '#8b5cf6' : '#22d3ee'}
              strokeOpacity="0.11"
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

      {/* Atmospheric contrast scrim keeping foreground typography ultra-crisp */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 68% 42%, transparent 0%, rgba(3, 5, 8, 0.48) 54%, rgba(3, 5, 8, 0.92) 100%), linear-gradient(180deg, rgba(3, 5, 8, 0.45) 0%, rgba(3, 5, 8, 0.18) 45%, #030508 100%)',
        }}
      />
      <div className="bg-lab-grid absolute inset-0 opacity-45" />
    </div>
  );
}
