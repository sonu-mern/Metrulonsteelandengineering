import Hero from '@/components/sections/Hero'
import Carousel from '@/components/sections/FeaturedCarousel'
import MaterialGrid from '@/components/sections/MaterialGrid'
import ProcessTimeline from '@/components/sections/ProcessTimeline'
import Testimonials from '@/components/sections/Testimonials'
import GalleryGrid from '@/components/sections/GalleryGrid'
import { galleryPhotos } from '@/data/content'
import {
  BusinessSection,
  CategoryGrid,
  CertificatesSection,
  ClientMarquee,
  IndustriesSection,
  InspectionStrip,
  QuoteBanner,
  StatsBar,
  WhySection,
} from '@/components/sections/HomeSections'
import ProductCard from '@/components/product/ProductCard'
import Reveal from '@/components/motion/Reveal'
import Button from '@/components/ui/Button'
import { SectionHeading } from '@/components/ui/PageHeader'
import { getFeatured } from '@/data/products'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Steel Pipe, Butt Weld Fittings and Flanges Manufacturer in Mumbai',
  description:
    'Metrulon Steel is a steel pipe manufacturer in Mumbai and a butt weld fittings supplier in India. Pipes, flanges, forged fittings and forgings from our Vasai plants, exported with MTC.',
  path: '/',
})

export default function HomePage() {
  const featured = getFeatured()
  return (
    <>
      <Hero />
      <StatsBar />
      <CategoryGrid />

      <section className="brushed slant-both pull-up relative" aria-labelledby="featured-title">
        <div className="container-x">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading eyebrow="Featured products" title="Popular lines, ready to quote" />
            <span id="featured-title" className="sr-only">
              Featured products
            </span>
            <Button href="/products" variant="outlineDark">
              Full catalogue
            </Button>
          </Reveal>
          <div className="mt-8">
            <Carousel label="Featured products">
              {featured.map((p) => (
                <ProductCard key={`${p.category}-${p.slug}`} product={p} />
              ))}
            </Carousel>
          </div>
        </div>
      </section>

      <section className="blueprint slant-both pull-up relative" aria-labelledby="mat-title">
        <div className="container-x">
          <Reveal>
            <SectionHeading
              eyebrow="Material grid"
              title="Grades and standards we supply"
              text="Choose a material family to see the grades and standards we work with."
            />
            <span id="mat-title" className="sr-only">
              Materials
            </span>
          </Reveal>
          <div className="mt-8">
            <MaterialGrid />
          </div>
        </div>
      </section>

      <WhySection />
      <BusinessSection />

      <section className="brushed slant-both pull-up relative" aria-labelledby="proc-title">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="How we work" title="From enquiry to dispatch" center />
            <span id="proc-title" className="sr-only">
              Process
            </span>
          </Reveal>
          <div className="mt-10">
            <ProcessTimeline />
          </div>
        </div>
      </section>

      <IndustriesSection />
      <InspectionStrip />

      <section className="brushed slant-both pull-up relative" aria-labelledby="testi-title">
        <div className="container-x">
          <Reveal>
            <SectionHeading eyebrow="Testimonials" title="What buyers say" />
            <span id="testi-title" className="sr-only">
              Testimonials
            </span>
          </Reveal>
          <div className="mt-8">
            <Testimonials />
          </div>
        </div>
      </section>

      <CertificatesSection />

      <section className="container-x py-14" aria-labelledby="gallery-title">
        <Reveal className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading eyebrow="Gallery" title="Inside our plant and warehouse" />
          <span id="gallery-title" className="sr-only">
            Gallery
          </span>
          <Button href="/gallery" variant="outlineDark">
            View full gallery
          </Button>
        </Reveal>
        <div className="mt-8">
          <GalleryGrid photos={galleryPhotos.slice(0, 6)} />
        </div>
      </section>

      <ClientMarquee />
      <QuoteBanner />
    </>
  )
}
