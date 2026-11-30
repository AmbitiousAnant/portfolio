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
          'relative overflow-hidden rounded-xl border border-cyan-400/20 bg-[#050914] p-3.5',
          className
        )}
      >
        <div className="bg-lab-grid-fine pointer-events-none absolute inset-0 opacity-60" />
        <div className="relative z-10 flex items-center justify-between border-b border-slate-800/80 pb-2 font-mono text-[10px] tracking-[0.14em] text-cyan-300">
          <span>SENTINEL V4 // EDGE INFERENCE PIPELINE</span>
          <span className="rounded bg-cyan-400/10 px-1.5 py-0.5 text-[9px] text-cyan-200">
            LOCAL-FIRST
          </span>
        </div>

        <svg
          viewBox="0 0 420 155"
          className="relative z-10 mt-2.5 w-full"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="sentinelLine" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#8b5cf6" />
            </linearGradient>
          </defs>

          {/* Flow edges */}
          <path
            d="M 78 44 L 146 44 M 234 44 L 302 44 M 190 70 L 190 100 L 296 100"
            fill="none"
            stroke="url(#sentinelLine)"
            strokeWidth="1.5"
            strokeDasharray="4 3"
          />

          {/* Node 1 */}
          <rect
            x="10"
            y="22"
            width="72"
            height="44"
            rx="8"
            fill="#0b1326"
            stroke="rgba(34,211,238,0.45)"
          />
          <text x="46" y="41" textAnchor="middle" fill="#67e8f9" fontSize="8.5" fontFamily="monospace">
            CRISIS
          </text>
          <text x="46" y="54" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="monospace">
            ROUTER
          </text>

          {/* Node 2 */}
          <rect
            x="146"
            y="22"
            width="88"
            height="44"
            rx="8"
            fill="#0b1326"
            stroke="rgba(147,197,253,0.45)"
          />
          <text x="190" y="41" textAnchor="middle" fill="#e0f2fe" fontSize="8.5" fontFamily="monospace">
            ISOLATION
          </text>
          <text x="190" y="54" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="monospace">
            FOREST + Z
          </text>

          {/* Node 3 */}
          <rect
            x="302"
            y="22"
            width="106"
            height="44"
            rx="8"
            fill="#0b1326"
            stroke="rgba(139,92,246,0.5)"
          />
          <text x="355" y="41" textAnchor="middle" fill="#c4b5fd" fontSize="8.5" fontFamily="monospace">
            CONFORMAL
          </text>
          <text x="355" y="54" textAnchor="middle" fill="#94a3b8" fontSize="7.5" fontFamily="monospace">
            90% TARGET
          </text>

          {/* Bottom SQLCipher Vault */}
          <rect
            x="14"
            y="84"
            width="148"
            height="36"
            rx="8"
            fill="#070d1c"
            stroke="rgba(148,163,184,0.28)"
          />
          <text x="88" y="100" textAnchor="middle" fill="#cbd5e1" fontSize="8" fontFamily="monospace">
            SQLCIPHER + CAPACITOR
          </text>
          <text x="88" y="112" textAnchor="middle" fill="#64748b" fontSize="7" fontFamily="monospace">
            ENCRYPTED LOCAL VAULT
          </text>

          <rect
            x="296"
            y="84"
            width="112"
            height="36"
            rx="8"
            fill="#070d1c"
            stroke="rgba(34,211,238,0.35)"
          />
          <text x="352" y="100" textAnchor="middle" fill="#67e8f9" fontSize="8" fontFamily="monospace">
            FASTAPI + RAG
          </text>
          <text x="352" y="112" textAnchor="middle" fill="#64748b" fontSize="7" fontFamily="monospace">
            GUARDRAIL R&D
          </text>

          {/* Bottom coverage curve strip */}
          <path
            d="M 16 142 Q 95 130, 175 138 T 325 134 T 404 139"
            fill="none"
            stroke="#22d3ee"
            strokeWidth="1.5"
            opacity="0.7"
          />
        </svg>

        {!compact ? (
          <div className="relative z-10 mt-2 flex items-center justify-between font-mono text-[10px] text-slate-400">
            <span>STAGE 0 SYNTHETIC COVERAGE: 90%</span>
            <span className="text-violet-300">FASTAPI · TFLITE · MOBILEBERT</span>
          </div>
        ) : null}
      </div>
    );
  }

  if (type === 'print-studio') {
    return (
      <div
        className={cn(
          'relative overflow-hidden rounded-xl border border-sky-400/20 bg-[#070b14] p-3.5',
          className
        )}
      >
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 font-mono text-[10px] tracking-[0.14em] text-sky-300">
          <span>PRINT STUDIO // STOREFRONT & ORDERS</span>
          <span className="rounded bg-emerald-400/10 px-1.5 py-0.5 text-[9px] text-emerald-300">
            300+ ABESEC
          </span>
        </div>

        <div className="mt-3 grid grid-cols-12 gap-2.5">
          {/* Left Storefront card preview */}
          <div className="col-span-7 rounded-lg border border-slate-800 bg-[#0d1424] p-2.5">
            <div className="font-mono text-[9px] tracking-[0.14em] text-slate-400 uppercase">
              Catalog Discovery
            </div>
            <div className="mt-2 grid grid-cols-2 gap-2">
              <div className="rounded-md border border-slate-700/70 bg-[#121c33] p-2">
                <div className="font-display text-[11px] font-semibold text-slate-100">
                  Calculators
                </div>
                <div className="mt-0.5 font-mono text-[9px] text-cyan-300">
                  From ₹850
                </div>
              </div>
              <div className="rounded-md border border-slate-700/70 bg-[#121c33] p-2">
                <div className="font-display text-[11px] font-semibold text-slate-100">
                  Registers
                </div>
                <div className="mt-0.5 font-mono text-[9px] text-cyan-300">
                  From ₹30
                </div>
              </div>
            </div>
            <div className="mt-2 rounded-md border border-sky-400/25 bg-sky-400/10 px-2 py-1.5 font-mono text-[9px] text-sky-200">
              Document Print · B&W ₹1.5/pg · Color ₹10/pg
            </div>
          </div>

          {/* Right Order Queue */}
          <div className="col-span-5 rounded-lg border border-slate-800 bg-[#0a101d] p-2.5">
            <div className="font-mono text-[9px] tracking-[0.14em] text-slate-400 uppercase">
              Order Queue
            </div>
            <div className="mt-2 space-y-1.5 font-mono text-[9px]">
              <div className="flex items-center justify-between rounded border border-slate-800 bg-slate-900/70 px-2 py-1">
                <span className="text-slate-300">BATCH #A1</span>
                <span className="text-amber-300">Pending</span>
              </div>
              <div className="flex items-center justify-between rounded border border-slate-800 bg-slate-900/70 px-2 py-1">
                <span className="text-slate-300">BATCH #A2</span>
                <span className="text-cyan-300">Printed</span>
              </div>
              <div className="flex items-center justify-between rounded border border-slate-800 bg-slate-900/70 px-2 py-1">
                <span className="text-slate-300">BATCH #A3</span>
                <span className="text-emerald-300">Completed</span>
              </div>
            </div>
          </div>
        </div>

        {!compact ? (
          <div className="mt-2.5 flex items-center justify-between font-mono text-[10px] text-slate-400">
            <span>SUPABASE POSTGRES + RLS</span>
            <span className="text-sky-300">REACT · TAILWIND · VERCEL</span>
          </div>
        ) : null}
      </div>
    );
  }

  if (type === 'trinetra') {
    return (
      <div
        className={cn(
          'relative overflow-hidden rounded-xl border border-violet-400/25 bg-[#060914] p-3.5',
          className
        )}
      >
        <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 font-mono text-[10px] tracking-[0.14em] text-violet-300">
          <span>TRINETRA // AI HARNESS & FORENSICS</span>
          <span className="rounded bg-amber-400/15 px-1.5 py-0.5 text-[9px] text-amber-200">
            1ST PLACE · 145/175
          </span>
        </div>

        <div className="mt-3 space-y-2 font-mono text-[10px]">
          <div className="flex items-center justify-between rounded-lg border border-slate-800 bg-[#0b1122] px-2.5 py-1.5">
            <span className="text-slate-300">PRE-FLIGHT GUARDRAIL</span>
            <span className="text-cyan-300">[REDACTED-GOVT-ID]</span>
          </div>
          <div className="grid grid-cols-3 gap-2">
            <div className="rounded-lg border border-violet-400/25 bg-violet-500/10 p-2 text-center">
              <div className="text-[9px] text-slate-400">PHISHING</div>
              <div className="mt-0.5 text-violet-200">URL / NLP</div>
            </div>
            <div className="rounded-lg border border-cyan-400/25 bg-cyan-500/10 p-2 text-center">
              <div className="text-[9px] text-slate-400">ROUTER</div>
              <div className="mt-0.5 text-cyan-200">STATELESS</div>
            </div>
            <div className="rounded-lg border border-sky-400/25 bg-sky-500/10 p-2 text-center">
              <div className="text-[9px] text-slate-400">EVIDENCE</div>
              <div className="mt-0.5 text-sky-200">SHA-256</div>
            </div>
          </div>
          <div className="flex items-center justify-between rounded-lg border border-slate-800/80 bg-[#050811] px-2.5 py-1.5 text-[9px] text-slate-400">
            <span>TELEMETRY: x-request-id · FAILOVER READY</span>
            <span className="text-emerald-300">COLLABORATIVE</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative overflow-hidden rounded-xl border border-indigo-400/25 bg-[#060913] p-3.5',
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-slate-800/80 pb-2 font-mono text-[10px] tracking-[0.14em] text-indigo-300">
        <span>STAGE 0 // PROVENANCE & VALIDATION</span>
        <span className="rounded bg-indigo-400/10 px-1.5 py-0.5 text-[9px] text-indigo-200">
          PAPERS V1–V4
        </span>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2 font-mono text-[10px]">
        <div className="rounded-lg border border-slate-800 bg-[#0b1121] p-2.5">
          <div className="text-[9px] text-slate-400">STUDENTLIFE PHQ-9</div>
          <div className="mt-1 text-sm font-semibold text-slate-100">n = 46</div>
          <div className="mt-0.5 text-[9px] text-cyan-300">r = -0.263 · p = 0.077</div>
        </div>
        <div className="rounded-lg border border-slate-800 bg-[#0b1121] p-2.5">
          <div className="text-[9px] text-slate-400">SYNTHETIC CONFORMAL</div>
          <div className="mt-1 text-sm font-semibold text-slate-100">90.0%</div>
          <div className="mt-0.5 text-[9px] text-violet-300">1,200 generated rows</div>
        </div>
      </div>

      <div className="mt-2 flex items-center justify-between rounded-lg border border-slate-800 bg-[#090f1d] px-2.5 py-1.5 font-mono text-[9px] text-slate-400">
        <span>24 MULTI-TURN EMA CASES</span>
        <span className="text-cyan-300">ZERO-EGRESS AUDIT</span>
      </div>
    </div>
  );
}
