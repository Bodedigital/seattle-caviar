import { services } from '@/lib/content'
import { Reveal } from './reveal'

export function Services() {
  return (
    <section aria-label="Delivery and pickup" className="px-5 py-24 md:px-10 md:py-28">
      <ul className="grid gap-12 md:grid-cols-3 md:gap-10">
        {services.map((service, i) => (
          <Reveal as="li" key={service.title} delay={i * 0.08} className="flex flex-col gap-3 border-t border-ink pt-6">
            <h3 className="font-serif text-2xl md:text-3xl">{service.title}</h3>
            <p className="max-w-xs text-sm leading-relaxed text-muted-foreground">{service.body}</p>
          </Reveal>
        ))}
      </ul>
    </section>
  )
}
