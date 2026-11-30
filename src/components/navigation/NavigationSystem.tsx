'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { NAV_ITEMS } from '@/data/portfolio';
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
              'relative flex items-center justify-between rounded-2xl border px-4 py-2.5 backdrop-blur-xl transition-colors duration-300',
              scrolled
                ? 'border-white/12 bg-[#06070d]/88 shadow-[0_18px_48px_-16px_rgba(0,0,0,0.9)]'
                : 'border-white/8 bg-[#06070d]/60'
            )}
          >
            {/* Identity Monogram */}
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                navigateTo('home', e.currentTarget);
              }}
              className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-white/6 font-mono text-xs font-semibold tracking-tight text-white transition-colors group-hover:border-sky-300/50 group-hover:bg-sky-300/10">
                AT
              </div>
              <div className="hidden flex-col sm:flex">
                <span className="font-display text-xs font-semibold tracking-[0.16em] text-slate-100 uppercase">
                  Anant Thakkur
                </span>
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#8a95ad] uppercase">
                  AI/ML · Python · Agentic
                </span>
              </div>
            </a>

            {/* Desktop Navigation Rail */}
            <ul className="hidden items-center gap-1 lg:flex">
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
                        'relative inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-[11px] tracking-[0.16em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300',
                        isActive
                          ? 'text-white'
                          : 'text-[#8e9ab2] hover:text-white'
                      )}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {isActive ? (
                        <motion.span
                          layoutId="nav-active-pill"
                          transition={
                            reducedMotion
                              ? { duration: 0 }
                              : { type: 'spring', stiffness: 380, damping: 32 }
                          }
                          className="absolute inset-0 -z-10 rounded-xl border border-sky-300/35 bg-white/[0.07]"
                        />
                      ) : null}
                      <span className="text-[10px] text-sky-300/80">
                        {item.code}
                      </span>
                      <span>{item.label}</span>
                    </a>
                  </li>
                );
              })}
            </ul>

            {/* Right Quick Status + Mobile Toggle */}
            <div className="flex items-center gap-3">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigateTo('contact', e.currentTarget);
                }}
                className="hidden items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-slate-100 transition-colors hover:border-sky-300/45 hover:bg-white/10 sm:inline-flex"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-sky-300" />
                CONNECT
              </a>

              <button
                type="button"
                onClick={() => setMobileMenuOpen((prev) => !prev)}
                aria-expanded={mobileMenuOpen}
                aria-label={
                  mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'
                }
                className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/[0.06] text-slate-100 transition-colors hover:border-sky-300/45 lg:hidden"
              >
                {mobileMenuOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Scroll Progress Hairline */}
            <div
              aria-hidden="true"
              className="absolute inset-x-4 bottom-0 h-px overflow-hidden rounded-full bg-white/8"
            >
              <div
                className="h-full origin-left bg-gradient-to-r from-sky-300 via-cyan-300 to-violet-400 transition-transform duration-150"
                style={{ transform: `scaleX(${scrollProgress})` }}
              />
            </div>
          </nav>

          {/* Mobile Drawer */}
          <AnimatePresence>
            {mobileMenuOpen ? (
              <motion.div
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: reducedMotion ? 0 : 0.2 }}
                className="mt-2 rounded-2xl border border-white/12 bg-[#06070d]/95 p-3 shadow-2xl backdrop-blur-xl lg:hidden"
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
                              ? 'border border-sky-300/35 bg-white/[0.08] text-white'
                              : 'text-slate-300 hover:bg-white/[0.05] hover:text-white'
                          )}
                        >
                          <span>{item.label}</span>
                          <span className="text-[10px] text-sky-300/80">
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

      {/* Right-Edge Flexible Scroll Waypoint Rail (Desktop) */}
      <aside
        aria-label="Section Quick Jump"
        className="fixed top-1/2 right-4 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={(e) => navigateTo(item.id, e.currentTarget)}
              aria-label={`Jump to ${item.label}`}
              className="group flex items-center gap-2.5 py-0.5 focus-visible:outline-none"
            >
              <span
                className={cn(
                  'rounded-md border border-white/10 bg-[#080a12]/90 px-2 py-0.5 font-mono text-[10px] tracking-[0.16em] backdrop-blur-md transition-all',
                  isActive
                    ? 'border-sky-300/40 text-white opacity-100'
                    : 'text-slate-400 opacity-0 group-hover:opacity-100'
                )}
              >
                {item.code} · {item.label}
              </span>
              <span
                className={cn(
                  'block rounded-full transition-all',
                  isActive
                    ? 'h-3 w-3 bg-sky-300 shadow-[0_0_12px_rgba(125,211,252,0.85)]'
                    : 'h-2 w-2 bg-white/25 group-hover:bg-white/65'
                )}
              />
            </button>
          );
        })}
      </aside>
    </>
  );
}
