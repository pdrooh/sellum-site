'use client'

import { useRef } from 'react'
import { FadeIn } from './FadeIn'
import { SectionHeading } from './SectionHeading'
import { SectionParallaxGlow } from './SectionParallaxGlow'

export function SectionVisualStrong() {
  const sectionRef = useRef<HTMLElement>(null)

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden border-y border-section bg-black py-20 sm:py-28 lg:py-32"
    >
      <SectionParallaxGlow sectionRef={sectionRef} />
      <div
        className="pointer-events-none absolute inset-0 z-[0] bg-tech-grid opacity-40"
        aria-hidden
      />
      <div className="relative z-[1] mx-auto max-w-7xl px-4 lg:px-8">
        <div className="grid items-center gap-12 sm:gap-16 lg:grid-cols-2 lg:gap-20">
          <FadeIn>
            <SectionHeading
              align="left"
              label="Visibilidade"
              title="Um painel que mostra o negócio — não só a lista de tarefas"
              subtitle="Etapas, gargalos e responsáveis em fluxo contínuo. Comercial e gestão na mesma página: resultado e previsibilidade."
            />
          </FadeIn>
          <FadeIn delay={0.1}>
            <div className="surface-tech relative overflow-hidden p-6 sm:p-8">
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                {['MQL', 'SQL', 'Proposta', 'Fechamento'].map((label, i) => (
                  <div
                    key={label}
                    className="rounded-xl border border-white/[0.06] bg-black p-4 transition hover:border-[#2a3dd6]/30"
                    style={{ opacity: 1 - i * 0.1 }}
                  >
                    <p className="text-[10px] font-bold uppercase tracking-[0.15em] text-zinc-500 sm:text-xs">
                      {label}
                    </p>
                    <div className="mt-3 h-2 rounded-full bg-zinc-800/90">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#2a3dd6] to-[#161BA9] shadow-[0_0_12px_rgba(22,27,169,0.45)]"
                        style={{ width: `${100 - i * 18}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
              <div className="pointer-events-none absolute -left-24 bottom-0 h-48 w-48 rounded-full bg-[#161BA9]/22 blur-3xl" />
              <div className="pointer-events-none absolute -right-16 top-0 h-32 w-32 rounded-full bg-[#161BA9]/16 blur-3xl" />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  )
}
