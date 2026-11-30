'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
} from 'lucide-react';
import { CONTACT_COPY, IDENTITY, NAV_ITEMS } from '@/data/portfolio';
import { useReducedMotionPreference } from '@/hooks/useViewportAndMotion';
import { usePortfolioNavigation } from '@/components/navigation/NavigationContext';
import { GitHubIcon, LinkedInIcon } from '@/components/shared/BrandIcons';
import { MagneticWrapper } from '@/components/shared/MagneticButton';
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
        'relative overflow-hidden border-t border-white/8 bg-[#04050a] pt-24 pb-12 sm:pt-32',
        pulsingSection === 'contact' && 'section-route-pulse'
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 25%, rgba(125, 211, 252, 0.1) 0%, rgba(139, 92, 246, 0.08) 38%, transparent 70%)',
        }}
      />
      <div className="bg-lab-grid pointer-events-none absolute inset-0 opacity-25" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="lab-panel overflow-hidden rounded-3xl p-8 sm:p-12 lg:p-14"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 font-mono text-xs tracking-[0.22em] text-sky-300 uppercase">
                <span className="inline-flex h-5 items-center rounded border border-sky-300/30 bg-sky-300/10 px-2 text-[11px]">
                  06
                </span>
                <span>DIRECT CONNECTION</span>
              </div>

              <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.06]">
                {CONTACT_COPY.heading}
              </h2>

              <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#b2bdd1] sm:text-lg">
                {CONTACT_COPY.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3 font-mono text-xs text-[#8e9ab2]">
                <span className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-[#05070e] px-3.5 py-2 text-slate-200">
                  <MapPin className="h-3.5 w-3.5 text-sky-300" />
                  {IDENTITY.location}
                </span>
                <span className="rounded-xl border border-white/10 bg-[#05070e] px-3.5 py-2 text-slate-200">
                  {IDENTITY.education.institution} · {IDENTITY.education.period}
                </span>
              </div>
            </div>

            <div className="space-y-4 lg:col-span-5">
              <div className="rounded-2xl border border-white/10 bg-[#05070e]/95 p-6">
                <div className="font-mono text-[11px] tracking-[0.18em] text-[#8e9ab2] uppercase">
                  PRIMARY EMAIL
                </div>
                <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={`mailto:${IDENTITY.email}`}
                    className="font-mono text-sm font-medium break-all text-sky-300 transition-colors hover:text-sky-200 sm:text-base"
                  >
                    {IDENTITY.email}
                  </a>
                </div>

                <div className="mt-5 flex flex-wrap gap-3">
                  <MagneticWrapper>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-4 py-2.5 font-mono text-xs font-medium tracking-[0.14em] text-white uppercase transition-colors hover:border-sky-300/45 hover:bg-white/[0.1]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-emerald-300" />
                          <span className="text-emerald-200">Email Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 text-sky-300" />
                          <span>Copy Email</span>
                        </>
                      )}
                    </button>
                  </MagneticWrapper>

                  <MagneticWrapper>
                    <a
                      href={`mailto:${IDENTITY.email}`}
                      className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 font-mono text-xs font-semibold tracking-[0.14em] text-[#04050a] uppercase transition-colors hover:bg-sky-100"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Send Email</span>
                    </a>
                  </MagneticWrapper>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={IDENTITY.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lab-panel lab-panel-interactive flex items-center justify-between rounded-2xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <GitHubIcon className="h-5 w-5 text-sky-300" />
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.16em] text-[#8e9ab2] uppercase">
                        GitHub
                      </div>
                      <div className="font-mono text-xs text-white">
                        @AmbitiousAnant
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#8e9ab2]" />
                </a>

                <a
                  href={IDENTITY.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="lab-panel lab-panel-interactive flex items-center justify-between rounded-2xl p-4"
                >
                  <div className="flex items-center gap-3">
                    <LinkedInIcon className="h-5 w-5 text-violet-300" />
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.16em] text-[#8e9ab2] uppercase">
                        LinkedIn
                      </div>
                      <div className="font-mono text-xs text-white">
                        anant-thakkur
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#8e9ab2]" />
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Footer */}
        <footer className="mt-14 flex flex-col items-start justify-between gap-6 border-t border-white/8 pt-8 sm:flex-row sm:items-center">
          <div>
            <p className="font-display text-sm font-medium text-white">
              {CONTACT_COPY.footerCredit}
            </p>
            <p className="mt-1 font-mono text-[11px] tracking-[0.14em] text-[#727e96]">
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
                  className="font-mono text-[11px] tracking-[0.14em] text-[#8e9ab2] transition-colors hover:text-sky-300"
                >
                  {item.label}
                </a>
              ))}
            </div>

            <button
              type="button"
              onClick={(e) => navigateTo('home', e.currentTarget)}
              className="inline-flex items-center gap-2 rounded-xl border border-white/12 bg-white/[0.04] px-3.5 py-2 font-mono text-[11px] tracking-[0.16em] text-slate-100 uppercase transition-colors hover:border-sky-300/45 hover:text-white"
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
