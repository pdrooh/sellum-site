'use client'

import Link from 'next/link'
import { FadeIn } from './FadeIn'

export function SectionFinalCta() {
  return (
    <section
      id="solicitar-demo"
      className="scroll-mt-20 pb-20 pt-8 sm:scroll-mt-24 sm:pb-28 sm:pt-10 lg:pb-36"
    >
      <FadeIn className="mx-auto max-w-5xl px-4 lg:px-8">
        <div className="surface-tech-glow relative overflow-hidden shadow-[0_48px_120px_-52px_rgba(22,27,169,0.55)]">
          <div className="surface-tech-inner relative px-6 py-12 text-center sm:px-12 sm:py-16 md:py-20">
            <div
              className="pointer-events-none absolute -left-32 top-0 h-72 w-72 rounded-full bg-[#161BA9]/18 blur-[110px]"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute -right-24 bottom-0 h-64 w-64 rounded-full bg-[#161BA9]/12 blur-[100px]"
              aria-hidden
            />
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_65%_at_50%_0%,rgba(22,27,169,0.06),transparent)]"
              aria-hidden
            />
            <h2 className="relative text-balance text-2xl font-semibold tracking-tight text-white [text-shadow:0_0_40px_rgba(22,27,169,0.2)] sm:text-4xl md:text-[2.75rem] md:leading-tight">
              Pronto para ver o funil com outra clareza?
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-base text-zinc-400 sm:mt-5 sm:text-lg">
              Solicite uma demonstração — mostramos o fluxo completo para o seu cenário
              B2B.
            </p>
            <div className="relative mt-8 flex flex-col items-stretch gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:items-center sm:justify-center sm:gap-4">
              <Link
                href="mailto:contato@sellum.app?subject=Demonstração%20Sellum"
                className="btn-primary-tech min-h-12 justify-center px-10 text-base"
              >
                Solicitar demonstração
              </Link>
              <Link href="#solucao" className="btn-secondary-tech min-h-12 justify-center">
                Ver problema e solução
              </Link>
            </div>
          </div>
        </div>
      </FadeIn>
    </section>
  )
}
