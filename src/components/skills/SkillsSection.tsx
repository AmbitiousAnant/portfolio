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
    if (found) return { groupId: group.id, groupTitle: group.title, skill: found };
  }
  return null;
}

const ACCENT_STYLES = {
  cyan: {
    badge: 'border-cyan-300/35 bg-cyan-300/10 text-cyan-200',
    glow: 'hover:border-cyan-300/45',
    activeChip: 'border-cyan-300 bg-white text-[#04050a] font-semibold',
    dot: 'bg-cyan-300',
  },
  ice: {
    badge: 'border-sky-300/35 bg-sky-300/10 text-sky-200',
    glow: 'hover:border-sky-300/45',
    activeChip: 'border-sky-300 bg-white text-[#04050a] font-semibold',
    dot: 'bg-sky-300',
  },
  violet: {
    badge: 'border-violet-400/35 bg-violet-400/10 text-violet-200',
    glow: 'hover:border-violet-400/45',
    activeChip: 'border-violet-300 bg-white text-[#04050a] font-semibold',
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
        'relative border-t border-white/8 bg-[#04050a] py-24 sm:py-32',
        pulsingSection === 'skills' && 'section-route-pulse'
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 20% 40%, rgba(139, 92, 246, 0.07), transparent 45%), radial-gradient(circle at 80% 60%, rgba(125, 211, 252, 0.07), transparent 45%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="04"
            eyebrow="TECHNICAL CAPABILITY MATRIX"
            title="INTERACTIVE SKILL UNIVERSE"
            description="Select or hover any capability node to trace cross-layer architectural dependencies and see where each technology is applied."
          />

          {/* Live Node Connection Inspector */}
          {activeSkillMeta ? (
            <div className="lab-panel w-full rounded-2xl p-4 lg:max-w-md">
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] text-sky-300 uppercase">
                <span className="inline-flex items-center gap-1.5">
                  <Network className="h-3.5 w-3.5" />
                  NODE INSPECTOR
                </span>
                <span className="text-[#8e9ab2]">{activeSkillMeta.groupTitle}</span>
              </div>
              <div className="mt-2 font-display text-lg font-semibold text-white">
                {activeSkillMeta.skill.name}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-slate-200">
                <span className="text-[#727e96]">CONNECTED:</span>
                {activeSkillMeta.skill.connectsTo.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelectedSkill(c)}
                    className="rounded border border-sky-300/30 bg-sky-300/10 px-2 py-0.5 text-sky-200 transition-colors hover:bg-sky-300/20"
                  >
                    {c}
                  </button>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-[#8e9ab2]">
                <span className="text-[#727e96]">APPLIED IN:</span>
                {activeSkillMeta.skill.usedIn.map((u) => (
                  <span key={u} className="text-slate-100">
                    {u}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        {/* Interactive Connected Constellation */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lab-panel mt-10 hidden overflow-hidden rounded-2xl p-5 md:block"
        >
          <svg
            viewBox="0 0 960 175"
            className="w-full"
            role="img"
            aria-label="Connected technical skill cluster diagram"
          >
            <defs>
              <linearGradient id="skillConstellationGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#7dd3fc" />
                <stop offset="50%" stopColor="#22d3ee" />
                <stop offset="100%" stopColor="#a78bfa" />
              </linearGradient>
            </defs>

            {/* Cross-cluster arcs */}
            {SKILL_GROUPS.map((group, idx) => {
              const x1 = 96 + idx * 192;
              const activeIdx = SKILL_GROUPS.findIndex(
                (g) => g.id === activeSkillMeta?.groupId
              );
              const x2 = 96 + Math.max(0, activeIdx) * 192;
              const isConnectedGroup = group.skills.some(
                (s) => s.name === selectedSkill || connectedSet.has(s.name)
              );
              if (idx === activeIdx || !isConnectedGroup) return null;
              const midX = (x1 + x2) / 2;
              return (
                <path
                  key={`arc-${group.id}`}
                  d={`M ${x2} 84 Q ${midX} 16, ${x1} 84`}
                  fill="none"
                  stroke="url(#skillConstellationGrad)"
                  strokeWidth="2"
                  strokeOpacity="0.65"
                />
              );
            })}

            <path
              d="M 96 84 C 210 42, 290 126, 384 84 C 470 42, 560 126, 672 84 C 750 48, 810 112, 864 84"
              fill="none"
              stroke="rgba(255, 255, 255, 0.1)"
              strokeWidth="1.5"
              strokeDasharray="5 5"
            />

            {SKILL_GROUPS.map((group, idx) => {
              const cx = 96 + idx * 192;
              const isPrimary = group.id === activeSkillMeta?.groupId;
              const isConnected = group.skills.some((s) => connectedSet.has(s.name));
              const active = isPrimary || isConnected;
              return (
                <g
                  key={group.id}
                  onClick={() => setSelectedSkill(group.skills[0]?.name ?? 'Python')}
                  className="cursor-pointer"
                >
                  <circle
                    cx={cx}
                    cy={84}
                    r={isPrimary ? 28 : active ? 23 : 18}
                    fill={
                      isPrimary
                        ? 'rgba(125, 211, 252, 0.2)'
                        : active
                          ? 'rgba(139, 92, 246, 0.14)'
                          : '#080a12'
                    }
                    stroke={
                      isPrimary
                        ? '#7dd3fc'
                        : active
                          ? '#a78bfa'
                          : 'rgba(255,255,255,0.2)'
                    }
                    strokeWidth={isPrimary ? 2.2 : 1.3}
                  />
                  <text
                    x={cx}
                    y="88"
                    textAnchor="middle"
                    fill={active ? '#ffffff' : '#8e9ab2'}
                    fontSize="11"
                    fontFamily="monospace"
                    fontWeight="600"
                  >
                    0{idx + 1}
                  </text>
                  <text
                    x={cx}
                    y="142"
                    textAnchor="middle"
                    fill={active ? '#ffffff' : '#8e9ab2'}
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
                  <span className="font-mono text-[11px] text-[#727e96]">
                    {group.skills.length} MODULES
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-white">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#a1acc2]">
                  {group.subtitle}
                </p>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-white/8 pt-4">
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
                              ? 'border-sky-300/45 bg-sky-300/12 text-sky-100'
                              : 'border-white/10 bg-[#05070e] text-[#cbd5e1] hover:border-white/25 hover:text-white'
                        )}
                      >
                        <span
                          aria-hidden="true"
                          className={cn(
                            'h-1.5 w-1.5 rounded-full',
                            isSelected
                              ? 'bg-[#04050a]'
                              : isConnected
                                ? theme.dot
                                : 'bg-white/30'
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
