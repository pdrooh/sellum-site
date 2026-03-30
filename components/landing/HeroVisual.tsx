'use client'

import { m, useReducedMotion } from 'framer-motion'

const pipeline = [
  { label: 'MQL', count: 12, tone: 'from-zinc-600/40 to-zinc-700/30' },
  { label: 'SQL', count: 8, tone: 'from-[#161BA9]/55 to-[#2a3dd6]/35' },
  { label: 'Prop.', count: 5, tone: 'from-[#2a3dd6]/50 to-[#161BA9]/35' },
  { label: 'Win', count: 3, tone: 'from-emerald-600/40 to-teal-600/25' },
] as const

export function HeroVisual() {
  const reduce = useReducedMotion()

  return (
    <div className="relative mx-auto min-w-0 w-full max-w-xl lg:max-w-none lg:justify-self-end">
      <div className="surface-tech-glow shadow-[0_40px_100px_-40px_rgba(22,27,169,0.45)]">
        <div className="surface-tech-inner relative overflow-hidden p-4 sm:p-5">
          {!reduce && (
            <div
              className="hero-scanline pointer-events-none absolute inset-x-0 top-0 z-10 h-24 bg-gradient-to-b from-[#2a3dd6]/30 to-transparent"
              aria-hidden
            />
          )}

          <div className="relative z-[1] mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-white/[0.06] pb-3">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-red-500/90 shadow-[0_0_8px_rgba(239,68,68,0.5)]" />
              <span className="h-2 w-2 rounded-full bg-amber-500/90 shadow-[0_0_8px_rgba(245,158,11,0.4)]" />
              <span className="h-2 w-2 rounded-full bg-emerald-500/90 shadow-[0_0_8px_rgba(16,185,129,0.45)]" />
            </div>
            <div className="flex items-center gap-2">
              <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-zinc-500">
                Live
              </span>
              <span className="h-1.5 w-20 rounded-full bg-zinc-800 sm:w-28" />
            </div>
          </div>

          <p className="relative z-[1] mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-500 sm:text-xs">
            Pipeline · visão executiva
          </p>

          <div className="relative z-[1] grid grid-cols-2 gap-2 sm:grid-cols-4 sm:gap-3">
            {pipeline.map((col, ci) => (
              <m.div
                key={col.label}
                className={`rounded-xl border border-white/[0.06] bg-gradient-to-b ${col.tone} p-2.5 sm:p-3`}
                initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  delay: reduce ? 0 : 0.12 + ci * 0.08,
                  duration: reduce ? 0 : 0.45,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="text-[10px] font-bold uppercase tracking-wide text-white/90 sm:text-xs">
                    {col.label}
                  </span>
                  <span className="rounded border border-white/[0.06] bg-black px-1.5 py-0.5 text-[10px] font-semibold text-zinc-300">
                    {col.count}
                  </span>
                </div>
                <div className="mt-2 space-y-1.5">
                  {[0, 1].map((ri) => (
                    <div
                      key={ri}
                      className="h-2 rounded border border-white/[0.04] bg-black sm:h-2.5"
                      style={{ width: `${88 - ri * 22}%` }}
                    />
                  ))}
                </div>
              </m.div>
            ))}
          </div>

          <div className="relative z-[1] mt-4 flex h-28 items-end gap-1 rounded-xl border border-white/[0.06] bg-black px-2 pb-2 pt-5 sm:h-32 sm:gap-1.5 sm:px-3">
            {[42, 68, 52, 88, 58, 94, 48, 76, 55, 82].map((h, i) => (
              <m.div
                key={i}
                className="flex-1 rounded-t bg-gradient-to-t from-[#161BA9] via-[#2a3dd6] to-[#4d82ff]/85 shadow-[0_-4px_20px_-2px_rgba(22,27,169,0.45)]"
                initial={reduce ? { height: `${h}%` } : { height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{
                  delay: reduce ? 0 : 0.35 + i * 0.04,
                  duration: reduce ? 0 : 0.6,
                  ease: [0.22, 1, 0.36, 1],
                }}
              />
            ))}
          </div>

          {!reduce && (
            <m.div
              className="pointer-events-none absolute -bottom-6 -right-6 h-40 w-40 rounded-full bg-[#161BA9]/14 blur-3xl"
              animate={{ opacity: [0.2, 0.38, 0.2], scale: [1, 1.06, 1] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
          )}
        </div>
      </div>
    </div>
  )
}
