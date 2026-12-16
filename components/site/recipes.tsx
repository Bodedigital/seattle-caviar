import { recipes } from '@/lib/content'
import { Reveal } from './reveal'

export function Recipes() {
  return (
    <section id="kitchen" aria-labelledby="kitchen-title" className="scroll-mt-20 px-5 py-28 md:px-10 md:py-40">
      <div className="grid gap-12 lg:grid-cols-[1fr_2.4fr] lg:gap-16">
        <Reveal className="flex flex-col items-start gap-6">
          <p className="t-label text-muted-foreground">Recipes</p>
          <h2 id="kitchen-title" className="font-serif text-4xl leading-none md:text-5xl">
            The Family Kitchen
          </h2>
          <p className="max-w-xs leading-relaxed text-muted-foreground">
            Simple ways to serve caviar at home, tested at our own table.
          </p>
          <a href="#" className="t-label link-line">
            All recipes
          </a>
        </Reveal>

        <ul className="grid gap-12 sm:grid-cols-3 sm:gap-6">
          {recipes.map((recipe, i) => (
            <Reveal as="li" key={recipe.title} delay={i * 0.1}>
              <a href="#" className="group flex flex-col gap-5">
                <div className="overflow-hidden bg-fog">
                  <img
                    src={recipe.image || '/placeholder.svg'}
                    alt={recipe.title}
                    className="aspect-[4/5] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
                <h3 className="text-balance font-serif text-2xl leading-tight">{recipe.title}</h3>
                <p className="-mt-2 text-sm leading-relaxed text-muted-foreground">{recipe.note}</p>
              </a>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
