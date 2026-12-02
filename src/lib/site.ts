import type { Metadata } from 'next'

// Single source of truth for the business facts used in metadata and
// structured data (schema.org). Only facts already published on the site are
// filled in. Fill the empty ones in when they are confirmed: they must match
// the Google Business Profile exactly (same name, phone and address), or
// Google treats them as different businesses.

export const SITE = {
  url: 'https://nextxen.co.nz',
  name: 'NEXTXEN',
  legalName: 'NEXTXEN Limited',
  email: 'hello@nextxen.co.nz',
  /** E.164 format, e.g. '+64 9 123 4567'. Leave empty until confirmed. */
  phone: '',
  locality: 'Auckland',
  region: 'Auckland',
  country: 'NZ',
  /** Street address and postcode. Leave empty for a service-area business. */
  streetAddress: '',
  postalCode: '',
  /** Public profiles (Google Business Profile, LinkedIn, Facebook, Instagram, …). */
  sameAs: [] as string[],
  hours: { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '09:00', closes: '18:00' },
  description:
    'NEXTXEN is an Auckland-based digital marketing agency. SEO, Google Ads, Meta ads, websites, content and AI automation for New Zealand businesses that want measurable growth.',
} as const

export const abs = (path = '/') => new URL(path, SITE.url).toString()

export const ORG_ID = `${SITE.url}/#organization`
export const WEBSITE_ID = `${SITE.url}/#website`

/** Safe JSON-LD: escapes "<" so content can never close the script tag. */
export const ld = (data: unknown) => ({ __html: JSON.stringify(data).replace(/</g, '\\u003c') })

export function breadcrumbs(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
      '@type': 'ListItem', position: i + 1, name: it.name, item: abs(it.path),
    })),
  }
}

/** "March 15, 2025" → "2025-03-15". Falls back to the raw string. */
export function isoDate(s: string) {
  const d = new Date(`${s} 12:00 UTC`)
  return isNaN(d.getTime()) ? s : d.toISOString().slice(0, 10)
}

/** Full Open Graph block for a page (a page's openGraph replaces the root one entirely). */
export const og = (title: string, description: string, path: string, extra: Record<string, unknown> = {}) => ({
  title, description, url: path, siteName: SITE.name, locale: 'en_NZ', type: 'website', ...extra,
}) as NonNullable<Metadata['openGraph']>
