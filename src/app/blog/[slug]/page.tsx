import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import type { CSSProperties } from 'react'
import { blogPosts, getBlogPost } from '@/data/blogs'
import Icon from '@/components/Icon'
import PageHero from '@/components/PageHero'
import CtaBlock from '@/components/CtaBlock'
import { ORG_ID, WEBSITE_ID, abs, breadcrumbs, isoDate, ld, og } from '@/lib/site'
import { getServicePage } from '@/data/service-pages'

export const dynamicParams = false

// the service page each journal category leads to
const CAT_SERVICE: Record<string, string> = {
  'AI Tools': 'ai-marketing-automation', 'Google Ads': 'google-ads-management', 'Local SEO': 'google-business-profile',
  'Social Media': 'social-media-marketing', 'Email Marketing': 'ai-marketing-automation', SEO: 'seo-auckland',
  'Paid Ads': 'facebook-instagram-ads', Content: 'content-creation', Strategy: 'digital-marketing-strategy',
}

export async function generateStaticParams() {
  return blogPosts.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) return {}
  return {
    title: { absolute: post.metaTitle }, description: post.metaDesc,
    alternates: { canonical: `/blog/${post.slug}` },
    keywords: post.tags,
    openGraph: og(post.title, post.metaDesc, `/blog/${post.slug}`, {
      type: 'article', authors: [post.author.name], publishedTime: isoDate(post.publishDate),
      modifiedTime: isoDate(post.updatedDate ?? post.publishDate), section: post.category, tags: post.tags,
    }),
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const post = getBlogPost(slug)
  if (!post) notFound()

  const sameCat = blogPosts.filter(p => p.slug !== slug && p.category === post.category)
  const related = [...sameCat, ...blogPosts.filter(p => p.slug !== slug && p.category !== post.category)].slice(0, 3)
  const service = getServicePage(CAT_SERVICE[post.category] ?? '')
  const url = abs(`/blog/${post.slug}`)
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: url,
    headline: post.title,
    description: post.metaDesc,
    image: abs('/opengraph-image'),
    datePublished: isoDate(post.publishDate),
    dateModified: isoDate(post.updatedDate ?? post.publishDate),
    articleSection: post.category,
    keywords: post.tags.join(', '),
    inLanguage: 'en-NZ',
    author: post.author.name === 'NEXTXEN'
      ? { '@id': ORG_ID }
      : { '@type': 'Person', name: post.author.name, jobTitle: post.author.role, worksFor: { '@id': ORG_ID } },
    publisher: { '@id': ORG_ID },
    isPartOf: { '@id': WEBSITE_ID },
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={ld([schema, breadcrumbs([{ name: 'Journal', path: '/blog' }, { name: post.title, path: `/blog/${post.slug}` }])])} />
      <PageHero
        eyebrow={post.category}
        title={post.title}
        top={<Link href="/blog" className="back rv rv-fade"><Icon name="arrow" size={14} /> The journal</Link>}
      >
        <div className="byline">
          <span className="av">{post.author.name.split(' ').map(n => n[0]).join('')}</span>
          <span><b>{post.author.name}</b><small>{post.author.role}</small></span>
          <span className="byline-sep" />
          <span className="muted"><time dateTime={isoDate(post.publishDate)}>{post.publishDate}</time> · {post.readTime}</span>
        </div>
      </PageHero>

      <section className="sec pt0">
        <div className="wrap narrow">
          <p className="lede rv rv-up">{post.excerpt}</p>
          <article className="prose" dangerouslySetInnerHTML={{ __html: post.content }} />
          <div className="tags">
            {post.tags.map(tag => <span key={tag} className="chip">{tag}</span>)}
          </div>
          {service && (
            <Link href={`/services/${service.slug}`} className="link-arrow">
              Want help with this? See our {service.service.title.split(' —')[0]} service <Icon name="arrow" size={14} />
            </Link>
          )}
        </div>
      </section>

      <CtaBlock title="Ready to put this" accent="into practice?" text="Book a free consultation and we’ll build a custom growth strategy for your NZ business." />

      {related.length > 0 && (
        <section className="sec band">
          <div className="wrap">
            <div className="shead rv rv-up">
              <div><p className="eyebrow">More from the journal</p><h2 className="h2">Keep <em>reading.</em></h2></div>
              <div><Link href="/blog" className="link-arrow">Back to the journal <Icon name="arrow" size={15} /></Link></div>
            </div>
            <div className="posts">
              {related.map((p, i) => (
                <div key={p.slug} className="rv rv-up" style={{ '--d': `${i * 80}ms` } as CSSProperties}>
                  <Link href={`/blog/${p.slug}`} className="post card" data-tilt="5">
                    <span className="post-body">
                      <span className="post-meta"><span className="chip">{p.category}</span>{p.readTime}</span>
                      <span className="post-t">{p.title}</span>
                      <span className="post-d">{p.excerpt.slice(0, 100)}…</span>
                    </span>
                  </Link>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  )
}
