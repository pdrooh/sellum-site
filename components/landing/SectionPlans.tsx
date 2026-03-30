'use client'

import { FadeIn } from './FadeIn'
import { SectionHeading } from './SectionHeading'
import { IconCheck } from './icons'

type Plan = {
  id: string
  name: string
  priceLine: string
  period: string
  description: string
  features: string[]
  popular?: boolean
}

const plans: Plan[] = [
  {
    id: 'essencial',
    name: 'Essencial',
    priceLine: 'A partir de R$ 690',
    period: '/mês',
    description: 'Comece com um funil B2B com governança e visibilidade.',
    features: [
      'Pipeline completo com histórico por conta',
      'Etapas com responsáveis e regras claras',
      'Rastreabilidade do lead ao contrato',
      'UX para reduzir atrito do time comercial',
    ],
  },
  {
    id: 'crescimento',
    name: 'Crescimento',
    priceLine: 'A partir de R$ 1.290',
    period: '/mês',
    description: 'Para escalar com previsibilidade e integrações essenciais.',
    popular: true,
    features: [
      'Modelo orientado a eventos (webhooks)',
      'Integrações para CRM/ERP legado',
      'Regras de etapa para governança em escala',
      'Dashboard com indicadores acionáveis',
    ],
  },
  {
    id: 'escala',
    name: 'Escala',
    priceLine: 'A partir de R$ 2.490',
    period: '/mês',
    description: 'Para times que exigem operações multi-stack e controle avançado.',
    features: [
      'Ambientes preparados para crescimento',
      'Integrações versionadas e estáveis',
      'Permissões avançadas e auditoria',
      'Automações para reduzir retrabalho',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    priceLine: 'Sob consulta',
    period: '',
    description: 'Arquitetura e suporte sob medida para operações complexas.',
    features: [
      'Implementação e onboarding dedicados',
      'Governança customizada por time e processo',
      'Segurança e compliance para setores regulados',
      'Roadmap de evolução da stack com sua equipe',
    ],
  },
]

function PlanCard({ plan }: { plan: Plan }) {
  return (
    <FadeIn
      delay={plan.popular ? 0.02 : 0}
      className="h-full"
    >
      <div
        className={[
          'card-interactive relative h-full overflow-hidden p-6 sm:p-7',
          plan.popular ? 'border-[#4d82ff]/35' : '',
        ].join(' ')}
      >
        {plan.popular && (
          <div
            className="pointer-events-none absolute inset-0 opacity-100"
            aria-hidden
          >
            <div className="absolute -top-24 left-1/2 h-56 w-[32rem] -translate-x-1/2 rounded-full bg-[#161BA9]/18 blur-[90px]" />
            <div className="absolute -bottom-24 right-0 h-56 w-56 rounded-full bg-[#4d82ff]/10 blur-[90px]" />
          </div>
        )}

        <div className="relative z-[1]">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#4d82ff]">
                {plan.popular ? 'Mais popular' : 'Plano'}
              </p>
              <h3 className="mt-2 text-xl font-semibold tracking-tight text-white sm:text-2xl">
                {plan.name}
              </h3>
            </div>
          </div>

          <div className="mt-5 flex items-end gap-2">
            <p className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
              {plan.priceLine}
            </p>
            {plan.period ? (
              <p className="pb-1 text-sm font-medium text-zinc-400 sm:text-base">
                {plan.period}
              </p>
            ) : null}
          </div>

          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
            {plan.description}
          </p>

          <ul className="mt-6 space-y-3">
            {plan.features.map((f) => (
              <li
                key={f}
                className="flex items-start gap-3 rounded-2xl border border-white/[0.08] bg-black px-4 py-3 text-left backdrop-blur-sm"
              >
                <IconCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#4d82ff]" />
                <span className="text-sm leading-relaxed text-zinc-200">{f}</span>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <a
              href="#solicitar-demo"
              className={plan.popular ? 'btn-primary-tech w-full justify-center' : 'btn-secondary-tech w-full justify-center'}
            >
              Solicitar demo
            </a>
          </div>
        </div>
      </div>
    </FadeIn>
  )
}

export function SectionPlans() {
  return (
    <section
      id="planos"
      className="scroll-mt-20 border-t border-section py-20 sm:scroll-mt-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <FadeIn>
          <SectionHeading
            label="Planos"
            title="Escolha o nível de operação"
            subtitle="Quatro camadas para acompanhar seu funil — do dia a dia à escala com integrações e governança."
          />
        </FadeIn>

        <div className="mt-12 grid gap-4 sm:mt-16 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
          {plans.map((p) => (
            <PlanCard key={p.id} plan={p} />
          ))}
        </div>
      </div>
    </section>
  )
}

