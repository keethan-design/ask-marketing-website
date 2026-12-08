/**
 * ─────────────────────────────────────────────────────────────────────────────
 *  SITE CONFIGURATION — the single source of truth for ASK Marketing's identity.
 * ─────────────────────────────────────────────────────────────────────────────
 *  Every component, the JSON-LD schema, sitemap.xml, robots.txt and llms.txt read
 *  from this file, so the business entity stays consistent everywhere.
 *
 *  BEFORE LAUNCH, replace every value marked `TODO`:
 *   1. `url`          → the real production domain (no trailing slash).
 *   2. `contact.*`    → real email, phone, location and response time. While a
 *                       field is `placeholder: true` it is shown on the site but is
 *                       deliberately LEFT OUT of structured data.
 *   3. `sameAs`       → only genuine, official social/profile URLs.
 *   4. `team`         → real people only. Person schema is generated only from here.
 *   5. `formEndpoint` → see the CONTACT FORM section below.
 */

export interface ContactField {
  label: string
  value: string
  href?: string
  /** true = not real yet. Shown visually, excluded from schema/llms.txt. */
  placeholder: boolean
}

export interface TeamMember {
  name: string
  role: string
  bio: string
  /** Optional local image path, e.g. /images/team/jane.webp */
  image?: string
  /** Only genuine public profiles (LinkedIn, bar registry, etc.). */
  sameAs?: string[]
}

const env = import.meta.env

export const SITE = {
  name: 'ASK Marketing',
  legalName: 'ASK Marketing', // TODO: registered legal name, if different
  // TODO: replace with the production domain. Can also be set via VITE_SITE_URL.
  url: (env.VITE_SITE_URL as string | undefined)?.replace(/\/$/, '') || 'https://www.askmarketing.example',
  tagline: 'Building Brands for the Age of AI Search.',
  description:
    'ASK Marketing is a strategy-led digital agency that designs and develops high-performance websites that build brand authority, strengthen search visibility and position businesses for AI-powered discovery.',
  valueProposition:
    "We don't just build websites. We build digital platforms designed to help businesses become trusted, authoritative and discoverable online.",
  locale: 'en',
  logo: '/brand/mark-sky.png',
  ogImage: '/og-image.png',
  twitterHandle: '', // TODO: e.g. '@askmarketing' — leave empty if none

  contact: {
    email: {
      label: 'Email',
      value: 'hello@yourdomain.com', // TODO
      href: 'mailto:hello@yourdomain.com',
      placeholder: true,
    },
    phone: {
      label: 'Phone',
      value: '(000) 000-0000', // TODO
      href: 'tel:+10000000000',
      placeholder: true,
    },
    location: {
      label: 'Location',
      value: 'City, Province / State', // TODO
      placeholder: true,
    },
    responseTime: {
      label: 'Response time',
      value: 'Within [X] business days', // TODO
      placeholder: true,
    },
  } satisfies Record<string, ContactField>,

  /** Genuine official profiles only (used for schema sameAs + footer links). */
  sameAs: [] as { label: string; url: string }[],

  /** Real team members only. Empty = no team section and no Person schema. */
  team: [] as TeamMember[],

  /**
   * ── CONTACT FORM ────────────────────────────────────────────────────────────
   * The contact form POSTs JSON to this endpoint. Until it is set, the form still
   * validates input but REFUSES to pretend it sent anything: it shows the visitor
   * an error with the email fallback.
   *
   * Set it at build time with VITE_FORM_ENDPOINT, e.g.
   *   • Formspree:  https://formspree.io/f/XXXXXXX
   *   • Basin:      https://usebasin.com/f/XXXXXXX
   *   • Your own API route / serverless function that emails the inquiry.
   * The endpoint must accept JSON and return a 2xx status on success.
   */
  formEndpoint: (env.VITE_FORM_ENDPOINT as string | undefined) || '',

  /** Year shown in the footer copyright. */
  year: new Date().getFullYear(),
}

export const ENABLE_FAQ_SCHEMA = true
/*
 * FAQPage schema is only emitted for FAQs that are fully visible on the page.
 * Note: Google currently limits FAQ rich results to a small set of authoritative
 * sites, so the markup helps machine understanding but rarely produces a rich
 * result. Set to false if you prefer not to ship it.
 */

export const abs = (path: string) => `${SITE.url}${path}`
