'use client'

import dynamic from 'next/dynamic'
import { domAnimation, LazyMotion, MotionConfig } from 'framer-motion'
import { Footer } from './Footer'
import { Header } from './Header'
import { Hero } from './Hero'
import { LogoMarquee } from './LogoMarquee'

const SectionBuiltFor = dynamic(
  () => import('./SectionBuiltFor').then((m) => m.SectionBuiltFor),
  { loading: () => <SectionBelowFoldPlaceholder /> },
)
const SectionProblemSolution = dynamic(
  () => import('./SectionProblemSolution').then((m) => m.SectionProblemSolution),
  { loading: () => <SectionBelowFoldPlaceholder /> },
)
const SectionHowItWorks = dynamic(
  () => import('./SectionHowItWorks').then((m) => m.SectionHowItWorks),
  { loading: () => <SectionBelowFoldPlaceholder /> },
)
const SectionBenefits = dynamic(
  () => import('./SectionBenefits').then((m) => m.SectionBenefits),
  { loading: () => <SectionBelowFoldPlaceholder /> },
)
const SectionPlans = dynamic(
  () => import('./SectionPlans').then((m) => m.SectionPlans),
  { loading: () => <SectionBelowFoldPlaceholder /> },
)
const SectionVisualStrong = dynamic(
  () => import('./SectionVisualStrong').then((m) => m.SectionVisualStrong),
  { loading: () => <SectionBelowFoldPlaceholder /> },
)
const SectionDifferentials = dynamic(
  () => import('./SectionDifferentials').then((m) => m.SectionDifferentials),
  { loading: () => <SectionBelowFoldPlaceholder /> },
)
const SectionFaq = dynamic(
  () => import('./SectionFaq').then((m) => m.SectionFaq),
  { loading: () => <SectionBelowFoldPlaceholder /> },
)
const SectionFinalCta = dynamic(
  () => import('./SectionFinalCta').then((m) => m.SectionFinalCta),
  { loading: () => <SectionBelowFoldPlaceholder /> },
)

function SectionBelowFoldPlaceholder({ className = '' }: { className?: string }) {
  return (
    <div
      className={`w-full min-h-[min(28vh,420px)] ${className}`}
      aria-hidden
    />
  )
}

const springFluid = {
  type: 'spring' as const,
  stiffness: 420,
  damping: 34,
  mass: 0.72,
}

export function Landing() {
  return (
    <LazyMotion features={domAnimation} strict>
      <MotionConfig reducedMotion="user" transition={springFluid}>
        <div className="page-atmosphere min-h-full bg-black">
          <a
            href="#conteudo-principal"
            className="sr-only z-[100] rounded-lg px-4 py-2 text-sm font-medium text-white focus:fixed focus:left-4 focus:top-4 focus:not-sr-only focus:outline focus:outline-2 focus:outline-offset-2 focus:outline-[#2a3dd6]"
          >
            Ir para o conteúdo principal
          </a>
          <Header />
          <main
            id="conteudo-principal"
            className="relative z-[1] flex-1 outline-none"
            tabIndex={-1}
          >
            <Hero />
            <LogoMarquee />
            <SectionBuiltFor />
            <SectionProblemSolution />
            <SectionHowItWorks />
            <SectionBenefits />
            <SectionPlans />
            <SectionVisualStrong />
            <SectionDifferentials />
            <SectionFaq />
            <SectionFinalCta />
          </main>
          <Footer />
        </div>
      </MotionConfig>
    </LazyMotion>
  )
}
