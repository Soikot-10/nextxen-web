import { services, type Service } from './services'

// Search-focused copy for the /services/[slug] landing pages. The service
// descriptions themselves live in services.ts (shared with the service panel);
// this adds the page title, meta description, search-intent intro and FAQs.

export interface ServicePage {
  id: string
  slug: string
  /** name used in headings and schema */
  name: string
  metaTitle: string
  metaDesc: string
  /** keyword-led intro shown under the page heading */
  sub: string
  faqs: { q: string; a: string }[]
  /** journal posts that go deeper on the topic */
  posts: string[]
}

const pages: ServicePage[] = [
  {
    id: 'seo', slug: 'seo-auckland', name: 'SEO services',
    metaTitle: 'SEO Agency Auckland & NZ | Search Engine Optimisation | NEXTXEN',
    metaDesc: 'SEO services for New Zealand businesses: technical SEO, local SEO, content and link building that get you found on Google and in AI search. Free strategy session.',
    sub: 'Search engine optimisation for Auckland and New Zealand businesses that want to be found on Google, Google Maps and AI search, by customers who are already looking.',
    faqs: [
      { q: 'How long does SEO take to work?', a: 'Technical fixes can show up within weeks, but meaningful ranking and traffic growth usually takes three to six months, and it keeps compounding after that. Competitive keywords in Auckland take longer than niche or regional ones.' },
      { q: 'Can you guarantee a number one ranking on Google?', a: 'No honest agency can. Google decides rankings, and its algorithm changes constantly. What we commit to is the work that moves rankings: a technically sound site, content that answers what your customers search for, local signals and reputable links, with monthly reporting so you can see progress.' },
      { q: 'Do you do local SEO for Google Maps?', a: 'Yes. Local SEO covers your Google Business Profile, consistent business details across NZ directories, reviews, location pages and local links, which are the main factors behind the Google Maps results.' },
      { q: 'Do you work with businesses outside Auckland?', a: 'Yes. We work with businesses across New Zealand, and with NZ businesses selling overseas. SEO is done remotely, so location is not a barrier.' },
    ],
    posts: ['seo-guide-nz-small-business', 'rank-on-google-maps-nz', 'ai-search-optimisation-nz'],
  },
  {
    id: 'gmb', slug: 'google-business-profile', name: 'Google Business Profile management',
    metaTitle: 'Google Business Profile Management NZ | Rank in Google Maps | NEXTXEN',
    metaDesc: 'Get found in the Google Maps local pack. We set up, optimise and manage Google Business Profiles for New Zealand businesses, including posts, photos and reviews.',
    sub: 'Your Google Business Profile decides whether you appear in the map results when someone nearby searches for what you do. We set it up properly and keep it working.',
    faqs: [
      { q: 'How do I get my business to show up on Google Maps?', a: 'Create and verify a Google Business Profile, choose the most accurate primary category, complete every field, add real photos, keep your name, address and phone identical everywhere online, and earn steady, genuine reviews. Relevance, distance and prominence then decide where you rank.' },
      { q: 'Can you verify my Google Business Profile for me?', a: 'Verification has to be completed by the business owner, because Google sends the code or video check to you. We guide you through it and handle everything else once you add us as a manager.' },
      { q: 'Do you write fake reviews?', a: 'Never. Fake or incentivised reviews break Google’s policies and New Zealand’s Fair Trading Act, and can get a profile suspended. We set up simple systems that make it easy for real customers to leave a review.' },
    ],
    posts: ['rank-on-google-maps-nz', 'google-business-profile-guide-nz'],
  },
  {
    id: 'local', slug: 'local-business-marketing', name: 'Local business marketing',
    metaTitle: 'Local Business Marketing NZ | Local SEO & Ads | NEXTXEN',
    metaDesc: 'Marketing for local New Zealand businesses: local SEO, Google Maps, local ads and reviews that bring customers from your area to your door.',
    sub: 'Local marketing for New Zealand businesses that serve a town, a city or a region, built to win the searches that happen near you.',
    faqs: [
      { q: 'What is local marketing?', a: 'Marketing aimed at customers in a defined area: local SEO and Google Maps, location-targeted Google and Meta ads, reviews, local partnerships and community content.' },
      { q: 'Is local marketing worth it for a small business?', a: 'Usually it is the best place to start, because local searches have high intent. Someone searching for a service near them is often ready to call today.' },
      { q: 'Which areas do you cover?', a: 'Anywhere in New Zealand. We regularly plan campaigns for Auckland suburbs, regional towns and multi-location businesses.' },
    ],
    posts: ['rank-on-google-maps-nz', 'google-business-profile-guide-nz'],
  },
  {
    id: 'google', slug: 'google-ads-management', name: 'Google Ads management',
    metaTitle: 'Google Ads Agency NZ | Google Ads Management Auckland | NEXTXEN',
    metaDesc: 'Google Ads management for NZ businesses: Search, Performance Max, Shopping and YouTube campaigns with conversion tracking and plain-English monthly reports.',
    sub: 'Google Ads management for New Zealand businesses: reach customers at the moment they search, and see exactly what every dollar returns.',
    faqs: [
      { q: 'How much should I spend on Google Ads in New Zealand?', a: 'It depends on the cost per click in your industry and how many leads you need. We work it out from your numbers: target leads per month, your conversion rate and typical click costs, then start with a budget that can produce a clear result within the first month or two.' },
      { q: 'How quickly do Google Ads get results?', a: 'Ads can start producing enquiries within days of launch. The first four to eight weeks are about learning which keywords, ads and landing pages convert, then performance usually improves as we cut waste.' },
      { q: 'Do I own my Google Ads account?', a: 'Yes. Your account, data and conversion history stay yours. We manage it with access you grant and can remove at any time.' },
    ],
    posts: ['google-ads-cost-nz', 'google-ads-mistakes-nz-tradies', 'facebook-ads-vs-google-ads-nz'],
  },
  {
    id: 'facebook', slug: 'facebook-instagram-ads', name: 'Facebook & Instagram ads',
    metaTitle: 'Facebook & Instagram Ads Agency NZ | Meta Ads Management | NEXTXEN',
    metaDesc: 'Meta ads management for NZ businesses: audience research, creative, campaign setup, testing and retargeting on Facebook and Instagram, reported in plain English.',
    sub: 'Facebook and Instagram advertising for New Zealand businesses: the right creative, in front of the right people, measured to the lead.',
    faqs: [
      { q: 'Are Facebook ads still worth it in NZ?', a: 'For most consumer businesses, yes. Meta ads are strong at creating demand: reaching people who match your ideal customer before they start searching. They work best paired with good creative and proper conversion tracking.' },
      { q: 'Facebook ads or Google Ads, which is better?', a: 'They do different jobs. Google captures people already searching; Meta creates demand and is strong for visual products and offers. Many businesses use both. Our journal compares them in detail.' },
      { q: 'Do you create the ad images and videos?', a: 'Yes. Creative is included: ad copy, images, short videos and variations for testing.' },
    ],
    posts: ['facebook-ads-vs-google-ads-nz', 'social-media-strategy-nz-2025'],
  },
  {
    id: 'youtube', slug: 'youtube-ads', name: 'YouTube advertising',
    metaTitle: 'YouTube Ads NZ | Video Advertising Management | NEXTXEN',
    metaDesc: 'YouTube ad campaigns for New Zealand businesses: strategy, targeting, in-stream and bumper ads, remarketing and view-through tracking.',
    sub: 'YouTube advertising that builds awareness and trust with New Zealand audiences, then turns viewers into enquiries.',
    faqs: [
      { q: 'Do I need a professional video for YouTube ads?', a: 'Not always. Clear, authentic videos filmed on a phone often outperform polished ones. What matters is a strong first five seconds and a clear message.' },
      { q: 'How is YouTube advertising billed?', a: 'Usually per view or per thousand impressions, paid directly to Google. Our management fee is separate and agreed upfront.' },
      { q: 'Can YouTube ads target people in my city?', a: 'Yes, down to regions, cities and radius targeting, combined with interests, life events and people who have already visited your website.' },
    ],
    posts: ['facebook-ads-vs-google-ads-nz', 'content-marketing-strategy-nz'],
  },
  {
    id: 'website', slug: 'website-design-auckland', name: 'Website design',
    metaTitle: 'Website Design Auckland & NZ | Fast, SEO-Ready Websites | NEXTXEN',
    metaDesc: 'Custom website design for New Zealand businesses: fast, mobile-first, built for SEO and conversions. From landing pages to e-commerce.',
    sub: 'Custom website design for Auckland and New Zealand businesses: fast, mobile-first and built to turn visitors into enquiries.',
    faqs: [
      { q: 'How long does it take to build a website?', a: 'A focused small business website typically takes a few weeks from discovery to launch. Larger sites and e-commerce stores take longer, depending on content and integrations.' },
      { q: 'Will my new website be SEO-friendly?', a: 'Yes. Every site we build includes clean page structure, metadata, structured data, a sitemap, fast loading and mobile-first layouts, which are the technical foundations Google expects.' },
      { q: 'Can I update the website myself?', a: 'Yes. We can build on a content management system and train you to edit pages and publish posts.' },
    ],
    posts: ['small-business-website-checklist-nz', 'seo-guide-nz-small-business'],
  },
  {
    id: 'social', slug: 'social-media-marketing', name: 'Social media marketing',
    metaTitle: 'Social Media Marketing Agency NZ | Social Media Management | NEXTXEN',
    metaDesc: 'Social media marketing for NZ businesses: strategy, content, community management and growth on Instagram, Facebook, TikTok and LinkedIn.',
    sub: 'Social media marketing that builds a real New Zealand audience and turns followers into customers.',
    faqs: [
      { q: 'Which social media platforms should my business be on?', a: 'The ones your customers use. For most NZ consumer brands that means Instagram and Facebook, often TikTok; for B2B it is usually LinkedIn. It is better to do two platforms well than five badly.' },
      { q: 'How often should a business post?', a: 'Consistency beats volume. A few genuinely useful posts a week, plus short video, usually outperform daily filler.' },
      { q: 'Do you manage comments and messages?', a: 'Yes, community management can be included so enquiries are answered quickly.' },
    ],
    posts: ['social-media-strategy-nz-2025', 'content-marketing-strategy-nz'],
  },
  {
    id: 'content', slug: 'content-creation', name: 'Content creation',
    metaTitle: 'Content Creation NZ | Video, Photo & Copywriting | NEXTXEN',
    metaDesc: 'Content creation for New Zealand businesses: short-form video, photography, copywriting and blog content that ranks on Google and performs on social.',
    sub: 'Content that earns attention: video, photography and writing made for search, social and ads.',
    faqs: [
      { q: 'What kind of content do you create?', a: 'Short-form video, product and team photography, ad creative, website copy and search-optimised articles.' },
      { q: 'Does blog content still help SEO?', a: 'Yes, when it answers real questions better than other pages do. Helpful, expert content is also what AI search tools quote and cite.' },
      { q: 'Can you match our brand voice?', a: 'Yes. We start by documenting your tone, audience and key messages, then keep every piece consistent with them.' },
    ],
    posts: ['content-marketing-strategy-nz', 'ai-search-optimisation-nz'],
  },
  {
    id: 'chatbot', slug: 'ai-chatbots', name: 'AI chatbots',
    metaTitle: 'AI Chatbots for NZ Businesses | Website & Messenger Bots | NEXTXEN',
    metaDesc: 'Custom AI chatbots for New Zealand businesses that answer questions, qualify leads and book appointments 24/7 on your website and social channels.',
    sub: 'AI chatbots trained on your business, answering customers and capturing leads around the clock.',
    faqs: [
      { q: 'What can an AI chatbot do for a small business?', a: 'Answer common questions, qualify enquiries, capture contact details, book appointments and hand complex conversations to a person.' },
      { q: 'Will the chatbot give wrong answers?', a: 'We train it only on your approved information, set clear limits on what it may answer, and route anything uncertain to your team.' },
      { q: 'Is customer data kept private?', a: 'Yes. We configure chatbots to collect only what is needed and to follow the New Zealand Privacy Act 2020.' },
    ],
    posts: ['how-ai-chatbots-are-changing-customer-service', 'ai-automation-marketing-nz'],
  },
  {
    id: 'aiservice', slug: 'ai-customer-service', name: 'AI customer service',
    metaTitle: 'AI Customer Service NZ | Automated Support That Feels Human | NEXTXEN',
    metaDesc: 'AI customer service for NZ businesses: automated replies across website, email and social, with smart hand-off to your team.',
    sub: 'Faster answers for your customers and fewer repetitive tickets for your team.',
    faqs: [
      { q: 'Will AI replace my customer service team?', a: 'No. It handles routine questions instantly so your team can focus on conversations that need a person.' },
      { q: 'Which channels can it cover?', a: 'Website chat, email, Facebook Messenger, Instagram and WhatsApp, depending on the tools you already use.' },
      { q: 'How long does setup take?', a: 'A first version is often live within a couple of weeks, then improved from real conversations.' },
    ],
    posts: ['how-ai-chatbots-are-changing-customer-service', 'ai-automation-marketing-nz'],
  },
  {
    id: 'automation', slug: 'ai-marketing-automation', name: 'AI marketing automation',
    metaTitle: 'AI Marketing Automation NZ | Save Hours Every Week | NEXTXEN',
    metaDesc: 'AI and marketing automation for NZ businesses: lead follow-up, email sequences, CRM workflows and reporting that run on their own.',
    sub: 'Automate the repetitive marketing work, from lead follow-up to reporting, without losing the human touch.',
    faqs: [
      { q: 'What marketing tasks can be automated?', a: 'Lead follow-up, email and SMS sequences, CRM updates, appointment reminders, review requests, social scheduling and reporting.' },
      { q: 'Do I need new software?', a: 'Often not. We start by connecting the tools you already have, and only recommend new ones when they clearly pay for themselves.' },
      { q: 'Is AI automation expensive?', a: 'Most automations are cheap to run. The investment is in the setup, which we scope and quote upfront.' },
    ],
    posts: ['ai-automation-marketing-nz', 'email-marketing-roi-nz-businesses'],
  },
  {
    id: 'leads', slug: 'lead-generation', name: 'Lead generation',
    metaTitle: 'Lead Generation NZ | More Qualified Enquiries | NEXTXEN',
    metaDesc: 'Lead generation for New Zealand businesses: search, social and landing pages working together to bring a steady flow of qualified enquiries.',
    sub: 'A steady flow of qualified enquiries, built from search, social and pages that convert.',
    faqs: [
      { q: 'What is the fastest way to get leads?', a: 'Google Ads, because you reach people already searching. SEO and content take longer but lower your cost per lead over time.' },
      { q: 'How do you make sure leads are good quality?', a: 'Tight targeting, clear qualifying questions on forms, and tracking which campaigns produce customers, not just enquiries.' },
      { q: 'Do you track leads back to their source?', a: 'Yes. Conversion and call tracking show which channel, campaign and keyword each lead came from.' },
    ],
    posts: ['google-ads-cost-nz', 'facebook-ads-vs-google-ads-nz'],
  },
  {
    id: 'strategy', slug: 'digital-marketing-strategy', name: 'Digital marketing strategy',
    metaTitle: 'Digital Marketing Strategy NZ | Marketing Plans That Work | NEXTXEN',
    metaDesc: 'A clear digital marketing strategy for your NZ business: audience, channels, budget, targets and a 90-day plan, from an Auckland agency.',
    sub: 'A practical digital marketing plan: who to reach, which channels to use, how much to spend and what success looks like.',
    faqs: [
      { q: 'What does a digital marketing strategy include?', a: 'Your audience and positioning, competitor review, channel mix, budget, targets, a content plan, tracking setup and a prioritised 90-day action plan.' },
      { q: 'Do I need a strategy before running ads?', a: 'You will waste less money with one. Even a short strategy clarifies who you are targeting and what a good result is.' },
      { q: 'Can you work with my in-house team?', a: 'Yes. We can provide the strategy and coaching while your team runs the day-to-day.' },
    ],
    posts: ['how-to-choose-digital-marketing-agency-nz', 'content-marketing-strategy-nz'],
  },
  {
    id: 'brand', slug: 'brand-identity', name: 'Brand identity',
    metaTitle: 'Brand Identity Design NZ | Branding Agency Auckland | NEXTXEN',
    metaDesc: 'Brand identity for New Zealand businesses: positioning, logo, colour, typography and guidelines that make you recognisable everywhere.',
    sub: 'A brand identity that makes your business recognisable and trusted, from your website to your vans.',
    faqs: [
      { q: 'What is included in a brand identity?', a: 'Positioning and messaging, logo suite, colour palette, typography, imagery style and a guidelines document.' },
      { q: 'Does branding affect marketing results?', a: 'Yes. A clear, consistent brand makes ads and content more memorable and builds the trust that turns clicks into customers.' },
      { q: 'Can you refresh an existing brand?', a: 'Yes. Many projects are refreshes that keep what customers already recognise and modernise the rest.' },
    ],
    posts: ['content-marketing-strategy-nz'],
  },
  {
    id: 'logo', slug: 'logo-design', name: 'Logo design',
    metaTitle: 'Logo Design NZ | Professional Logo Designers Auckland | NEXTXEN',
    metaDesc: 'Professional logo design for NZ businesses: multiple concepts, revisions and full vector files in every format you need.',
    sub: 'A distinctive, professional logo that works everywhere it needs to.',
    faqs: [
      { q: 'What files will I receive?', a: 'Vector files (AI, EPS, SVG), PNG and JPG exports, light and dark versions, and colour and font notes.' },
      { q: 'How many concepts do I get?', a: 'Three initial directions, refined until you are happy with one.' },
      { q: 'Do I own the logo?', a: 'Yes. Full ownership of the final design is transferred to you.' },
    ],
    posts: [],
  },
  {
    id: 'poster', slug: 'poster-banner-design', name: 'Poster & banner design',
    metaTitle: 'Poster & Banner Design NZ | Print & Digital Graphics | NEXTXEN',
    metaDesc: 'Poster, banner and social graphic design for NZ businesses: print-ready and digital files, on brand and fast.',
    sub: 'Print and digital graphics that stop the scroll and get the message across in a second.',
    faqs: [
      { q: 'Do you design for print and digital?', a: 'Yes: print-ready posters and displays at 300dpi, plus web banners, email headers and social graphics in every size.' },
      { q: 'How fast is turnaround?', a: 'Most projects are completed within three to five business days.' },
      { q: 'Are source files included?', a: 'Yes, source files are included so you can reuse the designs.' },
    ],
    posts: ['social-media-strategy-nz-2025'],
  },
  {
    id: 'app', slug: 'app-development', name: 'App development',
    metaTitle: 'App Development NZ | Web & Mobile Apps | NEXTXEN',
    metaDesc: 'Web and mobile app development for New Zealand businesses, from customer portals to booking and ordering apps.',
    sub: 'Web and mobile apps that make it easier for customers to buy, book and come back.',
    faqs: [
      { q: 'Do you build iOS and Android apps?', a: 'Yes, as well as web apps and progressive web apps that work on any device.' },
      { q: 'How much does an app cost?', a: 'It depends entirely on scope. We start with a discovery session and provide a fixed quote for a clearly defined first version.' },
      { q: 'Can the app connect to my existing systems?', a: 'Usually, yes: booking systems, CRMs, payment providers and accounting tools.' },
    ],
    posts: ['ai-automation-marketing-nz'],
  },
]

const byId = new Map(services.map(s => [s.id, s]))

export type ServiceWithPage = ServicePage & { service: Service }

export const servicePages: ServiceWithPage[] = pages
  .filter(p => byId.has(p.id))
  .map(p => ({ ...p, service: byId.get(p.id)! }))

export const getServicePage = (slug: string) => servicePages.find(p => p.slug === slug)
export const serviceSlug = (id: string) => pages.find(p => p.id === id)?.slug
