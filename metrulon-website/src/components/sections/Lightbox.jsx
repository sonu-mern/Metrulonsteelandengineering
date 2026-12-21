'use client'

import { useEffect, useRef } from 'react'
import Image from 'next/image'
import useEmblaCarousel from 'embla-carousel-react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'

/** Full-screen gallery viewer with swipe (Embla), arrow keys and Escape. Loaded with next/dynamic. */
export default function Lightbox({ photos, start = 0, onClose }) {
  const [ref, api] = useEmblaCarousel({ startIndex: start, loop: true })
  const closeRef = useRef(null)

  useEffect(() => {
    const prev = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') api?.scrollPrev()
      if (e.key === 'ArrowRight') api?.scrollNext()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prev?.focus?.()
    }
  }, [api, onClose])

  const btn = 'absolute top-1/2 flex size-12 -translate-y-1/2 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/30'

  return (
    <div role="dialog" aria-modal="true" aria-label="Photo gallery" className="fixed inset-0 z-[120] bg-navy-deep/95">
      <button ref={closeRef} type="button" onClick={onClose} aria-label="Close gallery" className="absolute right-3 top-3 z-10 flex size-12 items-center justify-center text-white">
        <X className="size-7" aria-hidden="true" />
      </button>
      <div className="h-full overflow-hidden" ref={ref}>
        <div className="flex h-full">
          {photos.map((p) => (
            <div key={p.src} className="relative h-full min-w-0 shrink-0 basis-full">
              <Image src={p.src} alt={p.alt} fill sizes="100vw" className="object-contain p-4 sm:p-12" />
            </div>
          ))}
        </div>
      </div>
      <button type="button" onClick={() => api?.scrollPrev()} aria-label="Previous photo" className={`${btn} left-3`}>
        <ChevronLeft className="size-6" aria-hidden="true" />
      </button>
      <button type="button" onClick={() => api?.scrollNext()} aria-label="Next photo" className={`${btn} right-3`}>
        <ChevronRight className="size-6" aria-hidden="true" />
      </button>
    </div>
  )
}
