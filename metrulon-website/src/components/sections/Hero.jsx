'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import WatchButton from './WatchButton'
import Button from '@/components/ui/Button'
import MagneticCta from '@/components/ui/MagneticCta'
import { heroSlides, heroVideo } from '@/data/media'
import { cn } from '@/lib/utils'

const AUTOPLAY_MS = 6500
const standards = ['ASTM', 'ASME', 'EN', 'BS', 'IBR']

// Play the video only on wide screens and when the visitor has not asked to save data.
function subscribe(cb) {
  const mq = window.matchMedia('(min-width: 768px)')
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
function canPlay() {
  const conn = navigator.connection
  const slow = conn && (conn.saveData || /(^|-)2g$/.test(conn.effectiveType || ''))
  return window.matchMedia('(min-width: 768px)').matches && !slow
}

/**
 * Hero slider. All slides are in the server HTML (inactive ones are invisible and inert, not display:none).
 * Auto-advances, pauses on hover and focus, supports arrows, dots, keyboard and swipe.
 * The pointer drives a spotlight and a slight background shift (transform only).
 */
export default function Hero() {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const section = useRef(null)
  const bg = useRef(null)
  const scrollBg = useRef(null)
  const content = useRef(null)
  const glow = useRef(null)
  const video = useRef(null)
  const touchX = useRef(null)
  const playVideo = useSyncExternalStore(subscribe, canPlay, () => false) && heroVideo.enabled
  const count = heroSlides.length

  const go = useCallback((n) => setIndex(((n % count) + count) % count), [count])

  useEffect(() => {
    if (paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const t = setTimeout(() => setIndex((i) => (i + 1) % count), AUTOPLAY_MS)
    return () => clearTimeout(t)
  }, [index, paused, count])

  // Scroll-out: the background moves slower than the page, the text drifts up and fades.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      raf = 0
      const y = Math.min(window.scrollY, 1200)
      if (scrollBg.current) scrollBg.current.style.transform = `translate3d(0, ${y * 0.3}px, 0)`
      if (content.current) {
        content.current.style.transform = `translate3d(0, ${y * 0.15}px, 0)`
        content.current.style.opacity = String(Math.max(0, 1 - y / 650))
      }
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    const v = video.current
    if (!v) return
    if (index === 0) v.play().catch(() => {})
    else v.pause()
  }, [index, playVideo])

  const onPointerMove = (e) => {
    if (e.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = section.current
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    requestAnimationFrame(() => {
      if (glow.current) glow.current.style.transform = `translate3d(${x - 300}px, ${y - 300}px, 0)`
      if (bg.current) bg.current.style.transform = `translate3d(${(x / rect.width - 0.5) * -24}px, ${(y / rect.height - 0.5) * -16}px, 0) scale(1.06)`
    })
  }

  const onKeyDown = (e) => {
    if (e.key === 'ArrowRight') go(index + 1)
    if (e.key === 'ArrowLeft') go(index - 1)
  }

  return (
    <section
      ref={section}
      aria-roledescription="carousel"
      aria-label="Featured products and services"
      className="blueprint slant-bottom relative overflow-hidden text-white"
      onPointerMove={onPointerMove}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      onKeyDown={onKeyDown}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1))
        touchX.current = null
      }}
    >
      {/* Backgrounds */}
      <div ref={scrollBg} className="absolute inset-0 will-change-transform" aria-hidden="true">
      <div ref={bg} className="absolute -inset-4 transition-transform duration-500 ease-out will-change-transform" aria-hidden="true">
        {heroSlides.map((s, i) => (
          <div key={s.image} className={cn('slide-bg absolute inset-0', i === index && 'is-active')}>
            <Image
              src={s.image}
              alt=""
              fill
              sizes="100vw"
              priority={i === 0}
              className="object-cover"
            />
            {i === 0 && playVideo && (
              <video
                ref={video}
                className="absolute inset-0 h-full w-full object-cover"
                src={heroVideo.src}
                poster={heroVideo.poster}
                muted
                loop
                playsInline
                preload="metadata"
              />
            )}
          </div>
        ))}
      </div>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/90 via-navy-deep/65 to-navy/35" aria-hidden="true" />
      <div
        ref={glow}
        className="pointer-events-none absolute left-0 top-0 hidden size-[600px] rounded-full bg-[radial-gradient(circle,rgba(31,95,209,0.35),transparent_65%)] md:block"
        style={{ transform: 'translate3d(-700px, -700px, 0)' }}
        aria-hidden="true"
      />

      {/* Slides: all stacked in one grid cell, so the section takes the height of the tallest slide */}
      <div ref={content} className="container-x relative grid min-h-[92vh] items-center pb-36 pt-36">
        {heroSlides.map((s, i) => {
          const Title = i === 0 ? 'h1' : 'h2'
          const active = i === index
          return (
            <div
              key={s.eyebrow}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${count}`}
              aria-hidden={!active}
              inert={!active}
              className={cn('hero-slide col-start-1 row-start-1', active && 'is-active')}
            >
              <p className="hero-fade font-mono text-xs uppercase tracking-[0.3em] text-molten">{s.eyebrow}</p>
              <Title className="mt-4 text-5xl leading-[0.95] sm:text-7xl lg:text-8xl">
                {s.lines.map((line, n) => (
                  <span key={line} className="line-mask">
                    <span className={cn('line-in', n === s.lines.length - 1 && 'text-steel')} style={{ '--d': `${n * 0.12}s` }}>
                      {line}
                    </span>
                  </span>
                ))}
              </Title>
              <p className="hero-fade mt-6 max-w-2xl text-lg text-steel-light" style={{ '--d': '0.45s' }}>
                {s.text}
              </p>
              <div className="hero-fade mt-8 flex flex-wrap gap-3" style={{ '--d': '0.6s' }}>
                <MagneticCta href={s.cta.href}>{s.cta.label}</MagneticCta>
                {s.secondary === 'watch' ? (
                  <WatchButton />
                ) : (
                  <Button href={s.secondary.href} variant="outline">
                    {s.secondary.label}
                  </Button>
                )}
              </div>
            </div>
          )
        })}
      </div>

      {/* Controls */}
      <div className="container-x absolute inset-x-0 bottom-20 z-10 flex items-center justify-between gap-4 sm:bottom-24">
        <ul className="hidden flex-wrap gap-2 md:flex" aria-label="Standards supplied to">
          {standards.map((s) => (
            <li key={s} className="chip">
              {s}
            </li>
          ))}
        </ul>
        <div className="ml-auto flex items-center gap-3">
          <span className="font-mono text-sm text-steel-light" aria-hidden="true">
            {String(index + 1).padStart(2, '0')} / {String(count).padStart(2, '0')}
          </span>
          <div className="flex gap-1" role="group" aria-label="Choose slide">
            {heroSlides.map((s, i) => (
              <button
                key={s.eyebrow}
                type="button"
                onClick={() => go(i)}
                aria-label={`Go to slide ${i + 1}`}
                aria-current={i === index}
                className="flex h-11 w-8 items-center justify-center"
              >
                <span className={cn('h-1 rounded-full transition-all duration-300', i === index ? 'w-8 bg-molten' : 'w-4 bg-white/50')} />
              </button>
            ))}
          </div>
          <button
            type="button"
            onClick={() => go(index - 1)}
            aria-label="Previous slide"
            className="flex size-11 items-center justify-center rounded-full border-2 border-white/60 hover:bg-white hover:text-navy"
          >
            <ChevronLeft className="size-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => go(index + 1)}
            aria-label="Next slide"
            className="flex size-11 items-center justify-center rounded-full border-2 border-white/60 hover:bg-white hover:text-navy"
          >
            <ChevronRight className="size-5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}
