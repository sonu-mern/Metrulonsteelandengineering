import Image from 'next/image'
import PageHeader from '@/components/ui/PageHeader'
import Reveal from '@/components/motion/Reveal'
import Icon from '@/components/ui/Icon'
import Button from '@/components/ui/Button'
import { industries } from '@/data/industries'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Industries We Supply: Oil and Gas, Power, Chemical and More',
  description:
    'Steel pipes, fittings and flanges for oil and gas, petrochemical, power, boilers and IBR, construction, water, chemical, shipbuilding, fertilizer and pharma industries.',
  path: '/industries',
})

export default function IndustriesPage() {
  return (
    <>
      <PageHeader
        title="Industries Served"
        intro="We match grade and standard to the service conditions of each industry."
        crumbs={[{ name: 'Industries', href: '/industries' }]}
      />
      <section className="container-x py-14">
        <ul className="grid gap-6 md:grid-cols-2">
          {industries.map((ind, i) => (
            <Reveal as="li" key={ind.slug} variant={i % 2 ? 'right' : 'left'} delay={(i % 2) * 80} className="card-lift shine group relative flex gap-5 overflow-hidden rounded-sm bg-navy-deep p-6 text-white">
              <Image
                src={ind.image}
                alt={`${ind.name} industry`}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <span className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/85 to-navy-deep/50" aria-hidden="true" />
              <span className="relative flex size-14 shrink-0 items-center justify-center rounded-sm bg-white/15 text-white backdrop-blur">
                <Icon name={ind.icon} className="size-7" />
              </span>
              <div className="relative">
                <h2 id={ind.slug} className="text-2xl !text-white">
                  {ind.name}
                </h2>
                <p className="mt-2 leading-relaxed text-steel-light">{ind.text}</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {ind.products.map((p) => (
                    <li key={p} className="chip">
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </ul>
        <div className="mt-10 text-center">
          <Button href="/contact" variant="cta">
            Discuss your project
          </Button>
        </div>
      </section>
    </>
  )
}

