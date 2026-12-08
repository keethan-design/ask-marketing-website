export type IndustrySlug = 'real-estate' | 'mortgage' | 'legal' | 'small-business'

export interface FAQ {
  q: string
  a: string
}

export interface Industry {
  slug: IndustrySlug
  path: string
  name: string
  cardDescription: string
  cardCta: string
  seoTitle: string
  seoDescription: string
  headline: string
  intro: string
  /** Answer-first summary: the direct answer that opens the page. */
  answer: { question: string; text: string }
  audienceQuestion: string
  audience: string[]
  problems: { title: string; text: string }[]
  services: string[]
  feature: { title: string; paragraphs: string[]; topics: string[] }
  benefits: { title: string; text: string }[]
  faqs: FAQ[]
  disclaimer?: string
  serviceType: string
  relatedInsights: string[]
  imageAlt: string
}

export const INDUSTRIES: Industry[] = [
  {
    slug: 'real-estate',
    path: '/services/real-estate/',
    name: 'Real Estate',
    cardDescription:
      'Digital platforms designed for real estate professionals, brokerages and property businesses. We combine professional website design, property search integrations, lead generation and AI search optimization.',
    cardCta: 'Explore Real Estate Solutions',
    seoTitle: 'Real Estate Website Design & AI Search Optimization',
    seoDescription:
      'Custom real estate websites for agents, teams and brokerages: MLS/IDX integration, neighbourhood pages, lead generation, real estate SEO and GEO for AI search.',
    headline: 'Real Estate Websites Built for the Next Generation of Search.',
    intro:
      'The real estate industry is competitive. Your website needs to do more than showcase properties. It needs to establish your brand, generate qualified leads and make your business discoverable across traditional and AI-powered search.',
    answer: {
      question: 'What does ASK Marketing build for real estate businesses?',
      text: 'We design and develop custom websites for real estate agents, teams and brokerages that combine listing search, neighbourhood and market content, lead capture and a technical foundation built for both Google and AI assistants. The goal is a site that represents your brand, answers the questions buyers and sellers ask, and turns that attention into conversations.',
    },
    audienceQuestion: 'Who is this service for?',
    audience: [
      'Independent real estate agents building a personal brand',
      'Real estate teams that need shared listings and individual agent profiles',
      'Brokerages managing multiple offices, agents and communities',
      'Developers, property managers and other property businesses',
    ],
    problems: [
      { title: 'Template sites that look like everyone else', text: 'Franchise and portal templates make it hard to stand out or to build equity in your own brand.' },
      { title: 'Listings without context', text: 'A feed of properties alone gives search engines and AI assistants little reason to see you as the local expert.' },
      { title: 'Leads that go nowhere', text: 'Forms that are not connected to a CRM or follow-up process let interest go cold.' },
      { title: 'Invisible in AI answers', text: 'When someone asks an assistant who knows a neighbourhood, thin sites rarely give it anything to work with.' },
    ],
    services: [
      'Custom Real Estate Website Design',
      'Real Estate Website Development',
      'MLS/IDX Integrations',
      'Property Search Experiences',
      'Sold Listing Pages',
      'Community and Neighbourhood Pages',
      'Lead Generation Systems',
      'CRM Integrations',
      'Real Estate SEO',
      'GEO/AEO Optimization',
      'Structured Data',
      'AI Search Visibility',
    ],
    feature: {
      title: 'Turn Your Website Into Your Best Digital Asset.',
      paragraphs: [
        'Most real estate websites are organised around listings, which change every week. An intelligently structured site is organised around the things that stay relevant: the communities you serve, the property types you know, the market trends you follow and the services you provide.',
        'Each community or neighbourhood page becomes a lasting resource on schools, amenities, housing styles and recent activity. Market updates and guides link back to those pages, and your listings and sold properties connect to them too. Over time that network of related pages builds topical authority: search engines and AI assistants see a consistent, detailed body of knowledge tied to your name and your market.',
      ],
      topics: ['Communities', 'Neighbourhoods', 'Property types', 'Market trends', 'Buying and selling guides', 'Sold listings'],
    },
    benefits: [
      { title: 'A brand you own', text: 'A distinctive site that builds equity in your name rather than a portal’s.' },
      { title: 'Local authority', text: 'Neighbourhood and market content that shows depth in the areas you serve.' },
      { title: 'Connected lead flow', text: 'Inquiries routed into your CRM with the context you need to follow up.' },
      { title: 'Discoverability', text: 'Structure and schema that help search engines and AI assistants understand your business.' },
    ],
    faqs: [
      {
        q: 'How much does a real estate website cost?',
        a: 'It depends on scope: the number of pages and communities, whether you need MLS/IDX integration, CRM connections, multiple agent profiles and ongoing content. We provide a fixed-scope proposal after a discovery conversation, so you know exactly what is included before any work begins.',
      },
      {
        q: 'Can my website integrate with MLS listings?',
        a: 'Yes, in most cases. MLS data is usually displayed through an IDX provider approved by your board or association. We integrate the provider you are eligible to use and design the search experience around it. Access rules differ by market, so we confirm the options during discovery.',
      },
      {
        q: 'What is GEO for real estate agents?',
        a: 'GEO, or Generative Engine Optimization, is the practice of making your website easier for AI assistants such as ChatGPT, Gemini and Perplexity to understand and reference. For agents, that means clear, accurate content about the areas and services you specialise in, consistent business details, structured data and pages that answer common buyer and seller questions directly.',
      },
      {
        q: 'How can real estate agents appear in ChatGPT recommendations?',
        a: 'No one can guarantee placement in an AI assistant’s answer. What you can do is give these systems reliable material: detailed local content, consistent information about your business across the web, structured data, reviews on genuine platforms and a site that crawlers can access. Those foundations improve the likelihood that your business is understood and referenced.',
      },
      {
        q: 'Why do neighbourhood pages matter for SEO?',
        a: 'Many property searches start with a place. Well-researched neighbourhood pages match those searches, give visitors genuinely useful local information and create a logical structure for linking listings, market updates and guides together. That structure helps search engines see you as a relevant local source.',
      },
      {
        q: 'Can my real estate website generate leads?',
        a: 'Yes, when it is designed to. That means clear calls to action, useful reasons to get in touch such as valuation requests or saved searches, fast forms and a CRM connection so every inquiry is followed up. We design these paths into the site from the start.',
      },
      {
        q: 'What is the difference between SEO and AEO?',
        a: 'SEO (search engine optimization) focuses on ranking pages in search results. AEO (answer engine optimization) focuses on structuring content so that search features and AI assistants can extract a direct answer from it. In practice they work together: AEO builds on the technical and content foundations that good SEO already requires.',
      },
    ],
    serviceType: 'Real estate website design and development',
    relatedInsights: ['what-is-generative-engine-optimization', 'seo-vs-aeo-vs-geo'],
    imageAlt: 'Abstract architectural illustration of building facades and a location marker',
  },
  {
    slug: 'mortgage',
    path: '/services/mortgage/',
    name: 'Mortgage',
    cardDescription:
      'Professional digital experiences for mortgage brokers and financial professionals. Build trust, communicate expertise and attract qualified clients through strategic website development.',
    cardCta: 'Explore Mortgage Solutions',
    seoTitle: 'Mortgage Broker Website Design & Financial SEO',
    seoDescription:
      'Websites for mortgage brokers and financial professionals: calculators, application forms, CRM integration, educational content, mortgage SEO and AI search visibility.',
    headline: 'Digital Experiences That Build Financial Trust.',
    intro:
      'Mortgage decisions require confidence and credibility. We build professional websites for mortgage brokers and financial professionals that communicate expertise, simplify complex information and create meaningful client connections.',
    answer: {
      question: 'What does ASK Marketing build for mortgage professionals?',
      text: 'We design and develop websites for mortgage brokers, agencies and financial professionals that explain products clearly, offer useful tools such as calculators and secure application forms, and capture qualified inquiries. Every site is built on accurate, transparent content and a technical foundation designed for search engines and AI assistants.',
    },
    audienceQuestion: 'Who is this service for?',
    audience: [
      'Independent mortgage brokers and agents',
      'Mortgage brokerages and agencies with multiple advisors',
      'Financial professionals who advise on lending and home financing',
      'Lenders and specialists serving specific borrower segments',
    ],
    problems: [
      { title: 'Complex products, unclear explanations', text: 'Visitors leave when rates, terms and processes are not explained in plain language.' },
      { title: 'Low trust signals', text: 'Financial decisions need visible credentials, clear disclosures and a professional presentation.' },
      { title: 'Rate-shopping traffic', text: 'Sites that compete only on rates attract visitors who never become clients.' },
      { title: 'Generic content', text: 'Thin or copied articles do little for credibility with readers or with search systems.' },
    ],
    services: [
      'Mortgage Broker Website Design',
      'Custom Website Development',
      'Mortgage Calculator Integrations',
      'Mortgage Application Forms',
      'Lead Generation',
      'CRM Integrations',
      'Educational Content Architecture',
      'Mortgage SEO',
      'GEO/AEO Optimization',
      'Structured Data',
      'AI Search Visibility',
    ],
    feature: {
      title: 'Become a Trusted Resource for Mortgage Information.',
      paragraphs: [
        'Mortgage content affects people’s finances, which places it in what Google calls “Your Money or Your Life” (YMYL) territory. Search systems hold these topics to a higher standard of trust, expertise and accuracy, and so do readers.',
        'That is why we plan mortgage content to be helpful, accurate and transparent: clear explanations of products and processes, honest discussion of trade-offs, visible authorship, dates that show when information was reviewed, and content reviewed by a qualified professional before it is published. Educational resources built this way serve borrowers first and give search engines and AI assistants a credible source to rely on.',
      ],
      topics: ['First-time buyers', 'Renewals and refinancing', 'Self-employed borrowers', 'Down payments', 'Pre-approval', 'Rate types'],
    },
    benefits: [
      { title: 'Credibility at first glance', text: 'A professional presentation with clear credentials and disclosures.' },
      { title: 'Clients who understand', text: 'Educational content that answers questions before the first call.' },
      { title: 'Qualified inquiries', text: 'Calculators and forms that capture the details you need to help.' },
      { title: 'Search readiness', text: 'Accurate, structured content suited to high-trust financial topics.' },
    ],
    faqs: [
      {
        q: 'What should a mortgage broker website include?',
        a: 'At minimum: clear descriptions of the services and borrower types you support, your licensing and professional details, educational resources, useful calculators, a secure way to start an application or book a consultation, and the regulatory disclosures that apply in your jurisdiction.',
      },
      {
        q: 'How can mortgage brokers generate leads online?',
        a: 'By combining useful content with clear next steps. Calculators, guides for specific situations such as renewals or self-employed borrowers, and simple consultation forms give visitors a reason to engage. Connecting those forms to your CRM ensures every inquiry is followed up promptly.',
      },
      {
        q: 'How can mortgage brokers rank in AI search?',
        a: 'There is no guaranteed method, and anyone promising one should be treated with caution. The foundations are accurate, well-structured educational content, clear authorship and credentials, consistent business information across official profiles, structured data and a site that crawlers can access easily.',
      },
      {
        q: 'Why is educational content important for mortgage websites?',
        a: 'Borrowers research extensively before speaking to anyone. Educational content helps them understand their options, positions you as a knowledgeable advisor, and gives search engines and AI assistants trustworthy material on the topics you specialise in.',
      },
      {
        q: 'Can you integrate mortgage calculators?',
        a: 'Yes. We can build custom calculators for payments, affordability or amortization, or integrate tools from your existing providers. Calculators are presented with clear notes that results are estimates for illustration, not offers or approvals.',
      },
      {
        q: 'What is GEO for mortgage brokers?',
        a: 'GEO, or Generative Engine Optimization, means structuring your website so AI assistants can understand and accurately reference it. For mortgage brokers, it centres on accurate, professionally reviewed explanations of mortgage topics, clear business details and structured data that describes your services.',
      },
    ],
    disclaimer:
      'Mortgage and financial websites must meet the advertising and disclosure rules of their regulator. We build sites to accommodate required disclosures; responsibility for regulatory compliance remains with the licensed professional.',
    serviceType: 'Mortgage broker website design and development',
    relatedInsights: ['what-is-generative-engine-optimization', 'why-schema-markup-matters'],
    imageAlt: 'Abstract illustration of a rising curve over a measured grid',
  },
  {
    slug: 'legal',
    path: '/services/legal/',
    name: 'Legal',
    cardDescription:
      'Modern websites for law firms and legal professionals. Establish authority, communicate legal expertise and make your practice more discoverable online.',
    cardCta: 'Explore Legal Solutions',
    seoTitle: 'Law Firm Website Design & Legal SEO',
    seoDescription:
      'Law firm websites with practice area pages, lawyer profiles, legal FAQs, structured data and legal SEO, designed to build authority and AI search visibility.',
    headline: 'Digital Authority for the Legal Profession.',
    intro:
      'Your online presence should reflect the professionalism, expertise and credibility of your legal practice. We design and develop modern websites that help law firms communicate their expertise and improve their digital visibility.',
    answer: {
      question: 'What does ASK Marketing build for law firms?',
      text: 'We design and develop websites for law firms and legal professionals with dedicated practice area pages, detailed lawyer profiles, educational legal resources and clear consultation paths. Each site is structured so search engines and AI assistants can understand which matters you handle, where you practise and who your lawyers are.',
    },
    audienceQuestion: 'Who is this service for?',
    audience: [
      'Solo practitioners and boutique firms',
      'Multi-practice and multi-office law firms',
      'Lawyers building an individual professional profile',
      'Legal service providers such as paralegals and notaries, where permitted',
    ],
    problems: [
      { title: 'One page for every practice area', text: 'Combining all your services on one page makes it hard for anyone to see your depth in a specific area.' },
      { title: 'Profiles that say too little', text: 'Lawyer biographies without credentials, focus areas or publications miss a key trust signal.' },
      { title: 'Dated design', text: 'An outdated website can undermine confidence before a prospective client makes contact.' },
      { title: 'Unclear next steps', text: 'Visitors in stressful situations need a simple, reassuring way to request a consultation.' },
    ],
    services: [
      'Law Firm Website Design',
      'Custom Website Development',
      'Practice Area Landing Pages',
      'Lawyer and Professional Profiles',
      'Legal SEO',
      'GEO/AEO Optimization',
      'Structured Data',
      'Educational Legal Resources',
      'FAQ Architecture',
      'Contact and Consultation Forms',
      'AI Search Visibility',
    ],
    feature: {
      title: 'Make Your Expertise Easier to Discover.',
      paragraphs: [
        'People rarely search for “a lawyer”. They search for help with a specific matter in a specific place. Individual practice area pages meet that need directly: each one explains the matters you handle, the process clients can expect and the questions they commonly ask.',
        'Professionally authored educational content, legal FAQs and detailed attorney profiles reinforce that expertise and connect it to real people. Structured data then describes your firm, your lawyers and your practice areas in a format search engines and AI assistants can read reliably. Together, these elements build the kind of digital authority that reflects the quality of your practice.',
      ],
      topics: ['Practice areas', 'Lawyer profiles', 'Legal guides', 'Process explainers', 'Jurisdiction pages', 'FAQs'],
    },
    benefits: [
      { title: 'Depth by practice area', text: 'Dedicated pages that show expertise in each type of matter.' },
      { title: 'Trust in your people', text: 'Profiles that present credentials, focus areas and experience accurately.' },
      { title: 'Reassuring contact paths', text: 'Clear, accessible consultation forms for people who need help.' },
      { title: 'Machine-readable expertise', text: 'Schema and structure that describe your firm and lawyers accurately.' },
    ],
    faqs: [
      {
        q: 'What should a law firm website include?',
        a: 'Individual pages for each practice area, detailed profiles for each lawyer, educational resources, clear contact and consultation options, information about the jurisdictions you serve, and the disclaimers and notices required by your professional regulator.',
      },
      {
        q: 'How can law firms improve their Google rankings?',
        a: 'Focus on depth and clarity: a dedicated, thorough page for each practice area, profiles that demonstrate expertise, helpful educational content, accurate business listings, a fast and accessible website and structured data. Rankings depend on many factors, so we focus on the foundations you can control.',
      },
      {
        q: 'How can law firms appear in ChatGPT search results?',
        a: 'No firm can guarantee how an AI assistant will respond. Firms improve their chances of being understood and referenced by publishing clear, accurate information about their practice areas and lawyers, keeping business details consistent across official profiles, using structured data and allowing relevant crawlers to access the site.',
      },
      {
        q: 'Why are individual practice area pages important?',
        a: 'Each practice area matches different searches, questions and client concerns. A dedicated page can address those specifically, which makes it more useful to visitors and gives search engines a clear signal about the matters your firm handles.',
      },
      {
        q: 'What is GEO for law firms?',
        a: 'GEO, or Generative Engine Optimization, is the practice of structuring a website so AI assistants can understand and accurately reference it. For law firms, it means clear practice area content, credible lawyer profiles, consistent firm information and structured data.',
      },
      {
        q: 'Does schema markup help law firm websites?',
        a: 'Schema markup helps search engines interpret your firm, lawyers and services accurately. It does not guarantee rankings or rich results, but it removes ambiguity about who you are and what you do, which supports both traditional and AI-powered search.',
      },
    ],
    disclaimer:
      'The information on this page describes our website services and is provided for general informational purposes only. It is not legal advice. Law firm websites must comply with the professional conduct and advertising rules of the relevant law society or bar; we build sites to accommodate required notices and disclaimers, and compliance remains the responsibility of the firm.',
    serviceType: 'Law firm website design and development',
    relatedInsights: ['why-schema-markup-matters', 'seo-vs-aeo-vs-geo'],
    imageAlt: 'Abstract illustration of classical columns and a balanced horizon line',
  },
  {
    slug: 'small-business',
    path: '/services/small-business/',
    name: 'Small Business',
    cardDescription:
      'Strategic websites for ambitious businesses. Build your brand, improve search visibility and turn your website into a powerful business development tool.',
    cardCta: 'Explore Small Business Solutions',
    seoTitle: 'Small Business Website Design & Local SEO',
    seoDescription:
      'Professional websites for small businesses and service companies: custom design, landing pages, local SEO, Google Business Profile integration, schema and GEO.',
    headline: 'Big Ideas Deserve a Bigger Digital Presence.',
    intro:
      'Your website is often the first impression customers have of your business. We create professional digital experiences that communicate your value, strengthen your brand and help your business compete online.',
    answer: {
      question: 'What does ASK Marketing build for small businesses?',
      text: 'We design and develop professional websites and landing pages for small businesses, entrepreneurs and professional service companies. Each site clarifies what you offer and who you serve, strengthens local visibility, and is structured so search engines and AI assistants can understand your business.',
    },
    audienceQuestion: 'Who is this service for?',
    audience: [
      'Entrepreneurs launching a new business or brand',
      'Established small businesses ready to replace an outdated website',
      'Professional service firms such as consultants, accountants and clinics',
      'Local businesses that rely on being found in their area',
    ],
    problems: [
      { title: 'Looking smaller than you are', text: 'A DIY or dated site can undersell the quality of your work.' },
      { title: 'Hard to find locally', text: 'Inconsistent business details and thin pages limit local search visibility.' },
      { title: 'Visitors who do not convert', text: 'Without clear messaging and calls to action, traffic rarely becomes inquiries.' },
      { title: 'No room to grow', text: 'Sites built without structure become hard to expand as the business evolves.' },
    ],
    services: [
      'Small Business Website Design',
      'Custom Website Development',
      'Corporate Website Development',
      'Landing Pages',
      'Local SEO',
      'GEO/AEO Optimization',
      'Google Business Profile Integration',
      'Lead Generation',
      'Conversion Optimization',
      'Schema Markup',
      'AI Search Visibility',
    ],
    feature: {
      title: 'Compete Beyond Your Size.',
      paragraphs: [
        'Smaller businesses can rarely outspend larger competitors, but they can out-focus them. A website built around a clear specialty, with in-depth pages on the services you provide and the questions your customers ask, can build topical authority in a way that broad, generic sites cannot.',
        'Local discoverability follows the same principle: consistent business information across your website and Google Business Profile, pages for the areas you serve where that reflects reality, and structured data that describes your business plainly. The result is a credible online presence that helps people, search engines and AI assistants understand exactly what you do and where you do it.',
      ],
      topics: ['Service pages', 'Service areas', 'Customer questions', 'Business profile', 'Guides and resources', 'Landing pages'],
    },
    benefits: [
      { title: 'A professional first impression', text: 'Design that reflects the quality of your work.' },
      { title: 'Clear, confident messaging', text: 'Visitors understand what you offer within seconds.' },
      { title: 'Local visibility', text: 'Consistent business details and location-relevant content.' },
      { title: 'A platform that scales', text: 'An architecture ready for new services, pages and content.' },
    ],
    faqs: [
      {
        q: 'How much does a professional business website cost?',
        a: 'Cost depends on the number of pages, custom functionality, integrations and content requirements. A focused landing page and a multi-page corporate site are very different projects. After a discovery conversation, we provide a fixed-scope proposal so you can see exactly what is included.',
      },
      {
        q: 'How long does website development take?',
        a: 'Timelines depend on scope and on how quickly content and feedback come together. A focused landing page is much faster than a full multi-page site with integrations. We agree a schedule with clear milestones at the proposal stage.',
      },
      {
        q: 'Why does my business need SEO?',
        a: 'Many customers start with a search. SEO makes sure your website can be found, understood and trusted when they do. It covers technical health, content that answers customer questions, and consistent business information, all of which also support AI-powered search.',
      },
      {
        q: 'What is GEO and why does it matter?',
        a: 'GEO, or Generative Engine Optimization, is the practice of making your website easier for AI assistants to understand and reference. As more people ask assistants for recommendations, clear content, consistent business details and structured data help your business be represented accurately.',
      },
      {
        q: 'Can a small business appear in ChatGPT recommendations?',
        a: 'It is possible, but no one can guarantee it. AI assistants draw on information they can find and trust. A clear, well-structured website, consistent profiles on genuine platforms, real customer reviews and helpful content all improve the likelihood that your business is understood and mentioned.',
      },
      {
        q: 'What is the difference between a website and a landing page?',
        a: 'A website is a complete, multi-page presence that covers your business, services and resources. A landing page is a single focused page designed for one goal, such as a campaign, an offer or an event. Many businesses use both: the website for authority and the landing page for specific campaigns.',
      },
    ],
    serviceType: 'Small business website design and development',
    relatedInsights: ['seo-vs-aeo-vs-geo', 'what-is-generative-engine-optimization'],
    imageAlt: 'Abstract illustration of modular blocks rising in a growing composition',
  },
]

export const industryBySlug = (slug: string) => INDUSTRIES.find((i) => i.slug === slug)
