'use client'

import { FadeIn } from './FadeIn'
import { SectionHeading } from './SectionHeading'

const benefits = [
  {
    title: 'Funil único',
    text: 'Do lead ao contrato, sem perder contexto entre times e ferramentas.',
  },
  {
    title: 'Governança comercial',
    text: 'Regras claras de etapa, responsáveis e próximos passos.',
  },
  {
    title: 'Dados acionáveis',
    text: 'Saiba onde o pipeline trava e priorize o que fecha negócio.',
  },
  {
    title: 'Escala com segurança',
    text: 'Base preparada para crescer com integrações e permissões.',
  },
]

export function SectionBenefits() {
  return (
    <section
      id="beneficios"
      className="scroll-mt-20 py-20 sm:scroll-mt-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <FadeIn>
          <SectionHeading
            label="Impacto"
            title="Benefícios que o time sente no dia a dia"
            subtitle="Menos atrito operacional, mais conversão previsível."
          />
        </FadeIn>
        <div className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5">
          {benefits.map((b, i) => (
            <FadeIn key={b.title} delay={i * 0.05}>
              <div className="card-interactive h-full p-6 sm:p-7">
                <h3 className="text-lg font-semibold tracking-tight text-white sm:text-xl">
                  {b.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
                  {b.text}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  )
}
