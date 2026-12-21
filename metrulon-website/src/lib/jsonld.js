import { company, siteUrl } from '@/data/company'

const abs = (p) => `${siteUrl}${p}`

export const organizationLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: company.name,
  url: siteUrl,
  logo: abs('/images/logo/metrulon-mark.png'),
  email: company.email,
  telephone: company.phone,
  contactPoint: [
    {
      '@type': 'ContactPoint',
      telephone: company.phone,
      email: company.email,
      contactType: 'sales',
      areaServed: 'Worldwide',
      availableLanguage: 'English',
    },
  ],
})

export const localBusinessLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  '@id': abs('/#localbusiness'),
  name: company.name,
  image: abs('/og-image.png'),
  url: siteUrl,
  telephone: company.phone,
  email: company.email,
  address: {
    '@type': 'PostalAddress',
    streetAddress: company.officeAddress.slice(0, 2).join(' '),
    addressLocality: 'Mumbai',
    addressRegion: 'Maharashtra',
    postalCode: '400004',
    addressCountry: 'IN',
  },
  areaServed: 'Worldwide',
})

export const breadcrumbLd = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: abs(it.href),
  })),
})

export const productLd = (product, imageSrc, path) => ({
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: product.name,
  description: product.short,
  image: abs(imageSrc),
  url: abs(path),
  category: product.category,
  brand: { '@type': 'Brand', name: company.shortName },
  material: product.grades.join(', '),
  additionalProperty: [
    { '@type': 'PropertyValue', name: 'Size range', value: product.size },
    { '@type': 'PropertyValue', name: 'Schedule / class', value: product.schedule },
    { '@type': 'PropertyValue', name: 'Standards', value: product.standards.join(', ') },
    { '@type': 'PropertyValue', name: 'End type', value: product.endType },
  ],
  // No offers block: prices are quoted per enquiry, and an Offer without a price is invalid.
})

export const faqLd = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
})
