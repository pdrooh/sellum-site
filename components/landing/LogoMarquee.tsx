'use client'

import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import { FadeIn } from './FadeIn'

const brands = [
  'Indústria',
  'Distribuidora',
  'SaaS B2B',
  'Manufatura',
  'Logística',
  'Varejo',
  'Tech',
  'Serviços',
]

function MarqueeItem({ name }: { name: string }) {
  return (
    <span className="flex shrink-0 items-center px-6 sm:px-10">
      <span className="whitespace-nowrap text-sm font-semibold tracking-wide text-zinc-500 transition-colors duration-300 hover:text-zinc-300 sm:text-base">
        {name}
      </span>
    </span>
  )
}

export function LogoMarquee() {
  const reduce = useReducedMotion()
  const doubled = [...brands, ...brands]
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 420], reduce ? [0, 0] : [0, 28])
  const opacity = useTransform(scrollY, [0, 200], [1, 0.92])

  return (
    <m.section
      style={{ y, opacity }}
      className="relative border-y border-section bg-gradient-to-b from-black via-[#161BA9]/[0.04] to-black py-14 will-change-transform sm:py-16"
      aria-labelledby="marquee-heading"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,transparent_0%,rgba(22,27,169,0.07)_50%,transparent_100%)]"
        aria-hidden
      />
      <FadeIn className="relative mx-auto max-w-7xl px-4 lg:px-8">
        <p
          id="marquee-heading"
          className="text-center text-[11px] font-semibold uppercase tracking-[0.22em] text-zinc-500 sm:text-xs"
        >
          Operações que precisam de previsibilidade comercial
        </p>
      </FadeIn>
      {reduce ? (
        <div className="relative mx-auto mt-8 flex max-w-7xl flex-wrap justify-center gap-x-8 gap-y-4 px-4">
          {brands.map((name) => (
            <MarqueeItem key={name} name={name} />
          ))}
        </div>
      ) : (
        <div
          className="marquee-fade relative mt-8 overflow-hidden"
          role="region"
          aria-label="Setores e tipos de empresa"
        >
          <div className="flex w-max animate-marquee items-center gap-0 sm:gap-2" aria-hidden>
            {doubled.map((name, i) => (
              <MarqueeItem key={`${name}-${i}`} name={name} />
            ))}
          </div>
        </div>
      )}
    </m.section>
  )
}
