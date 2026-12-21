'use client'

import { Check, ListPlus } from 'lucide-react'
import { useEnquiry } from '@/context/EnquiryContext'
import { cn } from '@/lib/utils'

export default function AddToEnquiry({ product, className, compact }) {
  const { add, remove, has } = useEnquiry()
  const added = has(product)
  const toggle = () => (added ? remove(product.slug, product.category) : add(product))

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={added}
      aria-label={`${added ? 'Remove' : 'Add'} ${product.name} ${added ? 'from' : 'to'} enquiry list`}
      className={cn(
        'inline-flex min-h-11 items-center justify-center gap-2 rounded-sm px-4 py-2 font-display text-sm font-semibold uppercase tracking-wider transition-colors',
        added ? 'bg-navy text-white hover:bg-navy-deep' : 'bg-molten text-navy-deep hover:bg-molten-dark',
        className,
      )}
    >
      {added ? <Check className="size-4" aria-hidden="true" /> : <ListPlus className="size-4" aria-hidden="true" />}
      {compact ? (added ? 'Added' : 'Add') : added ? 'Added to Enquiry' : 'Add to Enquiry'}
    </button>
  )
}
