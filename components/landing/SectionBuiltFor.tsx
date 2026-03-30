'use client'

import { useId, useMemo } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { useScrollSpy } from '@/hooks/useScrollSpy'
import { SectionHeading } from './SectionHeading'

type TabId = 'funil' | 'integracoes' | 'equipe' | 'dados'

const tabs: {
  id: TabId
  label: string
  headline: string
  body: string
  bullets: string[]
}[] = [
  {
    id: 'funil',
    label: 'Funil B2B',
    headline: 'Um pipeline contínuo do MQL ao contrato',
    body: 'Etapas claras, responsáveis e histórico por conta — da loja ao backoffice, uma narrativa única para quem vende B2B com operações digitais.',
    bullets: [
      'Visão única por oportunidade e conta',
      'SLAs e handoff marketing → vendas',
      'Previsão alinhada ao processo real',
    ],
  },
  {
    id: 'integracoes',
    label: 'Integrações',
    headline: 'APIs e eventos para o seu stack',
    body: 'Webhooks, sincronização e extensões pensadas para evoluir com ERP, CRM legado e automações — sem travar a operação.',
    bullets: [
      'Modelo orientado a eventos',
      'Contratos estáveis e versionados',
      'Ambientes preparados para escala',
    ],
  },
  {
    id: 'equipe',
    label: 'Equipe comercial',
    headline: 'Produtividade no campo e na mesa',
    body: 'Menos cliques, mais conversa: UX focada em quem fecha negócio, com permissões e rastreabilidade para gestão.',
    bullets: [
      'Papéis e acessos por time',
      'Atividades e próximos passos visíveis',
      'Onboarding rápido para novos vendedores',
    ],
  },
  {
    id: 'dados',
    label: 'Dados & previsão',
    headline: 'Indicadores que sustentam decisão',
    body: 'Dashboards, cohorts e leitura de gargalos — métricas pensadas para marketing e comercial falarem a mesma língua.',
    bullets: [
      'Funil e conversão por etapa',
      'Cenários para forecast',
      'Exportação e governança de dados',
    ],
  },
]

const BUILT_FOR_IDS = tabs.map((t) => `built-for-${t.id}`)

const easeOutExpo = [0.22, 1, 0.36, 1] as const
const BUILT_FOR_THRESHOLD = [1] as const

function cascadeVariants(reduce: boolean) {
  const item = {
    hidden: reduce
      ? { opacity: 0 }
      : { opacity: 0, y: 36, filter: 'blur(14px)' },
    visible: reduce
      ? {
          opacity: 1,
          transition: { duration: 0.15, ease: easeOutExpo },
        }
      : {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          transition: { duration: 0.52, ease: easeOutExpo },
        },
  }
  const container = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: reduce ? 0 : 0.09,
        delayChildren: reduce ? 0 : 0.06,
      },
    },
  }
  return { item, container }
}

function VisualFunil() {
  const cols = ['MQL', 'SQL', 'Prop.', 'Win']
  return (
    <div className="grid h-full min-h-[220px] grid-cols-4 gap-2 sm:gap-3">
      {cols.map((c, i) => (
        <div
          key={c}
          className="flex flex-col rounded-xl border border-white/[0.08] bg-black p-2 sm:p-3"
          style={{ opacity: 1 - i * 0.12 }}
        >
          <span className="text-[9px] font-bold uppercase tracking-wider text-[#4d82ff] sm:text-[10px]">
            {c}
          </span>
          <div className="mt-2 flex flex-1 flex-col gap-1.5">
            {[0, 1].map((j) => (
              <div
                key={j}
                className="h-2 rounded bg-zinc-800/90"
                style={{ width: `${100 - j * 18}%` }}
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function VisualIntegracoes() {
  return (
    <div className="flex min-h-[220px] flex-col justify-center rounded-xl border border-[#2a3dd6]/25 bg-black p-4 font-mono text-[10px] leading-relaxed text-zinc-500 shadow-[inset_0_0_40px_-20px_rgba(22,27,169,0.22)] sm:text-xs">
      <pre className="overflow-x-auto whitespace-pre text-[#7aa8ff]/90">
        <span className="text-[#2a3dd6]">{'{'}</span>
        {'\n'}
        {'  '}
        <span className="text-zinc-500">&quot;event&quot;</span>:{' '}
        <span className="text-emerald-400/90">&quot;deal.stage_changed&quot;</span>,
        {'\n'}
        {'  '}
        <span className="text-zinc-500">&quot;payload&quot;</span>:{' '}
        <span className="text-[#2a3dd6]">{'{'}</span>
        {'\n'}
        {'    '}
        <span className="text-zinc-500">&quot;id&quot;</span>:{' '}
        <span className="text-amber-200/80">&quot;opp_8f2a&quot;</span>,
        {'\n'}
        {'    '}
        <span className="text-zinc-500">&quot;stage&quot;</span>:{' '}
        <span className="text-emerald-400/90">&quot;negotiation&quot;</span>
        {'\n'}
        {'  '}
        <span className="text-[#2a3dd6]">{'}'}</span>
        {'\n'}
        <span className="text-[#2a3dd6]">{'}'}</span>
      </pre>
      <p className="mt-3 text-[10px] uppercase tracking-wider text-zinc-600">
        HMAC · retry · idempotency-key
      </p>
    </div>
  )
}

function VisualEquipe() {
  return (
    <div className="flex min-h-[220px] flex-col justify-center gap-4 rounded-xl border border-white/[0.08] bg-black p-6">
      <div className="flex justify-center gap-3">
        {['AC', 'BR', 'MF'].map((x) => (
          <div
            key={x}
            className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#2a3dd6]/35 bg-[#161BA9]/18 text-xs font-bold text-white/95 shadow-[0_0_24px_-4px_rgba(22,27,169,0.5)]"
          >
            {x}
          </div>
        ))}
      </div>
      <div className="space-y-2 border-t border-white/[0.06] pt-4">
        {[85, 62, 40].map((w, i) => (
          <div key={i} className="flex items-center gap-2">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-800">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#2a3dd6] to-[#161BA9]"
                style={{ width: `${w}%` }}
              />
            </div>
            <span className="w-8 text-right text-[10px] text-zinc-600">{w}%</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function VisualDados() {
  const bars = [44, 72, 58, 88, 52, 94, 48, 76]
  return (
    <div className="flex min-h-[220px] flex-col justify-between rounded-xl border border-white/[0.08] bg-gradient-to-b from-black to-[#161BA9]/[0.06] p-4">
      <div className="flex items-end justify-between gap-1 sm:gap-1.5">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t bg-gradient-to-t from-[#161BA9] via-[#2a3dd6] to-[#4d82ff]/85 opacity-95 shadow-[0_-6px_20px_-4px_rgba(22,27,169,0.4)]"
            style={{ height: `${h}px` }}
          />
        ))}
      </div>
      <div className="mt-4 flex justify-between border-t border-white/[0.06] pt-3 text-[10px] text-zinc-500 sm:text-xs">
        <span>Forecast Q</span>
        <span className="font-mono text-[#4d82ff]">+18% vs baseline</span>
      </div>
    </div>
  )
}

function TabVisual({ id }: { id: TabId }) {
  switch (id) {
    case 'funil':
      return <VisualFunil />
    case 'integracoes':
      return <VisualIntegracoes />
    case 'equipe':
      return <VisualEquipe />
    default:
      return <VisualDados />
  }
}

function LayerPanel({
  tab,
  index,
  reduce,
}: {
  tab: (typeof tabs)[0]
  index: number
  reduce: boolean
}) {
  const { item, container } = cascadeVariants(!!reduce)

  return (
    <article
      id={`built-for-${tab.id}`}
      className="built-for-panel scroll-mt-[calc(5.5rem+env(safe-area-inset-top,0px))] border-t border-white/[0.05] py-8 first:border-t-0 first:pt-2 lg:scroll-mt-28 lg:py-10"
    >
      <div className="surface-tech relative overflow-hidden p-6 sm:p-8 lg:p-10">
        <div
          className="pointer-events-none absolute -right-16 top-0 h-56 w-56 rounded-full bg-[#161BA9]/18 blur-[72px]"
          aria-hidden
        />
        <div
          className="pointer-events-none absolute -bottom-12 -left-12 h-48 w-48 rounded-full bg-[#161BA9]/14 blur-[64px]"
          aria-hidden
        />

        <m.div
          variants={container}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-12% 0px -12% 0px', amount: 0.25 }}
          className="relative z-[1] grid items-start gap-10 lg:grid-cols-2 lg:gap-14"
        >
          <div className="flex flex-col gap-4">
            <m.p
              variants={item}
              className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#2a3dd6]"
            >
              {String(index + 1).padStart(2, '0')} · {tab.label}
            </m.p>
            <m.h3
              variants={item}
              className="text-2xl font-semibold tracking-tight text-white sm:text-3xl"
            >
              {tab.headline}
            </m.h3>
            <m.p
              variants={item}
              className="text-base leading-relaxed text-zinc-400 sm:text-lg"
            >
              {tab.body}
            </m.p>
            {tab.bullets.map((b) => (
              <m.div
                key={b}
                variants={item}
                className="flex gap-3 text-sm leading-relaxed text-zinc-300 sm:text-base"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-br from-[#2a3dd6] to-[#161BA9] shadow-[0_0_10px_rgba(22,27,169,0.65)]" />
                {b}
              </m.div>
            ))}
          </div>

          <m.div
            initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 20, filter: 'blur(8px)' }}
            whileInView={
              reduce
                ? { opacity: 1 }
                : {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    filter: 'blur(0px)',
                    transition: { duration: 0.55, delay: 0.1, ease: easeOutExpo },
                  }
            }
            viewport={{ once: true, amount: 0.35 }}
            className="min-h-[220px] lg:min-h-[300px]"
          >
            <TabVisual id={tab.id} />
          </m.div>
        </m.div>
      </div>
    </article>
  )
}

export function SectionBuiltFor() {
  const reduce = useReducedMotion()
  const navId = useId()
  const activeFromScroll = useScrollSpy(BUILT_FOR_IDS, {
    rootMargin: '0px 0px 0px 0px',
    threshold: BUILT_FOR_THRESHOLD,
  }) as TabId

  const navButtonClass = (id: TabId) => {
    const selected = activeFromScroll === id
    return `flex w-full items-start gap-3 rounded-xl px-3 py-3 text-left transition duration-300 ${
      selected
        ? 'border border-[#2a3dd6]/40 bg-[#161BA9]/14 text-white shadow-[0_0_32px_-10px_rgba(22,27,169,0.5)]'
        : 'border border-transparent text-zinc-500 hover:border-[#2a3dd6]/15 hover:bg-white/[0.04] hover:text-zinc-200'
    }`
  }

  const mobilePillClass = (id: TabId) => {
    const selected = activeFromScroll === id
    return `shrink-0 rounded-full border px-3.5 py-2 text-xs font-medium transition duration-300 sm:text-sm ${
      selected
        ? 'border-[#2a3dd6]/45 bg-[#161BA9]/18 text-white shadow-[0_0_24px_-8px_rgba(22,27,169,0.4)]'
        : 'border-white/[0.08] bg-white/[0.02] text-zinc-400'
    }`
  }

  const indexOfActive = useMemo(() => {
    const i = tabs.findIndex((t) => t.id === activeFromScroll)
    return i >= 0 ? i : 0
  }, [activeFromScroll])

  return (
    <section
      id="built-for"
      className="scroll-mt-20 border-t border-section pb-6 pt-16 sm:scroll-mt-24 sm:pb-10 sm:pt-20 lg:pb-14 lg:pt-24"
    >
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
        <SectionHeading
          label="Camadas do produto"
          title="Desenvolvida para acompanhar suas operações"
          subtitle="Use o menu ao lado e role a página: cada camada destaca um pilar do produto em sequência — depois, a próxima seção."
        />
      </div>

      <nav
        className="sticky top-16 z-30 mx-auto mb-4 flex max-w-7xl gap-2 overflow-x-auto border-b border-[#2a3dd6]/15 bg-black px-4 py-3 shadow-[0_8px_32px_-16px_rgba(22,27,169,0.2)] backdrop-blur-xl [-ms-overflow-style:none] [scrollbar-width:none] lg:hidden [&::-webkit-scrollbar]:hidden"
        aria-label="Camadas (mobile)"
      >
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            className={mobilePillClass(t.id)}
          >
            {t.label}
          </button>
        ))}
      </nav>

      <div className="mx-auto flex max-w-7xl flex-col gap-0 px-4 lg:flex-row lg:gap-14 lg:px-8">
        <aside
          className="mb-10 hidden w-56 shrink-0 lg:sticky lg:top-28 lg:mb-0 lg:flex lg:max-h-[calc(100dvh-7rem)] lg:flex-col lg:self-start"
          aria-labelledby={navId}
        >
          <p id={navId} className="sr-only">
            Navegação pelas camadas do produto
          </p>
          <nav className="flex flex-col gap-1 border-l border-[#2a3dd6]/25 pl-4">
            {tabs.map((t, i) => (
              <button
                key={t.id}
                type="button"
                className={navButtonClass(t.id)}
              >
                <span className="font-mono text-[11px] tabular-nums text-[#4d82ff]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-sm font-medium leading-snug">{t.label}</span>
              </button>
            ))}
          </nav>
          <p className="mt-8 hidden text-xs leading-relaxed text-zinc-600 lg:block">
            Passe por todas as camadas com o scroll — o snap ajuda a parar em cada uma antes da
            próxima seção do site.
          </p>
          <div className="mt-6 hidden lg:block">
            <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.06]">
              <m.div
                className="h-full rounded-full bg-gradient-to-r from-[#2a3dd6] to-[#161BA9]"
                initial={false}
                animate={{
                  width: `${((indexOfActive + 1) / tabs.length) * 100}%`,
                }}
                transition={{ type: 'spring', stiffness: 380, damping: 32 }}
              />
            </div>
            <p className="mt-2 font-mono text-[10px] text-zinc-600">
              {String(indexOfActive + 1).padStart(2, '0')} / {String(tabs.length).padStart(2, '0')}
            </p>
          </div>
        </aside>

        <div className="min-w-0 flex-1 space-y-0">
          {tabs.map((t, i) => (
            <LayerPanel key={t.id} tab={t} index={i} reduce={!!reduce} />
          ))}
        </div>
      </div>
    </section>
  )
}
