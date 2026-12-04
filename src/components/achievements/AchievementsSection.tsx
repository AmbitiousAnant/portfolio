'use client';

import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  Calendar,
  Flag,
  Trophy,
} from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '@/data/portfolio';
import type { CredentialCategory } from '@/types/portfolio';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion';
import { useReducedMotionPreference } from '@/hooks/useViewportAndMotion';
import { usePortfolioNavigation } from '@/components/navigation/NavigationContext';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { cn } from '@/lib/utils';

const CREDENTIAL_GROUPS: ReadonlyArray<{
  category: CredentialCategory;
  accentClass: string;
  iconBgClass: string;
}> = [
  {
    category: 'Professional Certifications',
    accentClass: 'text-[#65E7F5]',
    iconBgClass: 'border-[#65E7F5]/30 bg-[#65E7F5]/10 text-[#65E7F5]',
  },
  {
    category: 'Technical Courses',
    accentClass: 'text-[#91BFFF]',
    iconBgClass: 'border-[#91BFFF]/30 bg-[#91BFFF]/10 text-[#91BFFF]',
  },
  {
    category: 'Workshops & Seminars',
    accentClass: 'text-[#B9A8FF]',
    iconBgClass: 'border-[#8875FF]/35 bg-[#8875FF]/12 text-[#B9A8FF]',
  },
];

export function AchievementsSection() {
  const { pulsingSection } = usePortfolioNavigation();
  const reducedMotion = useReducedMotionPreference();

  const awardsAndRankings = ACHIEVEMENTS.filter(
    (item) => item.kind === 'award' || item.kind === 'ranking'
  );
  const participationItems = ACHIEVEMENTS.filter(
    (item) => item.kind === 'participation'
  );

  return (
    <section
      id="achievements"
      className={cn(
        'relative py-24 sm:py-32',
        pulsingSection === 'achievements' && 'section-route-pulse'
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="06"
          eyebrow="COMPETITIVE STANDING & CREDENTIALS"
          title="ACHIEVEMENTS & CREDENTIALS"
          description="Awards, competitive programming metrics, competition participation, and documented courses & seminars with transparent record provenance."
        />

        {/* Awards & Rankings */}
        <div className="mt-12">
          <div className="mb-5 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#91BFFF] uppercase">
            <Trophy className="h-4 w-4 text-[#65E7F5]" />
            <span>AWARDS &amp; COMPETITIVE RANKINGS</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {awardsAndRankings.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: MOTION_DURATION.component,
                  delay: reducedMotion ? 0 : idx * 0.04,
                  ease: MOTION_EASE,
                }}
                className="lab-panel lab-panel-interactive flex flex-col justify-between rounded-2xl p-5"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[10px] tracking-[0.16em] text-[#727E95] uppercase">
                      {item.category}
                    </span>
                    <span className="rounded-md border border-[#91BFFF]/30 bg-[#91BFFF]/10 px-2 py-0.5 font-mono text-[11px] text-[#91BFFF]">
                      {item.metric}
                    </span>
                  </div>
                  <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-[#F5F7FF]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#A8B1C5]">
                    {item.detail}
                  </p>
                </div>

                {item.sourceNote ? (
                  <div className="mt-3.5 border-t border-white/[0.07] pt-2.5 font-mono text-[10px] leading-relaxed text-[#727E95]">
                    {item.sourceNote}
                  </div>
                ) : null}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Hackathon Participation */}
        {participationItems.length > 0 ? (
          <div className="mt-10">
            <div className="mb-4 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#65E7F5] uppercase">
              <Flag className="h-4 w-4" />
              <span>HACKATHON PARTICIPATION</span>
            </div>

            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {participationItems.map((item, idx) => (
                <motion.div
                  key={item.id}
                  initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{
                    duration: MOTION_DURATION.component,
                    delay: reducedMotion ? 0 : idx * 0.04,
                    ease: MOTION_EASE,
                  }}
                  className="lab-panel flex items-start justify-between gap-4 rounded-2xl p-5"
                >
                  <div>
                    <div className="font-mono text-[10px] tracking-[0.16em] text-[#727E95] uppercase">
                      {item.category}
                    </div>
                    <h3 className="mt-1.5 font-display text-base font-semibold text-[#F5F7FF] sm:text-lg">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#A8B1C5]">
                      {item.detail}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-lg border border-[#65E7F5]/30 bg-[#65E7F5]/10 px-2.5 py-1 font-mono text-xs text-[#65E7F5]">
                    {item.metric}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Certifications, Courses & Training */}
        <div className="mt-14">
          <div className="mb-2 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-[#B9A8FF] uppercase">
            <Award className="h-4 w-4" />
            <span>CERTIFICATIONS, COURSES &amp; TRAINING</span>
          </div>
          <p className="mb-6 text-xs text-[#727E95] sm:text-sm">
            Entries listed from approved resume records and exported LinkedIn profile data. Verification links appear only where external issuer URLs exist.
          </p>

          <div className="space-y-8">
            {CREDENTIAL_GROUPS.map((group) => {
              const items = CERTIFICATIONS.filter(
                (c) => c.category === group.category
              );
              if (items.length === 0) return null;

              const IconComponent =
                group.category === 'Professional Certifications'
                  ? BadgeCheck
                  : group.category === 'Technical Courses'
                    ? BookOpen
                    : Calendar;

              return (
                <div key={group.category}>
                  <div
                    className={cn(
                      'mb-3.5 font-mono text-[11px] tracking-[0.18em] uppercase',
                      group.accentClass
                    )}
                  >
                    {group.category} ({items.length})
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    {items.map((cert, idx) => (
                      <motion.div
                        key={cert.id}
                        initial={reducedMotion ? false : { opacity: 0, y: 12 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{
                          duration: MOTION_DURATION.component,
                          delay: reducedMotion ? 0 : idx * 0.04,
                          ease: MOTION_EASE,
                        }}
                        className="lab-panel flex flex-col justify-between gap-4 rounded-2xl p-5"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3.5">
                            <div
                              className={cn(
                                'mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border',
                                group.iconBgClass
                              )}
                            >
                              <IconComponent className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="font-mono text-[11px] tracking-[0.12em] text-[#727E95]">
                                {cert.issuer}
                              </div>
                              <h3 className="mt-1 font-display text-base font-semibold leading-snug text-[#F5F7FF] sm:text-lg">
                                {cert.title}
                              </h3>
                            </div>
                          </div>

                          <span className="shrink-0 rounded-lg border border-white/[0.1] bg-[#070912]/70 px-2.5 py-1 font-mono text-[11px] text-[#F5F7FF]">
                            {cert.credentialDetail}
                          </span>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/[0.07] pt-3">
                          <span className="font-mono text-[10px] tracking-[0.14em] text-[#727E95] uppercase">
                            {cert.sourceLabel}
                          </span>

                          {cert.credentialUrl ? (
                            <a
                              href={cert.credentialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[11px] tracking-[0.12em] text-[#65E7F5] uppercase hover:underline"
                            >
                              <span>View Credential</span>
                              <ArrowUpRight className="h-3 w-3" />
                            </a>
                          ) : null}
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
