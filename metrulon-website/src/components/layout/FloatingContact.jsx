'use client'

import Link from 'next/link'
import { FileText, MessageCircle, Phone } from 'lucide-react'
import { company, waLink } from '@/data/company'
import { useEnquiry } from '@/context/EnquiryContext'

/** Desktop: floating WhatsApp button. Mobile: bottom bar with Call, WhatsApp and Quote. */
export default function FloatingContact() {
  const { count } = useEnquiry()
  const item =
    'flex min-h-14 flex-1 flex-col items-center justify-center gap-0.5 text-xs font-semibold uppercase tracking-wider'

  return (
    <>
      <a
        href={waLink()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Metrulon Steel on WhatsApp"
        className="fixed bottom-6 right-6 z-40 hidden size-14 items-center justify-center rounded-full bg-[#1fa855] text-white shadow-lg transition-transform hover:scale-110 md:flex"
      >
        <MessageCircle className="size-7" aria-hidden="true" />
      </a>

      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-40 flex border-t border-steel bg-white shadow-[0_-4px_16px_rgba(6,26,68,0.15)] md:hidden"
      >
        <a href={`tel:${company.phone}`} className={`${item} text-navy`}>
          <Phone className="size-5" aria-hidden="true" />
          Call
        </a>
        <a href={waLink()} target="_blank" rel="noopener noreferrer" className={`${item} text-[#117a3c]`}>
          <MessageCircle className="size-5" aria-hidden="true" />
          WhatsApp
        </a>
        <Link href={count > 0 ? '/enquiry' : '/contact'} className={`${item} bg-molten text-navy-deep`}>
          <FileText className="size-5" aria-hidden="true" />
          {count > 0 ? `Quote (${count})` : 'Quote'}
        </Link>
      </nav>
    </>
  )
}
