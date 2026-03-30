'use client'

import { useEffect, useMemo, useState } from 'react'

const DEFAULT_ROOT_MARGIN = '-18% 0px -35% 0px'
const DEFAULT_THRESHOLD = [0, 0.15, 0.35, 0.55, 0.75, 1] as const

/**
 * Atualiza o id ativo com base em qual elemento está mais visível na viewport.
 */
export function useScrollSpy(
  elementIds: string[],
  options?: { rootMargin?: string; threshold?: number[] | readonly number[] },
) {
  const idsKey = useMemo(() => elementIds.join('|'), [elementIds])
  const rootMargin = options?.rootMargin ?? DEFAULT_ROOT_MARGIN
  const threshold = options?.threshold ?? DEFAULT_THRESHOLD

  const [activeId, setActiveId] = useState<string>(() =>
    elementIds[0] ? elementIds[0].replace(/^built-for-/, '') : '',
  )

  useEffect(() => {
    const ids = idsKey.split('|').filter(Boolean)
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el != null)

    if (elements.length === 0) return

    const pickActive = (entries: IntersectionObserverEntry[]) => {
      const intersecting = entries.filter((e) => e.isIntersecting)
      if (intersecting.length === 0) return
      const best = intersecting.reduce((a, b) =>
        b.intersectionRatio > a.intersectionRatio ? b : a,
      )
      const raw = best.target.id
      const id = raw.startsWith('built-for-') ? raw.replace('built-for-', '') : raw
      setActiveId(id)
    }

    const obs = new IntersectionObserver(pickActive, { threshold: [...threshold], rootMargin })

    elements.forEach((el) => obs.observe(el))

    return () => obs.disconnect()
  }, [idsKey, rootMargin, threshold])

  return activeId
}
