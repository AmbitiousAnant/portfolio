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
    const warpTimer = window.setTimeout(() => setWarpBoost(false), 680);
    const completeTimer = window.setTimeout(() => {
      setIntroFinished(true);
      window.sessionStorage.setItem('at-portfolio-intro', '1');
    }, 860);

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

      {/* Fast Non-Blocking Reveal Veil */}
      {!introComplete ? (
        <motion.div
          initial={{ opacity: 0.78 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="pointer-events-none fixed inset-0 z-30 bg-[#04050a]"
        />
      ) : null}

      {!introComplete ? (
        <div className="fixed right-6 bottom-6 z-40">
          <button
            type="button"
            onClick={handleSkipIntro}
            className="rounded-full border border-white/20 bg-[#080a12]/90 px-4 py-1.5 font-mono text-[11px] tracking-[0.2em] text-slate-200 backdrop-blur-md transition-colors hover:border-sky-300/60 hover:text-white"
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
          transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.1 }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4"
        >
          <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.22em] text-sky-300 uppercase">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-sky-300 opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-sky-300" />
            </span>
            <span>{HERO_COPY.label}</span>
          </div>

          <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] tracking-[0.16em] text-[#8e9ab2]">
            <span>{IDENTITY.coordinates}</span>
            <span className="hidden text-white/20 sm:inline">|</span>
            <span>{IDENTITY.location.toUpperCase()}</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          {/* Left Primary Identity & Typography */}
          <div className="lg:col-span-8">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.15 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-[#cbd5e1] backdrop-blur-md"
            >
              <Terminal className="h-3.5 w-3.5 text-sky-300" />
              <span>{HERO_COPY.availabilityBadge}</span>
            </motion.div>

            {/* Masked Display Heading */}
            <h1 className="font-display text-5xl font-bold tracking-[-0.04em] text-white sm:text-7xl lg:text-[6.2rem] lg:leading-[0.93]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={reducedMotion ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.68,
                    delay: reducedMotion ? 0 : 0.18,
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
                    duration: reducedMotion ? 0 : 0.68,
                    delay: reducedMotion ? 0 : 0.28,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="block bg-gradient-to-r from-white via-sky-200 to-violet-300 bg-clip-text text-transparent"
                >
                  {IDENTITY.lastName}
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.55,
                delay: reducedMotion ? 0 : 0.4,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 font-display text-xl font-medium tracking-tight text-slate-100 sm:text-2xl lg:text-[1.65rem]"
            >
              {HERO_COPY.supportingHeadline}{' '}
              <span className="text-sky-300">{HERO_COPY.supportingSubheadline}</span>
            </motion.p>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.55,
                delay: reducedMotion ? 0 : 0.48,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-4 max-w-2xl text-base leading-relaxed text-[#b2bdd1] sm:text-lg"
            >
              {HERO_COPY.description}
            </motion.p>

            {/* Primary Starlight White CTA & Specular Glass Secondary CTA */}
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.55,
                delay: reducedMotion ? 0 : 0.56,
              }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticWrapper>
                <button
                  type="button"
                  onMouseEnter={() => !reducedMotion && setWarpBoost(true)}
                  onMouseLeave={() => setWarpBoost(false)}
                  onClick={(e) => navigateTo('projects', e.currentTarget)}
                  className="group inline-flex items-center gap-3 rounded-xl bg-white px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.18em] text-[#04050a] uppercase shadow-[0_0_34px_-8px_rgba(125,211,252,0.55)] transition-all hover:bg-sky-100 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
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
                  className="inline-flex items-center gap-2.5 rounded-xl border border-white/15 bg-white/[0.05] px-6 py-3.5 font-mono text-xs font-medium tracking-[0.18em] text-white uppercase backdrop-blur-md transition-colors hover:border-sky-300/50 hover:bg-white/[0.09] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sky-300"
                >
                  <GitHubIcon className="h-4 w-4 text-sky-300" />
                  <span>{HERO_COPY.secondaryCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#8e9ab2]" />
                </a>
              </MagneticWrapper>
            </motion.div>
          </div>

          {/* Right Technical Status Card */}
          <motion.aside
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.6,
              delay: reducedMotion ? 0 : 0.6,
            }}
            className="lg:col-span-4"
          >
            <div className="lab-panel rounded-2xl p-5">
              <div className="flex items-center justify-between border-b border-white/8 pb-3 font-mono text-[11px] tracking-[0.18em] text-[#8e9ab2] uppercase">
                <span>SYS.NODE // 01</span>
                <span className="text-sky-300">ACTIVE FOCUS</span>
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-200">
                {HERO_COPY.statusLine}
              </p>

              <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-white/8 pt-4 font-mono text-xs">
                <div>
                  <dt className="text-[10px] tracking-[0.16em] text-[#727e96] uppercase">
                    Discipline
                  </dt>
                  <dd className="mt-1 text-slate-100">AI / Python / Agents</dd>
                </div>
                <div>
                  <dt className="text-[10px] tracking-[0.16em] text-[#727e96] uppercase">
                    Education
                  </dt>
                  <dd className="mt-1 text-slate-100">
                    CSE (DS) · CGPA {IDENTITY.education.cgpa}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex flex-wrap gap-2 border-t border-white/8 pt-4">
                {['SENTINEL V4', 'PRINT STUDIO', 'TRINETRA'].map((proj, idx) => (
                  <button
                    key={proj}
                    type="button"
                    onClick={(e) => navigateTo('projects', e.currentTarget)}
                    className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-slate-200 transition-colors hover:border-sky-300/45 hover:bg-sky-300/10"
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
        transition={{ duration: reducedMotion ? 0 : 0.6, delay: reducedMotion ? 0 : 0.72 }}
        className="relative z-10 mx-auto mt-10 flex w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <button
          type="button"
          onClick={(e) => navigateTo('about', e.currentTarget)}
          className="group inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-[#9aa6be] uppercase transition-colors hover:text-white"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] transition-colors group-hover:border-sky-300/50">
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </span>
          <span>SCROLL FREELY OR SELECT A NODE TO ROUTE</span>
        </button>

        <div className="hidden font-mono text-[11px] tracking-[0.18em] text-[#727e96] sm:block">
          WEBGL HYPERSPACE · INTERACTIVE
        </div>
      </motion.div>
    </section>
  );
}
