export interface Pillar {
  id: string
  title: string
  summary: string
  items: string[]
}

export const PILLARS: Pillar[] = [
  {
    id: 'content-authority',
    title: 'Content Authority & Topical Depth',
    summary: 'Develop comprehensive website content that demonstrates industry knowledge and expertise.',
    items: [
      'Strategic service pages',
      'Industry-specific topic clusters',
      'Educational resources',
      'Comprehensive FAQs',
      'Internal linking architecture',
      'Search-intent-focused content',
    ],
  },
  {
    id: 'brand-authority',
    title: 'Brand Authority & Credibility',
    summary: 'Establish a consistent and recognizable digital identity.',
    items: [
      'Consistent business information',
      'Professional company profiles',
      'Author expertise and biographies',
      'Testimonials and reviews',
      'Credible external references',
      'Brand and entity consistency',
    ],
  },
  {
    id: 'answer-first',
    title: 'Answer-First Content Architecture',
    summary: 'Structure content so that search engines and AI assistants can easily identify relevant answers.',
    items: [
      'Direct answers to common questions',
      'Clear heading hierarchy',
      'Question-based headings',
      'Concise introductory summaries',
      'Scannable content',
      'Supporting evidence and context',
    ],
  },
  {
    id: 'technical-seo',
    title: 'Technical SEO & Accessibility',
    summary: 'Build websites with technically sound foundations.',
    items: [
      'Mobile-first development',
      'Fast page loading',
      'Core Web Vitals optimization',
      'Semantic HTML',
      'Accessibility considerations',
      'Clean URL structures',
      'Canonical URLs',
      'XML sitemaps',
      'Robots.txt configuration',
    ],
  },
  {
    id: 'structured-data',
    title: 'Structured Data & Schema',
    summary: 'Help search engines understand the business, services and content through relevant structured data.',
    items: [
      'Organization schema',
      'ProfessionalService schema',
      'LocalBusiness schema where appropriate',
      'Service schema',
      'Person schema',
      'Article schema',
      'BreadcrumbList schema',
      'FAQPage schema where eligible',
    ],
  },
]

export interface SignatureService {
  id: string
  title: string
  description: string
  points: string[]
}

export const SIGNATURE_SERVICES: SignatureService[] = [
  {
    id: 'geo-content-architecture',
    title: 'GEO Content Architecture',
    description:
      'Site structures and topic clusters planned around the questions your customers actually ask, so each page has a clear job and a clear answer.',
    points: ['Question research and intent mapping', 'Topic clusters and hub pages', 'Answer-first page templates'],
  },
  {
    id: 'advanced-schema-architecture',
    title: 'Advanced Schema Architecture',
    description:
      'A connected JSON-LD graph that describes your organization, services, people and content with stable identifiers, kept in step with what visitors see.',
    points: ['Organization and service entities', 'Linked @id graph across pages', 'Validation before every release'],
  },
  {
    id: 'ai-accessibility',
    title: 'AI Accessibility',
    description:
      'Fast, server-rendered, semantic pages that crawlers can read without executing complex scripts, plus deliberate crawler policies and an llms.txt overview.',
    points: ['Pre-rendered HTML', 'Crawler access policies', 'Clean, readable markup'],
  },
  {
    id: 'entity-authority-development',
    title: 'Entity Authority Development',
    description:
      'Consistent naming, descriptions and business details across your website and official profiles, so systems can recognize your business as one clear entity.',
    points: ['Entity consistency audit', 'Profile and citation alignment', 'Author and expert profiles'],
  },
  {
    id: 'ai-search-monitoring',
    title: 'AI Search Monitoring',
    description:
      'A structured programme for testing how AI assistants describe and cite your business over time, and turning the findings into content priorities.',
    points: ['Brand mention tracking', 'Citation and competitor checks', 'Visibility reporting'],
  },
]

export interface ProcessStep {
  id: string
  title: string
  description: string
}

export const PROCESS: ProcessStep[] = [
  {
    id: 'discover',
    title: 'Discover',
    description: 'Understand your business, industry, customers, competition and objectives.',
  },
  {
    id: 'strategize',
    title: 'Strategize',
    description:
      'Develop the content architecture, digital positioning, website structure and search visibility strategy.',
  },
  {
    id: 'design-develop',
    title: 'Design & Develop',
    description:
      'Create a sophisticated, responsive website with modern development practices, technical SEO and structured data.',
  },
  {
    id: 'optimize-grow',
    title: 'Optimize & Grow',
    description: 'Monitor website performance, search visibility, content effectiveness and AI search presence.',
  },
]

/** Platforms shown in the AI visibility diagram. Names only: no logos, no implied partnership. */
export const AI_PLATFORMS = ['ChatGPT', 'Google AI Overviews', 'Gemini', 'Perplexity', 'Google Search']

export const VISIBILITY_FACTORS = [
  { title: 'Content authority', text: 'Thorough, accurate pages that answer real questions in depth.' },
  { title: 'Entity recognition', text: 'A business described the same way everywhere it appears.' },
  { title: 'Structured data', text: 'Schema that states plainly who you are and what you offer.' },
  { title: 'Accessibility', text: 'Fast, readable pages that people and crawlers can parse.' },
  { title: 'Credible references', text: 'Mentions and profiles on sources others already trust.' },
]

export const MONITORING_CONCEPTS = [
  { title: 'Brand mention tracking', text: 'Whether, and how, assistants mention your business for the questions that matter.' },
  { title: 'AI citation monitoring', text: 'Which pages and sources are cited when your topics come up.' },
  { title: 'Competitor visibility', text: 'Who else is recommended for the same questions, and why.' },
  { title: 'Search query testing', text: 'A repeatable set of prompts, run on a schedule, so changes are comparable.' },
  { title: 'Content gap analysis', text: 'Questions you should own but have not yet answered well.' },
  { title: 'Visibility reporting', text: 'Plain-language reports that tie findings to next actions.' },
]

export const DIFFERENTIATORS = [
  { title: 'Strategy before design', text: 'Positioning, audience and content architecture come first. Visual design follows the plan.' },
  { title: 'Industry-specific expertise', text: 'Real estate, mortgage, legal and small business sites each have their own rules, buyers and search behaviour.' },
  { title: 'Modern website development', text: 'React, TypeScript and pre-rendered pages: fast, maintainable and built to last.' },
  { title: 'AI search-focused architecture', text: 'Structure, schema and crawler access designed for both search engines and AI assistants.' },
  { title: 'Content authority', text: 'Useful, accurate content that earns trust from people first, and from machines as a result.' },
  { title: 'Performance and conversion focus', text: 'Every page is measured against speed, clarity and the action we want a visitor to take.' },
]
