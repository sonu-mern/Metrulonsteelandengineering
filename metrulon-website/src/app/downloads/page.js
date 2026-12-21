import fs from 'node:fs'
import path from 'node:path'
import { Download, FileText } from 'lucide-react'
import PageHeader from '@/components/ui/PageHeader'
import Button from '@/components/ui/Button'
import { certifications } from '@/data/content'
import { waLink } from '@/data/company'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Downloads: Product Catalogue and Certificates',
  description: 'Download the Metrulon Steel product catalogue and quality certificates.',
  path: '/downloads',
})

export default function DownloadsPage() {
  // The catalogue is public/catalog.pdf. If the file is missing the page says so instead of linking to a 404.
  const hasCatalog = fs.existsSync(path.join(process.cwd(), 'public', 'catalog.pdf'))

  return (
    <>
      <PageHeader
        title="Downloads"
        intro="Product catalogue and certificate copies."
        crumbs={[{ name: 'Downloads', href: '/downloads' }]}
      />
      <section className="container-x grid gap-6 py-14 md:grid-cols-2">
        <div className="rounded-sm border border-steel bg-white p-6">
          <FileText className="size-10 text-royal" aria-hidden="true" />
          <h2 className="mt-3 text-2xl">Product catalogue (PDF)</h2>
          {hasCatalog ? (
            <>
              <p className="mt-2">Pipes, fittings, flanges and forgings with sizes, grades and standards.</p>
              <a
                href="/catalog.pdf"
                download
                className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-sm bg-molten px-6 py-3 font-display font-semibold uppercase tracking-wider text-navy-deep hover:bg-molten-dark"
              >
                <Download className="size-4" aria-hidden="true" />
                Download catalogue
              </a>
            </>
          ) : (
            <>
              {/* TODO: copy the client's catalog.pdf to public/catalog.pdf and this link appears automatically */}
              <p className="mt-2">The PDF catalogue is being prepared. Ask our team and we will send it to you.</p>
              <div className="mt-4">
                <Button href={waLink('Hello, please send me the Metrulon Steel product catalogue.')} variant="cta">
                  Request on WhatsApp
                </Button>
              </div>
            </>
          )}
        </div>
        <div className="rounded-sm border border-steel bg-white p-6">
          <h2 className="text-2xl">Certificates</h2>
          <ul className="mt-3 space-y-2">
            {certifications.map((c) => (
              <li key={c.name} className="flex justify-between gap-3 border-b border-steel-light pb-2 text-sm">
                <span>{c.name}</span>
                <span className="font-mono text-xs text-gunmetal">{c.status}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  )
}
