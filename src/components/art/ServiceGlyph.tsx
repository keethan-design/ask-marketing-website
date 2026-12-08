/** Abstract graphic marks for the five signature services. */
export function ServiceGlyph({ id }: { id: string }) {
  const s = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5, strokeLinecap: 'round', strokeLinejoin: 'round' } as const
  return (
    <svg viewBox="0 0 64 64" className="h-14 w-14" aria-hidden="true">
      {id === 'geo-content-architecture' && (
        <g {...s}>
          <rect x="24" y="6" width="16" height="12" rx="2" className="fill-sky stroke-sky" />
          <path d="M32 18v10M12 38V28h40v10M32 28v10" />
          <rect x="4" y="38" width="16" height="12" rx="2" />
          <rect x="24" y="38" width="16" height="12" rx="2" />
          <rect x="44" y="38" width="16" height="12" rx="2" />
        </g>
      )}
      {id === 'advanced-schema-architecture' && (
        <g {...s}>
          <path d="M20 10h-6v44h6M44 10h6v44h-6" />
          <circle cx="32" cy="22" r="4" className="fill-sky stroke-sky" />
          <circle cx="24" cy="42" r="4" />
          <circle cx="40" cy="42" r="4" />
          <path d="M30 26l-4 12M34 26l4 12M28 42h8" />
        </g>
      )}
      {id === 'ai-accessibility' && (
        <g {...s}>
          <rect x="6" y="10" width="52" height="40" rx="4" />
          <path d="M6 20h52" />
          <path d="M16 30h20M16 38h28" />
          <circle cx="48" cy="34" r="6" className="fill-sky stroke-sky" />
          <path d="M22 58h20M32 50v8" />
        </g>
      )}
      {id === 'entity-authority-development' && (
        <g {...s}>
          <circle cx="32" cy="32" r="10" className="fill-sky stroke-sky" />
          <circle cx="32" cy="32" r="20" />
          <circle cx="32" cy="32" r="28" strokeDasharray="2 5" />
          <circle cx="52" cy="22" r="3" />
          <circle cx="14" cy="44" r="3" />
        </g>
      )}
      {id === 'ai-search-monitoring' && (
        <g {...s}>
          <path d="M6 54h52" />
          <path d="M8 44l12-12 10 8 12-18 14 10" />
          <circle cx="42" cy="22" r="4" className="fill-sky stroke-sky" />
          <path d="M10 10h18M10 16h10" />
        </g>
      )}
    </svg>
  )
}
