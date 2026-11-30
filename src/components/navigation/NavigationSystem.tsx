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
      setScrolled(y > 32);
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(1, y / docHeight) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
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
            'relative flex items-center justify-between rounded-2xl border px-4 py-2.5 backdrop-blur-md transition-colors duration-300',
            scrolled
              ? 'border-slate-700/45 bg-[#050811]/88 shadow-[0_14px_40px_-16px_rgba(0,0,0,0.85)]'
              : 'border-slate-800/60 bg-[#050811]/62'
          )}
        >
          {/* Identity Monogram */}
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('home', e.currentTarget);
            }}
            className="group flex items-center gap-3 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
          >
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/35 bg-cyan-400/10 font-mono text-xs font-semibold tracking-tight text-cyan-300 transition-colors group-hover:border-cyan-300/60 group-hover:bg-cyan-400/15">
              AT
            </div>
            <div className="hidden flex-col sm:flex">
              <span className="font-display text-xs font-semibold tracking-[0.16em] text-slate-100 uppercase">
                Anant Thakkur
              </span>
              <span className="font-mono text-[10px] tracking-[0.18em] text-slate-400 uppercase">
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
                      'relative inline-flex items-center gap-1.5 rounded-xl px-3 py-1.5 font-mono text-[11px] tracking-[0.16em] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400',
                      isActive
                        ? 'text-cyan-200'
                        : 'text-slate-400 hover:text-slate-100'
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
                        className="absolute inset-0 -z-10 rounded-xl border border-cyan-400/35 bg-cyan-400/10"
                      />
                    ) : null}
                    <span className="text-[10px] text-cyan-400/70">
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
              className="hidden items-center gap-2 rounded-xl border border-slate-700/60 bg-slate-900/70 px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] text-slate-200 transition-colors hover:border-cyan-400/45 hover:text-cyan-200 sm:inline-flex"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              CONNECT
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-slate-700/60 bg-slate-900/70 text-slate-200 transition-colors hover:border-cyan-400/45 lg:hidden"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>

          {/* Scroll Progress Hairline */}
          <div
            aria-hidden="true"
            className="absolute inset-x-4 bottom-0 h-px overflow-hidden rounded-full bg-slate-800/60"
          >
            <div
              className="h-full origin-left bg-gradient-to-r from-cyan-400 via-sky-300 to-violet-500 transition-transform duration-150"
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
              className="mt-2 rounded-2xl border border-slate-700/60 bg-[#050811]/95 p-3 shadow-2xl backdrop-blur-lg lg:hidden"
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
                            ? 'border border-cyan-400/35 bg-cyan-400/10 text-cyan-200'
                            : 'text-slate-300 hover:bg-slate-900/70 hover:text-white'
                        )}
                      >
                        <span>{item.label}</span>
                        <span className="text-[10px] text-cyan-400/75">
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
  );
}
