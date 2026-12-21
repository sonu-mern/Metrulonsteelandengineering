import Link from 'next/link'
import { notFound } from 'next/navigation'
import PageHeader, { SectionHeading } from '@/components/ui/PageHeader'
import ProductCard from '@/components/product/ProductCard'
import JsonLd from '@/components/ui/JsonLd'
import Button from '@/components/ui/Button'
import Reveal from '@/components/motion/Reveal'
import { categories, getCategory } from '@/data/categories'
import { getProductsByCategory } from '@/data/products'
import { faqLd } from '@/lib/jsonld'
import { buildMetadata } from '@/lib/seo'

export const dynamicParams = false

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }))
}

export async function generateMetadata({ params }) {
  const { category } = await params
  const cat = getCategory(category)
  if (!cat) return {}
  return buildMetadata({
    title: `${cat.name} Supplier in Mumbai, Exporter in India`,
    description: `${cat.description} Grades, sizes and standards listed. Get a quote from Metrulon Steel, Mumbai.`,
    path: `/products/${cat.slug}`,
  })
}

export default async function CategoryPage({ params }) {
  const { category } = await params
  const cat = getCategory(category)
  if (!cat) notFound()
  const list = getProductsByCategory(cat.slug)
  const others = categories.filter((c) => c.slug !== cat.slug)

  return (
    <>
      <PageHeader
        title={cat.name}
        intro={cat.description}
        crumbs={[
          { name: 'Products', href: '/products' },
          { name: cat.name, href: `/products/${cat.slug}` },
        ]}
      />

      <section className="container-x py-12" aria-label={`${cat.name} products`}>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {list.map((p, i) => (
            <Reveal as="li" key={p.slug} delay={(i % 4) * 70}>
              <ProductCard product={p} priority={i < 4} />
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="brushed py-14" aria-labelledby="faq-title">
        <JsonLd data={faqLd(cat.faqs)} />
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1.4fr]">
          <div>
            <SectionHeading eyebrow="FAQ" title={`${cat.name}: buyer questions`} />
            <span id="faq-title" className="sr-only">
              Frequently asked questions
            </span>
            <div className="mt-6">
              <Button href="/contact" variant="cta">
                Request a Quote
              </Button>
            </div>
          </div>
          <div className="space-y-3">
            {cat.faqs.map((f) => (
              <details key={f.q} className="group rounded-sm border border-steel bg-white p-4">
                <summary className="min-h-11 cursor-pointer list-none font-semibold text-navy-deep marker:hidden">
                  {f.q}
                </summary>
                <p className="mt-2 leading-relaxed">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <nav className="container-x py-12" aria-label="Other product categories">
        <h2 className="text-2xl">Other product families</h2>
        <ul className="mt-4 flex flex-wrap gap-2">
          {others.map((c) => (
            <li key={c.slug}>
              <Link href={`/products/${c.slug}`} className="chip inline-flex min-h-11 items-center hover:bg-steel-light">
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </>
  )
}

