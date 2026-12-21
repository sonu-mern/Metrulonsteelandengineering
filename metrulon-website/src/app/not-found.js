import Button from '@/components/ui/Button'
import { categories } from '@/data/categories'
import Link from 'next/link'

export const metadata = { title: 'Page not found', robots: { index: false } }

export default function NotFound() {
  return (
    <section className="blueprint slant-bottom min-h-[70vh] pt-40 pb-20 text-white">
      <div className="container-x">
        <p className="font-mono text-sm text-molten">ERROR 404</p>
        <h1 className="mt-2 text-5xl sm:text-7xl">Page not found</h1>
        <p className="mt-4 max-w-xl text-lg text-steel-light">
          The page you asked for does not exist or has moved. Try one of the product categories or go back home.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/" variant="cta">
            Back to home
          </Button>
          <Button href="/contact" variant="outline">
            Contact sales
          </Button>
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-1">
          {categories.map((c) => (
            <li key={c.slug}>
              <Link href={`/products/${c.slug}`} className="inline-flex min-h-11 items-center text-steel-light underline hover:text-white">
                {c.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
