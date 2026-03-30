const lines = [
  'POST /api/v1/opportunities · 201',
  'webhook.pipeline.stage_changed',
  'forecast.q3 · confidence 0.94',
  'sync.crm · delta 128 rows',
  'event.deal.won · R$ 240k',
  'mql→sql · latency 12ms',
]

export function TechTicker() {
  const doubled = [...lines, ...lines]

  return (
    <div
      className="relative mt-10 overflow-hidden border-t border-[#2a3dd6]/20 pt-6 sm:mt-14"
      aria-hidden
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-[1] w-16 bg-gradient-to-r from-black to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-[1] w-16 bg-gradient-to-l from-black to-transparent" />
      <div className="flex w-max animate-ticker gap-10 font-mono text-[11px] text-zinc-500 sm:gap-14 sm:text-xs">
        {doubled.map((line, i) => (
          <span key={`${line}-${i}`} className="shrink-0 whitespace-nowrap">
            <span className="text-[#4d82ff]/85">›</span> {line}
          </span>
        ))}
      </div>
    </div>
  )
}
