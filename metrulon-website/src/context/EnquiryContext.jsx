'use client'

import { createContext, useCallback, useContext, useMemo, useSyncExternalStore } from 'react'
import { company, waLink } from '@/data/company'

const KEY = 'metrulon-enquiry-list'
const EMPTY = []

// Tiny localStorage-backed store (works with SSR: the server snapshot is always empty).
let cache = EMPTY
let raw = null
const listeners = new Set()

function read() {
  try {
    const next = window.localStorage.getItem(KEY)
    if (next !== raw) {
      raw = next
      cache = next ? JSON.parse(next) : EMPTY
    }
  } catch {
    cache = EMPTY
  }
  return cache
}

function write(items) {
  try {
    window.localStorage.setItem(KEY, JSON.stringify(items))
  } catch {
    /* storage unavailable (private mode): the list lasts for this page view only */
    cache = items
  }
  listeners.forEach((l) => l())
}

function subscribe(cb) {
  listeners.add(cb)
  const onStorage = (e) => e.key === KEY && cb()
  window.addEventListener('storage', onStorage)
  return () => {
    listeners.delete(cb)
    window.removeEventListener('storage', onStorage)
  }
}

const EnquiryContext = createContext(null)

export function EnquiryProvider({ children }) {
  const items = useSyncExternalStore(subscribe, read, () => EMPTY)

  const add = useCallback((product) => {
    const current = read()
    if (current.some((i) => i.category === product.category && i.slug === product.slug)) return
    write([
      ...current,
      { category: product.category, slug: product.slug, name: product.name, grade: product.grades[0], quantity: '' },
    ])
  }, [])

  const remove = useCallback((slug, category) => {
    write(read().filter((i) => !(i.slug === slug && i.category === category)))
  }, [])

  const setQuantity = useCallback((slug, category, quantity) => {
    write(read().map((i) => (i.slug === slug && i.category === category ? { ...i, quantity } : i)))
  }, [])

  const clear = useCallback(() => write(EMPTY), [])

  const has = useCallback(
    (product) => items.some((i) => i.category === product.category && i.slug === product.slug),
    [items],
  )

  const value = useMemo(
    () => ({ items, count: items.length, add, remove, setQuantity, clear, has }),
    [items, add, remove, setQuantity, clear, has],
  )

  return <EnquiryContext.Provider value={value}>{children}</EnquiryContext.Provider>
}

export function useEnquiry() {
  const ctx = useContext(EnquiryContext)
  if (!ctx) throw new Error('useEnquiry must be used inside EnquiryProvider')
  return ctx
}

/** Plain-text summary of the list, used in the email body and the WhatsApp message. */
export function enquiryText(items) {
  if (!items.length) return ''
  return items
    .map((i, n) => `${n + 1}. ${i.name}${i.grade ? ` (${i.grade})` : ''}${i.quantity ? ` - Qty: ${i.quantity}` : ''}`)
    .join('\n')
}

export function enquiryWhatsAppLink(items, extra = {}) {
  const lines = [`Hello ${company.shortName}, I would like a quote for:`, enquiryText(items)]
  if (extra.name) lines.push(`Name: ${extra.name}`)
  if (extra.companyName) lines.push(`Company: ${extra.companyName}`)
  if (extra.message) lines.push(`Note: ${extra.message}`)
  return waLink(lines.filter(Boolean).join('\n'))
}
