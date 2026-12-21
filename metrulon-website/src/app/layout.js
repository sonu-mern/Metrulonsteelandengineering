import { Barlow_Condensed, Inter, JetBrains_Mono } from 'next/font/google'
import './globals.css'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import Loader from '@/components/layout/Loader'
import CursorFollower from '@/components/layout/CursorFollower'
import FloatingContact from '@/components/layout/FloatingContact'
import JsonLd from '@/components/ui/JsonLd'
import { EnquiryProvider } from '@/context/EnquiryContext'
import { company, siteUrl } from '@/data/company'
import { localBusinessLd, organizationLd } from '@/lib/jsonld'

const display = Barlow_Condensed({
  subsets: ['latin'],
  weight: ['500', '600', '700'],
  variable: '--font-display',
  display: 'swap',
})
const body = Inter({ subsets: ['latin'], variable: '--font-body', display: 'swap' })
const mono = JetBrains_Mono({ subsets: ['latin'], weight: ['400', '500'], variable: '--font-mono', display: 'swap' })

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'Steel Pipe, Butt Weld Fittings and Flanges Manufacturer in Mumbai | Metrulon Steel',
    template: '%s | Metrulon Steel',
  },
  description:
    'Metrulon Steel and Engineering Pvt. Ltd. is a Mumbai manufacturer, stockist and exporter of steel pipes, butt weld fittings, forged fittings, flanges, olets, fasteners and forgings. Plants in Vasai.',
  applicationName: company.shortName,
  alternates: { canonical: '/' },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/apple-touch-icon.png',
  },
  openGraph: {
    type: 'website',
    siteName: company.name,
    locale: 'en_IN',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: company.name }],
  },
  twitter: { card: 'summary_large_image', images: ['/og-image.png'] },
}

export const viewport = { themeColor: '#0A2E73' }

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <body className="pb-14 md:pb-0">
        <JsonLd data={organizationLd()} />
        <JsonLd data={localBusinessLd()} />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[200] focus:rounded-sm focus:bg-molten focus:px-4 focus:py-2 focus:text-navy-deep"
        >
          Skip to content
        </a>
        <EnquiryProvider>
          <Loader />
          <Navbar />
          <CursorFollower />
          <main id="main">{children}</main>
          <Footer />
          <FloatingContact />
        </EnquiryProvider>
      </body>
    </html>
  )
}

