'use client';

import { useEffect, useRef } from 'react';

interface ScatterCylinderFallbackProps {
  rotationValue: number;
  scatterPulse: number;
  isDragging: boolean;
  staticMode?: boolean;
}

const PALETTE = ['#65e7f5', '#91bfff', '#8875ff', '#b9a8ff'];

export function ScatterCylinderFallbackCanvas({
  rotationValue,
  scatterPulse,
  isDragging,
  staticMode = false,
}: ScatterCylinderFallbackProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rotRef = useRef(rotationValue);
  const scatterTargetRef = useRef(0);

  useEffect(() => {
    rotRef.current = rotationValue;
  }, [rotationValue]);

  useEffect(() => {
    scatterTargetRef.current = isDragging || scatterPulse > 0.1 ? 1 : 0;
  }, [isDragging, scatterPulse]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth || 960);
    let height = (canvas.height = canvas.offsetHeight || 520);

    const count = 280;
    const nodes = Array.from({ length: count }, (_, i) => {
      const theta = (i / count) * Math.PI * 2 * 5;
      const ring = ((i % 7) - 3) * 0.28;
      return {
        theta,
        y: ring,
        burstR: 1.45 + (i % 5) * 0.18,
        burstY: ring * 1.8 + ((i % 3) - 1) * 0.35,
        color: PALETTE[i % PALETTE.length],
      };
    });

    const drawFrame = (timeOffset: number, scatterAmt: number) => {
      ctx.clearRect(0, 0, width, height);
      const cx = width * 0.5;
      const cy = height * 0.5;
      const baseRadius = Math.min(width * 0.38, 420);
      const rotOffset =
        -rotRef.current * ((54 * Math.PI) / 180) + timeOffset * 0.35;

      for (const node of nodes) {
        const angle = node.theta + rotOffset;
        const r = baseRadius * (1 + scatterAmt * (node.burstR - 1));
        const yVal =
          (node.y + scatterAmt * (node.burstY - node.y)) * (height * 0.36);

        const x3d = Math.cos(angle) * r;
        const z3d = Math.sin(angle) * r;
        const depth = 900 / (900 - z3d * 0.55);

        const px = cx + x3d * depth;
        const py = cy + yVal * depth;
        const size = Math.max(0.9, 1.9 * depth);

        ctx.fillStyle = node.color;
        ctx.globalAlpha = Math.max(0.14, Math.min(0.85, (z3d + r) / (2 * r)));
        ctx.beginPath();
        ctx.arc(px, py, size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const onResize = () => {
      width = canvas.width = canvas.offsetWidth || 960;
      height = canvas.height = canvas.offsetHeight || 520;
      if (staticMode) drawFrame(0, 0);
    };
    window.addEventListener('resize', onResize);

    if (staticMode) {
      drawFrame(0, 0);
      return () => {
        window.removeEventListener('resize', onResize);
      };
    }

    let rafId = 0;
    let t = 0;
    let scatter = 0;

    const render = () => {
      t += 0.008;
      scatter += (scatterTargetRef.current - scatter) * 0.08;
      drawFrame(t, scatter);
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [staticMode, rotationValue]);

  return (
    <canvas
      ref={canvasRef}
      className="h-full w-full"
      aria-hidden="true"
    />
  );
}
