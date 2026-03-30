'use client'

import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { RefObject } from 'react'

/**
 * Orbes deslocados pelo scroll — uso opcional atrás de secções.
 */
export function SectionParallaxGlow({
  sectionRef,
  className = '',
}: {
  sectionRef: RefObject<HTMLElement | null>
  className?: string
}) {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [-40, 40])
  const s = useTransform(scrollYProgress, [0, 0.5, 1], reduce ? [1, 1, 1] : [0.85, 1, 0.9])

  return (
    <m.div
      style={{ y, scale: s }}
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden
    >
      <div className="absolute -left-1/4 top-1/4 h-[min(60vw,420px)] w-[min(60vw,420px)] rounded-full bg-[#161BA9]/08 blur-[100px]" />
      <div className="absolute -right-1/4 bottom-0 h-[min(50vw,360px)] w-[min(50vw,360px)] rounded-full bg-[#161BA9]/06 blur-[90px]" />
    </m.div>
  )
}
