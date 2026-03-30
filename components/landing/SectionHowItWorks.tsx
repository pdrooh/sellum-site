'use client'

import { FadeIn } from './FadeIn'
import { SectionHeading } from './SectionHeading'
import { IconConnect, IconFunnel, IconInsight } from './icons'

const steps = [
  {
    title: 'Conecte seu processo',
    body: 'Centralize contatos, oportunidades e atividades em um único funil B2B.',
    icon: IconConnect,
  },
  {
    title: 'Padronize o funil',
    body: 'Defina etapas, SLAs e responsáveis — todos enxergam o mesmo jogo.',
    icon: IconFunnel,
  },
  {
    title: 'Meça e escale',
    body: 'Indicadores por etapa, cohorts e previsão para decidir com dados.',
    icon: IconInsight,
  },
]

export function SectionHowItWorks() {
  return (
    <section
      id="como-funciona"
      className="scroll-mt-20 border-t border-section py-20 sm:scroll-mt-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <FadeIn>
          <SectionHeading
            label="Arquitetura"
            title="Como funciona"
            subtitle="Três passos para alinhar time, processo e resultado — sem complexidade desnecessária."
          />
        </FadeIn>
        <div className="mt-12 grid gap-5 sm:mt-16 sm:gap-6 md:grid-cols-3">
          {steps.map((s, i) => (
            <FadeIn key={s.title} delay={i * 0.06}>
              <div className="card-interactive group h-full p-6 sm:p-7">
                <div className="inline-flex rounded-2xl bg-[#161BA9]/12 p-3 ring-1 ring-[#2a3dd6]/25 transition group-hover:bg-[#161BA9]/18 group-hover:ring-[#4d82ff]/40">
                  <s.icon className="h-9 w-9 text-[#4d82ff]" />
                </div>
                <h3 className="mt-6 text-lg font-semibold tracking-tight text-white sm:text-xl">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                  {s.body}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
