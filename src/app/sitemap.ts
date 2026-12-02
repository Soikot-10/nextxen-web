import type { MetadataRoute } from 'next'
import { industries } from '@/data/industries'
import { blogPosts } from '@/data/blogs'
import { servicePages } from '@/data/service-pages'
import { SITE, isoDate } from '@/lib/site'

// Bump when page content changes, so search engines see a truthful lastmod
// instead of "today" on every build (which they learn to ignore).
const CONTENT_UPDATED = '2026-12-02'

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (path: string) => `${SITE.url}${path}`
  const posts = blogPosts.map(p => ({ ...p, mod: isoDate(p.updatedDate ?? p.publishDate) }))
  const latestPost = posts.map(p => p.mod).sort().at(-1) ?? CONTENT_UPDATED
  return [
    { url: u('/'), lastModified: CONTENT_UPDATED, changeFrequency: 'weekly', priority: 1 },
    { url: u('/services'), lastModified: CONTENT_UPDATED, changeFrequency: 'monthly', priority: 0.9 },
    ...servicePages.map(p => ({ url: u(`/services/${p.slug}`), lastModified: CONTENT_UPDATED, changeFrequency: 'monthly' as const, priority: 0.9 })),
    { url: u('/contact'), lastModified: CONTENT_UPDATED, changeFrequency: 'yearly', priority: 0.8 },
    { url: u('/industries'), lastModified: CONTENT_UPDATED, changeFrequency: 'monthly', priority: 0.7 },
    ...industries.map(i => ({ url: u(`/industries/${i.slug}`), lastModified: CONTENT_UPDATED, changeFrequency: 'monthly' as const, priority: 0.7 })),
    { url: u('/blog'), lastModified: latestPost, changeFrequency: 'weekly', priority: 0.7 },
    ...posts.map(p => ({ url: u(`/blog/${p.slug}`), lastModified: p.mod, changeFrequency: 'yearly' as const, priority: 0.6 })),
  ]
}
