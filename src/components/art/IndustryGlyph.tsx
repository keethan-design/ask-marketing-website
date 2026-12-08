import type { IndustrySlug } from '../../content/industries'

/** Small line glyphs for each industry (menus, lists). */
export function IndustryGlyph({ slug, className = 'h-5 w-5' }: { slug: IndustrySlug; className?: string }) {
  const p = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...p}>
      {slug === 'real-estate' && <path d="M3 21h18M5 21V9l7-5 7 5v12M10 21v-6h4v6" />}
      {slug === 'mortgage' && <path d="M3 20h18M5 16l4-4 3 3 7-8M15 7h4v4" />}
      {slug === 'legal' && <path d="M4 21h16M5 9h14M12 3 4 7v2h16V7l-8-4ZM7 9v9M12 9v9M17 9v9" />}
      {slug === 'small-business' && <path d="M4 21V11h5v10M9.5 21V6h5v15M15 21V3h5v18M3 21h18" />}
    </svg>
  )
}
