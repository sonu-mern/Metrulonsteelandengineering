'use client'

import { useRef, useState } from 'react'
import { materials } from '@/data/content'
import { cn } from '@/lib/utils'

/** Tabbed material grid. All panels are rendered in the HTML; inactive panels use the `hidden` attribute. */
export default function MaterialGrid() {
  const [active, setActive] = useState(materials[0].id)
  const tabs = useRef([])

  const onKey = (e, i) => {
    let n = i
    if (e.key === 'ArrowRight') n = (i + 1) % materials.length
    else if (e.key === 'ArrowLeft') n = (i - 1 + materials.length) % materials.length
    else return
    e.preventDefault()
    setActive(materials[n].id)
    tabs.current[n]?.focus()
  }

  return (
    <div>
      <div role="tablist" aria-label="Material families" className="flex flex-wrap gap-2">
        {materials.map((m, i) => (
          <button
            key={m.id}
            ref={(el) => (tabs.current[i] = el)}
            role="tab"
            id={`tab-${m.id}`}
            aria-selected={active === m.id}
            aria-controls={`panel-${m.id}`}
            tabIndex={active === m.id ? 0 : -1}
            onClick={() => setActive(m.id)}
            onKeyDown={(e) => onKey(e, i)}
            className={cn(
              'min-h-11 rounded-sm border px-4 py-2 font-display text-lg font-semibold uppercase tracking-wider transition-colors',
              active === m.id
                ? 'border-molten bg-molten text-navy-deep'
                : 'border-white/30 text-white hover:border-white hover:bg-white/10',
            )}
          >
            {m.name}
          </button>
        ))}
      </div>

      {materials.map((m) => (
        <div
          key={m.id}
          role="tabpanel"
          id={`panel-${m.id}`}
          aria-labelledby={`tab-${m.id}`}
          hidden={active !== m.id}
          className="mt-8 grid gap-8 md:grid-cols-[2fr_1fr]"
        >
          <div>
            <h3 className="text-2xl">Grades</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {m.grades.map((g) => (
                <li key={g} className="chip">
                  {g}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-2xl">Standards</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {m.standards.map((s) => (
                <li key={s} className="chip">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  )
}
