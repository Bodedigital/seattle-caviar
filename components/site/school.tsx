import { fishShapes, fishSrc, type Species } from '@/lib/content'

type Swimmer = {
  species: Species
  n: number
  top: string
  scale: number
  dur: number
  offset: number
  rest: string
}

// Lanes are staggered like the brand comp; offset is how far through its loop each fish starts.
const school: Swimmer[] = [
  { species: 'sockeye', n: 1, top: '13%', scale: 0.85, dur: 92, offset: 0.62, rest: '38vw' },
  { species: 'white-sturgeon', n: 7, top: '19%', scale: 1.05, dur: 118, offset: 0.12, rest: '6vw' },
  { species: 'shovelnose', n: 1, top: '15%', scale: 0.8, dur: 104, offset: 0.9, rest: '70vw' },
  { species: 'sockeye', n: 2, top: '30%', scale: 0.9, dur: 86, offset: 0.78, rest: '74vw' },
  { species: 'steelhead', n: 7, top: '36%', scale: 0.85, dur: 98, offset: 0.2, rest: '4vw' },
  { species: 'white-sturgeon', n: 1, top: '33%', scale: 1.1, dur: 130, offset: 0.48, rest: '36vw' },
  { species: 'osetra', n: 7, top: '50%', scale: 1, dur: 124, offset: 0.06, rest: '-6vw' },
  { species: 'paddlefish', n: 7, top: '52%', scale: 0.95, dur: 96, offset: 0.4, rest: '30vw' },
  { species: 'paddlefish', n: 2, top: '46%', scale: 0.9, dur: 88, offset: 0.86, rest: '78vw' },
  { species: 'sockeye', n: 4, top: '64%', scale: 0.95, dur: 110, offset: 0.55, rest: '42vw' },
  { species: 'shovelnose', n: 1, top: '62%', scale: 0.9, dur: 140, offset: 0.97, rest: '62vw' },
  { species: 'paddlefish', n: 1, top: '71%', scale: 0.85, dur: 100, offset: 0.27, rest: '10vw' },
  { species: 'osetra', n: 1, top: '75%', scale: 0.95, dur: 116, offset: 0.72, rest: '66vw' },
]

export function School() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {school.map((fish, i) => {
        const shape = fishShapes[fish.species]
        const width = `clamp(${Math.round(shape.w * fish.scale * 0.55)}px, ${((shape.w * fish.scale) / 14).toFixed(1)}vw, ${Math.round(shape.w * fish.scale)}px)`
        return (
          <div
            key={i}
            className="swimmer"
            data-flip={shape.facesLeft}
            style={
              {
                top: fish.top,
                '--w': width,
                '--dur': `${fish.dur}s`,
                '--delay': `${-fish.offset * fish.dur}s`,
                '--bob': `${5 + (i % 4) * 1.3}s`,
                '--rest': fish.rest,
              } as React.CSSProperties
            }
          >
            <div className="swimmer-body">
              <img src={fishSrc(fish.species, fish.n)} alt="" width={shape.w} height={shape.h} />
            </div>
          </div>
        )
      })}
    </div>
  )
}
