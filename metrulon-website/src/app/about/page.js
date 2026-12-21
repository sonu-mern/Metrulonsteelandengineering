import { Factory, MapPin } from 'lucide-react'
import PageHeader, { SectionHeading } from '@/components/ui/PageHeader'
import Reveal from '@/components/motion/Reveal'
import Button from '@/components/ui/Button'
import { company } from '@/data/company'
import { missionVision } from '@/data/content'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'About Metrulon Steel and Engineering',
  description:
    'Metrulon Steel and Engineering Pvt. Ltd. makes and supplies steel pipes, fittings and flanges from Mumbai and two Vasai plants, and exports to buyers overseas.',
  path: '/about',
})

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="About Metrulon Steel"
        intro="A Mumbai manufacturer, stockist and exporter of steel pipes, tubes, fittings, flanges and forgings."
        crumbs={[{ name: 'About', href: '/about' }]}
      />

      <section className="container-x grid gap-10 py-14 lg:grid-cols-2">
        <Reveal variant="left">
          <SectionHeading eyebrow="Who we are" title="Piping materials, supplied correctly" />
          <div className="mt-5 space-y-4 leading-relaxed">
            <p>
              {company.name} supplies piping materials to refineries, power plants, fabricators and traders. We make butt weld
              fittings, flanges, olets and bends at our Vasai plants and supply pipes, plates and bars from approved mills.
            </p>
            <p>
              Our sales office is in Girgaon, Mumbai. {company.contactPerson} leads enquiries and can be reached on{' '}
              <a href={`tel:${company.phone}`} className="font-semibold text-royal underline">
                {company.phoneDisplay}
              </a>
              .
            </p>
            {/* TODO: confirm with client: year of incorporation, founders and company history to add here */}
          </div>
        </Reveal>
        <Reveal variant="right" delay={100}>
          <ul className="grid gap-4 sm:grid-cols-2">
            {missionVision.map((m) => (
              <li key={m.title} className="card-lift rounded-sm border-t-4 border-royal bg-steel-light p-5">
                <h3 className="text-2xl">{m.title}</h3>
                <p className="mt-2 text-sm leading-relaxed">{m.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="blueprint slant-both pull-up relative" aria-labelledby="infra-title">
        <div className="container-x">
          <SectionHeading
            eyebrow="Infrastructure"
            title="Two plants in Vasai"
            text="Manufacturing, testing and packing are done close to Mumbai port, which shortens lead time for exports."
          />
          <span id="infra-title" className="sr-only">
            Infrastructure
          </span>
          <ul className="mt-8 grid gap-6 md:grid-cols-2">
            {company.plants.map((p) => (
              <Reveal as="li" key={p.name} variant="zoom" className="rounded-sm border border-white/15 bg-white/5 p-6">
                <Factory className="size-8 text-molten" aria-hidden="true" />
                <h3 className="mt-3 text-2xl">{p.name}</h3>
                <p className="mt-2 flex gap-2 text-steel-light">
                  <MapPin className="mt-1 size-4 shrink-0" aria-hidden="true" />
                  {p.address}
                </p>
              </Reveal>
            ))}
          </ul>
          {/* TODO: confirm with client: machinery list, plant area, capacity, and number of staff */}
        </div>
      </section>

      <section className="container-x py-16 text-center">
        <h2 className="text-3xl sm:text-4xl">Talk to our sales team</h2>
        <p className="mx-auto mt-3 max-w-xl">Send a list of items and we will return a priced quote within 24 hours.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Button href="/contact" variant="cta">
            Request a Quote
          </Button>
          <Button href="/products" variant="outlineDark">
            Browse products
          </Button>
        </div>
      </section>
    </>
  )
}
