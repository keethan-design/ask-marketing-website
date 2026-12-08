import { AI_PLATFORMS } from '../../content/core'

/**
 * AI search visibility diagram. Platform names appear as plain text only —
 * no logos and no implied partnership or integration. Labels are HTML so they
 * stay legible at every screen size.
 */
export function AIVisual() {
  const pos = AI_PLATFORMS.map((name, i) => {
    const a = ((-90 + (360 / AI_PLATFORMS.length) * i) * Math.PI) / 180
    return { name, cos: Math.cos(a), sin: Math.sin(a) }
  })
  return (
    <figure className="relative mx-auto aspect-square w-full max-w-[560px]">
      <svg viewBox="0 0 600 600" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          <radialGradient id="ai-core" cx="0.5" cy="0.5" r="0.5">
            <stop offset="0" stopColor="#7CC4FA" stopOpacity="0.4" />
            <stop offset="1" stopColor="#7CC4FA" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="300" cy="300" r="210" fill="none" stroke="#15224D" strokeOpacity="0.14" strokeDasharray="2 6" />
        <circle cx="300" cy="300" r="140" fill="none" stroke="#15224D" strokeOpacity="0.08" />
        <circle cx="300" cy="300" r="150" fill="url(#ai-core)" />
        {pos.map((p) => (
          <g key={p.name}>
            <line x1="300" y1="300" x2={300 + 210 * p.cos} y2={300 + 210 * p.sin} stroke="#15224D" strokeOpacity="0.16" />
            <line x1="300" y1="300" x2={300 + 210 * p.cos} y2={300 + 210 * p.sin} stroke="#1E6AAB" strokeOpacity="0.7" className="anim-dash" />
          </g>
        ))}
        <circle cx="300" cy="300" r="90" fill="none" stroke="#15224D" strokeOpacity="0.15" />
      </svg>
      <div className="absolute left-1/2 top-1/2 flex h-[26%] w-[26%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-ink text-center shadow-[0_30px_60px_-20px_rgba(21,34,77,0.6)]">
        <span className="font-display text-sm font-bold text-white sm:text-lg">Your website</span>
        <span className="mt-0.5 text-[0.6875rem] text-sky sm:text-xs">one clear source</span>
      </div>
      <figcaption className="sr-only">
        Diagram: one well-structured website connected to {AI_PLATFORMS.join(', ')}.
      </figcaption>
      <ul aria-hidden="true">
        {pos.map((p) => (
          <li
            key={p.name}
            className="absolute flex -translate-x-1/2 -translate-y-1/2 items-center gap-2 whitespace-nowrap rounded-full border border-ink/12 bg-white px-3 py-2 text-xs font-semibold text-ink shadow-[0_10px_30px_-12px_rgba(21,34,77,0.25)] sm:px-4 sm:py-2.5 sm:text-sm"
            style={{ left: `${50 + 35 * p.cos}%`, top: `${50 + 35 * p.sin}%` }}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-sky-deep" />
            {p.name}
          </li>
        ))}
      </ul>
    </figure>
  )
}
