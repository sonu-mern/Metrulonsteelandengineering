import { ImageResponse } from 'next/og'
import { getProduct, products } from '@/data/products'
import { company } from '@/data/company'

export const alt = 'Metrulon Steel product'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default async function Image({ params }) {
  const { category, slug } = await params
  const p = getProduct(category, slug)
  const name = p ? p.name : company.shortName
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          padding: 80,
          background: 'linear-gradient(135deg, #0A2E73, #061A44)',
          color: '#fff',
        }}
      >
        <div style={{ fontSize: 28, letterSpacing: 8, color: '#B8BEC7' }}>METRULON STEEL AND ENGINEERING</div>
        <div style={{ fontSize: 76, fontWeight: 700, marginTop: 24, lineHeight: 1.05 }}>{name}</div>
        {p && <div style={{ fontSize: 32, marginTop: 28, color: '#F28C28' }}>{p.standards.slice(0, 3).join('  |  ')}</div>}
        <div style={{ fontSize: 26, marginTop: 40, color: '#B8BEC7' }}>Manufacturer and exporter, Mumbai</div>
      </div>
    ),
    size,
  )
}


export function generateStaticParams() {
  return products.map((p) => ({ category: p.category, slug: p.slug }))
}

