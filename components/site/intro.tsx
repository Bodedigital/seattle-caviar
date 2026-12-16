'use client'

import { useEffect } from 'react'

export const INTRO_MS = 2600

export function Intro() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const root = document.documentElement
    root.style.overflow = 'hidden'
    const id = window.setTimeout(() => {
      root.style.overflow = ''
    }, INTRO_MS)
    return () => {
      window.clearTimeout(id)
      root.style.overflow = ''
    }
  }, [])

  return (
    <div aria-hidden="true" className="intro-veil">
      <div className="intro-mark">
        <img src="/logo.png" alt="" width={686} height={44} className="intro-half intro-half-l" />
        <img src="/logo.png" alt="" width={686} height={44} className="intro-half intro-half-r" />
      </div>
    </div>
  )
}
