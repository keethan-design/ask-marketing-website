# ASK Marketing: website

Production website for **ASK Marketing**, using a brand-navy palette (navy #15224D from the logo, deep navy #0C1532, warm white #F8F8F5, light sky-blue #7CC4FA accent), built with React 19, TypeScript, Tailwind CSS v4, React Router 7 and Vite.
Every route is **prerendered to static HTML** at build time, so search engines and AI crawlers get full content,
unique meta tags and JSON-LD without running JavaScript. The app then hydrates for smooth client-side navigation.

## Quick start

```bash
npm install
npm run dev          # local development at http://localhost:5173
npm run build        # production build → dist/ (prerendered pages + sitemap.xml, robots.txt, llms.txt)
npm run preview      # serve dist/ locally
npm run typecheck
npm run build:preview  # self-contained click-through preview (hash routing) → dist-preview/
```

Copy `.env.example` to `.env` to set the domain and form endpoint.

Node 20+ is recommended.

## Before launch: required configuration

Everything business-specific lives in **`src/config/site.ts`**. Search the codebase for `TODO`.

| Setting | Where | Notes |
|---|---|---|
| Production domain | `SITE.url` or `VITE_SITE_URL` | Used for canonicals, Open Graph, schema, sitemap, robots and llms.txt. Currently `https://www.askmarketing.example` (a reserved placeholder domain). |
| **Contact form endpoint** | `VITE_FORM_ENDPOINT` | See below. Until it is set, the form validates input but shows an honest "not connected yet" error. It never fakes success. |
| Email, phone, location, response time | `SITE.contact` | Each has `placeholder: true`. Placeholders are shown with a dashed underline and are **excluded from schema and llms.txt**. Set `placeholder: false` once real. |
| Social / official profiles | `SITE.sameAs` | Genuine official profiles only. Feeds `sameAs` in Organization schema and the footer. |
| Team members | `SITE.team` | Real people only. Adds a team section to About and Person schema. Empty = neither is shown. |
| Legal pages | `src/pages/LegalPage.tsx` | Template text with `[bracketed]` placeholders. **Have counsel review before launch.** |
| Budget ranges / services in form | `src/components/ContactForm.tsx` | Edit the option lists to suit. |

### Contact form endpoint

The form POSTs JSON (`fullName, businessName, email, phone, industry, services[], budget, details, consent, source, submittedAt`)
to `VITE_FORM_ENDPOINT` and shows success **only** on a 2xx response. Options:

- **Formspree / Basin / Getform**: create a form, then `VITE_FORM_ENDPOINT=https://formspree.io/f/xxxx npm run build`
- **Your own serverless function** (Netlify / Vercel / Cloudflare Worker) that emails the inquiry via Postmark, SendGrid, Resend, etc.

Includes a honeypot field (`company_website`) for basic spam filtering. Add server-side validation and rate limiting in your endpoint.

## Project structure

```
src/
  config/
    site.ts            ← business identity, contact placeholders, form endpoint (single source of truth)
    routes.ts          ← every page: path, title, description, breadcrumbs, sitemap priority
  content/
    core.ts            ← five pillars, signature services, process, AI visibility copy
    industries.ts      ← the four industry pages (answer-first content + FAQs)
    insights.ts        ← Insights articles (add new articles here)
  lib/
    schema.ts          ← centralized JSON-LD builders with stable @id graph
    seo.ts             ← <head> tag builder shared by prerender + client navigation
  components/
    layout/            ← Header (sticky, dropdown), MobileNavigation (slide-out), Footer, Layout
    sections/          ← HeroSection, IndustrySection, ServiceCard, PillarSection, AISearchSection,
                         SignatureServices, MonitoringSection, ProcessSection, FAQSection, CTASection, PageHero
    seo/               ← SEOHead, SchemaMarkup, Breadcrumbs
    art/               ← SVG illustrations (hero graph, industry art, AI diagram, glyphs)
    ui/                ← Button, Logo, Icons, SectionHeading, ContactDetail
    ContactForm.tsx
  features/monitoring/ ← typed contracts for a future AI search monitoring integration (no live data)
  pages/               ← Home, Services, IndustryPage, About, Contact, Insights, InsightArticle, Legal, NotFound
  entry-client.tsx     ← hydration (and preview-only hash routing)
  entry-server.tsx     ← render(), head(), sitemapXml(), robotsTxt(), llmsTxt()
scripts/prerender.mjs  ← writes dist/<route>/index.html, 404.html, sitemap.xml, robots.txt, llms.txt
public/brand/          ← logo variants recoloured from the supplied artwork
```

## Routes

`/`, `/services/`, `/services/real-estate/`, `/services/mortgage/`, `/services/legal/`, `/services/small-business/`,
`/about/`, `/contact/`, `/insights/`, `/insights/<slug>/`, `/privacy-policy/`, `/terms/` and a `404.html` (noindex).

URLs use trailing slashes and are emitted as `folder/index.html`, which every static host serves natively.

## SEO, GEO and AEO implementation

- **Per page:** unique title and description, one H1, logical H2/H3 order, self-referencing canonical, Open Graph and Twitter card tags, visible breadcrumbs, internal links.
- **Schema (JSON-LD):** one `@graph` per page, built from the same content that renders the page.
  - Home: Organization, WebSite, WebPage
  - Services: CollectionPage, Service ×4, Organization, BreadcrumbList
  - Industry pages: WebPage, Service (provider → Organization), Organization, BreadcrumbList, FAQPage (visible FAQs only)
  - About: AboutPage, Organization (+ Person when `SITE.team` has real people)
  - Contact: ContactPage, Organization
  - Insights: CollectionPage; articles: BlogPosting with Organization as author (Person when a real author is set)
  - Stable IDs: `/#organization`, `/#website`, `<path>#webpage`, `<path>#service`, `<path>#breadcrumb`, `<path>#faq`, `<path>#article`
  - No reviews, ratings, addresses, phone numbers or credentials are generated. ProfessionalService/LocalBusiness are documented in `lib/schema.ts` to switch on only once a genuine address exists.
- **robots.txt:** explicit, commented policies for Googlebot, Bingbot, Google-Extended, GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, Perplexity-User, ClaudeBot, Claude-SearchBot and Claude-User, explaining which are search/indexing, user-initiated or training crawlers. All allowed by default; nothing blocks CSS/JS.
- **sitemap.xml:** generated from `routes.ts` (indexable pages only). Comment explains when to switch to a sitemap index.
- **llms.txt:** concise factual overview generated from the same config; placeholder contact details are written as "[to be confirmed]". It is a helpful supplement, not a ranking factor.
- **Answer-first content:** each industry page opens with a direct answer, then who it is for, problems solved, what is included, how it works, outcomes, FAQs and related resources.

## Performance and accessibility

- Static HTML first paint, self-hosted variable fonts with preloads, no third-party scripts, all illustrations as inline SVG (no image requests), zero layout shift.
- Lighthouse (mobile, simulated throttling) on the local build: Performance 93–97, Accessibility 100, Best Practices 100, SEO 100.
- axe-core (WCAG 2.0/2.1/2.2 A/AA + best practices): 0 violations on all pages at desktop and mobile widths.
- Skip link, visible focus states, keyboard-operable dropdown and slide-out menu (focus trap, Esc to close), labelled form fields with inline errors, reduced-motion support.

## Photography

The brief calls for professional photography; no licensed photos were supplied, so the industry cards and heroes use
art-directed SVG illustrations. To switch to photography, add optimized WebP files to `public/images/` and pass
`image={{ src, width, height }}` to `<IndustryMedia>` (see `src/components/art/IndustryArt.tsx`).

## Logos

`public/brand/` contains variants generated from the supplied navy PNG artwork:
`wordmark-light` (warm white + sky blue, for navy/dark backgrounds), `wordmark-dark` (brand navy + sky blue), `mark-sky`, `mark-navy`.
Replace them with vector (SVG) exports from the original design files when available.

## Deployment

### Firebase

- **Firebase Hosting (recommended for this static site):** `npm run build`, then `firebase deploy --only hosting`. `firebase.json` serves `dist/` with trailing-slash URLs, `404.html` and long-lived asset caching. Run `firebase use --add` first to pick your project.
- **Firebase App Hosting (Cloud Run):** works too. App Hosting runs `npm run build` then `npm start`, which serves `dist/` on `$PORT` via `server.mjs` (no dependencies). Set `VITE_SITE_URL` / `VITE_FORM_ENDPOINT` in `apphosting.yaml`.

### Other hosts

Upload `dist/` to any static host (Netlify, Vercel, Cloudflare Pages, S3 + CloudFront, Apache, Nginx).

- Serve `404.html` for unknown paths (Netlify/Cloudflare do this automatically).
- `public/_headers` sets long-lived caching for hashed `/assets/*` on Netlify/Cloudflare Pages. On other hosts, set `Cache-Control: public, max-age=31536000, immutable` for `/assets/`.
- Redirect the non-canonical host (e.g. apex to `www`, or the reverse) and HTTP to HTTPS at the host level so canonicals match.
- After launch: submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools, and validate pages with the Rich Results Test and the Schema.org validator.

## Adding an Insights article

Append an object to `INSIGHTS` in `src/content/insights.ts`. The route, index card, BlogPosting schema, sitemap entry and llms.txt link are generated automatically.
