'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { CheckCircle2, Loader2, MessageCircle, Send } from 'lucide-react'
import { fullEnquirySchema, fileProblem, enquirySchema } from '@/lib/enquirySchema'
import { enquiryText, enquiryWhatsAppLink, useEnquiry } from '@/context/EnquiryContext'
import { company } from '@/data/company'
import { cn } from '@/lib/utils'

const field =
  'w-full min-h-11 rounded-sm border border-steel bg-white px-3 py-2 text-navy-deep placeholder:text-gunmetal/60 focus:border-royal'

function Field({ label, error, children, id }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium text-navy-deep">
        {label}
      </label>
      {children}
      {error && (
        <p role="alert" className="mt-1 text-sm text-red-700">
          {error}
        </p>
      )}
    </div>
  )
}

/**
 * Quote form. `variant="quick"` is the short form (name, phone, product, message) for the home banner.
 * The full form pre-fills products from the Enquiry List.
 */
export default function QuoteForm({ variant = 'full', dark = false }) {
  const quick = variant === 'quick'
  const { items, clear } = useEnquiry()
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [serverError, setServerError] = useState('')
  const [fileError, setFileError] = useState('')
  const [file, setFile] = useState(null)

  const {
    register,
    handleSubmit,
    reset,
    getValues,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(quick ? enquirySchema : fullEnquirySchema),
    defaultValues: { name: '', phone: '', email: '', company: '', country: '', quantity: '', message: '', products: '', website: '' },
  })

  const listText = enquiryText(items)

  const onSubmit = async (values) => {
    setStatus('sending')
    setServerError('')
    const body = new FormData()
    const products = [listText, values.products].filter(Boolean).join('\n')
    Object.entries({ ...values, products }).forEach(([k, v]) => body.append(k, v ?? ''))
    if (file) body.append('file', file)
    try {
      const res = await fetch('/api/enquiry', { method: 'POST', body })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.ok) throw new Error(data.error || 'Could not send your enquiry.')
      setStatus('sent')
      reset()
      setFile(null)
      if (!quick) clear()
    } catch (e) {
      setServerError(e.message)
      setStatus('error')
    }
  }

  const onFile = (e) => {
    const f = e.target.files?.[0] || null
    const problem = fileProblem(f)
    setFileError(problem || '')
    setFile(problem ? null : f)
    if (problem) e.target.value = ''
  }

  if (status === 'sent') {
    return (
      <div role="status" className={cn('rounded-sm p-6', dark ? 'bg-white/10 text-white' : 'bg-steel-light text-navy-deep')}>
        <CheckCircle2 className="size-10 text-molten" aria-hidden="true" />
        <h3 className={cn('mt-3 text-2xl', dark && '!text-white')}>Enquiry received</h3>
        <p className="mt-2">
          Thank you. We reply within 24 hours on working days. For urgent needs, call {company.phoneDisplay}.
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="mt-4 min-h-11 text-sm font-semibold underline">
          Send another enquiry
        </button>
      </div>
    )
  }

  const labelWrap = dark ? '[&_label]:!text-white' : ''
  const sendWhatsApp = () => {
    const v = getValues()
    const link = enquiryWhatsAppLink(items, { name: v.name, companyName: v.company, message: [v.products, v.message].filter(Boolean).join(' / ') })
    window.open(link, '_blank', 'noopener,noreferrer')
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className={cn('space-y-4', labelWrap)}>
      {/* Honeypot, hidden from people and assistive tech */}
      <div className="absolute -left-[9999px]" aria-hidden="true">
        <label htmlFor={`website-${variant}`}>Leave this empty</label>
        <input id={`website-${variant}`} type="text" tabIndex={-1} autoComplete="off" {...register('website')} />
      </div>

      <div className={cn('grid gap-4', !quick && 'sm:grid-cols-2')}>
        <Field label="Name *" id={`name-${variant}`} error={errors.name?.message}>
          <input id={`name-${variant}`} autoComplete="name" className={field} {...register('name')} />
        </Field>
        {!quick && (
          <Field label="Company" id={`company-${variant}`} error={errors.company?.message}>
            <input id={`company-${variant}`} autoComplete="organization" className={field} {...register('company')} />
          </Field>
        )}
        {!quick && (
          <Field label="Email *" id={`email-${variant}`} error={errors.email?.message}>
            <input id={`email-${variant}`} type="email" autoComplete="email" className={field} {...register('email')} />
          </Field>
        )}
        <Field label="Phone *" id={`phone-${variant}`} error={errors.phone?.message}>
          <input id={`phone-${variant}`} type="tel" autoComplete="tel" className={field} {...register('phone')} />
        </Field>
        {!quick && (
          <Field label="Country" id={`country-${variant}`} error={errors.country?.message}>
            <input id={`country-${variant}`} autoComplete="country-name" className={field} {...register('country')} />
          </Field>
        )}
        {!quick && (
          <Field label="Quantity" id={`qty-${variant}`} error={errors.quantity?.message}>
            <input id={`qty-${variant}`} placeholder="For example 500 m or 200 pcs" className={field} {...register('quantity')} />
          </Field>
        )}
      </div>

      {!quick && items.length > 0 && (
        <div>
          <p className="mb-1 text-sm font-medium text-navy-deep">Products from your enquiry list</p>
          <pre className="whitespace-pre-wrap rounded-sm border border-steel bg-steel-light p-3 font-mono text-xs text-navy-deep">{listText}</pre>
        </div>
      )}

      <Field label={quick ? 'Product' : 'Other products or specification'} id={`products-${variant}`} error={errors.products?.message}>
        <input
          id={`products-${variant}`}
          placeholder="For example 6 inch SCH 40 A106 pipe"
          className={field}
          {...register('products')}
        />
      </Field>

      <Field label="Message" id={`message-${variant}`} error={errors.message?.message}>
        <textarea id={`message-${variant}`} rows={quick ? 3 : 5} className={field} {...register('message')} />
      </Field>

      {!quick && (
        <Field label="Drawing or specification (optional, max 5 MB)" id="file-upload" error={fileError}>
          <input
            id="file-upload"
            type="file"
            accept=".pdf,.png,.jpg,.jpeg,.dwg,.dxf,.xls,.xlsx,.doc,.docx"
            onChange={onFile}
            className="block min-h-11 w-full text-sm file:mr-3 file:min-h-11 file:rounded-sm file:border-0 file:bg-navy file:px-4 file:text-white"
          />
        </Field>
      )}

      {status === 'error' && (
        <p role="alert" className="rounded-sm bg-red-50 p-3 text-sm text-red-800">
          {serverError}
        </p>
      )}

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={status === 'sending'}
          className="inline-flex min-h-11 items-center gap-2 rounded-sm bg-molten px-6 py-3 font-display text-base font-semibold uppercase tracking-wider text-navy-deep hover:bg-molten-dark disabled:opacity-60"
        >
          {status === 'sending' ? <Loader2 className="size-4 animate-spin" aria-hidden="true" /> : <Send className="size-4" aria-hidden="true" />}
          {status === 'sending' ? 'Sending' : 'Send enquiry'}
        </button>
        {!quick && (
          <button
            type="button"
            onClick={sendWhatsApp}
            className="inline-flex min-h-11 items-center gap-2 rounded-sm border-2 border-[#117a3c] px-5 py-2.5 font-display text-base font-semibold uppercase tracking-wider text-[#117a3c] hover:bg-[#117a3c] hover:text-white"
          >
            <MessageCircle className="size-4" aria-hidden="true" />
            Send on WhatsApp
          </button>
        )}
      </div>
      <p className={cn('text-sm', dark ? 'text-steel-light' : 'text-gunmetal')}>We reply within 24 hours on working days.</p>
    </form>
  )
}
