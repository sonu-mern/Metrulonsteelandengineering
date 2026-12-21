import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MessageCircle } from 'lucide-react'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import JsonLd from '@/components/ui/JsonLd'
import AddToEnquiry from '@/components/product/AddToEnquiry'
import ProductCard from '@/components/product/ProductCard'
import { SectionHeading } from '@/components/ui/PageHeader'
import { getCategory } from '@/data/categories'
import { getProduct, getRelated, products } from '@/data/products'
import { waLink } from '@/data/company'
import { productLd } from '@/lib/jsonld'
import { buildMetadata } from '@/lib/seo'
import { productAlt, productImage } from '@/lib/utils'

export const dynamicParams = false

export function generateStaticParams() {
  return products.map((p) => ({ category: p.category, slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const { category, slug } = await params
  const p = getProduct(category, slug)
  if (!p) return {}
  return buildMetadata({
    title: `${p.name} Supplier in Mumbai, Exporter in India`,
    description: `${p.short} Sizes ${p.size}. ${p.standards.slice(0, 3).join(', ')}. Request a quote from Metrulon Steel.`,
    path: `/products/${p.category}/${p.slug}`,
  })
}

export default async function ProductPage({ params }) {
  const { category, slug } = await params
  const product = getProduct(category, slug)
  const cat = getCategory(category)
  if (!product || !cat) notFound()

  const img = productImage(product)
  const path = `/products/${cat.slug}/${product.slug}`
  const related = getRelated(product)
  const specs = [
    ['Size range', product.size],
    ['Schedule / class / thickness', product.schedule],
    ['Material grades', product.grades.join(', ')],
    ['Standards', product.standards.join(', ')],
    ['End type', product.endType],
    ['Finish', product.finish],
  ]

  return (
    <>
      <JsonLd data={productLd(product, img.src, path)} />
      <header className="blueprint slant-bottom pt-32 pb-14">
        <div className="container-x">
          <Breadcrumbs
            items={[
              { name: 'Products', href: '/products' },
              { name: cat.name, href: `/products/${cat.slug}` },
              { name: product.name, href: path },
            ]}
          />
          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl">{product.name}</h1>
          <p className="mt-3 max-w-3xl text-lg text-steel-light">{product.short}</p>
        </div>
      </header>

      <section className="container-x grid gap-10 py-10 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-sm border border-steel bg-steel-light">
            <Image
              src={img.src}
              alt={productAlt(product)}
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
          {product.images.length > 1 && (
            <ul className="mt-3 grid grid-cols-3 gap-3">
              {product.images.slice(1, 7).map((file, n) => (
                <li key={file} className="relative aspect-[4/3] overflow-hidden rounded-sm border border-steel bg-steel-light">
                  <Image
                    src={`/images/products/${file}`}
                    alt={`${product.name}, photo ${n + 2}`}
                    fill
                    sizes="(min-width: 1024px) 18vw, 33vw"
                    className="object-cover"
                  />
                </li>
              ))}
            </ul>
          )}
          {(img.placeholder || product.illustrative) && (
            <p className="mt-2 text-xs text-gunmetal">Illustrative image of a similar item. Photos of the exact product are available on request.</p>
          )}

          <div className="mt-8">
            <h2 className="text-3xl">About {product.name}</h2>
            <p className="mt-3 leading-relaxed">{product.description}</p>
            <h3 className="mt-6 text-2xl">Applications</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {product.applications.map((a) => (
                <li key={a} className="chip">
                  {a}
                </li>
              ))}
            </ul>
            <p className="mt-6 leading-relaxed">
              Metrulon Steel supplies {product.name.toLowerCase()} from Mumbai and exports across India and overseas. Each order
              ships with a mill test certificate. See more in{' '}
              <Link href={`/products/${cat.slug}`} className="font-semibold text-royal underline">
                {cat.name}
              </Link>{' '}
              or read about our{' '}
              <Link href="/quality" className="font-semibold text-royal underline">
                testing and inspection
              </Link>
              .
            </p>
          </div>
        </div>

        <aside aria-label="Specifications" className="lg:sticky lg:top-28 lg:self-start">
          <div className="overflow-hidden rounded-sm border border-steel bg-white shadow-sm">
            <h2 className="bg-navy px-5 py-3 text-2xl !text-white">Specifications</h2>
            <table className="w-full text-left text-sm">
              <tbody>
                {specs.map(([k, v]) => (
                  <tr key={k} className="border-b border-steel-light align-top last:border-0">
                    <th scope="row" className="w-2/5 bg-steel-light px-5 py-3 font-medium text-navy-deep">
                      {k}
                    </th>
                    <td className="px-5 py-3 font-mono text-[0.8rem] text-navy-deep">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div className="space-y-3 p-5">
              <AddToEnquiry product={product} className="w-full" />
              <a
                href={waLink(`Hello, I need a quote for ${product.name} (${product.grades[0]}). Please share price and availability.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-sm border-2 border-[#117a3c] px-4 py-2 font-display text-sm font-semibold uppercase tracking-wider text-[#117a3c] hover:bg-[#117a3c] hover:text-white"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Ask on WhatsApp
              </a>
              <Link href="/enquiry" className="block py-2 text-center text-sm font-semibold text-navy underline">
                View enquiry list
              </Link>
            </div>
          </div>
        </aside>
      </section>

      <section className="brushed slant-top pb-16" aria-labelledby="related-title">
        <div className="container-x">
          <SectionHeading eyebrow="Related products" title="You may also need" />
          <span id="related-title" className="sr-only">
            Related products
          </span>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <li key={`${p.category}-${p.slug}`}>
                <ProductCard product={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}


