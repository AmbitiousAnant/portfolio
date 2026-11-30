'use client';

import { motion } from 'framer-motion';
import { Award, BadgeCheck, Trophy } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '@/data/portfolio';
import { useReducedMotionPreference } from '@/hooks/useViewportAndMotion';
import { usePortfolioNavigation } from '@/components/navigation/NavigationContext';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { cn } from '@/lib/utils';

export function AchievementsSection() {
  const { pulsingSection } = usePortfolioNavigation();
  const reducedMotion = useReducedMotionPreference();

  return (
    <section
      id="achievements"
      className={cn(
        'relative border-t border-slate-800/70 bg-[#04070e] py-24 sm:py-32',
        pulsingSection === 'achievements' && 'section-route-pulse'
      )}
    >
      <div className="bg-lab-grid pointer-events-none absolute inset-0 opacity-30" />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="05"
          eyebrow="VERIFIED MILESTONES"
          title="ACHIEVEMENTS & CERTIFICATIONS"
          description="Competition placements, competitive programming ratings, algorithmic problem-solving volume, and completed technical credentials."
        />

        {/* Achievements Grid */}
        <div className="mt-12">
          <div className="mb-5 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-cyan-300 uppercase">
            <Trophy className="h-4 w-4" />
            <span>COMPETITIVE & HACKATHON ACHIEVEMENTS</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {ACHIEVEMENTS.map((item, idx) => (
              <motion.div
                key={item.id}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.45,
                  delay: reducedMotion ? 0 : idx * 0.05,
                }}
                className={cn(
                  'lab-panel lab-panel-interactive rounded-2xl p-5',
                  idx === 6 && 'sm:col-span-2 lg:col-span-1'
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[10px] tracking-[0.16em] text-slate-400 uppercase">
                    {item.category}
                  </span>
                  <span className="rounded-md border border-cyan-400/30 bg-cyan-400/10 px-2 py-0.5 font-mono text-[11px] text-cyan-200">
                    {item.metric}
                  </span>
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-slate-50">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications Grid */}
        <div className="mt-14">
          <div className="mb-5 flex items-center gap-2 font-mono text-xs tracking-[0.2em] text-violet-300 uppercase">
            <Award className="h-4 w-4" />
            <span>COURSEWORK & CERTIFICATIONS</span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {CERTIFICATIONS.map((cert, idx) => (
              <motion.div
                key={cert.id}
                initial={reducedMotion ? false : { opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.45,
                  delay: reducedMotion ? 0 : idx * 0.06,
                }}
                className="lab-panel flex items-start justify-between gap-4 rounded-2xl p-5"
              >
                <div className="flex items-start gap-3.5">
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-400/30 bg-violet-400/10 text-violet-300">
                    <BadgeCheck className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] tracking-[0.14em] text-slate-400 uppercase">
                      {cert.issuer}
                    </div>
                    <h3 className="mt-1 font-display text-base font-semibold text-slate-100 sm:text-lg">
                      {cert.title}
                    </h3>
                  </div>
                </div>

                <span className="shrink-0 rounded-lg border border-slate-700/80 bg-slate-900/80 px-2.5 py-1 font-mono text-xs text-slate-200">
                  {cert.credentialDetail}
                </span>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
