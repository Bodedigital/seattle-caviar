'use client'

import { useEffect } from 'react'
import Lenis from 'lenis'
import { INTRO_MS } from './intro'

const PARALLAX_SHIFT = 0.07

// Mirrors vesuvio.it: Lenis inertia scrolling plus images that drift against the scroll inside their frames.
// Lenis drives native scroll, so the sticky sections and scroll listeners elsewhere keep working unchanged.
export function SmoothScroll() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({ duration: 1.4, easing: (t) => 1 - Math.pow(1 - t, 4), anchors: true, autoRaf: true })
    lenis.stop()
    const startId = window.setTimeout(() => lenis.start(), INTRO_MS)

    const frames = Array.from(document.querySelectorAll<HTMLElement>('[data-parallax]'))
    const update = () => {
      const vh = window.innerHeight
      for (const frame of frames) {
        const rect = frame.getBoundingClientRect()
        if (rect.bottom < -vh * 0.25 || rect.top > vh * 1.25) continue
        const progress = (rect.top + rect.height / 2 - vh / 2) / ((vh + rect.height) / 2)
        const clamped = Math.max(-1, Math.min(1, progress))
        frame.style.setProperty('--py', `${(clamped * PARALLAX_SHIFT * rect.height).toFixed(1)}px`)
      }
    }
    update()
    lenis.on('scroll', update)
    window.addEventListener('resize', update)

    return () => {
      window.clearTimeout(startId)
      window.removeEventListener('resize', update)
      lenis.destroy()
    }
  }, [])

  return null
}
