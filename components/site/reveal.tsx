'use client'

import { useEffect, useRef, useState } from 'react'
import { cn } from '@/lib/utils'

type RevealProps = {
  children: React.ReactNode
  className?: string
  delay?: number
  variant?: 'rise' | 'image'
  as?: 'div' | 'li' | 'article'
}

export function Reveal({ children, className, delay = 0, variant = 'rise', as: Tag = 'div' }: RevealProps) {
  const ref = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Like vesuvio.it's "repeat downward": reset only once the block drops back below the fold,
        // so it plays again on the next scroll down but never re-hides while you read past it.
        if (entry.isIntersecting) setVisible(true)
        else if (entry.boundingClientRect.top > 0) setVisible(false)
      },
      { rootMargin: '0px 0px -12% 0px' },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <Tag
      ref={ref as React.Ref<never>}
      data-visible={visible}
      data-parallax={variant === 'image' ? '' : undefined}
      className={cn(variant === 'image' ? 'reveal-img overflow-hidden' : 'reveal', className)}
      style={{ '--d': `${delay}s` } as React.CSSProperties}
    >
      {children}
    </Tag>
  )
}
