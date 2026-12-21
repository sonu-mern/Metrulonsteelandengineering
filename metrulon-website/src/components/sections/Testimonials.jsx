'use client'

import useEmblaCarousel from 'embla-carousel-react'
import { Quote } from 'lucide-react'
import { testimonials } from '@/data/content'

/** TODO: replace placeholder testimonials in src/data/content.js with real, permitted quotes. */
export default function Testimonials() {
  const [ref, api] = useEmblaCarousel({ loop: true, align: 'start' })
  return (
    <div role="region" aria-roledescription="carousel" aria-label="Customer testimonials">
      <div className="overflow-hidden" ref={ref}>
        <div className="-ml-5 flex">
          {testimonials.map((t, i) => (
            <figure key={i} className="min-w-0 shrink-0 basis-full pl-5 md:basis-1/2">
              <div className="h-full rounded-sm border border-steel bg-white p-6">
                <Quote className="size-8 text-molten" aria-hidden="true" />
                <blockquote className="mt-3 leading-relaxed text-navy-deep">{t.quote}</blockquote>
                <figcaption className="mt-4 text-sm">
                  <strong className="text-navy">{t.name}</strong>, {t.role}
                </figcaption>
              </div>
            </figure>
          ))}
        </div>
      </div>
      <div className="mt-5 flex justify-center gap-2">
        {testimonials.map((t, i) => (
          <button
            key={i}
            type="button"
            onClick={() => api?.scrollTo(i)}
            aria-label={`Show testimonial ${i + 1}`}
            className="flex size-6 items-center justify-center"
          >
            <span className="size-2.5 rounded-full bg-navy/40" />
          </button>
        ))}
      </div>
    </div>
  )
}
