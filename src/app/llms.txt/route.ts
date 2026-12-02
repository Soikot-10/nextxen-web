import { servicePages } from '@/data/service-pages'
import { industries } from '@/data/industries'
import { blogPosts } from '@/data/blogs'
import { SITE } from '@/lib/site'

// /llms.txt: a plain-text map of the site for AI assistants (llmstxt.org).
export const dynamic = 'force-static'

export function GET() {
  const u = (p: string) => `${SITE.url}${p}`
  const body = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.description}`,
    '',
    `${SITE.name} is based in ${SITE.locality}, New Zealand and works with businesses across New Zealand. Contact: ${SITE.email}. Free 30-minute strategy sessions: ${u('/contact')}`,
    '',
    '## Services',
    ...servicePages.map(p => `- [${p.service.title}](${u(`/services/${p.slug}`)}): ${p.service.shortDesc}`),
    '',
    '## Industries',
    ...industries.map(i => `- [${i.name}](${u(`/industries/${i.slug}`)}): ${i.shortDesc}`),
    '',
    '## Journal',
    ...blogPosts.map(p => `- [${p.title}](${u(`/blog/${p.slug}`)}): ${p.metaDesc}`),
    '',
  ].join('\n')
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } })
}
