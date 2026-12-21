'use client'

import Link from 'next/link'
import { Trash2 } from 'lucide-react'
import { useEnquiry } from '@/context/EnquiryContext'
import QuoteForm from './QuoteForm'

/** Review the Enquiry List (stored in localStorage), set quantities, then send one combined request. */
export default function EnquiryList() {
  const { items, remove, setQuantity, clear } = useEnquiry()

  return (
    <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr]">
      <section aria-labelledby="list-title">
        <h2 id="list-title" className="text-3xl">
          Your enquiry list ({items.length})
        </h2>
        {items.length === 0 ? (
          <div className="mt-6 rounded-sm bg-steel-light p-6">
            <p>Your list is empty. Add products from the catalogue and they appear here.</p>
            <Link href="/products" className="mt-3 inline-flex min-h-11 items-center font-semibold text-royal underline">
              Browse products
            </Link>
          </div>
        ) : (
          <>
            <ul className="mt-6 space-y-3">
              {items.map((i) => (
                <li key={`${i.category}-${i.slug}`} className="flex items-center gap-3 rounded-sm border border-steel bg-white p-3">
                  <div className="min-w-0 flex-1">
                    <Link href={`/products/${i.category}/${i.slug}`} className="block truncate font-semibold text-navy hover:underline">
                      {i.name}
                    </Link>
                    <p className="font-mono text-xs text-gunmetal">{i.grade}</p>
                  </div>
                  <label className="sr-only" htmlFor={`qty-${i.slug}`}>
                    Quantity for {i.name}
                  </label>
                  <input
                    id={`qty-${i.slug}`}
                    value={i.quantity}
                    onChange={(e) => setQuantity(i.slug, i.category, e.target.value)}
                    placeholder="Qty"
                    maxLength={40}
                    className="min-h-11 w-28 rounded-sm border border-steel px-2 text-sm"
                  />
                  <button
                    type="button"
                    onClick={() => remove(i.slug, i.category)}
                    aria-label={`Remove ${i.name}`}
                    className="flex size-11 shrink-0 items-center justify-center text-red-700 hover:bg-red-50"
                  >
                    <Trash2 className="size-5" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
            <button type="button" onClick={clear} className="mt-4 min-h-11 text-sm font-semibold text-gunmetal underline">
              Clear list
            </button>
          </>
        )}
      </section>

      <section aria-labelledby="send-title">
        <h2 id="send-title" className="text-3xl">
          Send your enquiry
        </h2>
        <div className="mt-6">
          <QuoteForm />
        </div>
      </section>
    </div>
  )
}
