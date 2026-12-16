'use client'

import { useState } from 'react'
import type { Product } from '@/lib/content'
import { cn } from '@/lib/utils'

export function ProductCard({ product }: { product: Product }) {
  const [size, setSize] = useState(0)
  const [added, setAdded] = useState(false)
  const current = product.sizes[size]

  return (
    <article className="flex flex-col gap-6">
      <div className="overflow-hidden bg-background">
        <img
          src={product.image || '/placeholder.svg'}
          alt={`${product.name} caviar in an open Seattle Caviar tin`}
          width={1024}
          height={562}
          className="aspect-[16/10] w-full object-contain transition-transform duration-700 ease-out hover:scale-[1.03]"
        />
      </div>

      <div className="flex items-baseline justify-between gap-4">
        <h3 className="font-serif text-3xl leading-none md:text-4xl">{product.name}</h3>
        <p className="shrink-0 tabular-nums">${current.price}</p>
      </div>
      <p className="-mt-3 text-sm text-muted-foreground">
        <span className="italic">{product.latin}</span> · {product.origin}
      </p>
      <p className="leading-relaxed">{product.note}</p>

      <div className="flex items-center justify-between gap-4 border-t border-border pt-5">
        <fieldset className="flex gap-2">
          <legend className="sr-only">Tin size</legend>
          {product.sizes.map((s, i) => (
            <label
              key={s.label}
              className={cn(
                'cursor-pointer border px-3 py-2 text-sm transition-colors has-[:focus-visible]:outline-2',
                i === size ? 'border-ink bg-ink text-primary-foreground' : 'border-input hover:border-ink',
              )}
            >
              <input
                type="radio"
                name={`size-${product.name}`}
                className="sr-only"
                checked={i === size}
                onChange={() => setSize(i)}
              />
              {s.label}
            </label>
          ))}
        </fieldset>
        <button
          type="button"
          onClick={() => {
            setAdded(true)
            window.setTimeout(() => setAdded(false), 1600)
          }}
          className="t-label border border-ink px-5 py-3 transition-colors hover:bg-ink hover:text-primary-foreground"
        >
          <span aria-live="polite">{added ? 'Added' : 'Add to cart'}</span>
        </button>
      </div>
    </article>
  )
}
