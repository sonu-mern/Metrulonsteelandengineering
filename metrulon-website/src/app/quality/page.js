import { BadgeCheck } from 'lucide-react'
import PageHeader, { SectionHeading } from '@/components/ui/PageHeader'
import Reveal from '@/components/motion/Reveal'
import Button from '@/components/ui/Button'
import { certifications, tests } from '@/data/content'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Quality, Testing and Inspection: MTC, PMI, Hydro, UT and RT',
  description:
    'Mill test certificates, PMI, hydrostatic, UT and RT testing, and third-party inspection for steel pipes, fittings and flanges supplied by Metrulon Steel.',
  path: '/quality',
})

export default function QualityPage() {
  return (
    <>
      <PageHeader
        title="Quality and Testing"
        intro="Traceability from heat number to dispatch, and tests that buyers can witness."
        crumbs={[{ name: 'Quality', href: '/quality' }]}
      />

      <section className="container-x py-14">
        <SectionHeading eyebrow="Tests" title="What we check" />
        <ul className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {tests.map((t, i) => (
            <Reveal as="li" key={t.name} variant="zoom" delay={(i % 3) * 70} className="card-lift rounded-sm border-t-4 border-royal bg-steel-light p-6">
              <BadgeCheck className="size-8 text-royal" aria-hidden="true" />
              <h3 className="mt-3 text-2xl">{t.name}</h3>
              <p className="mt-2 text-sm leading-relaxed">{t.text}</p>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="blueprint slant-both pull-up relative" aria-labelledby="cert-title">
        <div className="container-x">
          <SectionHeading
            eyebrow="Certifications"
            title="Certificates and approvals"
            text="Certificate copies are listed below once confirmed. We publish only certificates that the company holds."
          />
          <span id="cert-title" className="sr-only">
            Certifications
          </span>
          <ul className="mt-8 grid gap-4 sm:grid-cols-2">
            {certifications.map((c) => (
              <li key={c.name} className="rounded-sm border border-white/15 bg-white/5 p-5">
                <h3 className="text-xl">{c.name}</h3>
                {/* TODO: confirm with client: certificate numbers, validity and PDF copies */}
                <p className="mt-1 font-mono text-xs text-steel">{c.status}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-x py-14">
        <SectionHeading eyebrow="Third-party inspection" title="Your inspector, our plant" />
        <p className="mt-4 max-w-3xl leading-relaxed">
          Buyers may appoint an inspection agency of their choice to witness dimensional checks, PMI and hydro tests before
          dispatch. Tell us the agency and the standard in your enquiry, and we will schedule the inspection with the order.
        </p>
        <div className="mt-6">
          <Button href="/contact" variant="cta">
            Request inspection details
          </Button>
        </div>
      </section>
    </>
  )
}
