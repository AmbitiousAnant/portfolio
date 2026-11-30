'use client';

import { useRef, useState } from 'react';
import {
  useIsCompactViewport,
  useReducedMotionPreference,
} from '@/hooks/useViewportAndMotion';
import { cn } from '@/lib/utils';

interface SpotlightCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  enableTilt?: boolean;
  maxTilt?: number;
  className?: string;
}

export function SpotlightCard({
  children,
  enableTilt = false,
  maxTilt = 3,
  className,
  onMouseMove,
  onMouseLeave,
  ...rest
}: SpotlightCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const isCompact = useIsCompactViewport();
  const reducedMotion = useReducedMotionPreference();
  const [hoverState, setHoverState] = useState({
    active: false,
    x: 50,
    y: 50,
    rx: 0,
    ry: 0,
  });

  const interactiveEnabled = !isCompact && !reducedMotion;

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseMove?.(e);
    if (!interactiveEnabled || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = ((e.clientX - rect.left) / rect.width) * 100;
    const py = ((e.clientY - rect.top) / rect.height) * 100;

    const rx = enableTilt ? ((py - 50) / 50) * -maxTilt : 0;
    const ry = enableTilt ? ((px - 50) / 50) * maxTilt : 0;

    setHoverState({ active: true, x: px, y: py, rx, ry });
  };

  const handleLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseLeave?.(e);
    if (!interactiveEnabled) return;
    setHoverState({ active: false, x: 50, y: 50, rx: 0, ry: 0 });
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        transform:
          interactiveEnabled && enableTilt
            ? `perspective(1000px) rotateX(${hoverState.rx.toFixed(2)}deg) rotateY(${hoverState.ry.toFixed(2)}deg)`
            : undefined,
        transition: hoverState.active
          ? 'transform 140ms ease-out, border-color 240ms ease-out, box-shadow 240ms ease-out'
          : 'transform 360ms cubic-bezier(0.22, 1, 0.36, 1), border-color 240ms ease-out, box-shadow 240ms ease-out',
      }}
      className={cn('lab-panel lab-panel-interactive relative overflow-hidden', className)}
      {...rest}
    >
      {/* Pointer-following subtle spotlight */}
      {interactiveEnabled ? (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: hoverState.active ? 1 : 0,
            background: `radial-gradient(360px circle at ${hoverState.x}% ${hoverState.y}%, rgba(101, 231, 245, 0.11), rgba(136, 117, 255, 0.05) 45%, transparent 72%)`,
          }}
        />
      ) : null}
      {children}
    </div>
  );
}
