import Link from 'next/link'
import { ChevronRight } from 'lucide-react'
import JsonLd from './JsonLd'
import { breadcrumbLd } from '@/lib/jsonld'

/** items: [{ name, href }]. The last item is the current page. Home is added automatically. */
export default function Breadcrumbs({ items, dark = true }) {
  const all = [{ name: 'Home', href: '/' }, ...items]
  return (
    <nav aria-label="Breadcrumb" className={dark ? 'text-steel' : 'text-gunmetal'}>
      <JsonLd data={breadcrumbLd(all)} />
      <ol className="flex flex-wrap items-center gap-1 text-sm">
        {all.map((it, i) => {
          const last = i === all.length - 1
          return (
            <li key={it.href} className="flex items-center gap-1">
              {last ? (
                <span aria-current="page" className={dark ? 'text-white' : 'text-navy-deep'}>
                  {it.name}
                </span>
              ) : (
                <>
                  <Link href={it.href} className="py-2 hover:underline">
                    {it.name}
                  </Link>
                  <ChevronRight className="size-4" aria-hidden="true" />
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
