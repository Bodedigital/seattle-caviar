import { Reveal } from './reveal'

export function Statement() {
  return (
    <section
      aria-labelledby="statement-title"
      className="flex min-h-svh items-center justify-center px-5 py-28 md:px-10 md:py-40"
    >
      <div className="mx-auto flex max-w-3xl flex-col items-center gap-8 text-center">
        <Reveal>
          <p className="t-label text-muted-foreground">Seattle Caviar Co.</p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 id="statement-title" className="text-balance font-serif text-4xl leading-tight md:text-6xl">
            An everyday indulgence, chosen with care.
          </h2>
        </Reveal>
        <Reveal delay={0.16}>
          <p className="max-w-xl text-pretty leading-relaxed text-muted-foreground">
            We source only sustainable, farm-raised caviar from producers we know well, pack every tin to order in
            our shop on Eastlake, and send it out the same day. Exceptional caviar, without the ceremony.
          </p>
        </Reveal>
        <Reveal delay={0.24}>
          <a href="#" className="t-label link-line">
            Our story
          </a>
        </Reveal>
      </div>
    </section>
  )
}
