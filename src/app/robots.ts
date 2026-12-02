import type { MetadataRoute } from 'next'
import { SITE } from '@/lib/site'

// Everything public is open to search engines and AI assistants (being cited
// by ChatGPT, Perplexity, Gemini and Google AI Overviews needs their crawlers).
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/api/', '/home-preview'] }],
    sitemap: `${SITE.url}/sitemap.xml`,
    host: SITE.url,
  }
}
