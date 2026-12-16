import { fishShapes, fishSrc, type Species } from '@/lib/content'
import { cn } from '@/lib/utils'
import { Reveal } from './reveal'
import { ScrollProgress } from './scroll-progress'

type DiptychProps = {
  photo: string
  photoAlt: string
  species: Species
  caption: string
  title: string
  body: string
  cta: string
  reverse?: boolean
}

export function Diptych({ photo, photoAlt, species, caption, title, body, cta, reverse }: DiptychProps) {
  const shape = fishShapes[species]
  // Any fill of the species shares the silhouette; the flat navy fill is the cleanest mask.
  const mask = `url(${fishSrc(species, 6)})`

  return (
    <ScrollProgress className={cn('grid md:grid-cols-2', reverse && 'md:[&>*:first-child]:order-2')}>
      <Reveal variant="image" className="aspect-square md:aspect-auto">
        <img src={photo || '/placeholder.svg'} alt={photoAlt} className="size-full object-cover" />
      </Reveal>

      <div className="flex aspect-square flex-col items-center justify-between bg-background px-6 py-10 text-center md:aspect-auto md:min-h-[min(50vw,820px)] md:px-12 md:py-14">
        <p className="t-label text-muted-foreground">{caption}</p>

        <Reveal className="w-full">
          <div
            role="img"
            aria-label={`${caption} silhouette filled with the photograph beside it`}
            className="fish-mask mx-auto"
            style={{
              width: 'min(76%, 460px)',
              aspectRatio: `${shape.w} / ${shape.h}`,
              WebkitMaskImage: mask,
              maskImage: mask,
              backgroundImage: `url(${photo})`,
              transform: shape.facesLeft ? 'scaleX(-1)' : undefined,
              filter: 'drop-shadow(0 14px 9px rgb(31 43 56 / 0.14))',
            }}
          />
        </Reveal>

        <Reveal className="flex max-w-sm flex-col items-center gap-4">
          <h2 className="text-balance font-serif text-3xl leading-tight md:text-4xl">{title}</h2>
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground">{body}</p>
          <a href="#" className="t-label link-line mt-2">
            {cta}
          </a>
        </Reveal>
      </div>
    </ScrollProgress>
  )
}
