'use client'

import { useRef } from 'react'
import Link from 'next/link'
import { buttonClass } from './Button'

/** Orange CTA link that is pulled slightly toward the cursor. Transform only; off for reduced motion. */
export default function MagneticCta({ href, children, className, variant = 'cta' }) {
  const ref = useRef(null)

  const move = (e) => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const r = el.getBoundingClientRect()
    const x = (e.clientX - (r.left + r.width / 2)) * 0.25
    const y = (e.clientY - (r.top + r.height / 2)) * 0.25
    el.style.transform = `translate(${x}px, ${y}px)`
  }
  const leave = () => {
    if (ref.current) ref.current.style.transform = ''
  }

  return (
    <Link
      ref={ref}
      href={href}
      onMouseMove={move}
      onMouseLeave={leave}
      className={buttonClass(variant, `will-change-transform transition-transform ${className || ''}`)}
    >
      {children}
    </Link>
  )
}
