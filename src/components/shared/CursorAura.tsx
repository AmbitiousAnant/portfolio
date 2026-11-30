'use client';

import { useEffect, useRef, useState } from 'react';
import { useIsCompactViewport, useReducedMotionPreference } from '@/hooks/useViewportAndMotion';

export function CursorAura() {
  const ringRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [interactive, setInteractive] = useState(false);
  const isCompact = useIsCompactViewport();
  const reducedMotion = useReducedMotionPreference();

  useEffect(() => {
    if (isCompact || reducedMotion) return;
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    if (!finePointer) return;

    let rafId = 0;
    let targetX = -200;
    let targetY = -200;
    let curX = -200;
    let curY = -200;

    const onMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      if (!visible) setVisible(true);
      const target = e.target as HTMLElement | null;
      const isInteractiveTarget = Boolean(
        target?.closest('a, button, [role="button"], input, [data-cursor="interactive"]')
      );
      setInteractive(isInteractiveTarget);
    };

    const onLeave = () => setVisible(false);

    const tick = () => {
      curX += (targetX - curX) * 0.22;
      curY += (targetY - curY) * 0.22;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      }
      if (glowRef.current) {
        glowRef.current.style.transform = `translate3d(${curX}px, ${curY}px, 0)`;
      }
      rafId = window.requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseleave', onLeave);
      window.cancelAnimationFrame(rafId);
    };
  }, [isCompact, reducedMotion, visible]);

  if (isCompact || reducedMotion) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden transition-opacity duration-300"
      style={{ opacity: visible ? 1 : 0 }}
    >
      <div
        ref={glowRef}
        className="absolute -left-28 -top-28 h-56 w-56 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(101, 231, 245, 0.08) 0%, rgba(136, 117, 255, 0.035) 45%, transparent 72%)',
        }}
      />
      <div
        ref={ringRef}
        className="absolute -left-3 -top-3 flex h-6 w-6 items-center justify-center transition-[width,height,margin] duration-200"
        style={{
          width: interactive ? '34px' : '22px',
          height: interactive ? '34px' : '22px',
          marginLeft: interactive ? '-5px' : '1px',
          marginTop: interactive ? '-5px' : '1px',
        }}
      >
        <div
          className="h-full w-full rounded-full border transition-colors duration-200"
          style={{
            borderColor: interactive
              ? 'rgba(101, 231, 245, 0.72)'
              : 'rgba(145, 191, 255, 0.35)',
            backgroundColor: interactive ? 'rgba(101, 231, 245, 0.06)' : 'transparent',
          }}
        />
      </div>
    </div>
  );
}
