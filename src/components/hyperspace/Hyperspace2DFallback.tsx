'use client';

import { useEffect, useRef } from 'react';

interface Hyperspace2DFallbackProps {
  warpBoost: boolean;
  isCompact: boolean;
  staticMode?: boolean;
}

interface Star2D {
  x: number;
  y: number;
  z: number;
  pz: number;
  color: string;
}

const PALETTE = ['#65e7f5', '#91bfff', '#8875ff', '#b9a8ff', '#f5f7ff'];

function seeded(n: number) {
  const x = Math.sin(n * 17.13 + 31.7) * 43758.5453;
  return x - Math.floor(x);
}

export function Hyperspace2DFallback({
  warpBoost,
  isCompact,
  staticMode = false,
}: Hyperspace2DFallbackProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const boostRef = useRef(warpBoost);

  useEffect(() => {
    boostRef.current = warpBoost;
  }, [warpBoost]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = canvas.offsetWidth || window.innerWidth);
    let height = (canvas.height = canvas.offsetHeight || window.innerHeight);

    const starCount = isCompact ? 150 : 340;
    const stars: Star2D[] = Array.from({ length: starCount }, (_, i) => {
      const z = seeded(i * 3 + 1) * width + 1;
      return {
        x: (seeded(i * 3 + 2) - 0.5) * width * 1.4,
        y: (seeded(i * 3 + 3) - 0.5) * height * 1.4,
        z,
        pz: z + 24,
        color: PALETTE[i % PALETTE.length],
      };
    });

    const sphereCount = isCompact ? 180 : 420;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const spherePts = Array.from({ length: sphereCount }, (_, i) => {
      const t = i / sphereCount;
      const y = 1 - t * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return {
        x: Math.cos(theta) * r,
        y,
        z: Math.sin(theta) * r,
        color: PALETTE[i % 4],
      };
    });

    const drawStaticFrame = () => {
      ctx.fillStyle = '#070912';
      ctx.fillRect(0, 0, width, height);
      const cx = width * 0.65;
      const cy = height * 0.45;

      for (const s of stars) {
        const sx = (s.x / s.z) * (width * 0.55) + cx;
        const sy = (s.y / s.z) * (width * 0.55) + cy;
        const alpha = Math.max(0.18, Math.min(0.85, 1 - s.z / width));
        ctx.fillStyle = s.color;
        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(0.9, (1 - s.z / width) * 2), 0, Math.PI * 2);
        ctx.fill();
      }

      const sphereRadius = Math.min(width, height) * (isCompact ? 0.22 : 0.23);
      for (const p of spherePts) {
        const depth = (p.z + 1.4) / 2.4;
        const sx = cx + p.x * sphereRadius;
        const sy = cy + p.y * sphereRadius;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0.08, depth * 0.55);
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(0.8, depth * 1.6), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const handleResize = () => {
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || window.innerHeight;
      if (staticMode) drawStaticFrame();
    };
    window.addEventListener('resize', handleResize);

    if (staticMode) {
      drawStaticFrame();
      return () => {
        window.removeEventListener('resize', handleResize);
      };
    }

    let pointerX = 0;
    let pointerY = 0;
    const onPointer = (e: MouseEvent) => {
      pointerX = (e.clientX / window.innerWidth - 0.5) * 44;
      pointerY = (e.clientY / window.innerHeight - 0.5) * 30;
    };
    window.addEventListener('mousemove', onPointer, { passive: true });

    let rafId = 0;
    let speed = 5.5;
    let time = 0;

    const render = () => {
      time += 0.008;
      const targetSpeed = boostRef.current ? 18 : 5.6;
      speed += (targetSpeed - speed) * 0.07;

      ctx.fillStyle = 'rgba(7, 9, 18, 0.36)';
      ctx.fillRect(0, 0, width, height);

      const cx = width * 0.65 - pointerX;
      const cy = height * 0.45 - pointerY;

      for (const s of stars) {
        s.pz = s.z;
        s.z -= speed;
        if (s.z <= 1) {
          s.x = (Math.random() - 0.5) * width * 1.4;
          s.y = (Math.random() - 0.5) * height * 1.4;
          s.z = width;
          s.pz = s.z;
        }

        const sx = (s.x / s.z) * (width * 0.55) + cx;
        const sy = (s.y / s.z) * (width * 0.55) + cy;
        const px = (s.x / s.pz) * (width * 0.55) + cx;
        const py = (s.y / s.pz) * (width * 0.55) + cy;

        const alpha = Math.max(0.14, Math.min(0.85, 1 - s.z / width));
        ctx.strokeStyle = s.color;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = Math.max(0.7, (1 - s.z / width) * 1.8);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      }

      const sphereRadius = Math.min(width, height) * (isCompact ? 0.22 : 0.23);
      const rotY = time * 0.45 + pointerX * 0.004;
      const cosR = Math.cos(rotY);
      const sinR = Math.sin(rotY);

      for (const p of spherePts) {
        const rx = p.x * cosR - p.z * sinR;
        const rz = p.x * sinR + p.z * cosR;
        const depth = (rz + 1.4) / 2.4;
        const sx = cx + rx * sphereRadius;
        const sy = cy + p.y * sphereRadius;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = Math.max(0.08, depth * 0.55);
        ctx.beginPath();
        ctx.arc(sx, sy, Math.max(0.8, depth * 1.6), 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.globalAlpha = 1;
      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', onPointer);
    };
  }, [isCompact, staticMode]);

  return (
    <canvas
      ref={canvasRef}
      className="h-full w-full bg-[#070912]"
      aria-hidden="true"
    />
  );
}
