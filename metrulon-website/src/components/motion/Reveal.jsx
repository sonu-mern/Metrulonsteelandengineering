'use client'

import { useEffect, useRef } from 'react'
import { cn } from '@/lib/utils'

/**
 * Scroll reveal. `variant` picks the entrance: up (default), left, right, zoom, fade.
 * The content is always in the server HTML and visible without JS.
 * After hydration, only elements below the fold are hidden, then revealed when they enter the viewport.
 * Animates transform and opacity only. Reduced motion is handled in globals.css and here.
 */
export default function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className, children, ...rest }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const rect = el.getBoundingClientRect()
    if (rect.top < window.innerHeight * 0.95) return // already on screen: leave visible
    el.classList.add('rv-hidden')
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.remove('rv-hidden')
          io.disconnect()
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -6% 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <Tag
      ref={ref}
      className={cn('rv', `rv-${variant}`, className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      {...rest}
    >
      {children}
    </Tag>
  )
}
