/**
 * INSIGHTS — content model for future publishing.
 *
 * Add an article by appending an object to INSIGHTS. Routes, the Insights index,
 * BlogPosting schema, sitemap.xml and llms.txt pick it up automatically.
 *
 * Authors: set `authorId` to the `name` of a real entry in SITE.team to credit a
 * person (Person schema is then emitted). Leave it undefined to credit the
 * organization. Never attribute an article to a person who did not write or
 * review it.
 */

export interface InsightSection {
  heading: string
  paragraphs: string[]
  list?: string[]
}

export interface Insight {
  slug: string
  title: string
  description: string
  category: 'AI Search' | 'Technical SEO' | 'Strategy'
  datePublished: string // YYYY-MM-DD
  dateModified?: string
  authorId?: string
  /** Answer-first summary shown at the top of the article. */
  summary: string
  sections: InsightSection[]
  related: string[] // paths of related service pages
}

export const INSIGHT_CATEGORIES = ['AI Search', 'Technical SEO', 'Strategy'] as const

export const INSIGHTS: Insight[] = [
  {
    slug: 'what-is-generative-engine-optimization',
    title: 'What Is Generative Engine Optimization (GEO)?',
    description:
      'A plain-language explanation of Generative Engine Optimization: what it is, how it relates to SEO, and the foundations that help AI assistants understand a business.',
    category: 'AI Search',
    datePublished: '2026-12-08',
    summary:
      'Generative Engine Optimization (GEO) is the practice of making a website easier for AI assistants such as ChatGPT, Gemini and Perplexity to understand, trust and reference. It builds on SEO fundamentals and focuses on clear answers, consistent business information, structured data and accessible pages.',
    sections: [
      {
        heading: 'Why does GEO exist?',
        paragraphs: [
          'People increasingly ask AI assistants for recommendations and explanations instead of scanning a page of search results. Those assistants assemble answers from sources they can access and interpret. If a business’s website is vague, inconsistent or hard for machines to read, it gives them little to work with.',
        ],
      },
      {
        heading: 'How is GEO different from SEO?',
        paragraphs: [
          'SEO is about earning visibility in search engine results. GEO is about being understood and referenced accurately inside AI-generated answers. The two overlap heavily: technical health, helpful content and credibility matter for both. GEO places more emphasis on direct answers, entity clarity and content that can be quoted accurately out of context.',
        ],
      },
      {
        heading: 'What are the foundations of GEO?',
        paragraphs: ['There is no single switch. The foundations are the same qualities that make a source trustworthy to a careful human researcher:'],
        list: [
          'Answer-first content that addresses real questions directly',
          'Consistent business name, description and details everywhere they appear',
          'Structured data that describes the organization, services and authors',
          'Fast, server-rendered pages that crawlers can access',
          'Credible references and profiles on reputable third-party sources',
        ],
      },
      {
        heading: 'Can GEO guarantee that an AI assistant recommends my business?',
        paragraphs: [
          'No. AI systems change frequently and do not publish how they select sources. Anyone guaranteeing placement should be treated with caution. GEO improves the likelihood that your business is understood and represented accurately; measuring that over time is the role of AI search monitoring.',
        ],
      },
    ],
    related: ['/services/', '/services/small-business/'],
  },
  {
    slug: 'seo-vs-aeo-vs-geo',
    title: 'SEO vs AEO vs GEO: What Is the Difference?',
    description:
      'How search engine optimization, answer engine optimization and generative engine optimization relate, and why a modern website needs all three.',
    category: 'Strategy',
    datePublished: '2026-12-08',
    summary:
      'SEO helps pages rank in search results, AEO structures content so direct answers can be extracted, and GEO helps AI assistants understand and reference a business. They are layers of one strategy, not competing choices.',
    sections: [
      {
        heading: 'What is SEO?',
        paragraphs: [
          'Search engine optimization covers the technical, content and credibility work that helps pages earn visibility in search results: crawlable pages, relevant content, clear structure, good performance and trustworthy signals from around the web.',
        ],
      },
      {
        heading: 'What is AEO?',
        paragraphs: [
          'Answer engine optimization focuses on the format of information. Question-based headings, concise opening answers, well-organised lists and FAQs make it easier for search features and assistants to extract a precise answer from a page.',
        ],
      },
      {
        heading: 'What is GEO?',
        paragraphs: [
          'Generative engine optimization looks at how AI systems synthesise answers from many sources. It emphasises entity consistency, structured data, depth of topical coverage and accessible pages, so that a business is understood as a clear, credible entity.',
        ],
      },
      {
        heading: 'Which one should a business focus on?',
        paragraphs: [
          'All three, in order. A technically sound, well-structured website (SEO) is the base. Answer-first content (AEO) sits on top of it. Entity clarity and structured data (GEO) connect everything into a consistent picture. Skipping the base undermines the layers above it.',
        ],
      },
    ],
    related: ['/services/', '/services/real-estate/'],
  },
  {
    slug: 'why-schema-markup-matters',
    title: 'Why Schema Markup Matters for Professional Service Websites',
    description:
      'What schema markup is, which types matter for professional service firms, and how to implement structured data that stays accurate.',
    category: 'Technical SEO',
    datePublished: '2026-12-08',
    summary:
      'Schema markup is structured data, usually written in JSON-LD, that describes a business, its services, people and content in a standard vocabulary. It removes ambiguity for search engines and AI systems. It must always match what visitors can see on the page.',
    sections: [
      {
        heading: 'What does schema markup do?',
        paragraphs: [
          'Web pages are written for people. Schema markup adds a machine-readable layer that states facts explicitly: this is an organization, this is a service it provides, this article was written by this person. Search engines use it to interpret pages and, for some types, to display enhanced results.',
        ],
      },
      {
        heading: 'Which schema types matter for professional services?',
        paragraphs: ['For most professional service websites, a small, well-connected set of types does the work:'],
        list: [
          'Organization, and ProfessionalService or LocalBusiness where genuine business details exist',
          'WebSite and WebPage for each page',
          'Service for each core offering',
          'Person for real, verifiable team members and authors',
          'Article or BlogPosting for published resources',
          'BreadcrumbList for navigation context',
          'FAQPage only for FAQs that are visible on the page',
        ],
      },
      {
        heading: 'How do you keep structured data accurate?',
        paragraphs: [
          'Generate it from the same content source that renders the page, connect entities with stable @id identifiers, and never add details that are not visible or verifiable, such as invented reviews, ratings or addresses. Validate it before each release.',
        ],
      },
      {
        heading: 'Does schema guarantee rich results or rankings?',
        paragraphs: [
          'No. Search engines decide when to show enhanced results, and eligibility rules change. Schema is valuable because it makes your information unambiguous, which supports both traditional search and AI-powered discovery.',
        ],
      },
    ],
    related: ['/services/legal/', '/services/mortgage/'],
  },
]

export const insightBySlug = (slug: string) => INSIGHTS.find((a) => a.slug === slug)
export const insightPath = (slug: string) => `/insights/${slug}/`
