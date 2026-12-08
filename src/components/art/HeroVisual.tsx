/**
 * Hero visual: an abstract "knowledge graph" — content, entities and signals
 * converging on one authoritative answer. Pure SVG + CSS motion (disabled under
 * prefers-reduced-motion).
 */
const nodes = [
  { x: 120, y: 150, r: 5, label: 'Content' },
  { x: 470, y: 110, r: 6, label: 'Entity' },
  { x: 520, y: 360, r: 5, label: 'Schema' },
  { x: 90, y: 400, r: 6, label: 'Authority' },
  { x: 300, y: 70, r: 4 },
  { x: 230, y: 520, r: 4, label: 'Answers' },
  { x: 430, y: 520, r: 3 },
  { x: 40, y: 270, r: 3 },
  { x: 560, y: 230, r: 3 },
  { x: 180, y: 260, r: 3 },
  { x: 410, y: 250, r: 3 },
  { x: 360, y: 420, r: 3 },
]
const C = { x: 300, y: 300 }

export function HeroVisual() {
  return (
    <svg viewBox="0 0 600 600" className="h-full w-full" aria-hidden="true">
      <defs>
        <radialGradient id="hv-core" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stopColor="#7CC4FA" stopOpacity="0.55" />
          <stop offset="0.45" stopColor="#7CC4FA" stopOpacity="0.12" />
          <stop offset="1" stopColor="#7CC4FA" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="hv-line" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ffffff" stopOpacity="0.05" />
          <stop offset="1" stopColor="#ffffff" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      {[260, 200, 140, 80].map((r, i) => (
        <circle key={r} cx={C.x} cy={C.y} r={r} fill="none" stroke="#fff" strokeOpacity={0.05 + i * 0.025} />
      ))}
      <ellipse cx={C.x} cy={C.y} rx="250" ry="92" fill="none" stroke="#7CC4FA" strokeOpacity="0.22" transform="rotate(-28 300 300)" />
      <ellipse cx={C.x} cy={C.y} rx="250" ry="92" fill="none" stroke="#fff" strokeOpacity="0.1" transform="rotate(36 300 300)" />
      {nodes.map((n, i) => (
        <line key={`l${i}`} x1={n.x} y1={n.y} x2={C.x} y2={C.y} stroke="url(#hv-line)" className={i < 6 ? 'anim-dash' : ''} strokeWidth="1" />
      ))}
      <path d="M120 150 L180 260 L90 400 M470 110 L410 250 L520 360 M300 70 L470 110 M230 520 L360 420 L430 520" fill="none" stroke="#fff" strokeOpacity="0.1" />
      <circle cx={C.x} cy={C.y} r="150" fill="url(#hv-core)" />
      {nodes.map((n, i) => (
        <g key={`n${i}`}>
          <circle cx={n.x} cy={n.y} r={n.r + 6} fill="#0C1532" stroke="#fff" strokeOpacity="0.18" />
          <circle cx={n.x} cy={n.y} r={n.r} fill={n.label ? '#f8f8f5' : '#8A91A7'} />
          {n.label && (
            <text x={n.x} y={n.y - n.r - 14} textAnchor="middle" fill="#f8f8f5" fillOpacity="0.6" fontSize="13" fontFamily="Inter, sans-serif" letterSpacing="0.02em">
              {n.label}
            </text>
          )}
        </g>
      ))}
      <circle cx={C.x} cy={C.y} r="44" fill="none" stroke="#7CC4FA" strokeOpacity="0.5" className="anim-pulse" />
      <circle cx={C.x} cy={C.y} r="34" fill="#7CC4FA" />
      {/* speech-bubble motif from the brand mark */}
      <path d="M286 292a14 14 0 1 1 9 13l-9 4 2-8a14 14 0 0 1-2-9Z" fill="#15224D" />
      <g fill="#7CC4FA">
        <circle cx="294" cy="292" r="1.8" />
        <circle cx="300" cy="292" r="1.8" />
        <circle cx="306" cy="292" r="1.8" />
      </g>
    </svg>
  )
}
