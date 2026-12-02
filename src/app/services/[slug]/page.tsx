import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import { servicePages, getServicePage } from '@/data/service-pages'
import { getBlogPost } from '@/data/blogs'
import { Words } from '@/components/ScrollReveal'
import Icon from '@/components/Icon'
import PageHero from '@/components/PageHero'
import CtaBlock from '@/components/CtaBlock'
import FaqSection from '@/components/FaqSection'
import { SITE, ORG_ID, abs, breadcrumbs, ld, og } from '@/lib/site'

export const dynamicParams = false

export async function generateStaticParams() {
  return servicePages.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const p = getServicePage(slug)
  if (!p) return {}
  return {
    title: { absolute: p.metaTitle },
    description: p.metaDesc,
    alternates: { canonical: `/services/${p.slug}` },
    openGraph: og(p.metaTitle, p.metaDesc, `/services/${p.slug}`),
  }
}

const d = (ms: number) => ({ '--d': `${ms}ms` }) as CSSProperties

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const p = getServicePage(slug)
  if (!p) notFound()
  const s = p.service
  const posts = p.posts.map(getBlogPost).filter(x => x !== undefined)
  const others = servicePages.filter(o => o.slug !== p.slug && o.service.tag === s.tag).slice(0, 3)
  const more = others.length ? others : servicePages.filter(o => o.slug !== p.slug).slice(0, 3)

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${abs(`/services/${p.slug}`)}#service`,
    name: s.title.split(' —')[0],
    serviceType: p.name,
    description: p.metaDesc,
    url: abs(`/services/${p.slug}`),
    provider: { '@id': ORG_ID },
    areaServed: [{ '@type': 'City', name: SITE.locality }, { '@type': 'Country', name: 'New Zealand' }],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${s.title.split(' —')[0]} — what’s included`,
      itemListElement: s.feats.map(f => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: f } })),
    },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ld([schema, breadcrumbs([{ name: 'Services', path: '/services' }, { name: s.title, path: `/services/${p.slug}` }])])} />
      <PageHero
        eyebrow={s.tag}
        title={s.title}
        sub={p.sub}
        top={<Link href="/services" className="back rv rv-fade"><Icon name="arrow" size={14} /> All services</Link>}
      />

      <section className="sec pt0">
        <div className="wrap narrow">
          <p className="lede rv rv-up">{s.desc1}</p>
          <p className="body rv rv-up">{s.desc2}</p>
          <p className="body rv rv-up">{s.desc3}</p>
        </div>
      </section>

      <section className="sec band">
        <div className="wrap">
          <div className="shead center rv rv-up">
            <p className="eyebrow">What’s included</p>
            <h2 className="h2"><Words text="Everything in" /> <em>{s.title.split(' —')[0]}</em></h2>
          </div>
          <ul className="feat-grid">
            {s.feats.map((f, i) => (
              <li key={f} className="rv rv-up" style={d((i % 2) * 60)}>
                <span className="feat card"><span className="tick"><Icon name="check" size={14} stroke={2.4} /></span>{f}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="sec">
        <div className="wrap grid12">
          <div className="faq-side">
            <p className="eyebrow rv rv-up">FAQ</p>
            <h2 className="h2 rv"><Words text="Common" /> <em><Words text="questions." delay={140} /></em></h2>
            <p className="body rv rv-up" style={d(200)}>Something else on your mind? Email <a href={`mailto:${SITE.email}`} className="link-u">{SITE.email}</a>.</p>
          </div>
          <div className="faq-main rv rv-up" style={d(120)}><FaqSection items={p.faqs} /></div>
        </div>
      </section>

      {posts.length > 0 && (
        <section className="sec band">
          <div className="wrap">
            <div className="shead rv rv-up">
              <div><p className="eyebrow">From the journal</p><h2 className="h2">Learn <em>more.</em></h2></div>
              <div><Link href="/blog" className="link-arrow">All articles <Icon name="arrow" size={15} /></Link></div>
            </div>
            <div className="posts">
              {posts.map((b, i) => (
                <div key={b.slug} className="rv rv-up" style={d(i * 80)}>
                  <Link href={`/blog/${b.slug}`} className="post card" data-tilt="5">
                    <span className="post-body">
                      <span className="post-meta"><span className="chip">{b.category}</span>{b.readTime}</span>
                      <span className="post-t">{b.title}</span>
                      <span className="post-d">{b.excerpt.slice(0, 110)}…</span>
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="sec">
        <div className="wrap">
          <div className="shead center rv rv-up">
            <p className="eyebrow">Keep exploring</p>
            <h2 className="h2">Related <em>services</em></h2>
          </div>
          <div className="rows">
            {more.map((r, i) => (
              <div key={r.slug} className="rv rv-up" style={d(i * 60)}>
                <Link href={`/services/${r.slug}`} className="row">
                  <span className="num">{String(i + 1).padStart(2, '0')}</span>
                  <span className="row-t">{r.service.title}</span>
                  <span className="row-d">{r.service.shortDesc}</span>
                  <span className="row-arr"><Icon name="arrowUpRight" size={18} stroke={1.8} /></span>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CtaBlock title="Let’s talk about" accent={`${s.title.split(' —')[0]}.`} text="Book a free 30-minute strategy session. Honest advice on what will work for your business, with no obligation." />
    </>
  )
}
