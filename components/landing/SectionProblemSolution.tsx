'use client'

import { useRef } from 'react'
import { FadeIn } from './FadeIn'
import { SectionHeading } from './SectionHeading'
import { SectionParallaxGlow } from './SectionParallaxGlow'

export function SectionProblemSolution() {
  const sectionRef = useRef<HTMLElement>(null)

  return (
    <section
      ref={sectionRef}
      id="solucao"
      className="relative scroll-mt-20 overflow-hidden py-20 sm:scroll-mt-24 sm:py-28 lg:py-32"
    >
      <SectionParallaxGlow sectionRef={sectionRef} />
      <div className="relative z-[1] mx-auto grid max-w-7xl items-center gap-12 px-4 sm:gap-16 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <FadeIn>
          <SectionHeading
            align="left"
            label="O problema"
            title="Pipeline espalhado vira previsão perdida"
            subtitle="Planilhas, ferramentas soltas e follow-up inconsistente derrubam conversão. Você precisa de um funil único, mensurável e repetível — do MQL ao fechamento."
          />
          <ul className="mt-10 space-y-4 text-zinc-300">
            {[
              'Visibilidade do funil em tempo real',
              'Histórico comercial centralizado por conta',
              'Menos atrito entre marketing e vendas',
            ].map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-relaxed sm:text-base">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-[#2a3dd6] to-[#161BA9] shadow-[0_0_12px_rgba(22,27,169,0.55)]" />
                {item}
              </li>
            ))}
          </ul>
        </FadeIn>
        <FadeIn delay={0.08}>
          <div className="surface-tech-glow lg:justify-self-end">
            <div className="surface-tech-inner p-6 sm:p-8">
              <div className="space-y-3 sm:space-y-4">
                {[1, 2, 3].map((row) => (
                  <div
                    key={row}
                    className="flex items-center gap-4 rounded-xl border border-white/[0.06] bg-black p-4 transition hover:border-[#2a3dd6]/25"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#161BA9]/18 text-sm font-bold text-[#4d82ff] ring-1 ring-[#2a3dd6]/30">
                      {row}
                    </div>
                    <div className="min-w-0 flex-1 space-y-2">
                      <div className="h-2.5 max-w-[85%] rounded-full bg-zinc-700/80" />
                      <div className="h-2 max-w-[55%] rounded-full bg-zinc-800/90" />
                    </div>
                  </div>
                ))}
              </div>
              <p className="mt-6 text-center text-xs font-medium uppercase tracking-wider text-zinc-500 sm:text-sm">
                Fluxo contínuo — qualificação à proposta
              </p>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
