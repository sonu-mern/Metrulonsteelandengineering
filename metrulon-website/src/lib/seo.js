import { company } from '@/data/company'

/**
 * Metadata for a page. `path` is the route, for example "/products/flanges".
 * The root layout title template adds " | Metrulon Steel".
 */
export function buildMetadata({ title, description, path = '/', image = '/og-image.png' }) {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: `${title} | ${company.shortName}`,
      description,
      url: path,
      siteName: company.name,
      locale: 'en_IN',
      type: 'website',
      images: [{ url: image, width: 1200, height: 630, alt: `${company.shortName} - ${title}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${company.shortName}`,
      description,
      images: [image],
    },
  }
}


