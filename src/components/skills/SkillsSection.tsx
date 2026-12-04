'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Network } from 'lucide-react';
import { SKILL_GROUPS } from '@/data/portfolio';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion';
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
    badge: 'border-[#65E7F5]/30 bg-[#65E7F5]/10 text-[#65E7F5]',
    glow: 'hover:border-[#65E7F5]/35',
    activeChip: 'border-[#F5F7FF] bg-[#F5F7FF] text-[#070912] font-semibold',
    dot: 'bg-[#65E7F5]',
  },
  ice: {
    badge: 'border-[#91BFFF]/30 bg-[#91BFFF]/10 text-[#91BFFF]',
    glow: 'hover:border-[#91BFFF]/35',
    activeChip: 'border-[#F5F7FF] bg-[#F5F7FF] text-[#070912] font-semibold',
    dot: 'bg-[#91BFFF]',
  },
  violet: {
    badge: 'border-[#8875FF]/35 bg-[#8875FF]/12 text-[#B9A8FF]',
    glow: 'hover:border-[#8875FF]/40',
    activeChip: 'border-[#F5F7FF] bg-[#F5F7FF] text-[#070912] font-semibold',
    dot: 'bg-[#B9A8FF]',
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
        'relative py-24 sm:py-32',
        pulsingSection === 'skills' && 'section-route-pulse'
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.1] to-transparent"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader
            index="05"
            eyebrow="TECHNICAL CAPABILITY MATRIX"
            title="INTERACTIVE SKILL UNIVERSE"
            description="Select or hover any capability node to trace cross-layer architectural dependencies and see where each technology is applied."
          />

          {activeSkillMeta ? (
            <div className="lab-panel w-full rounded-2xl p-4 lg:max-w-md">
              <div className="flex items-center justify-between gap-2 font-mono text-[10px] tracking-[0.18em] text-[#65E7F5] uppercase">
                <span className="inline-flex items-center gap-1.5">
                  <Network className="h-3.5 w-3.5" />
                  NODE INSPECTOR
                </span>
                <span className="text-[#727E95]">{activeSkillMeta.groupTitle}</span>
              </div>
              <div className="mt-2 font-display text-lg font-semibold text-[#F5F7FF]">
                {activeSkillMeta.skill.name}
              </div>
              {activeSkillMeta.skill.detail ? (
                <p className="mt-1.5 text-xs leading-relaxed text-[#A8B1C5]">
                  {activeSkillMeta.skill.detail}
                </p>
              ) : null}
              <div className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-[#F5F7FF]">
                <span className="text-[#727E95]">CONNECTED:</span>
                {activeSkillMeta.skill.connectsTo.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setSelectedSkill(c)}
                    className="rounded border border-[#65E7F5]/30 bg-[#65E7F5]/10 px-2 py-0.5 text-[#65E7F5] transition-colors hover:bg-[#65E7F5]/20"
                  >
                    {c}
                  </button>
                ))}
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-1.5 font-mono text-[11px] text-[#727E95]">
                <span>APPLIED IN:</span>
                {activeSkillMeta.skill.usedIn.map((u) => (
                  <span
                    key={u}
                    className="rounded border border-white/[0.08] bg-[#070912]/70 px-2 py-0.5 text-[#A8B1C5]"
                  >
                    {u}
                  </span>
                ))}
              </div>
            </div>
          ) : null}
        </div>

        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: MOTION_DURATION.component, ease: MOTION_EASE }}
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
                <stop offset="0%" stopColor="#65e7f5" />
                <stop offset="50%" stopColor="#91bfff" />
                <stop offset="100%" stopColor="#8875ff" />
              </linearGradient>
            </defs>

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
                  strokeOpacity="0.7"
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
                        ? 'rgba(101, 231, 245, 0.18)'
                        : active
                          ? 'rgba(136, 117, 255, 0.15)'
                          : '#0b1020'
                    }
                    stroke={
                      isPrimary
                        ? '#65e7f5'
                        : active
                          ? '#b9a8ff'
                          : 'rgba(255,255,255,0.2)'
                    }
                    strokeWidth={isPrimary ? 2.2 : 1.3}
                  />
                  <text
                    x={cx}
                    y="88"
                    textAnchor="middle"
                    fill={active ? '#f5f7ff' : '#a8b1c5'}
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
                    fill={active ? '#f5f7ff' : '#727e95'}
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
                  duration: MOTION_DURATION.component,
                  delay: reducedMotion ? 0 : gIdx * 0.05,
                  ease: MOTION_EASE,
                }}
                className={cn(
                  'lab-panel rounded-2xl p-6 transition-colors duration-200',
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
                  <span className="font-mono text-[11px] text-[#727E95]">
                    {group.skills.length} MODULES
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-[#F5F7FF]">
                  {group.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#A8B1C5]">
                  {group.subtitle}
                </p>

                <ul className="mt-5 flex flex-wrap gap-2.5 border-t border-white/[0.08] pt-4">
                  {group.skills.map((skill, sIdx) => {
                    const isSelected = skill.name === selectedSkill;
                    const isConnected = connectedSet.has(skill.name);
                    return (
                      <li key={skill.name}>
                        <button
                          type="button"
                          onMouseEnter={() => setSelectedSkill(skill.name)}
                          onClick={() => setSelectedSkill(skill.name)}
                          className={cn(
                            'inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 font-mono text-xs transition-all duration-200',
                            isSelected
                              ? theme.activeChip
                              : isConnected
                                ? 'border-[#65E7F5]/45 bg-[#65E7F5]/12 text-[#F5F7FF]'
                                : 'border-white/[0.09] bg-[#070912]/70 text-[#A8B1C5] hover:border-white/[0.22] hover:text-[#F5F7FF]'
                          )}
                        >
                          <span
                            aria-hidden="true"
                            className={cn(
                              'h-1.5 w-1.5 rounded-full',
                              isSelected
                                ? 'bg-[#070912]'
                                : isConnected
                                  ? theme.dot
                                  : 'bg-white/30'
                            )}
                          />
                          <span>{skill.name}</span>
                        </button>
                        {sIdx < group.skills.length - 1 ? (
                          <span className="sr-only">, </span>
                        ) : null}
                      </li>
                    );
                  })}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
