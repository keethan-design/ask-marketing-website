/** Renders one JSON-LD block. Pages pass a single @graph built with lib/schema.ts. */
export function SchemaMarkup({ data }: { data: Record<string, unknown> }) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c')
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
