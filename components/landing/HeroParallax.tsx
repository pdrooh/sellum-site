'use client'

import { m, useReducedMotion, useScroll, useTransform } from 'framer-motion'
import type { RefObject } from 'react'

export function HeroParallaxLayers({
  containerRef,
}: {
  containerRef: RefObject<HTMLElement | null>
}) {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const yMesh = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 90])
  const yGrid = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 45])
  const yBlob = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 120])
  const scaleBlob = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1, 1.08])
  const opacityDecor = useTransform(scrollYProgress, [0, 0.6, 1], [1, 0.85, 0.5])
  const yOrbit = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, -65])
  const rotateOrbit = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 8])

  return (
    <>
      <m.div
        style={{ y: yMesh, opacity: opacityDecor }}
        className="bg-tech-mesh absolute inset-0 will-change-transform"
        aria-hidden
      />
      <m.div
        style={{ y: yGrid, opacity: opacityDecor }}
        className="bg-tech-grid absolute inset-0 will-change-transform"
        aria-hidden
      />
      <m.div
        style={{ y: yBlob, scale: scaleBlob, opacity: opacityDecor }}
        className="pointer-events-none absolute left-1/2 top-[20%] h-[min(520px,70vw)] w-[min(520px,90vw)] -translate-x-1/2 rounded-full bg-[#161BA9]/14 blur-[110px] will-change-transform"
        aria-hidden
      />
      <m.div
        style={{ y: yOrbit, rotate: rotateOrbit }}
        className="pointer-events-none absolute left-1/2 top-[42%] z-0 h-[min(100vw,520px)] w-[min(100vw,520px)] -translate-x-1/2 -translate-y-1/2 will-change-transform sm:left-[58%] sm:top-1/2 lg:left-[52%]"
        aria-hidden
      >
        <div className="animate-tech-orbit absolute inset-[8%] rounded-full border border-dashed border-[#2a3dd6]/35" />
        <div className="animate-tech-orbit-reverse absolute inset-[18%] rounded-full border border-white/[0.08]" />
        <div className="animate-tech-orbit absolute inset-[28%] rounded-full border border-[#4d82ff]/25" />
        <div className="tech-beam absolute inset-x-0 top-1/2 h-px -translate-y-1/2 overflow-hidden opacity-70">
          <div className="tech-beam-inner h-full w-1/3 bg-gradient-to-r from-transparent via-[#4d82ff]/90 to-transparent" />
        </div>
      </m.div>
    </>
  )
}
