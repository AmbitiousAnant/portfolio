'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '@/data/portfolio';
import { MOTION_DURATION, MOTION_EASE, MOTION_SPRING } from '@/lib/motion';
import { useReducedMotionPreference } from '@/hooks/useViewportAndMotion';
import { cn } from '@/lib/utils';
import { usePortfolioNavigation } from './NavigationContext';

export function NavigationSystem() {
  const { activeSection, navigateTo } = usePortfolioNavigation();
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 28);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, y / docHeight) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-all duration-300',
          scrolled ? 'py-2.5' : 'py-4'
        )}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav
            aria-label="Primary Navigation"
            className={cn(
              'relative flex items-center justify-between rounded-2xl border px-4 py-2.5 backdrop-blur-xl transition-all duration-300',
              scrolled
                ? 'border-white/[0.12] bg-[#070912]/88 shadow-[0_18px_48px_-16px_rgba(2,4,12,0.9)]'
                : 'border-white/[0.08] bg-[#0B1020]/55'
            )}
          >
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('home', e.currentTarget);
              }}
              className="group flex shrink-0 items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#65E7F5]"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.14] bg-[#10182A]/90 font-mono text-xs font-semibold tracking-tight text-[#F5F7FF] transition-colors group-hover:border-[#65E7F5]/50">
                AT
              </div>
              <div className="hidden flex-col sm:flex">
                <span className="font-display text-xs font-semibold tracking-[0.16em] whitespace-nowrap text-[#F5F7FF] uppercase">
                  Anant Thakkur
                </span>
                <span className="hidden font-mono text-[10px] tracking-[0.16em] whitespace-nowrap text-[#727E95] uppercase 2xl:block">
                  AI/ML · Python · Agentic
                </span>
              </div>
            </a>

            {/* Liquid Navigation Rail */}
            <ul className="hidden items-center gap-0.5 rounded-xl border border-white/[0.06] bg-[#070912]/55 p-1 lg:flex xl:gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(item.id, e.currentTarget);
                      }}
                      className={cn(
                        'relative inline-flex items-center gap-1 rounded-lg px-1.5 py-1.5 font-mono text-[10.5px] tracking-[0.08em] whitespace-nowrap transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#65E7F5] xl:gap-1.5 xl:px-2.5 xl:text-[11px] xl:tracking-[0.12em]',
                        isActive
                          ? 'text-[#F5F7FF]'
                          : 'text-[#A8B1C5] hover:text-[#F5F7FF]'
                      )}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="nav-liquid-pill"
                          transition={
                            reducedMotion ? { duration: 0 } : MOTION_SPRING
                          }
                          className="absolute inset-0 -z-10 overflow-hidden rounded-lg border border-[#65E7F5]/35 bg-gradient-to-r from-[#65E7F5]/16 via-[#91BFFF]/14 to-[#8875FF]/16 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)]"
                        />
                      ) : null}
                      <span
                        className={cn(
                          'text-[10px]',
                          isActive ? 'text-[#65E7F5]' : 'text-[#727E95]'
                        )}
                      >
                        {item.code}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-3">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('contact', e.currentTarget);
                }}
                className="hidden items-center gap-2 rounded-xl border border-white/[0.12] bg-[#10182A]/80 px-2.5 py-1.5 font-mono text-[10.5px] tracking-[0.12em] whitespace-nowrap text-[#F5F7FF] transition-colors duration-200 hover:border-[#65E7F5]/45 hover:bg-[#10182A] sm:inline-flex xl:px-3.5 xl:text-[11px] xl:tracking-[0.14em]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#65E7F5]" />
                CONNECT
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label={
                  mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
                }
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/[0.12] bg-[#10182A]/80 text-[#F5F7FF] transition-colors hover:border-[#65E7F5]/45 lg:hidden"
              >
                {mobileMenuOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>

            <div
              aria-hidden="true"
              className="absolute inset-x-4 bottom-0 h-px overflow-hidden rounded-full bg-white/[0.07]"
            >
              <div
                className="h-full origin-left bg-gradient-to-r from-[#65E7F5] via-[#91BFFF] to-[#8875FF] transition-transform duration-150"
                style={{ transform: `scaleX(${scrollProgress})` }}
              />
            </div>
          </nav>

          <AnimatePresence>
            {mobileMenuOpen ? (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{
                  duration: reducedMotion ? 0 : MOTION_DURATION.micro,
                  ease: MOTION_EASE,
                }}
                className="mt-2 rounded-2xl border border-white/[0.12] bg-[#0B1020]/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden"
              >
                <ul className="grid grid-cols-1 gap-1 sm:grid-cols-2">
                  {NAV_ITEMS.map((item) => {
                    const isActive = activeSection === item.id;
                    return (
                      <li key={item.id}>
                        <a
                          href={item.href}
                          onClick={(e) => {
                            e.preventDefault();
                            setMobileMenuOpen(false);
                            navigateTo(item.id, e.currentTarget);
                          }}
                          className={cn(
                            'flex items-center justify-between rounded-xl px-3.5 py-2.5 font-mono text-xs tracking-[0.16em] transition-colors',
                            isActive
                              ? 'border border-[#65E7F5]/35 bg-[#10182A] text-[#F5F7FF]'
                              : 'text-[#A8B1C5] hover:bg-white/[0.04] hover:text-[#F5F7FF]'
                          )}
                        >
                          <span>{item.label}</span>
                          <span className="text-[10px] text-[#65E7F5]">
                            {item.code}
                          </span>
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            ) : null}
          </AnimatePresence>
        </div>
      </header>

      <aside
        aria-label="Scroll Progress and Section Navigation"
        className="fixed top-1/2 right-3.5 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
      >
        <div className="relative flex flex-col items-end gap-2.5 py-1">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-[5px] bottom-2 w-px bg-white/[0.08]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-2 right-[5px] bottom-2 w-px origin-top bg-gradient-to-b from-[#65E7F5] via-[#91BFFF] to-[#8875FF]"
            style={{ transform: `scaleY(${scrollProgress})` }}
          />

          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={(e) => navigateTo(item.id, e.currentTarget)}
                aria-label={`Jump to ${item.label}`}
                className="group relative flex items-center gap-2.5 py-0.5 focus-visible:outline-none"
              >
                <span className="pointer-events-none rounded-md border border-white/[0.1] bg-[#0B1020]/95 px-2 py-0.5 font-mono text-[10px] tracking-[0.16em] text-[#F5F7FF] opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100">
                  {item.code} · {item.label}
                </span>
                <span
                  className={cn(
                    'relative z-10 block rounded-full transition-all duration-200',
                    isActive
                      ? 'h-3 w-3 bg-[#65E7F5] shadow-[0_0_12px_rgba(101,231,245,0.85)]'
                      : 'h-2.5 w-2.5 border border-white/25 bg-[#0B1020] group-hover:border-[#91BFFF]'
                  )}
                />
              </button>
            );
          })}
        </div>
      </aside>
    </>
  );
}
