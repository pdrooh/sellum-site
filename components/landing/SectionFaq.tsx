'use client'

import { useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { FadeIn } from './FadeIn'
import { SectionHeading } from './SectionHeading'

const faqs = [
  {
    q: 'A Sellum substitui meu CRM atual?',
    a: 'Depende da sua operação: a plataforma pode centralizar funil e gestão comercial B2B; avaliamos integrações e migração na demonstração.',
  },
  {
    q: 'Quanto tempo leva para o time adotar?',
    a: 'O foco em UX reduz curva de aprendizado. Na demo mostramos fluxos reais e boas práticas para acelerar adoção.',
  },
  {
    q: 'Serve para equipes pequenas e médias?',
    a: 'Sim — o valor está em padronizar processo e visibilidade, independentemente do tamanho do time comercial.',
  },
  {
    q: 'Como solicitar uma demonstração?',
    a: 'Use o botão “Solicitar demonstração” nesta página. Entraremos em contato para alinhar contexto e agenda.',
  },
]

export function SectionFaq() {
  const [open, setOpen] = useState<number | null>(0)
  const reduce = useReducedMotion()

  return (
    <section
      id="faq"
      className="scroll-mt-20 border-t border-section py-20 sm:scroll-mt-24 sm:py-28 lg:py-32"
    >
      <div className="mx-auto max-w-3xl px-4 lg:px-8">
        <FadeIn>
          <SectionHeading
            label="FAQ"
            title="Perguntas frequentes"
            subtitle="Respostas diretas para acelerar a decisão."
          />
        </FadeIn>
        <div className="mt-10 space-y-2 sm:mt-12 sm:space-y-3">
          {faqs.map((item, i) => {
            const isOpen = open === i
            return (
              <FadeIn key={item.q} delay={i * 0.04}>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  className="flex w-full flex-col rounded-2xl border border-white/[0.08] bg-black text-left backdrop-blur-sm transition hover:border-white/[0.12] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2a3dd6]/75"
                >
                  <span className="flex w-full items-center justify-between gap-4 px-5 py-4 sm:py-5">
                    <span className="text-left text-sm font-medium text-white sm:text-base">
                      {item.q}
                    </span>
                    <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.04] text-sm text-zinc-400">
                      {isOpen ? '−' : '+'}
                    </span>
                  </span>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <m.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          duration: reduce ? 0 : 0.35,
                          ease: [0.22, 1, 0.36, 1],
                        }}
                        className="overflow-hidden"
                      >
                        <p className="border-t border-white/[0.06] px-5 pb-4 pt-0 text-sm leading-relaxed text-zinc-400 sm:pb-5">
                          {item.a}
                        </p>
                      </m.div>
                    )}
                  </AnimatePresence>
                </button>
              </FadeIn>
            )
          })}
        </div>
      </div>
    </section>
  )
}
