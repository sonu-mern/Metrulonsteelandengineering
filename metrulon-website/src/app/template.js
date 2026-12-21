'use client'

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

// The first page load shows the logo loader instead of a wipe.
let isFirstRender = true

/**
 * Page transition. A template remounts on every navigation, so each route change plays:
 * a navy panel that wipes across the screen, and a fade-up on the page content.
 * The content is never hidden in the server HTML (the fade-up is CSS and ends at opacity 1).
 */
export default function Template({ children }) {
  const reduce = useReducedMotion()
  const [skipWipe] = useState(() => {
    const first = isFirstRender
    isFirstRender = false
    return first
  })

  return (
    <>
      {!reduce && !skipWipe && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-[90] bg-navy-deep"
          initial={{ x: '-100%' }}
          animate={{ x: ['-100%', '0%', '100%'] }}
          transition={{ duration: 0.7, times: [0, 0.5, 1], ease: 'easeInOut' }}
        />
      )}
      <div className={skipWipe ? undefined : 'fade-up'}>{children}</div>
    </>
  )
}
