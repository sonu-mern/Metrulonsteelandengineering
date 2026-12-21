import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import AddToEnquiry from './AddToEnquiry'
import { productAlt, productImage } from '@/lib/utils'

export default function ProductCard({ product, priority = false }) {
  const img = productImage(product)
  const href = `/products/${product.category}/${product.slug}`
  return (
    <article className="card-lift group flex h-full flex-col overflow-hidden rounded-sm border border-steel/60 bg-white">
      <Link href={href} className="shine relative block aspect-[4/3] overflow-hidden bg-steel-light">
        <Image
          src={img.src}
          alt={productAlt(product)}
          fill
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 100vw"
          priority={priority}
          className="object-cover transition-transform duration-700 group-hover:scale-110"
        />
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-xl">
          <Link href={href} className="hover:text-royal">
            {product.name}
          </Link>
        </h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed">{product.short}</p>
        <p className="mt-3 font-mono text-xs text-royal">{product.standards.slice(0, 3).join(' · ')}</p>
        <div className="mt-4 flex items-center justify-between gap-2">
          <Link
            href={href}
            className="inline-flex min-h-11 items-center gap-1 text-sm font-semibold text-navy hover:text-royal"
          >
            View specs
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
          <AddToEnquiry product={product} compact />
        </div>
      </div>
    </article>
  )
}
