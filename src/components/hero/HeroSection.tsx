'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Compass, Download, MapPin, Terminal } from 'lucide-react';
import { HERO_COPY, IDENTITY } from '@/data/portfolio';
import { MOTION_EASE } from '@/lib/motion';
import { useReducedMotionPreference } from '@/hooks/useViewportAndMotion';
import { HyperspaceBackdrop } from '@/components/hyperspace/HyperspaceBackdrop';
import { usePortfolioNavigation } from '@/components/navigation/NavigationContext';
import { GitHubIcon } from '@/components/shared/BrandIcons';
import { MagneticWrapper } from '@/components/shared/MagneticButton';
import { SpotlightCard } from '@/components/shared/SpotlightCard';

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
    const warpTimer = window.setTimeout(() => setWarpBoost(false), 620);
    const completeTimer = window.setTimeout(() => {
      setIntroFinished(true);
      window.sessionStorage.setItem('at-portfolio-intro', '1');
    }, 820);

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
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden pt-24 pb-12 sm:pt-28"
    >
      <HyperspaceBackdrop warpBoost={warpBoost} heroRef={heroRef} />

      {!introComplete ? (
        <motion.div
          initial={{ opacity: 0.78 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.7, ease: MOTION_EASE }}
          className="pointer-events-none fixed inset-0 z-30 bg-[#070912]"
        />
      ) : null}

      {!introComplete ? (
        <div className="fixed right-6 bottom-6 z-40">
          <button
            type="button"
            onClick={handleSkipIntro}
            className="rounded-full border border-white/15 bg-[#0b1020]/90 px-4 py-1.5 font-mono text-[11px] tracking-[0.2em] text-[#F5F7FF] backdrop-blur-md transition-colors hover:border-[#65E7F5]/60"
          >
            SKIP INTRO →
          </button>
        </div>
      ) : null}

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-4 sm:px-6 lg:px-8">
        {/* Top Metadata Bar (Location only — no geographic coordinates) */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: reducedMotion ? 0 : 0.5, delay: reducedMotion ? 0 : 0.1, ease: MOTION_EASE }}
          className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-4"
        >
          <div className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.22em] text-[#65E7F5] uppercase">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#65E7F5] opacity-55" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#65E7F5]" />
            </span>
            <span>{HERO_COPY.label}</span>
          </div>

          <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#A8B1C5] uppercase">
            <MapPin className="h-3.5 w-3.5 text-[#91BFFF]" />
            <span>{IDENTITY.location}</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 items-end gap-12 lg:grid-cols-12">
          {/* Left Primary Identity */}
          <div className="relative lg:col-span-8">
            {/* Subtle ambient halo behind main heading */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -left-10 h-64 w-96 rounded-full opacity-45 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(145, 191, 255, 0.18) 0%, rgba(136, 117, 255, 0.12) 48%, transparent 75%)',
              }}
            />

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: reducedMotion ? 0 : 0.45, delay: reducedMotion ? 0 : 0.14, ease: MOTION_EASE }}
              className="relative mb-5 inline-flex items-center gap-2 rounded-full border border-white/[0.11] bg-[#0B1020]/75 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] text-[#A8B1C5] backdrop-blur-md"
            >
              <Terminal className="h-3.5 w-3.5 text-[#65E7F5]" />
              <span>{HERO_COPY.availabilityBadge}</span>
            </motion.div>

            <h1 className="relative font-display text-5xl font-bold tracking-[-0.035em] text-[#F5F7FF] sm:text-7xl lg:text-[6.1rem] lg:leading-[0.94]">
              <span className="block overflow-hidden">
                <motion.span
                  initial={reducedMotion ? false : { y: '105%', opacity: 0 }}
                  animate={{ y: '0%', opacity: 1 }}
                  transition={{
                    duration: reducedMotion ? 0 : 0.65,
                    delay: reducedMotion ? 0 : 0.18,
                    ease: MOTION_EASE,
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
                    duration: reducedMotion ? 0 : 0.65,
                    delay: reducedMotion ? 0 : 0.28,
                    ease: MOTION_EASE,
                  }}
                  className="block bg-gradient-to-r from-[#F5F7FF] via-[#91BFFF] to-[#B9A8FF] bg-clip-text text-transparent"
                >
                  {IDENTITY.lastName}
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.5,
                delay: reducedMotion ? 0 : 0.38,
                ease: MOTION_EASE,
              }}
              className="mt-6 font-display text-xl font-medium tracking-tight text-[#F5F7FF] sm:text-2xl lg:text-[1.6rem]"
            >
              {HERO_COPY.supportingHeadline}{' '}
              <span className="text-[#91BFFF]">{HERO_COPY.supportingSubheadline}</span>
            </motion.p>

            <motion.p
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.5,
                delay: reducedMotion ? 0 : 0.45,
                ease: MOTION_EASE,
              }}
              className="mt-4 max-w-2xl text-base leading-relaxed text-[#A8B1C5] sm:text-lg"
            >
              {HERO_COPY.description}
            </motion.p>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: reducedMotion ? 0 : 0.5,
                delay: reducedMotion ? 0 : 0.52,
                ease: MOTION_EASE,
              }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <MagneticWrapper>
                <button
                  type="button"
                  onMouseEnter={() => !reducedMotion && setWarpBoost(true)}
                  onMouseLeave={() => setWarpBoost(false)}
                  onClick={(e) => navigateTo('projects', e.currentTarget)}
                  className="group inline-flex items-center gap-3 rounded-xl bg-[#F5F7FF] px-6 py-3.5 font-mono text-xs font-semibold tracking-[0.16em] text-[#070912] uppercase shadow-[0_0_32px_-8px_rgba(145,191,255,0.45)] transition-all duration-200 hover:bg-[#E0ECFF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#65E7F5]"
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
                  className="inline-flex items-center gap-2.5 rounded-xl border border-white/[0.12] bg-[#0B1020]/75 px-5 py-3.5 font-mono text-xs font-medium tracking-[0.16em] text-[#F5F7FF] uppercase backdrop-blur-md transition-colors duration-200 hover:border-[#65E7F5]/45 hover:bg-[#10182A]/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#65E7F5]"
                >
                  <GitHubIcon className="h-4 w-4 text-[#65E7F5]" />
                  <span>{HERO_COPY.secondaryCta}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#727E95]" />
                </a>
              </MagneticWrapper>

              <MagneticWrapper>
                <a
                  href={IDENTITY.resumeUrl}
                  download={IDENTITY.resumeFileName}
                  className="inline-flex items-center gap-2.5 rounded-xl border border-[#65E7F5]/35 bg-[#65E7F5]/10 px-5 py-3.5 font-mono text-xs font-semibold tracking-[0.16em] text-[#65E7F5] uppercase backdrop-blur-md transition-colors duration-200 hover:border-[#65E7F5]/65 hover:bg-[#65E7F5]/18 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#65E7F5]"
                >
                  <Download className="h-4 w-4" />
                  <span>DOWNLOAD RESUME</span>
                </a>
              </MagneticWrapper>
            </motion.div>
          </div>

          {/* Right Technical Status Card */}
          <motion.aside
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reducedMotion ? 0 : 0.55,
              delay: reducedMotion ? 0 : 0.56,
              ease: MOTION_EASE,
            }}
            className="lg:col-span-4"
          >
            <SpotlightCard className="rounded-2xl p-5">
              <div className="relative z-10">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-3 font-mono text-[11px] tracking-[0.18em] text-[#727E95] uppercase">
                  <span>ACTIVE FOCUS</span>
                  <span className="text-[#65E7F5]">NEURAL SPACE</span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-[#F5F7FF]/90">
                  {HERO_COPY.statusLine}
                </p>

                <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-white/[0.08] pt-4 font-mono text-xs">
                  <div>
                    <dt className="text-[10px] tracking-[0.16em] text-[#727E95] uppercase">
                      Discipline
                    </dt>
                    <dd className="mt-1 text-[#F5F7FF]">AI / Python / Agents</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] tracking-[0.16em] text-[#727E95] uppercase">
                      Education
                    </dt>
                    <dd className="mt-1 text-[#F5F7FF]">
                      CSE (DS) · {IDENTITY.education.cgpa}
                    </dd>
                  </div>
                </dl>

                <div className="mt-4 flex flex-wrap gap-2 border-t border-white/[0.08] pt-4">
                  {['SENTINEL V4', 'PRINT STUDIO', 'TRINETRA'].map((proj, idx) => (
                    <button
                      key={proj}
                      type="button"
                      onClick={(e) => navigateTo('projects', e.currentTarget)}
                      className="rounded-lg border border-white/[0.09] bg-[#070912]/70 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-[#A8B1C5] transition-colors duration-200 hover:border-[#65E7F5]/45 hover:text-[#F5F7FF]"
                    >
                      0{idx + 1} · {proj}
                    </button>
                  ))}
                </div>
              </div>
            </SpotlightCard>
          </motion.aside>
        </div>
      </div>

      {/* Bottom Scroll Invitation */}
      <motion.div
        initial={reducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: reducedMotion ? 0 : 0.55, delay: reducedMotion ? 0 : 0.66 }}
        className="relative z-10 mx-auto mt-10 flex w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        <button
          type="button"
          onClick={(e) => navigateTo('about', e.currentTarget)}
          className="group inline-flex items-center gap-3 font-mono text-[11px] tracking-[0.2em] text-[#A8B1C5] uppercase transition-colors hover:text-[#F5F7FF]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] bg-[#0B1020]/75 transition-colors group-hover:border-[#65E7F5]/50">
            <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
          </span>
          <span>SCROLL OR SELECT A NODE TO ROUTE</span>
        </button>

        <div className="hidden font-mono text-[11px] tracking-[0.18em] text-[#727E95] sm:block">
          AI SYSTEMS · BACKEND · AGENTIC AI
        </div>
      </motion.div>
    </section>
  );
}
