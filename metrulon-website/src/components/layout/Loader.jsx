'use client'

import { useEffect, useRef } from 'react'

/**
 * Visual overlay only: page content is already in the HTML. The orbit swoosh of the logo draws itself,
 * then the overlay fades out by CSS (max 1.5 s, works even if JS fails). Repeat visitors skip it.
 */
export default function Loader() {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let seen = false
    try {
      seen = window.localStorage.getItem('metrulon-seen') === '1'
      window.localStorage.setItem('metrulon-seen', '1')
    } catch {
      /* ignore */
    }
    if (seen || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.style.display = 'none'
    }
  }, [])

  return (
    <div ref={ref} aria-hidden="true" className="loader-overlay fixed inset-0 z-[100] flex items-center justify-center bg-navy-deep">
      <svg viewBox="0 0 120 100" className="w-40" fill="none">
        <path
          className="loader-orbit"
          d="M8 72 C30 102 100 96 114 38"
          stroke="#1F5FD1"
          strokeWidth="4"
          strokeLinecap="round"
          pathLength="1"
        />
        <path className="loader-m-left" d="M18 88 L30 88 L38 36 L60 70 L60 52 L38 16 L28 16 Z" fill="#fff" />
        <path className="loader-m-right" d="M102 88 L90 88 L82 36 L60 70 L60 52 L82 16 L92 16 Z" fill="#B8BEC7" />
      </svg>
      <style>{`
        .loader-overlay { animation: loaderOut .35s ease 1.15s forwards; }
        .loader-orbit { stroke-dasharray: 1; stroke-dashoffset: 1; animation: draw .9s ease-out .1s forwards; }
        .loader-m-left, .loader-m-right { opacity: 0; animation: fadeUp .5s ease .6s forwards; }
        @keyframes draw { to { stroke-dashoffset: 0; } }
        @keyframes loaderOut { to { opacity: 0; visibility: hidden; } }
      `}</style>
    </div>
  )
}
