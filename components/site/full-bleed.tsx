'use client'

import { useEffect, useRef } from 'react'

type FullBleedProps = {
  src: string
  alt: string
  label: string
  title: string
}

// The photo pins once it fills the screen; a transparent spacer holds it for a beat before the next section slides over.
// Progress is measured from the spacer because the pinned frame's own rect stops moving.
export function FullBleed({ src, alt, label, title }: FullBleedProps) {
  const frameRef = useRef<HTMLElement>(null)
  const spacerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const frame = frameRef.current
    const spacer = spacerRef.current
    if (!frame || !spacer) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      raf = 0
      const vh = window.innerHeight
      const top = spacer.getBoundingClientRect().top
      const enter = Math.min(1, Math.max(0, (2 * vh - top) / vh))
      const settle = Math.min(1, Math.max(0, (vh - top) / (vh + spacer.offsetHeight)))
      frame.style.setProperty('--e', enter.toFixed(4))
      frame.style.setProperty('--s', settle.toFixed(4))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <>
      <section
        ref={frameRef}
        aria-label={label}
        className="bleed-frame sticky top-0 h-svh min-h-[560px] overflow-hidden bg-ink"
      >
        <img src={src} alt={alt} className="bleed-img absolute inset-0 size-full object-cover" />
        <div aria-hidden="true" className="absolute inset-0 bg-ink/25" />
        <div aria-hidden="true" className="bleed-dim absolute inset-0 bg-ink" />
        <div className="bleed-copy relative flex h-full flex-col justify-end gap-4 px-5 pb-10 text-primary-foreground md:px-10 md:pb-12">
          <p className="t-label">{label}</p>
          <p className="max-w-2xl text-balance font-serif text-3xl leading-tight md:text-5xl">{title}</p>
        </div>
      </section>
      <div ref={spacerRef} aria-hidden="true" className="h-[50svh]" />
    </>
  )
}
