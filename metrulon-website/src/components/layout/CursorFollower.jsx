'use client'

import { useEffect, useRef } from 'react'

const INTERACTIVE = 'a, button, [role="button"], summary, label, select, input[type="checkbox"], input[type="file"]'
const TEXT_FIELD = 'input:not([type="checkbox"]):not([type="file"]), textarea'

/**
 * Cursor animation for mouse users: a small dot that follows the pointer exactly and a ring that trails it.
 * The ring grows and turns orange over links and buttons, and shrinks while the button is pressed.
 * The normal cursor stays visible. Off on touch screens and when reduced motion is requested.
 * Moves with transform and opacity only.
 */
export default function CursorFollower() {
  const dot = useRef(null)
  const ring = useRef(null)

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!fine || reduce) return

    const d = dot.current
    const r = ring.current
    let tx = -100
    let ty = -100
    let rx = -100
    let ry = -100
    let scale = 1
    let targetScale = 1
    let visible = false
    let raf = 0

    const loop = () => {
      rx += (tx - rx) * 0.16
      ry += (ty - ry) * 0.16
      scale += (targetScale - scale) * 0.18
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0) scale(${scale})`
      d.style.transform = `translate3d(${tx}px, ${ty}px, 0)`
      raf = requestAnimationFrame(loop)
    }

    const show = (on) => {
      if (visible === on) return
      visible = on
      d.style.opacity = on ? '1' : '0'
      r.style.opacity = on ? '1' : '0'
    }

    const onMove = (e) => {
      tx = e.clientX
      ty = e.clientY
      if (!visible) {
        rx = tx
        ry = ty
        show(true)
      }
    }
    const onOver = (e) => {
      const el = e.target instanceof Element ? e.target : null
      const text = el?.closest(TEXT_FIELD)
      const hot = !text && el?.closest(INTERACTIVE)
      targetScale = text ? 0.5 : hot ? 1.9 : 1
      r.dataset.hot = hot ? '1' : '0'
    }
    const onDown = () => (targetScale = Math.max(0.6, targetScale * 0.7))
    const onUp = (e) => onOver(e)
    const onLeave = () => show(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerover', onOver, { passive: true })
    window.addEventListener('pointerdown', onDown)
    window.addEventListener('pointerup', onUp)
    document.documentElement.addEventListener('pointerleave', onLeave)
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerover', onOver)
      window.removeEventListener('pointerdown', onDown)
      window.removeEventListener('pointerup', onUp)
      document.documentElement.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <>
      <div ref={ring} aria-hidden="true" className="cursor-ring" style={{ opacity: 0 }} />
      <div ref={dot} aria-hidden="true" className="cursor-dot" style={{ opacity: 0 }} />
    </>
  )
}
