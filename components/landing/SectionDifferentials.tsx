'use client'

import { FadeIn } from './FadeIn'
import { SectionHeading } from './SectionHeading'
import { IconCheck } from './icons'

const items = [
  'Projetado para B2B complexo (ciclos longos, múltiplos decisores)',
  'Integrações e dados preparados para evoluir com sua operação',
  'UX focada em produtividade do vendedor — menos cliques, mais conversa',
  'Segurança e rastreabilidade para compliance comercial',
]

export function SectionDifferentials() {
  return (
    <section className="py-20 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <FadeIn>
          <SectionHeading
            label="Diferenciais"
            title="Por que Sellum"
            subtitle="Clareza para vender melhor — sem ruído."
          />
        </FadeIn>
        <FadeIn delay={0.06} className="mx-auto mt-12 max-w-3xl sm:mt-16">
          <ul className="space-y-3 sm:space-y-4">
            {items.map((text) => (
              <li
                key={text}
                className="flex gap-4 rounded-2xl border border-white/[0.08] bg-black px-4 py-4 text-left text-zinc-200 backdrop-blur-sm transition hover:border-[#2a3dd6]/25 hover:bg-black sm:px-5 sm:py-5"
              >
                <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#4d82ff]" />
                <span className="text-sm leading-relaxed sm:text-base">{text}</span>
              </li>
            ))}
          </ul>
        </FadeIn>
      </div>
    </section>
  )
}
