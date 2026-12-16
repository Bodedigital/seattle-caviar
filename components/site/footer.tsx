import { fishShapes, fishSrc, visit } from '@/lib/content'
import { Reveal } from './reveal'

const paddle = fishShapes.paddlefish

export function Footer() {
  return (
    <footer id="visit" className="scroll-mt-20 bg-ink text-primary-foreground">
      <div className="grid md:grid-cols-2">
        <Reveal variant="image" className="aspect-[4/3] md:aspect-auto">
          <img
            src="/photos/tasting.jpg"
            alt="Osetra, white sturgeon and ikura served in glass dishes"
            className="size-full object-cover"
          />
        </Reveal>

        <div className="flex flex-col justify-between gap-16 px-5 py-16 md:px-12 md:py-20">
          <Reveal className="flex flex-col gap-5">
            <p className="t-label opacity-70">Visit</p>
            <h2 className="text-balance font-serif text-4xl leading-tight md:text-5xl">
              Come say hello on Eastlake.
            </h2>
            <p className="max-w-sm leading-relaxed opacity-75">
              Our shop is open for tastings, pickup and a good conversation about caviar.
            </p>
          </Reveal>

          <Reveal delay={0.1} className="grid gap-8 sm:grid-cols-3">
            <div className="flex flex-col gap-2">
              <p className="t-label opacity-60">Address</p>
              <address className="not-italic leading-relaxed">
                {visit.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
            </div>
            <div className="flex flex-col gap-2">
              <p className="t-label opacity-60">Hours</p>
              <p className="leading-relaxed">
                {visit.hours.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <p className="t-label opacity-60">Call</p>
              <a href="tel:+12063233005" className="leading-relaxed hover:opacity-70">
                {visit.phone}
              </a>
            </div>
          </Reveal>
        </div>
      </div>

      <div className="relative overflow-hidden border-t border-primary-foreground/15">
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-6 h-16">
          <div className="swimmer" style={{ '--w': '180px', '--dur': '48s', '--delay': '-20s' } as React.CSSProperties}>
            <img src={fishSrc('paddlefish', 5)} alt="" width={paddle.w} height={paddle.h} style={{ filter: 'none' }} />
          </div>
        </div>
        <div className="flex flex-col gap-6 px-5 pb-10 pt-28 md:flex-row md:items-end md:justify-between md:px-10">
          <img src="/logo.png" alt="Seattle Caviar Company" width={686} height={44} className="h-auto w-[240px] invert md:w-[320px]" />
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-3 text-sm opacity-75">
            <a href="#" className="hover:opacity-70">
              Shipping
            </a>
            <a href="#" className="hover:opacity-70">
              Journal
            </a>
            <a href="#" className="hover:opacity-70">
              Instagram
            </a>
            <span>© {new Date().getFullYear()} Seattle Caviar Co.</span>
          </nav>
        </div>
      </div>
    </footer>
  )
}
