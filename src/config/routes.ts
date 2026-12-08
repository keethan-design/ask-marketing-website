import { INDUSTRIES } from '../content/industries'
import { INSIGHTS, insightPath } from '../content/insights'

export interface Crumb {
  name: string
  path: string
}

export interface PageMeta {
  path: string
  /** Page title without the brand suffix. */
  title: string
  description: string
  ogType?: 'website' | 'article'
  noindex?: boolean
  changefreq: 'weekly' | 'monthly' | 'yearly'
  priority: number
  breadcrumbs?: Crumb[]
  lastmod?: string
}

const HOME: Crumb = { name: 'Home', path: '/' }
const SERVICES: Crumb = { name: 'Services', path: '/services/' }
const INSIGHTS_CRUMB: Crumb = { name: 'Insights', path: '/insights/' }

/** Every route in the site. Drives prerendering, sitemap.xml and per-page meta. */
export const PAGES: PageMeta[] = [
  {
    path: '/',
    title: 'ASK Marketing | Websites Built for the Age of AI Search',
    description:
      'ASK Marketing designs and develops high-performance websites that build brand authority, strengthen search visibility and prepare businesses for AI-powered discovery.',
    changefreq: 'monthly',
    priority: 1.0,
  },
  {
    path: '/services/',
    title: 'Services: Industry-Specific Websites & AI Search Optimization',
    description:
      'Industry-specific digital platforms for real estate, mortgage, legal and small business clients, combining strategic design, modern development and AI search optimization.',
    changefreq: 'monthly',
    priority: 0.9,
    breadcrumbs: [HOME, SERVICES],
  },
  ...INDUSTRIES.map<PageMeta>((i) => ({
    path: i.path,
    title: i.seoTitle,
    description: i.seoDescription,
    changefreq: 'monthly',
    priority: 0.9,
    breadcrumbs: [HOME, SERVICES, { name: i.name, path: i.path }],
  })),
  {
    path: '/about/',
    title: 'About ASK Marketing: Strategy-Led Digital Agency',
    description:
      'ASK Marketing is a strategy-led digital agency combining creative thinking, modern web development and advanced search strategy to build authoritative digital platforms.',
    changefreq: 'yearly',
    priority: 0.7,
    breadcrumbs: [HOME, { name: 'About Us', path: '/about/' }],
  },
  {
    path: '/contact/',
    title: "Contact ASK Marketing: Let's Talk About Your Website",
    description:
      'Tell us about your business and goals. Start a conversation about website design, development, technical SEO and AI search visibility with ASK Marketing.',
    changefreq: 'yearly',
    priority: 0.8,
    breadcrumbs: [HOME, { name: 'Contact Us', path: '/contact/' }],
  },
  {
    path: '/insights/',
    title: 'Insights: AI Search, GEO & Technical SEO Resources',
    description:
      'Practical resources from ASK Marketing on generative engine optimization, answer-first content, schema markup and building authoritative websites.',
    changefreq: 'weekly',
    priority: 0.7,
    breadcrumbs: [HOME, INSIGHTS_CRUMB],
  },
  ...INSIGHTS.map<PageMeta>((a) => ({
    path: insightPath(a.slug),
    title: a.title,
    description: a.description,
    ogType: 'article',
    changefreq: 'monthly',
    priority: 0.6,
    lastmod: a.dateModified ?? a.datePublished,
    breadcrumbs: [HOME, INSIGHTS_CRUMB, { name: a.title, path: insightPath(a.slug) }],
  })),
  {
    path: '/privacy-policy/',
    title: 'Privacy Policy',
    description: 'How ASK Marketing collects, uses and protects personal information submitted through this website.',
    changefreq: 'yearly',
    priority: 0.3,
    breadcrumbs: [HOME, { name: 'Privacy Policy', path: '/privacy-policy/' }],
  },
  {
    path: '/terms/',
    title: 'Terms and Conditions',
    description: 'The terms and conditions that govern use of the ASK Marketing website.',
    changefreq: 'yearly',
    priority: 0.3,
    breadcrumbs: [HOME, { name: 'Terms and Conditions', path: '/terms/' }],
  },
]

export const NOT_FOUND: PageMeta = {
  path: '/404/',
  title: 'Page Not Found',
  description: 'The page you were looking for could not be found.',
  noindex: true,
  changefreq: 'yearly',
  priority: 0,
}

const normalize = (p: string) => (p.endsWith('/') ? p : `${p}/`)

export const getPageMeta = (pathname: string): PageMeta =>
  PAGES.find((p) => p.path === normalize(pathname)) ?? NOT_FOUND
