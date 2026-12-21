'use client'

import dynamic from 'next/dynamic'
import { useEffect, useRef, useState } from 'react'

const MapEmbed = dynamic(() => import('./MapEmbed'), {
  ssr: false,
  loading: () => <div className="h-full min-h-60 w-full animate-pulse bg-steel/40" />,
})

/** Mounts the map only when the block scrolls near the viewport. */
export default function LazyMap({ className = 'h-72 w-full' }) {
  const ref = useRef(null)
  const [show, setShow] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShow(true)
          io.disconnect()
        }
      },
      { rootMargin: '300px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={className}>
      {show ? <MapEmbed className="h-full w-full" /> : <div className="h-full w-full bg-steel/40" />}
    </div>
  )
}
