'use client';

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { NAV_ITEMS } from '@/data/portfolio';
import {
  useIsCompactViewport,
  useReducedMotionPreference,
} from '@/hooks/useViewportAndMotion';
import type { NavItemId } from '@/types/portfolio';

interface PathRouteState {
  key: number;
  d: string;
  startX: number;
  startY: number;
  midX: number;
  midY: number;
  endX: number;
  endY: number;
  targetLabel: string;
  targetCode: string;
}

interface NavigationContextValue {
  activeSection: NavItemId;
  pulsingSection: NavItemId | null;
  navigateTo: (id: NavItemId, sourceEl?: HTMLElement | null) => void;
}

const NavigationContext = createContext<NavigationContextValue | null>(null);

export function usePortfolioNavigation() {
  const ctx = useContext(NavigationContext);
  if (!ctx) {
    throw new Error('usePortfolioNavigation must be used inside NavigationProvider');
  }
  return ctx;
}

export function NavigationProvider({ children }: { children: React.ReactNode }) {
  const [activeSection, setActiveSection] = useState<NavItemId>('home');
  const [pulsingSection, setPulsingSection] = useState<NavItemId | null>(null);
  const [routeBeam, setRouteBeam] = useState<PathRouteState | null>(null);
  const [mobileBeamKey, setMobileBeamKey] = useState<number>(0);

  const isCompact = useIsCompactViewport();
  const reducedMotion = useReducedMotionPreference();
  const clearTimersRef = useRef<number[]>([]);

  const clearScheduled = () => {
    clearTimersRef.current.forEach((id) => window.clearTimeout(id));
    clearTimersRef.current = [];
  };

  // Track active section cleanly on scroll without blocking normal scrolling
  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0 || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSection(visible[0].target.id as NavItemId);
        }
      },
      {
        rootMargin: '-28% 0px -52% 0px',
        threshold: [0.05, 0.25, 0.5],
      }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  // Support browser back/forward hash navigation
  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace('#', '') as NavItemId;
      if (NAV_ITEMS.some((item) => item.id === hash)) {
        setActiveSection(hash);
        const target = document.getElementById(hash);
        if (target) {
          target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
        }
      }
    };
    window.addEventListener('hashchange', syncHash);
    window.addEventListener('popstate', syncHash);
    return () => {
      window.removeEventListener('hashchange', syncHash);
      window.removeEventListener('popstate', syncHash);
    };
  }, [reducedMotion]);

  const navigateTo = useCallback(
    (id: NavItemId, sourceEl?: HTMLElement | null) => {
      clearScheduled();
      const targetEl = document.getElementById(id);
      if (!targetEl) return;

      setActiveSection(id);

      // Update URL hash without preventing repeated clicks or breaking history
      if (window.location.hash !== `#${id}`) {
        window.history.pushState(null, '', `#${id}`);
      }

      const navMeta = NAV_ITEMS.find((n) => n.id === id);

      if (reducedMotion) {
        targetEl.scrollIntoView({ behavior: 'auto', block: 'start' });
        return;
      }

      if (isCompact) {
        setMobileBeamKey(Date.now());
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setPulsingSection(id);
        const t = window.setTimeout(() => {
          setMobileBeamKey(0);
          setPulsingSection(null);
        }, 700);
        clearTimersRef.current.push(t);
        return;
      }

      // Desktop SVG luminous signal path from clicked control toward target viewport entry
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const rect = sourceEl?.getBoundingClientRect();
      const startX = rect ? rect.left + rect.width / 2 : vw * 0.5;
      const startY = rect ? rect.bottom + 2 : 58;

      const targetRect = targetEl.getBoundingClientRect();
      const goingDown = targetRect.top >= 0;
      const endX = Math.max(120, Math.min(vw - 120, vw * 0.5));
      const endY = goingDown ? Math.min(vh * 0.62, Math.max(180, targetRect.top + 48)) : 120;

      const midX = startX + (endX - startX) * 0.55;
      const midY = startY + (endY - startY) * 0.48;

      // Digital routed path with crisp curved corner telemetry
      const d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${startX.toFixed(1)} ${midY.toFixed(1)}, ${midX.toFixed(1)} ${midY.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`;

      setRouteBeam({
        key: Date.now(),
        d,
        startX,
        startY,
        midX,
        midY,
        endX,
        endY,
        targetLabel: navMeta?.label ?? id.toUpperCase(),
        targetCode: navMeta?.code ?? '00',
      });

      const scrollTimer = window.setTimeout(() => {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        setPulsingSection(id);
      }, 170);

      const clearBeamTimer = window.setTimeout(() => {
        setRouteBeam(null);
      }, 920);

      const clearPulseTimer = window.setTimeout(() => {
        setPulsingSection(null);
      }, 1250);

      clearTimersRef.current.push(scrollTimer, clearBeamTimer, clearPulseTimer);
    },
    [isCompact, reducedMotion]
  );

  useEffect(() => () => clearScheduled(), []);

  const value = useMemo(
    () => ({ activeSection, pulsingSection, navigateTo }),
    [activeSection, pulsingSection, navigateTo]
  );

  return (
    <NavigationContext.Provider value={value}>
      {children}

      {/* Desktop Animated Luminous Click-Path Overlay */}
      {routeBeam ? (
        <div
          key={routeBeam.key}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
        >
          <svg className="h-full w-full">
            <defs>
              <linearGradient id="clickPathGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.95" />
                <stop offset="55%" stopColor="#93c5fd" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.95" />
              </linearGradient>
              <filter id="clickPathGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="3.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Faint guide trace */}
            <path
              d={routeBeam.d}
              fill="none"
              stroke="rgba(34, 211, 238, 0.16)"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />

            {/* Animated luminous stroke */}
            <path
              d={routeBeam.d}
              fill="none"
              stroke="url(#clickPathGradient)"
              strokeWidth="2.5"
              strokeLinecap="round"
              filter="url(#clickPathGlow)"
              pathLength={100}
              style={{
                strokeDasharray: 100,
                strokeDashoffset: 100,
                animation: 'clickPathDraw 540ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
              }}
            />

            {/* Origin node */}
            <circle
              cx={routeBeam.startX}
              cy={routeBeam.startY}
              r="4.5"
              fill="#22d3ee"
            />

            {/* Destination node */}
            <circle
              cx={routeBeam.endX}
              cy={routeBeam.endY}
              r="5"
              fill="#8b5cf6"
              opacity="0"
              style={{
                animation: 'nodeArrive 420ms ease-out 260ms forwards',
              }}
            />
            <circle
              cx={routeBeam.endX}
              cy={routeBeam.endY}
              r="14"
              fill="none"
              stroke="#22d3ee"
              strokeWidth="1.2"
              opacity="0"
              style={{
                animation: 'nodeRing 620ms ease-out 280ms forwards',
              }}
            />
          </svg>

          {/* Route telemetry pill near destination */}
          <div
            className="absolute -translate-x-1/2 rounded-full border border-cyan-400/35 bg-[#070b14]/90 px-3 py-1 font-mono text-[11px] tracking-[0.2em] text-cyan-300 shadow-lg backdrop-blur-md"
            style={{
              left: `${routeBeam.endX}px`,
              top: `${Math.min(window.innerHeight - 56, routeBeam.endY + 18)}px`,
              animation: 'nodeArrive 300ms ease-out forwards',
            }}
          >
            ROUTE // {routeBeam.targetCode} · {routeBeam.targetLabel}
          </div>
        </div>
      ) : null}

      {/* Lightweight Mobile Route Progress Line */}
      {mobileBeamKey > 0 ? (
        <div
          key={mobileBeamKey}
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-cyan-400 via-sky-300 to-violet-500"
          style={{
            animation: 'mobileBeamSweep 520ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
          }}
        />
      ) : null}

      <style jsx global>{`
        @keyframes clickPathDraw {
          0% {
            stroke-dashoffset: 100;
            opacity: 0.4;
          }
          100% {
            stroke-dashoffset: 0;
            opacity: 1;
          }
        }
        @keyframes nodeArrive {
          0% {
            opacity: 0;
            transform: scale(0.75);
          }
          100% {
            opacity: 1;
            transform: scale(1);
          }
        }
        @keyframes nodeRing {
          0% {
            opacity: 0.9;
            transform: scale(0.5);
          }
          100% {
            opacity: 0;
            transform: scale(1.65);
          }
        }
        @keyframes mobileBeamSweep {
          0% {
            transform: scaleX(0);
            opacity: 1;
          }
          75% {
            transform: scaleX(1);
            opacity: 1;
          }
          100% {
            transform: scaleX(1);
            opacity: 0;
          }
        }
      `}</style>
    </NavigationContext.Provider>
  );
}
