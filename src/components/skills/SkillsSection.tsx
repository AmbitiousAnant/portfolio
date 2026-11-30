'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Network } from 'lucide-react';
import { SKILL_GROUPS } from '@/data/portfolio';
import { useReducedMotionPreference } from '@/hooks/useViewportAndMotion';
import { usePortfolioNavigation } from '@/components/navigation/NavigationContext';
import { SectionHeader } from '@/components/shared/SectionHeader';
import { cn } from '@/lib/utils';

function findSkillMeta(skillName: string) {
  for (const group of SKILL_GROUPS) {
    const found = group.skills.find((s) => s.name === skillName);
    if (found) return { groupTitle: group.title, skill: found };
  }
  return null;
}

const ACCENT_STYLES = {
  cyan: {
    badge: 'border-cyan-400/35 bg-cyan-400/10 text-cyan-200',
    glow: 'hover:border-cyan-400/50',
    activeChip: 'border-cyan-300 bg-cyan-400/20 text-cyan-100',
    dot: 'bg-cyan-400',
  },
  ice: {
    badge: 'border-sky-300/35 bg-sky-400/10 text-sky-200',
    glow: 'hover:border-sky-300/50',
    activeChip: 'border-sky-300 bg-sky-400/20 text-sky-100',
    dot: 'bg-sky-300',
  },
  violet: {
    badge: 'border-violet-400/35 bg-violet-400/10 text-violet-200',
    glow: 'hover:border-violet-400/50',
    activeChip: 'border-violet-300 bg-violet-400/20 text-violet-100',
    dot: 'bg-violet-400',
  },
} as const;

export function SkillsSection() {
  const { pulsingSection } = usePortfolioNavigation();
  const reducedMotion = useReducedMotionPreference();
  const [selectedSkill, setSelectedSkill] = useState<string>('Python');

  const activeSkillMeta = findSkillMeta(selectedSkill);
  const connectedSet = new Set(activeSkillMeta?.skill.connectsTo ?? []);

  return (
    <section
      id="skills"
      className={cn(
        'relative border-t border-slate-800/70 bg-[#030508] py-24 sm:py-32',
        pulsingSection === 'skills' && 'section-route-pulse'
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 40%, rgba(139, 92, 246, 0.06), transparent 45%), radial-gradient(circle at 80% 60%, rgba(34, 211, 238, 0.06), transparent 45%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="04"
            eyebrow="TECHNICAL CAPABILITY MATRIX"
            title="INTERACTIVE SKILL UNIVERSE"
            description="Select or hover any capability node to trace how programming foundations, backend data systems, generative AI, ML modeling, and frontend engineering connect across projects."
          />

          {/* Live Node Connection Inspector */}
          {activeSkillMeta ? (
            <div className="lab-panel w-full rounded-2xl p-4 lg:max-w-md">
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] text-cyan-300 uppercase">
                <span className="inline-flex items-center gap-1.5">
                  <Network className="h-3.5 w-3.5" />
                  NODE INSPECTOR
                </span>
                <span className="text-slate-400">{activeSkillMeta.groupTitle}</span>
              </div>
              <div className="mt-2 font-display text-lg font-semibold text-slate-50">
                {activeSkillMeta.skill.name}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-slate-300">
                <span className="text-slate-500">CONNECTED:</span>
                {activeSkillMeta.skill.connectsTo.map((c) => (
                  <span
                    key={c}
                    className="rounded border border-cyan-400/25 bg-cyan-400/10 px-2 py-0.5 text-cyan-200"
                  >
                    {c}
                  </span>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-slate-400">
                <span className="text-slate-500">APPLIED IN:</span>
                {activeSkillMeta.skill.usedIn.map((u) => (
                  <span key={u} className="text-slate-200">
                    {u}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {/* Connected Constellation Visual */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lab-panel mt-10 hidden overflow-hidden rounded-2xl p-5 md:block"
        >
          <svg
            viewBox="0 0 960 150"
            className="w-full"
            role="img"
            aria-label="Connected technical skill cluster diagram"
          >
            <defs>
              <linearGradient id="skillConstellationGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#93c5fd" />
                <stop offset="50%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#8b5cf6" />
              </linearGradient>
            </defs>

            {/* Cross-cluster backbone */}
            <path
              d="M 96 76 C 210 28, 290 124, 384 76 C 470 30, 560 120, 672 76 C 750 40, 810 105, 864 76"
              fill="none"
              stroke="url(#skillConstellationGrad)"
              strokeOpacity="0.45"
              strokeWidth="2"
              strokeDasharray="6 6"
            />

            {SKILL_GROUPS.map((group, idx) => {
              const cx = 96 + idx * 192;
              const isGroupActive = group.skills.some(
                (s) => s.name === selectedSkill || connectedSet.has(s.name)
              );
              return (
                <g key={group.id}>
                  <circle
                    cx={cx}
                    cy={76}
                    r={isGroupActive ? 26 : 20}
                    fill={isGroupActive ? 'rgba(34, 211, 238, 0.14)' : '#070b14'}
                    stroke={isGroupActive ? '#22d3ee' : 'rgba(148,163,184,0.32)'}
                    strokeWidth={isGroupActive ? 2 : 1.2}
                  />
                  <text
                    x={cx}
                    y={80}
                    textAnchor="middle"
                    fill={isGroupActive ? '#67e8f9' : '#94a3b8'}
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="600"
                  >
                    0{idx + 1}
                  </text>
                  <text
                    x={cx}
                    y={128}
                    textAnchor="middle"
                    fill={isGroupActive ? '#f8fafc' : '#94a3b8'}
                    fontSize="11"
                    fontFamily="monospace"
                    letterSpacing="0.08em"
                  >
                    {group.title}
                  </text>
                </g>
              );
            })}
          </svg>
        </motion.div>

        {/* 5 Skill Group Modules */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, gIdx) => {
            const theme = ACCENT_STYLES[group.accent];
            return (
              <motion.div
                key={group.id}
                initial={reducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.5,
                  delay: reducedMotion ? 0 : gIdx * 0.06,
                }}
                className={cn(
                  'lab-panel rounded-2xl p-6 transition-colors',
                  theme.glow,
                  gIdx === 4 && 'md:col-span-2 lg:col-span-1'
                )}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={cn(
                      'rounded-md border px-2 py-0.5 font-mono text-[10px] tracking-[0.18em] uppercase',
                      theme.badge
                    )}
                  >
                    {group.code}
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {group.skills.length} MODULES
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-slate-100">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  {group.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-slate-800/80 pt-4">
                  {group.skills.map((skill) => {
                    const isSelected = skill.name === selectedSkill;
                    const isConnected = connectedSet.has(skill.name);
                    return (
                      <button
                        key={skill.name}
                        type="button"
                        onMouseEnter={() => setSelectedSkill(skill.name)}
                        onClick={() => setSelectedSkill(skill.name)}
                        className={cn(
                          'inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 font-mono text-xs transition-all',
                          isSelected
                            ? theme.activeChip
                            : isConnected
                              ? 'border-cyan-400/45 bg-cyan-400/10 text-cyan-100'
                              : 'border-slate-800 bg-[#060a14] text-slate-300 hover:border-slate-600 hover:text-white'
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            'h-1.5 w-1.5 rounded-full',
                            isSelected || isConnected ? theme.dot : 'bg-slate-600'
                          )}
                        />
                        <span>{skill.name}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
