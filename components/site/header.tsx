'use client'

import { useEffect, useState } from 'react'
import { nav } from '@/lib/content'
import { cn } from '@/lib/utils'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.7)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-[59] transition-colors duration-500',
        scrolled || open ? 'bg-background/95 backdrop-blur-sm' : 'bg-transparent',
      )}
    >
      <div className="relative flex h-20 items-center justify-between px-5 md:px-10">
        <nav aria-label="Shop" className="after-intro hidden items-center gap-8 lg:flex">
          {nav.left.map((item) => (
            <a key={item.label} href={item.href} className="t-label transition-opacity hover:opacity-60">
              {item.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          className="after-intro t-label lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? 'Close' : 'Menu'}
        </button>

        <a
          href="#top"
          className="header-logo absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
          aria-label="Seattle Caviar Company, home"
        >
          <img src="/logo.png" alt="" width={686} height={44} className="h-auto w-[168px] md:w-[230px]" />
        </a>

        <nav aria-label="Account" className="after-intro flex items-center gap-8">
          {nav.right.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="t-label hidden transition-opacity hover:opacity-60 lg:inline"
            >
              {item.label}
            </a>
          ))}
          <a href="#" className="t-label transition-opacity hover:opacity-60">
            Cart (0)
          </a>
        </nav>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-border bg-background px-5 pb-8 pt-4 lg:hidden"
      >
        <ul className="flex flex-col">
          {[...nav.left, ...nav.right].map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="block border-b border-border py-4 font-serif text-2xl"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </header>
  )
}
