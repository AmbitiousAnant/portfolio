'use client';

import { motion } from 'framer-motion';
import { MOTION_DURATION, MOTION_EASE } from '@/lib/motion';
import { useReducedMotionPreference } from '@/hooks/useViewportAndMotion';
import { cn } from '@/lib/utils';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  className?: string;
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  description,
  align = 'left',
  className,
}: SectionHeaderProps) {
  const reducedMotion = useReducedMotionPreference();

  return (
    <motion.div
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: MOTION_DURATION.section, ease: MOTION_EASE }}
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      <div
        className={cn(
          'mb-4 inline-flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-[#65E7F5] uppercase',
          align === 'center' && 'justify-center'
        )}
      >
        <span className="inline-flex h-5 items-center rounded border border-[#65E7F5]/30 bg-[#65E7F5]/10 px-2 text-[11px] text-[#65E7F5]">
          {index}
        </span>
        <span className="h-px w-6 bg-[#65E7F5]/35" aria-hidden="true" />
        <span className="text-[#91BFFF]">{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-[#F5F7FF] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.1]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[#A8B1C5] sm:text-lg">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
