'use client'

import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import ProductCard from './ProductCard'
import { cn } from '@/lib/utils'

/** Category filter and search. The full list is server-rendered first, then filtered in the browser. */
export default function ProductBrowser({ products, categories }) {
  const [cat, setCat] = useState('all')
  const [q, setQ] = useState('')

  const shown = useMemo(() => {
    const term = q.trim().toLowerCase()
    return products.filter((p) => {
      if (cat !== 'all' && p.category !== cat) return false
      if (!term) return true
      return [p.name, p.short, ...p.grades, ...p.standards].join(' ').toLowerCase().includes(term)
    })
  }, [products, cat, q])

  const chip = (active) =>
    cn(
      'min-h-11 rounded-sm border px-3 py-2 text-sm font-medium transition-colors',
      active ? 'border-navy bg-navy text-white' : 'border-steel bg-white text-navy hover:border-navy',
    )

  return (
    <div>
      <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          <button type="button" className={chip(cat === 'all')} aria-pressed={cat === 'all'} onClick={() => setCat('all')}>
            All
          </button>
          {categories.map((c) => (
            <button key={c.slug} type="button" className={chip(cat === c.slug)} aria-pressed={cat === c.slug} onClick={() => setCat(c.slug)}>
              {c.name}
            </button>
          ))}
        </div>
        <div className="relative w-full lg:w-80">
          <label htmlFor="product-search" className="sr-only">
            Search products, grades or standards
          </label>
          <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-gunmetal" aria-hidden="true" />
          <input
            id="product-search"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search: A106, 316L, weld neck"
            className="min-h-11 w-full rounded-sm border border-steel bg-white py-2 pl-9 pr-3 text-navy-deep"
          />
        </div>
      </div>

      <p className="mt-4 text-sm" aria-live="polite">
        Showing {shown.length} of {products.length} products
      </p>

      {shown.length === 0 ? (
        <p className="mt-8 rounded-sm bg-steel-light p-6">
          No product matches your search. Send us your requirement on the contact page and we will quote the item.
        </p>
      ) : (
        <ul className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {shown.map((p, i) => (
            <li key={`${p.category}-${p.slug}`}>
              <ProductCard product={p} priority={i < 4} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
