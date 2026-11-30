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

const HEADER_OFFSET = 84;

export function usePortfolioNavigation() {
  const ctx = useContext(NavigationContext);
  if (!ctx) {
    throw new Error('usePortfolioNavigation must be used inside NavigationProvider');
  }
  return ctx;
}

function scrollToSectionElement(el: HTMLElement, smooth: boolean) {
  const top = Math.max(0, el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET);
  window.scrollTo({
    top,
    behavior: smooth ? 'smooth' : 'auto',
  });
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

  // Accurate scroll-position section tracking that works reliably regardless of section height
  useEffect(() => {
    const updateActiveFromScroll = () => {
      const marker = window.scrollY + window.innerHeight * 0.34;
      let current: NavItemId = 'home';

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        if (el.offsetTop <= marker) {
          current = item.id;
        }
      }

      // Ensure bottom of page maps to contact
      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 40
      ) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    updateActiveFromScroll();
    window.addEventListener('scroll', updateActiveFromScroll, { passive: true });
    window.addEventListener('resize', updateActiveFromScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveFromScroll);
      window.removeEventListener('resize', updateActiveFromScroll);
    };
  }, []);

  // Browser back/forward hash navigation support
  useEffect(() => {
    const syncHash = () => {
      const hash = window.location.hash.replace('#', '') as NavItemId;
      if (NAV_ITEMS.some((item) => item.id === hash)) {
        setActiveSection(hash);
        const target = document.getElementById(hash);
        if (target) {
          scrollToSectionElement(target, !reducedMotion);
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

      if (window.location.hash !== `#${id}`) {
        window.history.pushState(null, '', `#${id}`);
      }

      const navMeta = NAV_ITEMS.find((n) => n.id === id);

      if (reducedMotion) {
        scrollToSectionElement(targetEl, false);
        return;
      }

      if (isCompact) {
        setMobileBeamKey(Date.now());
        scrollToSectionElement(targetEl, true);
        setPulsingSection(id);
        const t = window.setTimeout(() => {
          setMobileBeamKey(0);
          setPulsingSection(null);
        }, 700);
        clearTimersRef.current.push(t);
        return;
      }

      // Compute clean circuit route from clicked element toward destination anchor
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const rect = sourceEl?.getBoundingClientRect();
      const startX = rect ? rect.left + rect.width / 2 : vw * 0.5;
      const startY = rect ? rect.bottom + 4 : 62;

      const targetRect = targetEl.getBoundingClientRect();
      const endX = Math.max(140, Math.min(vw - 140, vw * 0.48));
      const endY =
        targetRect.top >= 0
          ? Math.min(vh * 0.65, Math.max(160, targetRect.top + 36))
          : 120;

      const elbowY = startY + (endY - startY) * 0.42;
      const d = `M ${startX.toFixed(1)} ${startY.toFixed(1)} C ${startX.toFixed(1)} ${elbowY.toFixed(1)}, ${endX.toFixed(1)} ${elbowY.toFixed(1)}, ${endX.toFixed(1)} ${endY.toFixed(1)}`;

      setRouteBeam({
        key: Date.now(),
        d,
        startX,
        startY,
        endX,
        endY,
        targetLabel: navMeta?.label ?? id.toUpperCase(),
        targetCode: navMeta?.code ?? '00',
      });

      const scrollTimer = window.setTimeout(() => {
        scrollToSectionElement(targetEl, true);
        setPulsingSection(id);
      }, 150);

      const clearBeamTimer = window.setTimeout(() => {
        setRouteBeam(null);
      }, 960);

      const clearPulseTimer = window.setTimeout(() => {
        setPulsingSection(null);
      }, 1300);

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
                <stop offset="0%" stopColor="#65e7f5" stopOpacity="0.9" />
                <stop offset="50%" stopColor="#91bfff" stopOpacity="0.9" />
                <stop offset="100%" stopColor="#8875ff" stopOpacity="0.9" />
              </linearGradient>
              <filter id="clickPathGlow" x="-30%" y="-30%" width="160%" height="160%">
                <feGaussianBlur stdDeviation="4" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            <path
              d={routeBeam.d}
              fill="none"
              stroke="rgba(125, 211, 252, 0.16)"
              strokeWidth="1.5"
              strokeDasharray="4 6"
            />

            <path
              d={routeBeam.d}
              fill="none"
              stroke="url(#clickPathGradient)"
              strokeWidth="2.75"
              strokeLinecap="round"
              filter="url(#clickPathGlow)"
              pathLength={100}
              style={{
                strokeDasharray: 100,
                strokeDashoffset: 100,
                animation: 'clickPathDraw 520ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
              }}
            />

            <circle cx={routeBeam.startX} cy={routeBeam.startY} r="4.5" fill="#7dd3fc" />

            <circle
              cx={routeBeam.endX}
              cy={routeBeam.endY}
              r="5.5"
              fill="#a78bfa"
              opacity="0"
              style={{ animation: 'nodeArrive 420ms ease-out 240ms forwards' }}
            />
            <circle
              cx={routeBeam.endX}
              cy={routeBeam.endY}
              r="16"
              fill="none"
              stroke="#7dd3fc"
              strokeWidth="1.25"
              opacity="0"
              style={{ animation: 'nodeRing 640ms ease-out 250ms forwards' }}
            />
          </svg>

          <div
            className="absolute -translate-x-1/2 rounded-full border border-sky-300/35 bg-[#080a12]/90 px-3.5 py-1 font-mono text-[11px] tracking-[0.2em] text-sky-200 shadow-lg backdrop-blur-md"
            style={{
              left: `${routeBeam.endX}px`,
              top: `${Math.min(window.innerHeight - 56, routeBeam.endY + 20)}px`,
              animation: 'nodeArrive 280ms ease-out forwards',
            }}
          >
            NODE {routeBeam.targetCode} · {routeBeam.targetLabel}
          </div>
        </div>
      ) : null}

      {/* Lightweight Mobile Route Progress Line */}
      {mobileBeamKey > 0 ? (
        <div
          key={mobileBeamKey}
          aria-hidden="true"
          className="pointer-events-none fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-gradient-to-r from-sky-300 via-cyan-400 to-violet-500"
          style={{
            animation: 'mobileBeamSweep 520ms cubic-bezier(0.22, 1, 0.36, 1) forwards',
          }}
        />
      ) : null}

      <style jsx global>{`
        @keyframes clickPathDraw {
          0% {
            stroke-dashoffset: 100;
            opacity: 0.45;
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
            transform: scale(1.7);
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
