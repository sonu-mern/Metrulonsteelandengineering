import PageHeader from '@/components/ui/PageHeader'
import ProductBrowser from '@/components/product/ProductBrowser'
import { categories } from '@/data/categories'
import { products } from '@/data/products'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Steel Pipes, Fittings, Flanges and Forgings Catalogue',
  description:
    'Browse steel pipes, butt weld fittings, forged fittings, flanges, olets, bends, fasteners, plates and forgings with grades, sizes and standards. Supplier in Mumbai, exporter in India.',
  path: '/products',
})

export default function ProductsPage() {
  return (
    <>
      <PageHeader
        title="Products"
        intro="Pipes, fittings, flanges and forgings with grades, sizes and standards. Add items to your enquiry list and send one combined request."
        crumbs={[{ name: 'Products', href: '/products' }]}
      />
      <section className="container-x py-12">
        <ProductBrowser products={products} categories={categories} />
      </section>
    </>
  )
}
