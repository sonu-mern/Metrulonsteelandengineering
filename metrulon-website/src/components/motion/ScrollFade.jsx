'use client'

import { useEffect, useRef } from 'react'

/**
 * Scroll-linked effect: as the page scrolls down, the content drifts up a little slower than the page
 * and fades out. Transform and opacity only. Off for reduced motion.
 */
export default function ScrollFade({ children, className, speed = 0.15, distance = 520 }) {
  const ref = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current
    let raf = 0
    const update = () => {
      raf = 0
      const y = Math.min(window.scrollY, distance * 1.5)
      el.style.transform = `translate3d(0, ${y * speed}px, 0)`
      el.style.opacity = String(Math.max(0, 1 - y / distance))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [speed, distance])

  return (
    <div ref={ref} className={className} style={{ willChange: 'transform, opacity' }}>
      {children}
    </div>
  )
}
