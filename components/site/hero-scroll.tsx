'use client'

import { useEffect, useRef } from 'react'

// Pinned hero: writes --h (0 at the top, 1 once the next section has fully covered it) without re-rendering.
export function HeroScroll({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let frame = 0
    const update = () => {
      frame = 0
      const h = Math.min(1, Math.max(0, window.scrollY / node.offsetHeight))
      node.style.setProperty('--h', h.toFixed(4))
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section ref={ref} id="top" aria-label="Welcome" className={className}>
      {children}
    </section>
  )
}
