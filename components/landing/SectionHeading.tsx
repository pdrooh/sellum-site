import type { ReactNode } from 'react'

export function SectionHeading({
  label,
  title,
  subtitle,
  align = 'center',
  children,
}: {
  label: string
  title: ReactNode
  subtitle?: ReactNode
  align?: 'center' | 'left'
  children?: ReactNode
}) {
  const isCenter = align === 'center'

  return (
    <div
      className={
        isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl text-left'
      }
    >
      {isCenter ? (
        <div className="mb-3 flex flex-wrap items-center justify-center gap-3 sm:mb-4">
          <span
            className="h-px w-10 shrink-0 bg-gradient-to-r from-transparent to-[#2a3dd6] sm:w-14"
            aria-hidden
          />
          <p className="font-semibold text-[11px] uppercase tracking-[0.22em] text-[#4d82ff] sm:text-xs">
            {label}
          </p>
          <span
            className="h-px w-10 shrink-0 bg-gradient-to-l from-transparent to-[#2a3dd6] sm:w-14"
            aria-hidden
          />
        </div>
      ) : (
        <div className="mb-3 flex items-center gap-3 sm:mb-4">
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#2a3dd6] shadow-[0_0_0_1px_rgba(255,255,255,0.06),0_0_24px_rgba(22,27,169,0.55)]"
            aria-hidden
          />
          <p className="font-semibold text-[11px] uppercase tracking-[0.22em] text-[#4d82ff] sm:text-xs">
            {label}
          </p>
        </div>
      )}
      <h2 className="text-balance text-3xl font-semibold tracking-tight text-white sm:text-4xl md:text-[2.55rem] md:leading-[1.14] [text-shadow:0_0_60px_rgba(22,27,169,0.12)]">
        {title}
      </h2>
      {subtitle != null && (
        <p
          className={`mt-4 text-pretty text-base leading-relaxed text-zinc-400 sm:mt-5 sm:text-lg ${
            isCenter ? 'mx-auto max-w-2xl' : 'max-w-2xl'
          }`}
        >
          {subtitle}
        </p>
      )}
      {children}
    </div>
  )
}
