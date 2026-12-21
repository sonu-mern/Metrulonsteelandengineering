'use client'

import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import Link from 'next/link'
import { productsVideo } from '@/data/media'

/** Modal video player. Loaded with next/dynamic only after the visitor clicks "Watch Our Products". */
export default function VideoModal({ onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    const prev = document.activeElement
    closeRef.current?.focus()
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      prev?.focus?.()
    }
  }, [onClose])

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Product video"
      className="fixed inset-0 z-[120] flex items-center justify-center bg-navy-deep/90 p-4"
      onClick={onClose}
    >
      <div className="relative w-full max-w-4xl" onClick={(e) => e.stopPropagation()}>
        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label="Close video"
          className="absolute -top-12 right-0 flex size-11 items-center justify-center text-white"
        >
          <X className="size-7" aria-hidden="true" />
        </button>
        {productsVideo.enabled ? (
          <video
            className="aspect-video w-full bg-black"
            src={productsVideo.src}
            poster={productsVideo.poster}
            controls
            autoPlay
            playsInline
            preload="none"
          />
        ) : (
          <div className="flex aspect-video w-full flex-col items-center justify-center gap-3 bg-navy p-6 text-center text-white">
            <p className="font-display text-2xl uppercase tracking-wide">Product video coming soon</p>
            <p className="max-w-md text-steel-light">
              The video is being prepared. Meanwhile, browse the catalogue or ask our team for a plant visit.
            </p>
            <Link href="/products" onClick={onClose} className="min-h-11 py-2 font-semibold text-molten underline">
              Browse products
            </Link>
          </div>
        )}
      </div>
    </div>
  )
}
