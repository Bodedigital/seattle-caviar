import { compare, fishShapes, fishSrc } from '@/lib/content'
import { Reveal } from './reveal'

export function Compare() {
  return (
    <section aria-labelledby="compare-title" className="paper px-5 py-28 md:px-10 md:py-36">
      <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-5 text-center">
        <p className="t-label">Where to begin</p>
        <h2 id="compare-title" className="text-balance font-serif text-4xl leading-tight md:text-6xl">
          Two caviars, two characters.
        </h2>
        <p className="text-pretty leading-relaxed">
          New to caviar, or buying for someone who is? Start with the one that sounds most like you.
        </p>
      </Reveal>

      <div className="mx-auto mt-20 grid max-w-5xl gap-20 md:grid-cols-2 md:gap-12">
        {compare.map((item, i) => {
          const shape = fishShapes[item.fish.species]
          return (
            <Reveal key={item.name} delay={i * 0.12} className="flex flex-col items-center gap-6 text-center">
              <div className="swimmer-body w-[78%] max-w-[392px]" style={{ '--bob': `${6 + i}s` } as React.CSSProperties}>
                <img
                  src={fishSrc(item.fish.species, item.fish.n)}
                  alt=""
                  width={shape.w}
                  height={shape.h}
                  className="h-auto w-full"
                  style={{
                    transform: shape.facesLeft ? 'scaleX(-1)' : undefined,
                    filter: 'drop-shadow(0 14px 9px rgb(31 43 56 / 0.18))',
                  }}
                />
              </div>
              <h3 className="mt-4 font-serif text-3xl md:text-4xl">{item.name}</h3>
              <p className="t-label">{item.words}</p>
              <p className="max-w-sm text-pretty leading-relaxed">{item.body}</p>
              <a href="#caviar" className="t-label link-line mt-2">
                Shop {item.name}
              </a>
            </Reveal>
          )
        })}
      </div>
    </section>
  )
}
