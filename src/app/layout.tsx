import type { Metadata, Viewport } from 'next'
import { Inter, Instrument_Serif, Montserrat } from 'next/font/google'
import './globals.css'
import './premium.css'
import './sections.css'
import './v5.css'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Assistant from '@/components/Assistant'
import SmoothScroll from '@/components/fx/SmoothScroll'
import Interactions from '@/components/fx/Interactions'
import ServicePanel from '@/components/ServicePanel'
import { SITE, ORG_ID, WEBSITE_ID, abs, ld } from '@/lib/site'
import { servicePages } from '@/data/service-pages'

const sans = Inter({ subsets: ['latin'], variable: '--font-sans', display: 'swap' })
const brand = Montserrat({ subsets: ['latin'], weight: ['500', '600'], variable: '--font-brand', display: 'swap' })
const serif = Instrument_Serif({
  subsets: ['latin'], weight: '400', style: ['normal', 'italic'],
  variable: '--font-serif', display: 'swap',
})

const DESC = SITE.description
const TITLE = 'NEXTXEN | Digital Marketing Agency Auckland & New Zealand'

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: TITLE, template: '%s | NEXTXEN' },
  description: DESC,
  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.legalName,
  category: 'Marketing',
  keywords: ['digital marketing agency NZ', 'digital marketing Auckland', 'marketing agency Auckland', 'SEO Auckland', 'SEO New Zealand', 'local SEO NZ', 'Google Ads agency NZ', 'Meta ads NZ', 'social media marketing NZ', 'website design Auckland', 'AI marketing NZ', 'AI chatbots NZ'],
  robots: {
    index: true, follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
  },
  openGraph: { siteName: SITE.name, locale: 'en_NZ', type: 'website' },
  twitter: { card: 'summary_large_image' },
  formatDetection: { telephone: false, address: false, email: false },
  // set GOOGLE_SITE_VERIFICATION / BING_SITE_VERIFICATION in Vercel if you verify
  // Search Console with the HTML-tag method (DNS verification needs nothing here)
  verification: {
    ...(process.env.GOOGLE_SITE_VERIFICATION ? { google: process.env.GOOGLE_SITE_VERIFICATION } : {}),
    ...(process.env.BING_SITE_VERIFICATION ? { other: { 'msvalidate.01': process.env.BING_SITE_VERIFICATION } } : {}),
  },
}

export const viewport: Viewport = { themeColor: '#040b0b', colorScheme: 'dark' }

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfessionalService',
      '@id': ORG_ID,
      name: SITE.name,
      legalName: SITE.legalName,
      url: SITE.url,
      logo: { '@type': 'ImageObject', url: abs('/icon-512.png'), width: 512, height: 512 },
      image: abs('/opengraph-image'),
      email: SITE.email,
      ...(SITE.phone ? { telephone: SITE.phone } : {}),
      description: DESC,
      slogan: 'The marketing engine for real business growth.',
      address: {
        '@type': 'PostalAddress',
        ...(SITE.streetAddress ? { streetAddress: SITE.streetAddress } : {}),
        ...(SITE.postalCode ? { postalCode: SITE.postalCode } : {}),
        addressLocality: SITE.locality,
        addressRegion: SITE.region,
        addressCountry: SITE.country,
      },
      areaServed: [{ '@type': 'City', name: 'Auckland' }, { '@type': 'Country', name: 'New Zealand' }],
      openingHoursSpecification: { '@type': 'OpeningHoursSpecification', dayOfWeek: SITE.hours.days, opens: SITE.hours.opens, closes: SITE.hours.closes },
      contactPoint: { '@type': 'ContactPoint', contactType: 'sales', email: SITE.email, areaServed: 'NZ', availableLanguage: ['en'] },
      knowsAbout: ['Digital marketing', 'Search engine optimisation', 'Local SEO', 'Google Business Profile', 'Google Ads', 'Meta Ads', 'Social media marketing', 'Website design', 'Content marketing', 'AI chatbots', 'Marketing automation'],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Digital marketing services',
        itemListElement: servicePages.map(p => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: p.service.title.split(' —')[0], url: abs(`/services/${p.slug}`) } })),
      },
      ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
    },
    {
      '@type': 'WebSite',
      '@id': WEBSITE_ID,
      url: SITE.url,
      name: SITE.name,
      description: DESC,
      inLanguage: 'en-NZ',
      publisher: { '@id': ORG_ID },
    },
  ],
}

// Marks the document as script-enabled before first paint, so reveal
// animations only hide content when JavaScript is there to show it again.
const jsFlag = `document.documentElement.classList.add('js')`

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-NZ" data-scroll-behavior="smooth" className={`${sans.variable} ${serif.variable} ${brand.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: jsFlag }} />
      </head>
      <body suppressHydrationWarning>
        <script type="application/ld+json" dangerouslySetInnerHTML={ld(jsonLd)} />
        <a href="#top" className="skip-link">Skip to content</a>
        <div className="space" aria-hidden="true"><i /><i /><i /></div>
        <Navbar />
        <main id="top">{children}</main>
        <Footer />
        <ServicePanel />
        <Assistant />
        <SmoothScroll />
        <Interactions />
      </body>
    </html>
  )
}
