import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight, ShieldCheck } from 'lucide-react'
import Reveal from '@/components/motion/Reveal'
import CountUp from '@/components/motion/CountUp'
import Icon from '@/components/ui/Icon'
import Button from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/PageHeader'
import QuoteForm from '@/components/forms/QuoteForm'
import { categories } from '@/data/categories'
import { stats } from '@/data/stats'
import { benefits, businessLines, certificateCards, certifications, standardsList } from '@/data/content'
import { company } from '@/data/company'
import { industries } from '@/data/industries'
import { clients } from '@/data/clients'
import { getProductsByCategory } from '@/data/products'
import { productImage } from '@/lib/utils'

export function StatsBar() {
  return (
    <section aria-label="Company at a glance" className="brushed slant-top pull-up relative pb-12">
      <div className="container-x">
        <dl className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-3 lg:grid-cols-6">
          {stats.map((s, i) => (
            <Reveal key={s.label} variant="zoom" delay={i * 70} className="border-l-4 border-molten pl-4">
              <dd className="font-display text-5xl font-bold text-navy">
                <CountUp value={s.value} suffix={s.suffix} />
              </dd>
              <dt className="mt-1 text-sm font-medium uppercase tracking-wide text-gunmetal">{s.label}</dt>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}

export function CategoryGrid() {
  return (
    <section className="slant-both pull-up relative bg-white" aria-labelledby="cats-title">
      <div className="container-x">
        <Reveal>
          <SectionHeading
            eyebrow="Product range"
            title="Everything for the piping line"
            text="Eight product families, from pipes and butt weld fittings to flanges, olets, fasteners, plates and forgings. Pick a family to see sizes, grades and standards."
          />
          <span id="cats-title" className="sr-only">
            Product categories
          </span>
        </Reveal>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((c, i) => {
            const first = getProductsByCategory(c.slug).find((p) => p.images.length > 0)
            const cover = first ? productImage(first).src : `/images/products/placeholder-${c.slug}.webp`
            return (
            <Reveal as="li" key={c.slug} variant="zoom" delay={(i % 4) * 80}>
              <Link
                href={`/products/${c.slug}`}
                className="card-lift shine group relative flex h-full flex-col overflow-hidden rounded-sm border border-steel/60 bg-white"
              >
                <div className="relative aspect-[4/3] overflow-hidden bg-steel-light">
                  <Image
                    src={cover}
                    alt={`${c.name}: product range by Metrulon Steel`}
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <span className="absolute left-3 top-3 flex size-10 items-center justify-center rounded-sm bg-navy text-white">
                    <Icon name={c.icon} className="size-5" />
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="text-2xl">{c.name}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed">{c.short}</p>
                  <p className="mt-4 flex items-center gap-1 font-semibold text-navy">
                    {getProductsByCategory(c.slug).length} products
                    <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-2" aria-hidden="true" />
                  </p>
                </div>
              </Link>
            </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}

export function WhySection() {
  return (
    <section className="slant-both pull-up relative bg-white" aria-labelledby="why-title">
      <div className="container-x">
        <Reveal>
          <SectionHeading eyebrow="Why Metrulon" title="What you can rely on" text="Six working practices that keep orders accurate and on schedule." />
          <span id="why-title" className="sr-only">
            Why choose Metrulon
          </span>
        </Reveal>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {benefits.map((b, i) => (
            <Reveal as="li" key={b.title} variant={['left', 'up', 'right'][i % 3]} delay={(i % 3) * 80} className="card-lift rounded-sm border-t-4 border-royal bg-steel-light p-6">
              <Icon name={b.icon} className="size-9 text-royal" />
              <h3 className="mt-4 text-2xl">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed">{b.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function BusinessSection() {
  return (
    <section className="blueprint slant-both pull-up relative" aria-labelledby="biz-title">
      <div className="container-x grid items-center gap-10 lg:grid-cols-[1fr_1.2fr]">
        <Reveal variant="left">
          <SectionHeading
            eyebrow="Our business"
            title="Manufacturer, stockist and exporter"
            text={`${company.name} supplies piping materials to refineries, power plants, fabricators and traders from our Mumbai sales office and two plants in Vasai.`}
          />
          <span id="biz-title" className="sr-only">
            Our business
          </span>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/about" variant="outline">
              About us
            </Button>
            <Button href="/contact" variant="cta">
              Request a Quote
            </Button>
          </div>
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2">
          {businessLines.map((b, i) => (
            <Reveal
              as="li"
              key={b.title}
              variant="zoom"
              delay={(i % 2) * 80}
              className="card-lift rounded-sm border border-white/15 bg-white/5 p-5"
            >
              <Icon name={b.icon} className="size-8 text-molten" />
              <h3 className="mt-3 text-2xl">{b.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-steel-light">{b.text}</p>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function CertificatesSection() {
  return (
    <section className="slant-both pull-up relative bg-white" aria-labelledby="certs-title">
      <div className="container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            eyebrow="Certificates"
            title="Approvals and certificates"
            text="Copies of our certificates are shared with every quotation on request."
          />
          <span id="certs-title" className="sr-only">
            Certificates
          </span>
          <Button href="/downloads" variant="outlineDark">
            Downloads
          </Button>
        </Reveal>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {certificateCards.map((c, i) => (
            <Reveal as="li" key={c.name} variant="zoom" delay={(i % 4) * 80} className="card-lift rounded-sm border border-steel bg-steel-light p-4">
              <div className="relative flex aspect-[3/4] items-center justify-center overflow-hidden rounded-sm border border-steel bg-white">
                {c.image ? (
                  <Image
                    src={c.image}
                    alt={`${c.name} certificate`}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                    className="object-contain"
                  />
                ) : (
                  <div className="p-4 text-center">
                    <ShieldCheck className="mx-auto size-12 text-royal/70" aria-hidden="true" />
                    <p className="mt-3 text-sm text-gunmetal">Copy available on request</p>
                  </div>
                )}
              </div>
              <h3 className="mt-4 text-2xl">{c.name}</h3>
              <p className="mt-1 text-sm leading-relaxed">{c.text}</p>
              {(c.number || c.validUntil) && (
                <p className="mt-2 font-mono text-xs text-gunmetal">
                  {c.number && `No. ${c.number}`}
                  {c.number && c.validUntil && ' · '}
                  {c.validUntil && `Valid until ${c.validUntil}`}
                </p>
              )}
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function IndustriesGrid({ limit }) {
  const list = limit ? industries.slice(0, limit) : industries
  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {list.map((ind, i) => (
        <Reveal as="li" key={ind.slug} variant="zoom" delay={(i % 5) * 60}>
          <Link
            href="/industries"
            className="shine card-lift group relative flex h-56 flex-col justify-end overflow-hidden rounded-sm border border-white/15 bg-navy-deep p-4 text-white"
          >
            <Image
              src={ind.image}
              alt={`${ind.name} industry`}
              fill
              sizes="(min-width: 1024px) 20vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/60 to-navy-deep/10" aria-hidden="true" />
            <Icon
              name={ind.icon}
              className="absolute right-3 top-3 size-9 text-white/80 transition-colors duration-300 group-hover:text-molten"
            />
            <h3 className="relative text-2xl !text-white">{ind.name}</h3>
            <p className="relative mt-1 line-clamp-2 text-xs text-steel-light">{ind.products.join(', ')}</p>
          </Link>
        </Reveal>
      ))}
    </ul>
  )
}

export function IndustriesSection() {
  return (
    <section className="blueprint slant-both pull-up relative" aria-labelledby="ind-title">
      <div className="container-x">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Industries served" title="Built for process industries" />
          <span id="ind-title" className="sr-only">
            Industries served
          </span>
          <Button href="/industries" variant="outline">
            All industries
          </Button>
        </Reveal>
        <div className="mt-10">
          <IndustriesGrid />
        </div>
      </div>
    </section>
  )
}

export function InspectionStrip() {
  return (
    <section className="slant-both pull-up relative bg-white" aria-labelledby="insp-title">
      <div className="container-x grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
        <Reveal variant="left">
          <SectionHeading
            eyebrow="Inspection and certification"
            title="Tested before it ships"
            text="Every order carries a mill test certificate. PMI, dimensional and hydro tests are done at our plants, and buyers can appoint a third-party inspector to witness them."
          />
          <span id="insp-title" className="sr-only">
            Inspection and certification
          </span>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="/quality" variant="primary">
              Quality and testing
            </Button>
            <Button href="/downloads" variant="outlineDark">
              Certificates
            </Button>
          </div>
        </Reveal>
        <Reveal variant="right" delay={120}>
          <ul className="grid gap-3 sm:grid-cols-2">
            {certifications.map((c) => (
              <li key={c.name} className="flex gap-3 rounded-sm border border-steel bg-steel-light p-4">
                <ShieldCheck className="mt-0.5 size-6 shrink-0 text-royal" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-navy-deep">{c.name}</p>
                  {/* TODO: confirm with client before showing any certificate number */}
                  <p className="font-mono text-xs text-gunmetal">{c.status}</p>
                </div>
              </li>
            ))}
          </ul>
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Standards">
            {standardsList.map((s) => (
              <li key={s} className="chip">
                {s}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}

export function ClientMarquee() {
  const row = [...clients, ...clients]
  return (
    <section aria-labelledby="clients-title" className="slant-both pull-up relative brushed">
      <div className="container-x">
        <h2 id="clients-title" className="text-center text-3xl sm:text-4xl">
          Trusted by buyers across industries
        </h2>
      </div>
      <div className="marquee mt-8 overflow-hidden" role="presentation">
        <ul className="marquee-track flex gap-6">
          {row.map((c, i) => (
            <li
              key={`${c.name}-${i}`}
              aria-hidden={i >= clients.length}
              className="flex h-20 w-52 items-center justify-center rounded-sm border border-steel bg-white font-display text-xl uppercase tracking-widest text-gunmetal/70"
            >
              {c.logo ? <Image src={c.logo} alt={c.name} width={160} height={60} className="object-contain" /> : c.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

export function QuoteBanner() {
  return (
    <section className="slant-top pull-up relative bg-gradient-to-br from-navy to-royal pb-20 text-white" aria-labelledby="quote-title">
      <div className="container-x grid items-start gap-10 lg:grid-cols-2">
        <Reveal variant="left">
          <h2 id="quote-title" className="text-4xl !text-white sm:text-5xl">
            Need a quote in 24 hours?
          </h2>
          <p className="mt-4 max-w-md text-lg text-steel-light">
            Tell us the product, grade and size. Our sales team replies with price and availability within one working day.
          </p>
          <p className="mt-6 font-mono text-sm text-steel-light">Attach drawings and full lists on the contact page.</p>
        </Reveal>
        <Reveal variant="right" delay={100} className="rounded-sm bg-navy-deep/60 p-6 backdrop-blur">
          <QuoteForm variant="quick" dark />
        </Reveal>
      </div>
    </section>
  )
}

