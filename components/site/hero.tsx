import { HeroScroll } from './hero-scroll'

export function Hero() {
  return (
    <HeroScroll className="hero-window sticky top-0 h-svh min-h-[560px] overflow-hidden">
      <div className="hero-depth absolute inset-0">
        <div className="hero-paper paper absolute inset-0" />
      </div>
      <div aria-hidden="true" className="hero-dim pointer-events-none absolute inset-0 bg-ink" />

      <div className="hero-copy relative flex h-full flex-col justify-end px-5 pb-10 md:px-10 md:pb-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div
            className="after-intro flex max-w-xl flex-col gap-4"
            style={{ '--d': '0.05s' } as React.CSSProperties}
          >
            <p className="t-label text-ink">Est. 1990 · Seattle</p>
            <h1 className="text-balance font-serif text-4xl leading-none text-ink md:text-6xl">
              Raised slowly, packed by hand.
            </h1>
            <p className="max-w-lg text-pretty text-base leading-relaxed text-ink/80">
              For more than three decades we have sourced roe from farms that raise sturgeon the way
              the Caspian once did, slowly and in clean, cold water. Every tin is graded, salted and
              packed in our Seattle shop, then sent to your table at its peak.
            </p>
          </div>
          <div
            className="after-intro flex items-center gap-3"
            style={{ '--d': '0.2s' } as React.CSSProperties}
          >
            <a
              href="#caviar"
              className="t-label bg-ink px-6 py-4 text-primary-foreground transition-colors hover:bg-ink/85"
            >
              Shop caviar
            </a>
            <a
              href="#visit"
              className="t-label border border-ink/40 px-6 py-4 text-ink transition-colors hover:border-ink"
            >
              Visit the shop
            </a>
          </div>
        </div>
      </div>
    </HeroScroll>
  )
}
