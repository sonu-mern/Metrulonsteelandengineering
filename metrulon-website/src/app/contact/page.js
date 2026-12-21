import { Clock, Mail, MapPin, MessageCircle, Phone } from 'lucide-react'
import PageHeader from '@/components/ui/PageHeader'
import Reveal from '@/components/motion/Reveal'
import QuoteForm from '@/components/forms/QuoteForm'
import LazyMap from '@/components/layout/LazyMap'
import { company, waLink } from '@/data/company'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Contact and Request a Quote',
  description:
    'Request a quote for steel pipes, fittings and flanges. Office in Girgaon, Mumbai and plants in Vasai. Call, WhatsApp or email sales@metrulonengineering.com.',
  path: '/contact',
})

export default function ContactPage() {
  const row = 'flex gap-3'
  const icon = 'mt-1 size-5 shrink-0 text-royal'
  return (
    <>
      <PageHeader
        title="Contact and Request a Quote"
        intro="Send your list of items. We reply within 24 hours on working days."
        crumbs={[{ name: 'Contact', href: '/contact' }]}
      />

      <section className="container-x grid gap-12 py-14 lg:grid-cols-[1.2fr_1fr]">
        <Reveal variant="left">
          <h2 className="text-3xl">Request a quote</h2>
          <div className="mt-6">
            <QuoteForm />
          </div>
        </Reveal>

        <Reveal as="aside" variant="right" aria-label="Contact details" className="space-y-6">
          <div className="space-y-4 rounded-sm bg-steel-light p-6">
            <h2 className="text-2xl">Sales: {company.contactPerson}</h2>
            <p className={row}>
              <Phone className={icon} aria-hidden="true" />
              <span>
                <a href={`tel:${company.phone}`} className="font-semibold text-navy hover:underline">
                  {company.phoneDisplay}
                </a>
                {company.alternatePhones.map((p) => (
                  <a key={p} href={`tel:${p}`} className="block text-navy hover:underline">
                    {p.replace(/^\+91(\d{5})(\d{5})$/, '+91 $1 $2')}
                  </a>
                ))}
              </span>
            </p>
            <p className={row}>
              <Mail className={icon} aria-hidden="true" />
              <a href={`mailto:${company.email}`} className="break-all font-semibold text-navy hover:underline">
                {company.email}
              </a>
            </p>
            <p className={row}>
              <MessageCircle className={icon} aria-hidden="true" />
              <a href={waLink()} target="_blank" rel="noopener noreferrer" className="font-semibold text-navy hover:underline">
                Chat on WhatsApp
              </a>
            </p>
            <p className={row}>
              <Clock className={icon} aria-hidden="true" />
              <span>Quotes within 24 hours on working days.</span>
            </p>
          </div>

          <address className="space-y-4 not-italic">
            <p className={row}>
              <MapPin className={icon} aria-hidden="true" />
              <span>
                <strong className="text-navy-deep">Registered office, Mumbai</strong>
                <br />
                {company.officeAddress.join(' ')}
              </span>
            </p>
            {company.plants.map((p) => (
              <p key={p.name} className={row}>
                <MapPin className={icon} aria-hidden="true" />
                <span>
                  <strong className="text-navy-deep">{p.name}</strong>
                  <br />
                  {p.address}
                </span>
              </p>
            ))}
          </address>
        </Reveal>
      </section>

      <section aria-label="Office location map" className="container-x pb-16">
        <LazyMap className="h-96 w-full overflow-hidden rounded-sm border border-steel" />
      </section>
    </>
  )
}
