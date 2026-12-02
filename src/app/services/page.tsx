import Link from 'next/link'
import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import { servicePages } from '@/data/service-pages'
import Icon from '@/components/Icon'
import PageHero from '@/components/PageHero'
import CtaBlock from '@/components/CtaBlock'
import { SITE, abs, breadcrumbs, ld, og } from '@/lib/site'

const TITLE = 'Digital Marketing Services NZ | SEO, Google Ads, Websites & AI'
const DESC = 'Every digital marketing service a New Zealand business needs, from one Auckland team: SEO, Google Maps, Google Ads, Meta ads, websites, content and AI automation.'

export const metadata: Metadata = {
  title: TITLE,
  description: DESC,
  alternates: { canonical: '/services' },
  openGraph: og(TITLE, DESC, '/services'),
}

export default function ServicesPage() {
  const list = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'NEXTXEN digital marketing services',
    itemListElement: servicePages.map((p, i) => ({
      '@type': 'ListItem', position: i + 1, url: abs(`/services/${p.slug}`), name: p.service.title,
    })),
  }
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ld([list, breadcrumbs([{ name: 'Services', path: '/services' }])])} />
      <PageHero
        eyebrow="Services"
        title="Digital marketing,"
        accent="end to end."
        sub={`Search, ads, websites, content and AI automation for New Zealand businesses, planned and run by one ${SITE.locality} team.`}
      />

      <section className="sec pt0">
        <div className="wrap">
          <div className="ind-grid">
            {servicePages.map((p, i) => (
              <div key={p.slug} className="rv rv-up" style={{ '--d': `${(i % 3) * 70}ms` } as CSSProperties}>
                <Link href={`/services/${p.slug}`} className="ind card spot" data-tilt="6">
                  <span className="ind-top">
                    <span className="ic3d"><Icon emoji={p.service.icon} size={21} /></span>
                    <span className="ind-n">{p.service.cardTag}</span>
                  </span>
                  <span className="ind-t">{p.service.title}</span>
                  <span className="ind-d">{p.service.shortDesc}</span>
                  <span className="link-arrow">Explore <Icon name="arrow" size={14} /></span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBlock title="Not sure where" accent="to start?" text="Book a free strategy session. We’ll look at your market and tell you honestly which channels will pay off first." />
    </>
  )
}
