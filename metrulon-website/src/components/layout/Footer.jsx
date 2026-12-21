import Link from 'next/link'
import { Mail, MapPin, Phone } from 'lucide-react'
import Logo from './Logo'
import LazyMap from './LazyMap'
import BackToTop from './BackToTop'
import Reveal from '@/components/motion/Reveal'
import { categories } from '@/data/categories'
import { company } from '@/data/company'

const quick = [
  { href: '/about', label: 'About us' },
  { href: '/products', label: 'Products' },
  { href: '/industries', label: 'Industries' },
  { href: '/quality', label: 'Quality' },
  { href: '/gallery', label: 'Gallery' },
  { href: '/downloads', label: 'Downloads' },
  { href: '/contact', label: 'Contact' },
  { href: '/enquiry', label: 'Enquiry list' },
]

const socialLabels = { linkedin: 'LinkedIn', facebook: 'Facebook', instagram: 'Instagram', youtube: 'YouTube' }

export default function Footer() {
  const socials = Object.entries(company.social).filter(([, url]) => url)
  const h = 'font-display text-lg font-semibold uppercase tracking-wider text-white'
  const link = 'inline-flex min-h-8 items-center py-1 text-steel-light hover:text-white hover:underline'

  return (
    <footer className="blueprint slant-top pull-up relative text-sm">
      <Reveal className="container-x grid gap-10 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo white />
          <p className="mt-4 leading-relaxed text-steel-light">
            Manufacturer, stockist and exporter of steel pipes, tubes, fittings, flanges and forgings from Mumbai and Vasai.
          </p>
          {socials.length > 0 && (
            <ul className="mt-4 flex flex-wrap gap-3">
              {socials.map(([key, url]) => (
                <li key={key}>
                  <a href={url} target="_blank" rel="noopener noreferrer" className={link}>
                    {socialLabels[key]}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Quick links">
          <h2 className={h}>Quick links</h2>
          <ul className="mt-3">
            {quick.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Product categories">
          <h2 className={h}>Products</h2>
          <ul className="mt-3">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/products/${c.slug}`} className={link}>
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={h}>Contact</h2>
          <address className="mt-3 space-y-3 not-italic text-steel-light">
            <p className="flex gap-2">
              <MapPin className="mt-0.5 size-4 shrink-0 text-molten" aria-hidden="true" />
              <span>
                <strong className="text-white">Registered office</strong>
                <br />
                {company.officeAddress.join(' ')}
              </span>
            </p>
            {company.plants.map((p) => (
              <p key={p.name} className="flex gap-2">
                <MapPin className="mt-0.5 size-4 shrink-0 text-molten" aria-hidden="true" />
                <span>
                  <strong className="text-white">{p.name}</strong>
                  <br />
                  {p.address}
                </span>
              </p>
            ))}
            <p className="flex items-center gap-2">
              <Phone className="size-4 shrink-0 text-molten" aria-hidden="true" />
              <a href={`tel:${company.phone}`} className="hover:text-white">
                {company.phoneDisplay}
              </a>
            </p>
            <p className="flex items-center gap-2">
              <Mail className="size-4 shrink-0 text-molten" aria-hidden="true" />
              <a href={`mailto:${company.email}`} className="break-all hover:text-white">
                {company.email}
              </a>
            </p>
          </address>
        </div>
      </Reveal>

      <div className="container-x mt-10">
        <LazyMap className="h-56 w-full overflow-hidden rounded-sm" />
      </div>

      <div className="container-x mt-10 flex flex-col items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-steel sm:flex-row">
        <p>
          &copy; {new Date().getFullYear()} {company.name}. All rights reserved.
        </p>
        <BackToTop />
      </div>
    </footer>
  )
}

