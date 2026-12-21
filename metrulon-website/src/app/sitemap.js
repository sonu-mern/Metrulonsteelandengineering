import { siteUrl } from '@/data/company'
import { categories } from '@/data/categories'
import { products } from '@/data/products'

export default function sitemap() {
  const now = new Date()
  const staticPaths = ['', '/about', '/products', '/industries', '/quality', '/gallery', '/downloads', '/contact']
  return [
    ...staticPaths.map((p) => ({
      url: `${siteUrl}${p}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: p === '' ? 1 : 0.7,
    })),
    ...categories.map((c) => ({
      url: `${siteUrl}/products/${c.slug}`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.9,
    })),
    ...products.map((p) => ({
      url: `${siteUrl}/products/${p.category}/${p.slug}`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.8,
    })),
  ]
}
