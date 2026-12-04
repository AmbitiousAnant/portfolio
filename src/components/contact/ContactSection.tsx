'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
} from 'lucide-react';
import { CONTACT_COPY, IDENTITY, NAV_ITEMS } from '@/data/portfolio';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion';
import { useReducedMotionPreference } from '@/hooks/useViewportAndMotion';
import { usePortfolioNavigation } from '@/components/navigation/NavigationContext';
import { GitHubIcon, LinkedInIcon } from '@/components/shared/BrandIcons';
import { MagneticWrapper } from '@/components/shared/MagneticButton';
import { SpotlightCard } from '@/components/shared/SpotlightCard';
import { cn } from '@/lib/utils';

export function ContactSection() {
  const { pulsingSection, navigateTo } = usePortfolioNavigation();
  const reducedMotion = useReducedMotionPreference();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(IDENTITY.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = IDENTITY.email;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    }
  };

  return (
    <section
      id="contact"
      className={cn(
        'relative overflow-hidden pt-24 pb-12 sm:pt-32',
        pulsingSection === 'contact' && 'section-route-pulse'
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: MOTION_DURATION.section, ease: MOTION_EASE }}
          className="lab-panel overflow-hidden rounded-3xl p-8 sm:p-12 lg:p-14"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.22em] text-[#65E7F5] uppercase">
                <span className="inline-flex h-5 items-center rounded border border-[#65E7F5]/30 bg-[#65E7F5]/10 px-2 text-[11px]">
                  07
                </span>
                <span className="text-[#91BFFF]">DIRECT CONNECTION</span>
              </div>

              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-[#F5F7FF] sm:text-5xl lg:leading-[1.06]">
                {CONTACT_COPY.heading}
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#A8B1C5] sm:text-lg">
                {CONTACT_COPY.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 font-mono text-xs text-[#A8B1C5]">
                <span className="inline-flex items-center gap-2 rounded-xl border border-white/[0.09] bg-[#070912]/75 px-3.5 py-2 text-[#F5F7FF]">
                  <MapPin className="h-3.5 w-3.5 text-[#65E7F5]" />
                  {IDENTITY.location}
                </span>
                <span className="rounded-xl border border-white/[0.09] bg-[#070912]/75 px-3.5 py-2 text-[#A8B1C5]">
                  {IDENTITY.education.institution} · {IDENTITY.education.period}
                </span>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-white/[0.09] bg-[#070912]/85 p-6">
                <div className="font-mono text-[11px] tracking-[0.18em] text-[#727E95] uppercase">
                  PRIMARY EMAIL
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${IDENTITY.email}`}
                    className="font-mono text-sm font-medium break-all text-[#65E7F5] transition-colors hover:text-[#91BFFF] sm:text-base"
                  >
                    {IDENTITY.email}
                  </a>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <MagneticWrapper>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#10182A]/85 px-4 py-2.5 font-mono text-xs font-medium tracking-[0.14em] text-[#F5F7FF] uppercase transition-colors duration-200 hover:border-[#65E7F5]/45"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-300" />
                          <span className="text-emerald-200">Email Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-[#65E7F5]" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </MagneticWrapper>

                  <MagneticWrapper>
                    <a
                      href={`mailto:${IDENTITY.email}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#F5F7FF] px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#070912] uppercase transition-colors duration-200 hover:bg-[#E0ECFF]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Send Email</span>
                    </a>
                  </MagneticWrapper>

                  <MagneticWrapper>
                    <a
                      href={IDENTITY.resumeUrl}
                      download={IDENTITY.resumeFileName}
                      className="inline-flex items-center gap-2 rounded-xl border border-[#65E7F5]/35 bg-[#65E7F5]/10 px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#65E7F5] uppercase transition-colors duration-200 hover:border-[#65E7F5]/65 hover:bg-[#65E7F5]/18"
                    >
                      <Download className="h-4 w-4" />
                      <span>DOWNLOAD RESUME</span>
                    </a>
                  </MagneticWrapper>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={IDENTITY.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <SpotlightCard className="flex items-center justify-between rounded-2xl p-4">
                    <div className="relative z-10 flex items-center gap-3">
                      <GitHubIcon className="h-5 w-5 text-[#65E7F5]" />
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.16em] text-[#727E95] uppercase">
                          GitHub
                        </div>
                        <div className="font-mono text-xs text-[#F5F7FF]">
                          @AmbitiousAnant
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="relative z-10 h-4 w-4 text-[#727E95]" />
                  </SpotlightCard>
                </a>

                <a
                  href={IDENTITY.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block"
                >
                  <SpotlightCard className="flex items-center justify-between rounded-2xl p-4">
                    <div className="relative z-10 flex items-center gap-3">
                      <LinkedInIcon className="h-5 w-5 text-[#B9A8FF]" />
                      <div>
                        <div className="font-mono text-[10px] tracking-[0.16em] text-[#727E95] uppercase">
                          LinkedIn
                        </div>
                        <div className="font-mono text-xs text-[#F5F7FF]">
                          anant-thakkur
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight className="relative z-10 h-4 w-4 text-[#727E95]" />
                  </SpotlightCard>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        <footer className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/[0.08] pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-sm font-medium text-[#F5F7FF]">
              {CONTACT_COPY.footerCredit}
            </p>
            <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-[#727E95]">
              {IDENTITY.headline} · {IDENTITY.location}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <div className="hidden items-center gap-3 md:flex">
              {NAV_ITEMS.slice(1, 6).map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(item.id, e.currentTarget);
                  }}
                  className="font-mono text-[11px] tracking-[0.14em] text-[#A8B1C5] transition-colors hover:text-[#65E7F5]"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={(e) => navigateTo('home', e.currentTarget)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#0B1020] px-3.5 py-2 font-mono text-[11px] tracking-[0.16em] text-[#F5F7FF] uppercase transition-colors hover:border-[#65E7F5]/45"
            >
              <span>Back to Top</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </footer>
      </div>
    </section>
  );
}
