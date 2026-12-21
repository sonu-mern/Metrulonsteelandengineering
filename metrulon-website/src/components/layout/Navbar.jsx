'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ChevronDown, ListChecks, Mail, MapPin, Menu, Phone, X } from 'lucide-react'
import Logo from './Logo'
import Icon from '@/components/ui/Icon'
import MagneticCta from '@/components/ui/MagneticCta'
import { categories } from '@/data/categories'
import { company } from '@/data/company'
import { useEnquiry } from '@/context/EnquiryContext'
import { cn } from '@/lib/utils'

const links = [
  { href: '/industries', label: 'Industries' },
  { href: '/quality', label: 'Quality' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/about', label: 'About' },
  { href: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const pathname = usePathname()
  const { count } = useEnquiry()
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [mega, setMega] = useState(false)
  const [drawer, setDrawer] = useState(false)
  const lastY = useRef(0)
  const closeTimer = useRef(null)

  useEffect(() => {
    let ticking = false
    const onScroll = () => {
      if (ticking) return
      ticking = true
      requestAnimationFrame(() => {
        const y = window.scrollY
        setScrolled(y > 40)
        if (y > 200 && y > lastY.current + 6) setHidden(true)
        else if (y < lastY.current - 6 || y < 200) setHidden(false)
        lastY.current = y
        ticking = false
      })
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = drawer ? 'hidden' : ''
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setDrawer(false)
        setMega(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [drawer])

  const closeAll = () => {
    setMega(false)
    setDrawer(false)
  }
  const openMega = () => {
    clearTimeout(closeTimer.current)
    setMega(true)
  }
  const delayClose = () => {
    closeTimer.current = setTimeout(() => setMega(false), 150)
  }

  const active = (href) => pathname === href || pathname.startsWith(`${href}/`)

  return (
    <>
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-transform duration-300',
        hidden && !mega && !drawer ? '-translate-y-full' : 'translate-y-0',
      )}
    >
      {/* Top bar: contact details from src/data/company.js */}
      <div
        className={cn(
          'hidden bg-navy-deep text-xs text-steel-light transition-all duration-300 lg:block',
          scrolled ? 'h-0 overflow-hidden opacity-0' : 'h-9 opacity-100',
        )}
      >
        <div className="container-x flex h-9 items-center justify-between">
          <p className="flex items-center gap-2">
            <MapPin className="size-3.5" aria-hidden="true" />
            Mumbai office, plants in Vasai
          </p>
          <div className="flex items-center gap-5">
            <a href={`tel:${company.phone}`} className="flex items-center gap-1.5 hover:text-white">
              <Phone className="size-3.5" aria-hidden="true" />
              {company.phoneDisplay}
            </a>
            <a href={`mailto:${company.email}`} className="flex items-center gap-1.5 hover:text-white">
              <Mail className="size-3.5" aria-hidden="true" />
              {company.email}
            </a>
          </div>
        </div>
      </div>

      <div
        className={cn(
          'border-b transition-all duration-300',
          scrolled
            ? 'border-steel/50 bg-white/85 shadow-md backdrop-blur-md'
            : 'border-transparent bg-white',
        )}
      >
        <div className={cn('container-x flex items-center justify-between transition-all duration-300', scrolled ? 'h-16' : 'h-20')}>
          <Logo small={scrolled} />

          <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
            <div onMouseEnter={openMega} onMouseLeave={delayClose} className="relative">
              <button
                type="button"
                aria-expanded={mega}
                aria-controls="mega-menu"
                onClick={() => setMega((v) => !v)}
                onFocus={openMega}
                className={cn(
                  'flex min-h-11 items-center gap-1 px-3 font-display text-lg font-semibold uppercase tracking-wider text-navy hover:text-royal',
                  active('/products') && 'text-royal',
                )}
              >
                Products
                <ChevronDown className={cn('size-4 transition-transform', mega && 'rotate-180')} aria-hidden="true" />
              </button>
            </div>
            {links.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active(l.href) ? 'page' : undefined}
                className={cn(
                  'flex min-h-11 items-center px-3 font-display text-lg font-semibold uppercase tracking-wider text-navy hover:text-royal',
                  active(l.href) && 'text-royal',
                )}
              >
                {l.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href="/enquiry"
              aria-label={`Enquiry list, ${count} items`}
              className="relative flex size-11 items-center justify-center text-navy hover:text-royal"
            >
              <ListChecks className="size-6" aria-hidden="true" />
              {count > 0 && (
                <span className="absolute right-0.5 top-0.5 flex size-5 items-center justify-center rounded-full bg-molten text-[0.7rem] font-bold text-navy-deep">
                  {count}
                </span>
              )}
            </Link>
            <MagneticCta href="/contact" className="hidden !py-2 sm:inline-flex">
              Get a Quote
            </MagneticCta>
            <button
              type="button"
              onClick={() => setDrawer(true)}
              aria-label="Open menu"
              className="flex size-11 items-center justify-center text-navy lg:hidden"
            >
              <Menu className="size-7" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Mega menu */}
        <div
          id="mega-menu"
          onMouseEnter={openMega}
          onMouseLeave={delayClose}
          className={cn(
            'absolute inset-x-0 top-full hidden border-t-4 border-molten bg-white shadow-xl lg:block',
            mega ? 'visible opacity-100' : 'invisible opacity-0',
            'transition-opacity duration-200',
          )}
        >
          <div className="container-x grid grid-cols-4 gap-2 py-6">
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/products/${c.slug}`}
                onClick={closeAll}
                tabIndex={mega ? 0 : -1}
                className="group flex gap-3 rounded-sm p-3 hover:bg-steel-light"
              >
                <span className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-navy text-white group-hover:bg-royal">
                  <Icon name={c.icon} className="size-5" />
                </span>
                <span>
                  <span className="block font-display text-lg font-semibold uppercase leading-tight text-navy">{c.name}</span>
                  <span className="mt-0.5 block text-xs leading-snug">{c.short}</span>
                </span>
              </Link>
            ))}
          </div>
          <div className="bg-steel-light py-2 text-center text-sm">
            <Link href="/products" onClick={closeAll} tabIndex={mega ? 0 : -1} className="font-semibold text-navy hover:text-royal">
              View the full catalogue
            </Link>
          </div>
        </div>
      </div>
    </header>

      {/* Mobile drawer: kept outside <header> because the header's transform would otherwise
          become the containing block for this fixed overlay and clip it to the header height. */}
      <div
        className={cn('fixed inset-0 z-50 lg:hidden', drawer ? 'visible' : 'invisible')}
        aria-hidden={!drawer}
      >
        <div
          className={cn('absolute inset-0 bg-navy-deep/70 transition-opacity duration-300', drawer ? 'opacity-100' : 'opacity-0')}
          onClick={() => setDrawer(false)}
        />
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          className={cn(
            'absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col overflow-y-auto bg-white p-5 transition-transform duration-300',
            drawer ? 'translate-x-0' : 'translate-x-full',
          )}
        >
          <div className="flex items-center justify-between">
            <Logo small />
            <button type="button" onClick={() => setDrawer(false)} aria-label="Close menu" className="flex size-11 items-center justify-center">
              <X className="size-6" aria-hidden="true" />
            </button>
          </div>
          <nav aria-label="Mobile" className="mt-6 flex flex-col">
            <p className="font-mono text-xs uppercase tracking-widest text-royal">Products</p>
            {categories.map((c) => (
              <Link
                key={c.slug}
                href={`/products/${c.slug}`}
                onClick={closeAll}
                tabIndex={drawer ? 0 : -1}
                className="flex min-h-11 items-center gap-3 border-b border-steel-light py-2 text-navy"
              >
                <Icon name={c.icon} className="size-5 text-royal" />
                {c.name}
              </Link>
            ))}
            <div className="mt-4 flex flex-col">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={closeAll}
                  tabIndex={drawer ? 0 : -1}
                  className="flex min-h-11 items-center border-b border-steel-light py-2 font-display text-xl font-semibold uppercase tracking-wide text-navy"
                >
                  {l.label}
                </Link>
              ))}
            </div>
          </nav>
          <Link
            href="/contact"
            onClick={closeAll}
            tabIndex={drawer ? 0 : -1}
            className="mt-6 flex min-h-12 items-center justify-center rounded-sm bg-molten font-display text-lg font-semibold uppercase tracking-wider text-navy-deep"
          >
            Get a Quote
          </Link>
          <a href={`tel:${company.phone}`} className="mt-4 flex min-h-11 items-center justify-center gap-2 text-navy">
            <Phone className="size-4" aria-hidden="true" />
            {company.phoneDisplay}
          </a>
        </div>
      </div>
    </>
  )
}
