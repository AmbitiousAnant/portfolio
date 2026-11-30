'use client';

import type { ProjectVisualType } from '@/types/portfolio';
import { cn } from '@/lib/utils';

interface ProjectVisualMockupProps {
  type: ProjectVisualType;
  compact?: boolean;
  className?: string;
}

export function ProjectVisualMockup({
  type,
  compact = false,
  className,
}: ProjectVisualMockupProps) {
  if (type === 'sentinel') {
    return (
      <div
        className={cn(
          'relative overflow-hidden rounded-xl border border-white/[0.09] bg-[#070912]/90 p-3.5',
          className
        )}
      >
        <div className="bg-lab-grid-fine pointer-events-none absolute inset-0 opacity-45" />
        <div className="relative z-10 flex items-center justify-between border-b border-white/[0.08] pb-2 font-mono text-[10px] tracking-[0.14em] text-[#91BFFF]">
          <span>SENTINEL V4 // NODE GRAPH</span>
          <span className="rounded border border-[#65E7F5]/30 bg-[#65E7F5]/10 px-1.5 py-0.5 text-[9px] text-[#65E7F5]">
            LOCAL-FIRST
          </span>
        </div>

        <svg
          viewBox="0 0 420 156"
          className="relative z-10 mt-2.5 w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="sentinelLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#65e7f5" />
              <stop offset="50%" stopColor="#91bfff" />
              <stop offset="100%" stopColor="#8875ff" />
            </linearGradient>
          </defs>

          {/* Curved Data-Flow Routing Edges */}
          <path
            d="M 88 44 C 118 44, 118 44, 146 44 M 242 44 C 270 44, 270 44, 298 44 M 194 68 C 194 86, 98 76, 98 92 M 194 68 C 194 86, 344 76, 344 92"
            fill="none"
            stroke="url(#sentinelLine)"
            strokeWidth="1.5"
            strokeOpacity="0.82"
          />

          {/* Node 1: Crisis Router */}
          <rect
            x="8"
            y="20"
            width="80"
            height="48"
            rx="8"
            fill="#0b1020"
            stroke="rgba(101,231,245,0.45)"
          />
          <circle cx="88" cy="44" r="2.8" fill="#65e7f5" />
          <text x="48" y="40" textAnchor="middle" fill="#65e7f5" fontSize="8.5" fontFamily="monospace" fontWeight="600">
            ROUTER
          </text>
          <text x="48" y="54" textAnchor="middle" fill="#a8b1c5" fontSize="7.5" fontFamily="monospace">
            NEGATION TRIE
          </text>

          {/* Node 2: Isolation Forest */}
          <rect
            x="146"
            y="20"
            width="96"
            height="48"
            rx="8"
            fill="#10182a"
            stroke="rgba(145,191,255,0.45)"
          />
          <circle cx="146" cy="44" r="2.8" fill="#91bfff" />
          <circle cx="242" cy="44" r="2.8" fill="#91bfff" />
          <circle cx="194" cy="68" r="2.8" fill="#8875ff" />
          <text x="194" y="40" textAnchor="middle" fill="#f5f7ff" fontSize="8.5" fontFamily="monospace" fontWeight="600">
            ISOLATION
          </text>
          <text x="194" y="54" textAnchor="middle" fill="#a8b1c5" fontSize="7.5" fontFamily="monospace">
            FOREST + Z
          </text>

          {/* Node 3: Split Conformal */}
          <rect
            x="298"
            y="20"
            width="112"
            height="48"
            rx="8"
            fill="#0b1020"
            stroke="rgba(136,117,255,0.5)"
          />
          <circle cx="298" cy="44" r="2.8" fill="#b9a8ff" />
          <text x="354" y="40" textAnchor="middle" fill="#b9a8ff" fontSize="8.5" fontFamily="monospace" fontWeight="600">
            CONFORMAL
          </text>
          <text x="354" y="54" textAnchor="middle" fill="#a8b1c5" fontSize="7.5" fontFamily="monospace">
            90% TARGET
          </text>

          {/* Bottom Storage & Guardrail Nodes */}
          <rect
            x="14"
            y="92"
            width="166"
            height="40"
            rx="8"
            fill="#0b1020"
            stroke="rgba(255,255,255,0.14)"
          />
          <circle cx="98" cy="92" r="2.6" fill="#91bfff" />
          <text x="97" y="110" textAnchor="middle" fill="#f5f7ff" fontSize="8" fontFamily="monospace">
            SQLCIPHER + CAPACITOR
          </text>
          <text x="97" y="122" textAnchor="middle" fill="#727e95" fontSize="7" fontFamily="monospace">
            ENCRYPTED LOCAL VAULT
          </text>

          <rect
            x="278"
            y="92"
            width="128"
            height="40"
            rx="8"
            fill="#0b1020"
            stroke="rgba(101,231,245,0.35)"
          />
          <circle cx="344" cy="92" r="2.6" fill="#65e7f5" />
          <text x="342" y="110" textAnchor="middle" fill="#65e7f5" fontSize="8" fontFamily="monospace">
            FASTAPI + RAG
          </text>
          <text x="342" y="122" textAnchor="middle" fill="#727e95" fontSize="7" fontFamily="monospace">
            GUARDRAIL R&D
          </text>

          {/* Calibration wave */}
          <path
            d="M 16 146 Q 100 137, 180 144 T 330 140 T 404 145"
            fill="none"
            stroke="#65e7f5"
            strokeWidth="1.25"
            opacity="0.55"
          />
        </svg>

        {!compact ? (
          <div className="relative z-10 mt-2 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#727E95]">
            <span>STAGE-0 TEST SPLIT: 90.0% · V4 CALIB: 93.8% (45/48)</span>
            <span className="text-[#B9A8FF]">FASTAPI · TFLITE · MOBILEBERT</span>
          </div>
        ) : null}
      </div>
    );
  }

  if (type === 'print-studio') {
    return (
      <div
        className={cn(
          'relative overflow-hidden rounded-xl border border-white/[0.09] bg-[#070912]/90 p-3.5',
          className
        )}
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2 font-mono text-[10px] tracking-[0.14em] text-[#91BFFF]">
          <span>PRINT STUDIO // STOREFRONT & ORDERS</span>
          <span className="rounded border border-emerald-400/30 bg-emerald-400/10 px-1.5 py-0.5 text-[9px] text-emerald-300">
            300+ ABESEC
          </span>
        </div>

        <div className="mt-3 grid grid-cols-12 gap-2.5">
          <div className="col-span-7 rounded-lg border border-white/[0.08] bg-[#0B1020] p-2.5">
            <div className="font-mono text-[9px] tracking-[0.14em] text-[#727E95] uppercase">
              Catalog Discovery
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <div className="rounded-md border border-white/[0.08] bg-[#10182A] p-2">
                <div className="font-display text-[11px] font-semibold text-[#F5F7FF]">
                  Calculators
                </div>
                <div className="mt-0.5 font-mono text-[9px] text-[#65E7F5]">
                  From ₹850
                </div>
              </div>
              <div className="rounded-md border border-white/[0.08] bg-[#10182A] p-2">
                <div className="font-display text-[11px] font-semibold text-[#F5F7FF]">
                  Registers
                </div>
                <div className="mt-0.5 font-mono text-[9px] text-[#65E7F5]">
                  From ₹30
                </div>
              </div>
            </div>
            <div className="mt-2 rounded-md border border-[#91BFFF]/25 bg-[#91BFFF]/10 px-2 py-1.5 font-mono text-[9px] text-[#F5F7FF]">
              Print Configurator · B&W ₹1.5/pg · Color ₹10/pg
            </div>
          </div>

          <div className="col-span-5 rounded-lg border border-white/[0.08] bg-[#0B1020] p-2.5">
            <div className="font-mono text-[9px] tracking-[0.14em] text-[#727E95] uppercase">
              Sample Queue (UI)
            </div>
            <div className="mt-2 space-y-1.5 font-mono text-[9px]">
              <div className="flex items-center justify-between rounded border border-white/[0.07] bg-[#10182A]/80 px-2 py-1">
                <span className="text-[#A8B1C5]">SAMPLE #01</span>
                <span className="text-amber-300">Pending</span>
              </div>
              <div className="flex items-center justify-between rounded border border-white/[0.07] bg-[#10182A]/80 px-2 py-1">
                <span className="text-[#A8B1C5]">SAMPLE #02</span>
                <span className="text-[#65E7F5]">Printed</span>
              </div>
              <div className="flex items-center justify-between rounded border border-white/[0.07] bg-[#10182A]/80 px-2 py-1">
                <span className="text-[#A8B1C5]">SAMPLE #03</span>
                <span className="text-emerald-300">Completed</span>
              </div>
            </div>
          </div>
        </div>

        {!compact ? (
          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] text-[#727E95]">
            <span>ILLUSTRATIVE UI · CATALOG RATES FROM SRC</span>
            <span className="text-[#91BFFF]">REACT · TAILWIND · SUPABASE</span>
          </div>
        ) : null}
      </div>
    );
  }

  if (type === 'trinetra') {
    return (
      <div
        className={cn(
          'relative overflow-hidden rounded-xl border border-white/[0.09] bg-[#070912]/90 p-3.5',
          className
        )}
      >
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-2 font-mono text-[10px] tracking-[0.14em] text-[#B9A8FF]">
          <span>TRINETRA // AI HARNESS & FORENSICS</span>
          <span className="rounded border border-amber-300/30 bg-amber-300/12 px-1.5 py-0.5 text-[9px] text-amber-200">
            1ST PLACE · 145/175
          </span>
        </div>

        <div className="mt-3 space-y-2 font-mono text-[10px]">
          <div className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#0B1020] px-2.5 py-1.5">
            <span className="text-[#A8B1C5]">PRE-FLIGHT GUARDRAIL</span>
            <span className="text-[#65E7F5]">PII SANITIZER ACTIVE</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-[#8875FF]/30 bg-[#8875FF]/10 p-2 text-center">
              <div className="text-[9px] text-[#A8B1C5]">PHISHING</div>
              <div className="mt-0.5 text-[#B9A8FF]">URL / NLP</div>
            </div>
            <div className="rounded-lg border border-[#65E7F5]/30 bg-[#65E7F5]/10 p-2 text-center">
              <div className="text-[9px] text-[#A8B1C5]">ROUTER</div>
              <div className="mt-0.5 text-[#65E7F5]">STATELESS</div>
            </div>
            <div className="rounded-lg border border-[#91BFFF]/30 bg-[#91BFFF]/10 p-2 text-center">
              <div className="text-[9px] text-[#A8B1C5]">EVIDENCE</div>
              <div className="mt-0.5 text-[#91BFFF]">SHA-256</div>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#10182A]/75 px-2.5 py-1.5 text-[9px] text-[#A8B1C5]">
            <span>TELEMETRY: REQUEST ID · FAILOVER READY</span>
            <span className="text-emerald-300">COLLABORATIVE</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-white/[0.09] bg-[#070912]/90 p-3.5',
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-white/[0.08] pb-2 font-mono text-[10px] tracking-[0.14em] text-[#B9A8FF]">
        <span>STAGE 0 // PROVENANCE & VALIDATION</span>
        <span className="rounded border border-[#8875FF]/30 bg-[#8875FF]/10 px-1.5 py-0.5 text-[9px] text-[#B9A8FF]">
          PAPERS V1–V4
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[10px]">
        <div className="rounded-lg border border-white/[0.08] bg-[#0B1020] p-2.5">
          <div className="text-[9px] text-[#727E95]">STUDENTLIFE PHQ-9</div>
          <div className="mt-1 text-sm font-semibold text-[#F5F7FF]">n = 46</div>
          <div className="mt-0.5 text-[9px] text-[#65E7F5]">r = -0.263 · p = 0.077</div>
        </div>
        <div className="rounded-lg border border-white/[0.08] bg-[#0B1020] p-2.5">
          <div className="text-[9px] text-[#727E95]">SYNTHETIC CONFORMAL</div>
          <div className="mt-1 text-sm font-semibold text-[#F5F7FF]">90.0%</div>
          <div className="mt-0.5 text-[9px] text-[#B9A8FF]">1,200 generated rows</div>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between rounded-lg border border-white/[0.08] bg-[#10182A]/75 px-2.5 py-1.5 font-mono text-[9px] text-[#A8B1C5]">
        <span>24 MULTI-TURN EMA CASES</span>
        <span className="text-[#65E7F5]">ZERO-EGRESS AUDIT</span>
      </div>
    </div>
  );
}
