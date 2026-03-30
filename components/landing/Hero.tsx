'use client'

import Link from 'next/link'
import { useRef } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { CursorSpotlight } from './CursorSpotlight'
import { HeroParallaxLayers } from './HeroParallax'
import { HeroVisual } from './HeroVisual'
import { TechTicker } from './TechTicker'

const highlights = [
  { k: 'Funil', v: 'único' },
  { k: 'Dados', v: 'tempo real' },
  { k: 'Foco', v: 'B2B' },
] as const

export function Hero() {
  const heroRef = useRef<HTMLElement>(null)
  const reduceMotion = useReducedMotion()

  return (
    <section
      ref={heroRef}
      className="relative overflow-hidden pt-[calc(6.5rem+env(safe-area-inset-top,0px))] pb-16 sm:pb-24 lg:pt-28 lg:pb-32"
    >
      <HeroParallaxLayers containerRef={heroRef} />
      <CursorSpotlight className="absolute inset-0 z-[1]" />

      <div className="relative z-[2] mx-auto grid min-w-0 max-w-7xl items-center gap-12 px-4 sm:gap-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-8">
        <div className="min-w-0">
          <m.div
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#2a3dd6]/35 bg-[#161BA9]/12 px-3 py-1.5 shadow-[0_0_32px_-8px_rgba(22,27,169,0.45)] backdrop-blur-md sm:mb-8"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="relative flex h-2 w-2">
              {!reduceMotion && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400/60 opacity-75" />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
            </span>
            <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-400 sm:text-xs">
              Plataforma comercial B2B
            </span>
          </m.div>

          <m.h1
            className="text-balance text-[clamp(1.85rem,4.2vw+0.5rem,3.35rem)] font-semibold leading-[1.1] tracking-tight"
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-white">
              Gerencie todo seu funil de vendas B2B{' '}
            </span>
            <span className="text-gradient-tech">em uma única plataforma</span>
          </m.h1>

          <m.p
            className="mt-5 max-w-xl text-pretty text-base leading-relaxed text-zinc-400 sm:mt-6 sm:text-lg sm:leading-relaxed"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          >
            Do primeiro contato ao fechamento: uma visão única do pipeline, dados
            acionáveis e times alinhados — para previsibilidade que escala.
          </m.p>

          <m.div
            className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link href="#solicitar-demo" className="btn-primary-tech min-h-12 px-8 text-base sm:min-h-12">
              Solicitar demonstração
            </Link>
            <Link href="#como-funciona" className="btn-secondary-tech min-h-12 justify-center sm:min-w-0">
              Ver como funciona
            </Link>
          </m.div>

          <m.div
            className="mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-[#2a3dd6]/20 pt-10 sm:mt-14 sm:max-w-lg sm:gap-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.26, ease: [0.22, 1, 0.36, 1] }}
          >
            {highlights.map(({ k, v }) => (
              <div key={k} className="text-left">
                <p className="text-lg font-semibold text-white sm:text-xl">{k}</p>
                <p className="mt-0.5 text-[11px] font-medium uppercase tracking-wider text-zinc-500 sm:text-xs">
                  {v}
                </p>
              </div>
            ))}
          </m.div>
        </div>

        <HeroVisual />
      </div>

      <div className="relative z-[2] mx-auto max-w-7xl px-4 lg:px-8">
        <TechTicker />
      </div>
    </section>
  )
}
