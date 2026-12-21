import PageHeader, { SectionHeading } from '@/components/ui/PageHeader'
import GalleryGrid from '@/components/sections/GalleryGrid'
import WatchButton from '@/components/sections/WatchButton'
import { galleryPhotos, galleryVideos } from '@/data/content'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Gallery: Photos and Videos',
  description: 'Photos and videos of steel pipes, fittings, flanges and forgings from the Metrulon Steel plants in Vasai.',
  path: '/gallery',
})

export default function GalleryPage() {
  return (
    <>
      <PageHeader title="Gallery" intro="Products and plant photos." crumbs={[{ name: 'Gallery', href: '/gallery' }]} />
      <section className="container-x py-14">
        <SectionHeading eyebrow="Photos" title="Product photos" />
        <div className="mt-8">
          <GalleryGrid photos={galleryPhotos} />
        </div>
        <p className="mt-3 text-xs text-gunmetal">{/* TODO: replace placeholders with real plant and product photos */}Photos shown are illustrative.</p>
      </section>

      <section className="brushed slant-top pb-16" aria-labelledby="vid-title">
        <div className="container-x">
          <SectionHeading eyebrow="Videos" title="Watch our products" />
          <span id="vid-title" className="sr-only">
            Videos
          </span>
          {galleryVideos.length > 0 ? (
            <ul className="mt-8 grid gap-6 md:grid-cols-2">
              {galleryVideos.map((v) => (
                <li key={v.src}>
                  <video className="aspect-video w-full bg-black" src={`${v.src}#t=0.1`} controls playsInline preload="metadata" />
                  <p className="mt-2 text-sm">{v.title}</p>
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-8">
              <p className="mb-4">Product videos will appear here once added.</p>
              <WatchButton />
            </div>
          )}
        </div>
      </section>
    </>
  )
}
