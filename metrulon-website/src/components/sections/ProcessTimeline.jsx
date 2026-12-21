'use client'

import { useEffect, useRef } from 'react'
import { processSteps } from '@/data/content'
import Reveal from '@/components/motion/Reveal'

/** Numbered process steps. A line draws down the left as the section scrolls through the viewport. */
export default function ProcessTimeline() {
  const wrap = useRef(null)
  const line = useRef(null)

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const el = wrap.current
      if (!el || !line.current) return
      const r = el.getBoundingClientRect()
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height))
      line.current.style.transform = `scaleY(${p})`
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      if (line.current) line.current.style.transform = 'scaleY(1)'
      return
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <div ref={wrap} className="relative mx-auto max-w-3xl">
      <div className="absolute bottom-4 left-6 top-4 w-1 -translate-x-1/2 rounded bg-steel" aria-hidden="true">
        <div ref={line} className="h-full origin-top rounded bg-gradient-to-b from-royal to-molten" style={{ transform: 'scaleY(1)' }} />
      </div>
      <ol className="space-y-8">
        {processSteps.map((s, i) => (
          <Reveal as="li" key={s.title} variant="right" delay={60} className="relative flex gap-6 pl-0">
            <span className="relative z-10 flex size-12 shrink-0 items-center justify-center rounded-full border-4 border-white bg-navy font-mono text-sm font-medium text-white shadow">
              {String(i + 1).padStart(2, '0')}
            </span>
            <div className="pb-1 pt-1">
              <h3 className="text-2xl">{s.title}</h3>
              <p className="mt-1 leading-relaxed">{s.text}</p>
            </div>
          </Reveal>
        ))}
      </ol>
    </div>
  )
}
