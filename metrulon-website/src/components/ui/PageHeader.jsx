import Breadcrumbs from './Breadcrumbs'
import ScrollFade from '@/components/motion/ScrollFade'

/** Dark blueprint header for inner pages. Renders the single h1 of the page. */
export default function PageHeader({ title, intro, crumbs }) {
  return (
    <header className="blueprint slant-bottom pt-32 pb-16 text-white">
      <ScrollFade className="container-x">
        <Breadcrumbs items={crumbs} />
        <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl">{title}</h1>
        {intro && <p className="mt-4 max-w-3xl text-lg text-steel-light">{intro}</p>}
      </ScrollFade>
    </header>
  )
}

export function SectionHeading({ eyebrow, title, text, center, as: Tag = 'h2' }) {
  return (
    <div className={center ? 'center-bar mx-auto max-w-3xl text-center' : 'max-w-3xl'}>
      {eyebrow && (
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.25em] text-royal">{eyebrow}</p>
      )}
      <Tag className="text-3xl sm:text-4xl lg:text-5xl">{title}</Tag>
      <span className="rv-bar" aria-hidden="true" />
      {text && <p className="mt-4 text-base leading-relaxed sm:text-lg">{text}</p>}
    </div>
  )
}
