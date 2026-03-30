'use client'

import { useEffect, useRef, useState } from 'react'

export function CursorSpotlight({ className = '' }: { className?: string }) {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const [active, setActive] = useState(false)
  const activated = useRef(false)

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const coarse = window.matchMedia('(pointer: coarse)').matches
    if (reduce || coarse) return

    let raf = 0
    const onMove = (e: MouseEvent) => {
      if (!activated.current) {
        activated.current = true
        setActive(true)
      }
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        setPos({ x: e.clientX, y: e.clientY })
      })
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
    }
  }, [])

  if (!active) return null

  return (
    <div
      className={`pointer-events-none ${className}`}
      style={{
        background: `radial-gradient(560px circle at ${pos.x}px ${pos.y}px, rgba(22, 27, 169, 0.16), rgba(42, 61, 214, 0.07) 28%, transparent 58%)`,
      }}
      aria-hidden
    />
  )
}
