'use client'

import { useCallback } from 'react'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

/** Generic Embla carousel. Slides are passed as children, so the cards stay server-rendered. */
export default function Carousel({ children, label }) {
  const [ref, api] = useEmblaCarousel({ align: 'start', loop: false, dragFree: false, containScroll: 'trimSnaps' })
  const prev = useCallback(() => api?.scrollPrev(), [api])
  const next = useCallback(() => api?.scrollNext(), [api])
  const btn =
    'flex size-11 items-center justify-center rounded-full border-2 border-navy text-navy hover:bg-navy hover:text-white'

  return (
    <div role="region" aria-roledescription="carousel" aria-label={label}>
      <div className="overflow-hidden" ref={ref}>
        <div className="-ml-5 flex">
          {Array.isArray(children)
            ? children.map((c, i) => (
                <div key={i} className="min-w-0 shrink-0 basis-[85%] pl-5 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                  {c}
                </div>
              ))
            : children}
        </div>
      </div>
      <div className="mt-6 flex justify-end gap-2">
        <button type="button" onClick={prev} aria-label="Previous slides" className={btn}>
          <ChevronLeft className="size-5" aria-hidden="true" />
        </button>
        <button type="button" onClick={next} aria-label="Next slides" className={btn}>
          <ChevronRight className="size-5" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
