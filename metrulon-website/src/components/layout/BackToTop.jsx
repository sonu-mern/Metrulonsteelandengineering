'use client'

import { ArrowUp } from 'lucide-react'

export default function BackToTop() {
  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="inline-flex min-h-11 items-center gap-2 text-sm text-steel-light hover:text-white"
    >
      <ArrowUp className="size-4" aria-hidden="true" />
      Back to top
    </button>
  )
}
