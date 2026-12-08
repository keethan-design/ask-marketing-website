/**
 * AI SEARCH MONITORING — future-ready architecture (not yet connected).
 *
 * The marketing site describes ASK Marketing's AI search monitoring service. No
 * live data is fetched or displayed anywhere on the site, and no integrations are
 * claimed. When a monitoring backend exists, implement `MonitoringProvider` (for
 * example, a server-side job that runs a fixed prompt set against each platform's
 * official API) and render reports in a client dashboard route.
 *
 * Suggested route for a future authenticated dashboard: /clients/visibility/
 * (exclude it from sitemap.xml and disallow it in robots.txt when added).
 */

export type Platform = 'chatgpt' | 'gemini' | 'perplexity' | 'google-ai-overviews'

export interface TrackedQuery {
  id: string
  prompt: string
  intent: 'recommendation' | 'informational' | 'comparison' | 'local'
  market?: string
}

export interface QueryResult {
  queryId: string
  platform: Platform
  runAt: string // ISO timestamp
  brandMentioned: boolean
  /** URLs the platform cited, if it exposes citations. */
  citations: string[]
  competitorsMentioned: string[]
  /** Raw response retained for audit; never shown publicly without consent. */
  rawResponse?: string
}

export interface VisibilityReport {
  clientId: string
  period: { from: string; to: string }
  results: QueryResult[]
  contentGaps: { topic: string; note: string }[]
}

export interface MonitoringProvider {
  platform: Platform
  /** Runs one tracked query. Implementations must respect each platform's terms of use. */
  run(query: TrackedQuery): Promise<QueryResult>
}
