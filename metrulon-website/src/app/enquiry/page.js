import PageHeader from '@/components/ui/PageHeader'
import EnquiryList from '@/components/forms/EnquiryList'
import { buildMetadata } from '@/lib/seo'

export const metadata = {
  ...buildMetadata({
    title: 'Your Enquiry List',
    description: 'Review the products in your enquiry list and send one combined quote request to Metrulon Steel.',
    path: '/enquiry',
  }),
  robots: { index: false, follow: true },
}

export default function EnquiryPage() {
  return (
    <>
      <PageHeader
        title="Enquiry List"
        intro="Collect products, add quantities, and send one request by email or WhatsApp."
        crumbs={[{ name: 'Enquiry list', href: '/enquiry' }]}
      />
      <div className="container-x py-12">
        <EnquiryList />
      </div>
    </>
  )
}
