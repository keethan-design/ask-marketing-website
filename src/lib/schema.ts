/**
 * Centralized JSON-LD schema architecture.
 *
 * Every entity has a stable @id so pages reference one another instead of
 * repeating (and potentially contradicting) the same data:
 *   #organization  → the ASK Marketing entity (one definition, referenced everywhere)
 *   #website       → the website entity
 *   /path/#webpage → each page
 *   /path/#service → each service offering
 *   /path/#breadcrumb, /path/#faq, /path/#article
 *
 * Rules enforced here:
 *  • Contact details flagged `placeholder` are never emitted.
 *  • No reviews, ratings, addresses or credentials are generated.
 *  • Person entities come only from SITE.team (real people).
 *  • FAQPage is built only from FAQs passed in by a page that renders them visibly.
 */
import { SITE, abs, ENABLE_FAQ_SCHEMA } from '../config/site'
import type { Crumb } from '../config/routes'
import type { FAQ } from '../content/industries'

type Node = Record<string, unknown>

export const ID = {
  org: abs('/#organization'),
  website: abs('/#website'),
  logo: abs('/#logo'),
  page: (path: string) => abs(`${path}#webpage`),
  service: (path: string) => abs(`${path}#service`),
  breadcrumb: (path: string) => abs(`${path}#breadcrumb`),
  faq: (path: string) => abs(`${path}#faq`),
  article: (path: string) => abs(`${path}#article`),
  person: (name: string) => abs(`/about/#person-${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`),
}

const orgRef = { '@id': ID.org }
const siteRef = { '@id': ID.website }

/** Organization: emitted in full on Home, About and Contact; referenced elsewhere. */
export function organization(): Node {
  const { email, phone } = SITE.contact
  const node: Node = {
    '@type': 'Organization',
    '@id': ID.org,
    name: SITE.name,
    legalName: SITE.legalName,
    url: abs('/'),
    description: SITE.description,
    slogan: SITE.tagline,
    logo: { '@type': 'ImageObject', '@id': ID.logo, url: abs(SITE.logo), width: 356, height: 356 },
    image: { '@id': ID.logo },
    knowsAbout: [
      'Website design',
      'Website development',
      'Technical SEO',
      'Generative Engine Optimization',
      'Answer Engine Optimization',
      'Structured data',
    ],
  }
  const contactPoint: Node = { '@type': 'ContactPoint', contactType: 'sales', url: abs('/contact/') }
  if (!email.placeholder) contactPoint.email = email.value
  if (!phone.placeholder) contactPoint.telephone = phone.value
  node.contactPoint = contactPoint
  if (!email.placeholder) node.email = email.value
  if (!phone.placeholder) node.telephone = phone.value
  if (SITE.sameAs.length) node.sameAs = SITE.sameAs.map((s) => s.url)
  /*
   * ProfessionalService / LocalBusiness: switch '@type' to
   * ['Organization', 'ProfessionalService'] and add `address` only once a genuine,
   * public business address is confirmed in SITE.contact.location.
   */
  return node
}

export function website(): Node {
  return {
    '@type': 'WebSite',
    '@id': ID.website,
    url: abs('/'),
    name: SITE.name,
    description: SITE.description,
    publisher: orgRef,
    inLanguage: SITE.locale,
  }
}

export function webPage(
  path: string,
  name: string,
  description: string,
  type: string = 'WebPage',
  extra: Node = {},
): Node {
  return {
    '@type': type,
    '@id': ID.page(path),
    url: abs(path),
    name,
    description,
    isPartOf: siteRef,
    inLanguage: SITE.locale,
    ...extra,
  }
}

export function breadcrumbList(path: string, crumbs: Crumb[]): Node {
  return {
    '@type': 'BreadcrumbList',
    '@id': ID.breadcrumb(path),
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: abs(c.path),
    })),
  }
}

export function service(path: string, name: string, description: string, serviceType: string, offers: string[]): Node {
  return {
    '@type': 'Service',
    '@id': ID.service(path),
    name,
    description,
    serviceType,
    url: abs(path),
    provider: orgRef,
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${name} services`,
      itemListElement: offers.map((o) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: o } })),
    },
  }
}

export function faqPage(path: string, faqs: FAQ[]): Node | null {
  if (!ENABLE_FAQ_SCHEMA || !faqs.length) return null
  return {
    '@type': 'FAQPage',
    '@id': ID.faq(path),
    isPartOf: { '@id': ID.page(path) },
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }
}

export function person(m: (typeof SITE.team)[number]): Node {
  const node: Node = {
    '@type': 'Person',
    '@id': ID.person(m.name),
    name: m.name,
    jobTitle: m.role,
    description: m.bio,
    worksFor: orgRef,
  }
  if (m.image) node.image = abs(m.image)
  if (m.sameAs?.length) node.sameAs = m.sameAs
  return node
}

export function article(opts: {
  path: string
  headline: string
  description: string
  datePublished: string
  dateModified?: string
  authorName?: string
}): Node {
  const author = opts.authorName && SITE.team.find((t) => t.name === opts.authorName)
  return {
    '@type': 'BlogPosting',
    '@id': ID.article(opts.path),
    headline: opts.headline,
    description: opts.description,
    datePublished: opts.datePublished,
    dateModified: opts.dateModified ?? opts.datePublished,
    mainEntityOfPage: { '@id': ID.page(opts.path) },
    url: abs(opts.path),
    author: author ? { '@id': ID.person(author.name) } : orgRef,
    publisher: orgRef,
    image: abs(SITE.ogImage),
    inLanguage: SITE.locale,
  }
}

/** Wrap nodes in a single @graph (one JSON-LD block per page: no conflicting duplicates). */
export function graph(...nodes: (Node | null | undefined | false)[]): Node {
  return { '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) }
}
