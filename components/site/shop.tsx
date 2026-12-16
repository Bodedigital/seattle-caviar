import { cellar, featured } from '@/lib/content'
import { ProductCard } from './product-card'
import { Reveal } from './reveal'

export function Shop() {
  return (
    <section id="caviar" aria-labelledby="shop-title" className="scroll-mt-20 px-5 pb-28 md:px-10 md:pb-40">
      <Reveal className="flex items-end justify-between gap-6 border-t border-border pt-8">
        <h2 id="shop-title" className="font-serif text-3xl leading-none md:text-5xl">
          100% sustainable caviar
        </h2>
        <a href="#" className="t-label link-line shrink-0">
          Shop all
        </a>
      </Reveal>

      <div className="mt-14 grid gap-16 md:grid-cols-2 md:gap-10">
        {featured.map((product, i) => (
          <Reveal key={product.name} delay={i * 0.1}>
            <ProductCard product={product} />
          </Reveal>
        ))}
      </div>

      <ul className="mt-24 grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-4">
        {cellar.map((item, i) => (
          <Reveal as="li" key={item.name} delay={i * 0.07}>
            <a href="#" className="group flex flex-col gap-4">
              <div className="overflow-hidden bg-background">
                <img
                  src={item.image || '/placeholder.svg'}
                  alt={item.name}
                  width={1024}
                  height={562}
                  className="aspect-[4/3] w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="flex flex-col gap-1 border-t border-border pt-4">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-serif text-xl leading-tight md:text-2xl">{item.name}</h3>
                  <span className="shrink-0 text-sm tabular-nums">${item.price}</span>
                </div>
                <p className="text-sm text-muted-foreground">{item.detail}</p>
              </div>
            </a>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
