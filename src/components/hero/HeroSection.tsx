'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Compass, Terminal } from 'lucide-react';
import { HERO_COPY, IDENTITY } from '@/data/portfolio';
import { useReducedMotionPreference } from '@/hooks/useViewportAndMotion';
import { HyperspaceBackdrop } from '@/components/hyperspace/HyperspaceBackdrop';
import { usePortfolioNavigation } from '@/components/navigation/NavigationContext';
import { GitHubIcon } from '@/components/shared/BrandIcons';
import { MagneticWrapper } from '@/components/shared/MagneticButton';

function subscribeNoop() {
  return () => {};
}

function getIntroSeenSnapshot() {
  return window.sessionStorage.getItem('at-portfolio-intro') === '1';
}

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const { navigateTo } = usePortfolioNavigation();
  const reducedMotion = useReducedMotionPreference();
  const alreadySeen = useSyncExternalStore(
    subscribeNoop,
    getIntroSeenSnapshot,
    () => false
  );

  const [introFinished, setIntroFinished] = useState(false);
  const [warpBoost, setWarpBoost] = useState(false);

  const introComplete = reducedMotion || alreadySeen || introFinished;

  useEffect(() => {
    if (reducedMotion || alreadySeen) return;

    const startTimer = window.setTimeout(() => setWarpBoost(true), 0);
    const warpTimer = window.setTimeout(() => setWarpBoost(false), 900);
    const completeTimer = window.setTimeout(() => {
      setIntroFinished(true);
      window.sessionStorage.setItem('at-portfolio-intro', '1');
    }, 1150);

    return () => {
      window.clearTimeout(startTimer);
      window.clearTimeout(warpTimer);
      window.clearTimeout(completeTimer);
    };
  }, [reducedMotion, alreadySeen]);

  const handleSkipIntro = () => {
    setWarpBoost(false);
    setIntroFinished(true);
    if (typeof window !== 'undefined') {
      window.sessionStorage.setItem('at-portfolio-intro', '1');
    }
  };

  return (
    <section
      id="home"
      ref={heroRef}
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden pt-24 pb-10 sm:pt-28"
    >
      <HyperspaceBackdrop warpBoost={warpBoost} heroRef={heroRef} />

      {/* Subtle Initial Dark Veil with Instant Skip */}
      {!introComplete ? (
        <motion.div
          initial={{ opacity: 0.92 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-0 z-30 bg-[#030508]"
        />
      ) : null}

      {!introComplete ? (
        <div className="fixed right-6 bottom-6 z-40">
          <button
            type="button"
            onClick={handleSkipIntro}
            className="rounded-full border border-cyan-400/40 bg-[#070b14]/90 px-4 py-1.5 font-mono text-[11px] tracking-[0.2em] text-cyan-200 backdrop-blur-md transition-colors hover:border-cyan-300 hover:bg-cyan-400/15"
          >
            SKIP INTRO →
          </button>
        </div>
      ) : null}

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 sm:px-6 lg:px-8">
        {/* Top Metadata Telemetry Strip */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : 0.15 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/70 pb-4"
        >
          <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.22em] text-cyan-300 uppercase">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
            </span>
            <span>{HERO_COPY.label}</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] tracking-[0.16em] text-slate-400">
            <span>{IDENTITY.coordinates}</span>
            <span className="hidden text-slate-700 sm:inline">|</span>
            <span>{IDENTITY.location.toUpperCase()}</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          {/* Left Primary Identity & Typography */}
          <div className="lg:col-span-8">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.2 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-slate-700/70 bg-[#070b14]/80 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-slate-300 backdrop-blur-sm"
            >
              <Terminal className="h-3.5 w-3.5 text-cyan-400" />
              <span>{HERO_COPY.availabilityBadge}</span>
            </motion.div>

            {/* Masked Display Heading */}
            <h1 className="font-display text-5xl font-bold tracking-[-0.04em] text-slate-50 sm:text-7xl lg:text-[6.1rem] lg:leading-[0.94]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={reducedMotion ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.72,
                    delay: reducedMotion ? 0 : 0.25,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block"
                >
                  {IDENTITY.firstName}
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={reducedMotion ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.72,
                    delay: reducedMotion ? 0 : 0.36,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block bg-gradient-to-r from-slate-50 via-sky-200 to-cyan-300 bg-clip-text text-transparent"
                >
                  {IDENTITY.lastName}
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.6,
                delay: reducedMotion ? 0 : 0.5,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 font-display text-xl font-medium tracking-tight text-slate-200 sm:text-2xl lg:text-[1.65rem]"
            >
              {HERO_COPY.supportingHeadline}{' '}
              <span className="text-cyan-300/95">{HERO_COPY.supportingSubheadline}</span>
            </motion.p>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.6,
                delay: reducedMotion ? 0 : 0.58,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-4 max-w-2xl text-base leading-relaxed text-slate-300/90 sm:text-lg"
            >
              {HERO_COPY.description}
            </motion.p>

            {/* Primary & Secondary CTAs */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.6,
                delay: reducedMotion ? 0 : 0.68,
              }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticWrapper>
                <button
                  type="button"
                  onMouseEnter={() => !reducedMotion && setWarpBoost(true)}
                  onMouseLeave={() => setWarpBoost(false)}
                  onClick={(e) => navigateTo('projects', e.currentTarget)}
                  className="group inline-flex items-center gap-3 rounded-xl border border-cyan-300/50 bg-cyan-400 px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.18em] text-[#030508] uppercase shadow-[0_0_32px_-8px_rgba(34,211,238,0.75)] transition-all hover:bg-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-300"
                >
                  <span>{HERO_COPY.primaryCta}</span>
                  <Compass className="h-4 w-4 transition-transform duration-300 group-hover:rotate-45" />
                </button>
              </MagneticWrapper>

              <MagneticWrapper>
                <a
                  href={IDENTITY.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-slate-700/80 bg-[#070b14]/85 px-6 py-3.5 font-mono text-xs font-medium tracking-[0.18em] text-slate-100 uppercase backdrop-blur-md transition-colors hover:border-cyan-400/50 hover:text-cyan-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan-400"
                >
                  <GitHubIcon className="h-4 w-4 text-cyan-300" />
                  <span>{HERO_COPY.secondaryCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" />
                </a>
              </MagneticWrapper>
            </motion.div>
          </div>

          {/* Right Technical Status Card */}
          <motion.aside
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.65,
              delay: reducedMotion ? 0 : 0.72,
            }}
            className="lg:col-span-4"
          >
            <div className="lab-panel rounded-2xl p-5 backdrop-blur-md">
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-3 font-mono text-[11px] tracking-[0.18em] text-slate-400 uppercase">
                <span>SYS.NODE // 01</span>
                <span className="text-cyan-300">ACTIVE FOCUS</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-200">
                {HERO_COPY.statusLine}
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-800/80 pt-4 font-mono text-xs">
                <div>
                  <dt className="text-[10px] tracking-[0.16em] text-slate-500 uppercase">
                    Discipline
                  </dt>
                  <dd className="mt-1 text-slate-200">AI / Python / Agents</dd>
                </div>
                <div>
                  <dt className="text-[10px] tracking-[0.16em] text-slate-500 uppercase">
                    Education
                  </dt>
                  <dd className="mt-1 text-slate-200">
                    CSE (DS) · CGPA {IDENTITY.education.cgpa}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                {['SENTINEL V4', 'PRINT STUDIO', 'TRINETRA'].map((proj, idx) => (
                  <button
                    key={proj}
                    type="button"
                    onClick={(e) => navigateTo('projects', e.currentTarget)}
                    className="rounded-lg border border-slate-800 bg-slate-900/70 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-slate-300 transition-colors hover:border-cyan-400/45 hover:text-cyan-200"
                  >
                    0{idx + 1} · {proj}
                  </button>
                ))}
              </div>
            </div>
          </motion.aside>
        </div>
      </div>

      {/* Bottom Scroll Invitation */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : 0.85 }}
        className="relative z-10 mx-auto mt-10 flex w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <button
          type="button"
          onClick={(e) => navigateTo('about', e.currentTarget)}
          className="group inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-slate-400 uppercase transition-colors hover:text-cyan-300"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-700/80 bg-[#070b14]/80 transition-colors group-hover:border-cyan-400/50">
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </span>
          <span>SCROLL OR SELECT A NODE TO ROUTE</span>
        </button>

        <div className="hidden font-mono text-[11px] tracking-[0.18em] text-slate-500 sm:block">
          SCROLL-LINKED · WEBGL HYPERSPACE
        </div>
      </motion.div>
    </section>
  );
}
