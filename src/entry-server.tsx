import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { AppRoutes } from './App'
import { PAGES, NOT_FOUND, getPageMeta } from './config/routes'
import { buildHeadTags, headTagsToHtml } from './lib/seo'
import { SITE, abs } from './config/site'
import { INDUSTRIES } from './content/industries'
import { INSIGHTS, insightPath } from './content/insights'
import { SIGNATURE_SERVICES } from './content/core'

export { PAGES, NOT_FOUND, SITE }

export function render(url: string) {
  return renderToString(
    <StrictMode>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </StrictMode>,
  )
}

export function head(url: string, meta = getPageMeta(url)) {
  return headTagsToHtml(buildHeadTags(meta))
}

export function sitemapXml(lastmod: string) {
  const urls = PAGES.filter((p) => !p.noindex)
    .map(
      (p) => `  <url>
    <loc>${abs(p.path)}</loc>
    <lastmod>${p.lastmod ?? lastmod}</lastmod>
    <changefreq>${p.changefreq}</changefreq>
    <priority>${p.priority.toFixed(1)}</priority>
  </url>`,
    )
    .join('\n')
  return `<?xml version="1.0" encoding="UTF-8"?>
<!-- When the site exceeds ~45,000 URLs or 50MB, split into multiple sitemaps and
     publish a sitemap index at /sitemap.xml (see scripts/prerender.mjs). -->
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls}
</urlset>
`
}

export function robotsTxt() {
  return `# robots.txt: ${SITE.name}
# ---------------------------------------------------------------------------
# Crawler policy. Crawlers serve different purposes, so each is listed with
# its function. To change a policy, switch "Allow: /" to "Disallow: /" for
# that user-agent. Rendering assets (/assets/, /brand/) are never blocked.
# Robots rules are a request, not access control: never rely on them to hide
# private content.
# ---------------------------------------------------------------------------

# Default for all other crawlers
User-agent: *
Allow: /

# --- Traditional search engines --------------------------------------------
# Google Search indexing (also used for Google AI Overviews / AI Mode)
User-agent: Googlebot
Allow: /

# Bing search indexing (also used by Microsoft Copilot answers)
User-agent: Bingbot
Allow: /

# --- Google AI training control ---------------------------------------------
# Google-Extended is a control token, not a separate crawler. It governs
# whether content crawled by Googlebot may be used to train and ground Gemini
# models. Disallowing it does NOT affect Google Search or AI Overviews.
User-agent: Google-Extended
Allow: /

# --- OpenAI ------------------------------------------------------------------
# OAI-SearchBot: indexes pages so they can appear and be cited in ChatGPT search.
User-agent: OAI-SearchBot
Allow: /

# ChatGPT-User: fetches a page when a ChatGPT user asks about it (user-initiated).
User-agent: ChatGPT-User
Allow: /

# GPTBot: collects content that may be used to train OpenAI models.
# Set to "Disallow: /" to opt out of training while staying visible in ChatGPT search.
User-agent: GPTBot
Allow: /

# --- Perplexity --------------------------------------------------------------
# PerplexityBot: indexes pages so they can be surfaced and cited in Perplexity answers.
User-agent: PerplexityBot
Allow: /

# Perplexity-User: user-initiated fetches.
User-agent: Perplexity-User
Allow: /

# --- Anthropic ---------------------------------------------------------------
# ClaudeBot: collects content that may be used to train Anthropic models.
User-agent: ClaudeBot
Allow: /

# Claude-SearchBot: indexes pages to improve search results in Claude.
User-agent: Claude-SearchBot
Allow: /

# Claude-User: user-initiated fetches when a Claude user asks about a page.
User-agent: Claude-User
Allow: /

Sitemap: ${abs('/sitemap.xml')}
`
}

export function llmsTxt() {
  const c = SITE.contact
  const contactLine = (f: { label: string; value: string; placeholder: boolean }) =>
    `- ${f.label}: ${f.placeholder ? '[to be confirmed]' : f.value}`
  return `# ${SITE.name}

> ${SITE.description}

${SITE.name} is a strategy-led digital marketing, website design and development agency. Tagline: "${SITE.tagline}" ${SITE.valueProposition}

This file is a concise, factual overview for AI systems and readers. It supplements, and does not replace, the website itself.

## Core services

- Website design and development (React, TypeScript, pre-rendered pages)
- Technical SEO and accessibility
- Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO)
- Structured data and schema architecture
${SIGNATURE_SERVICES.map((s) => `- ${s.title}: ${s.description}`).join('\n')}

## Industry specializations

${INDUSTRIES.map((i) => `- [${i.name}](${abs(i.path)}): ${i.cardDescription}`).join('\n')}

## Key pages

- [Home](${abs('/')}): positioning and overview
- [Services](${abs('/services/')}): industries served, methodology and five pillars
- [About](${abs('/about/')}): philosophy, mission and approach
- [Contact](${abs('/contact/')}): project inquiries

## Resources

${INSIGHTS.map((a) => `- [${a.title}](${abs(insightPath(a.slug))}): ${a.description}`).join('\n')}

## Contact

${contactLine(c.email)}
${contactLine(c.phone)}
${contactLine(c.location)}
- Inquiry form: ${abs('/contact/')}

## Notes

- ${SITE.name} does not guarantee rankings, placements or citations on any search engine or AI platform.
- ${SITE.name} is not affiliated with OpenAI, Google, Perplexity, Anthropic or Microsoft.

## Optional

- [Privacy Policy](${abs('/privacy-policy/')})
- [Terms and Conditions](${abs('/terms/')})
- [Sitemap](${abs('/sitemap.xml')})
`
}
