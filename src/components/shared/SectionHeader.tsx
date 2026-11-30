'use client';

import { motion } from 'framer-motion';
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
      initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'max-w-3xl',
        align === 'center' && 'mx-auto text-center',
        className
      )}
    >
      <div
        className={cn(
          'mb-4 inline-flex items-center gap-3 font-mono text-xs tracking-[0.22em] text-sky-300 uppercase',
          align === 'center' && 'justify-center'
        )}
      >
        <span className="inline-flex h-5 items-center rounded border border-sky-300/35 bg-sky-300/10 px-2 text-[11px] text-sky-200">
          {index}
        </span>
        <span className="h-px w-6 bg-sky-300/40" aria-hidden="true" />
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-[#a1acc2] sm:text-lg">
          {description}
        </p>
      ) : null}
    </motion.div>
  );
}
