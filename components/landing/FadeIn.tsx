'use client'

import { m, useReducedMotion } from 'framer-motion'
import type { ReactNode } from 'react'

export function FadeIn({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduce = useReducedMotion()

  return (
    <m.div
      initial={reduce ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-72px 0px -14% 0px', amount: 0.12 }}
      transition={
        reduce
          ? { duration: 0 }
          : {
              type: 'spring',
              stiffness: 380,
              damping: 32,
              mass: 0.75,
              delay,
            }
      }
      className={className}
    >
      {children}
    </m.div>
  )
}
