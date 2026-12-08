import { useId } from 'react'
import type { IndustrySlug } from '../../content/industries'

/**
 * Art-directed illustrations for each industry. They are lightweight inline SVG
 * (no network requests, no layout shift) and fill the photography slots until
 * licensed photography is supplied. To use photography instead, pass `image` to
 * <IndustryMedia> (see below).
 */
export function IndustryArt({ slug, title }: { slug: IndustrySlug; title: string }) {
  const u = useId().replace(/[^a-zA-Z0-9]/g, '')
  const common = { viewBox: '0 0 600 450', className: 'h-full w-full', role: 'img', 'aria-label': title, preserveAspectRatio: 'xMidYMid slice' } as const
  switch (slug) {
    case 'real-estate':
      return (
        <svg {...common}>
          <defs>
            <linearGradient id={`${u}re-bg`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#1E2D62" />
              <stop offset="1" stopColor="#0C1532" />
            </linearGradient>
            <linearGradient id={`${u}re-face`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#25376F" />
              <stop offset="1" stopColor="#111A3E" />
            </linearGradient>
            <radialGradient id={`${u}re-glow`} cx="0.66" cy="0.28" r="0.5">
              <stop offset="0" stopColor="#7CC4FA" stopOpacity="0.28" />
              <stop offset="1" stopColor="#7CC4FA" stopOpacity="0" />
            </radialGradient>
          </defs>
          <rect width="600" height="450" fill={`url(#${u}re-bg)`} />
          <rect width="600" height="450" fill={`url(#${u}re-glow)`} />
          {/* ground plan lines */}
          {Array.from({ length: 9 }).map((_, i) => (
            <line key={i} x1={-60 + i * 90} y1="450" x2={300} y2="300" stroke="#fff" strokeOpacity="0.05" />
          ))}
          <line x1="0" y1="372" x2="600" y2="372" stroke="#fff" strokeOpacity="0.12" />
          {/* towers */}
          {[
            { x: 70, w: 86, h: 170 },
            { x: 168, w: 110, h: 250 },
            { x: 290, w: 96, h: 300 },
            { x: 398, w: 120, h: 210 },
            { x: 530, w: 70, h: 140 },
          ].map((b, i) => (
            <g key={i}>
              <rect x={b.x} y={372 - b.h} width={b.w} height={b.h} fill={`url(#${u}re-face)`} stroke="#fff" strokeOpacity="0.14" />
              {Array.from({ length: Math.floor(b.h / 26) }).map((_, r) =>
                Array.from({ length: Math.floor(b.w / 24) }).map((__, c) => (
                  <rect
                    key={`${r}-${c}`}
                    x={b.x + 10 + c * 24}
                    y={372 - b.h + 14 + r * 26}
                    width="12"
                    height="14"
                    fill={i === 2 && r === 3 && c === 1 ? '#7CC4FA' : '#fff'}
                    fillOpacity={i === 2 && r === 3 && c === 1 ? 0.95 : (r + c + i) % 5 === 0 ? 0.22 : 0.06}
                  />
                )),
              )}
            </g>
          ))}
          {/* location marker */}
          <g className="anim-float">
            <circle cx="338" cy="58" r="26" fill="none" stroke="#7CC4FA" strokeOpacity="0.35" className="anim-pulse" />
            <path d="M338 22c-15 0-26 11-26 25 0 19 26 41 26 41s26-22 26-41c0-14-11-25-26-25Z" fill="#7CC4FA" />
            <circle cx="338" cy="47" r="9" fill="#15224D" />
          </g>
          <line x1="338" y1="92" x2="338" y2="160" stroke="#7CC4FA" strokeOpacity="0.6" strokeDasharray="3 6" />
        </svg>
      )
    case 'mortgage':
      return (
        <svg {...common}>
          <defs>
            <linearGradient id={`${u}mo-area`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#7CC4FA" stopOpacity="0.55" />
              <stop offset="1" stopColor="#7CC4FA" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="600" height="450" fill="#f1f1ec" />
          {Array.from({ length: 13 }).map((_, i) => (
            <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="450" stroke="#15224D" strokeOpacity="0.06" />
          ))}
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 50} x2="600" y2={i * 50} stroke="#15224D" strokeOpacity="0.06" />
          ))}
          {/* concentric arcs */}
          {[90, 140, 190, 240].map((r) => (
            <circle key={r} cx="470" cy="120" r={r} fill="none" stroke="#15224D" strokeOpacity="0.08" />
          ))}
          <path d="M40 380 C 160 372, 230 330, 300 270 S 430 140, 560 110 L 560 450 L 40 450 Z" fill={`url(#${u}mo-area)`} />
          <path d="M40 380 C 160 372, 230 330, 300 270 S 430 140, 560 110" fill="none" stroke="#15224D" strokeWidth="2.5" />
          {[
            [40, 380],
            [180, 360],
            [300, 270],
            [430, 162],
          ].map(([x, y]) => (
            <g key={x}>
              <circle cx={x} cy={y} r="6" fill="#f1f1ec" stroke="#15224D" strokeWidth="2" />
            </g>
          ))}
          {/* house at the destination */}
          <g transform="translate(528 50)">
            <path d="M0 40 32 12 64 40v34H0Z" fill="#15224D" />
            <rect x="24" y="50" width="16" height="24" fill="#7CC4FA" />
          </g>
          <circle cx="560" cy="110" r="9" fill="#7CC4FA" stroke="#15224D" strokeWidth="2.5" />
          <g fill="#15224D" fillOpacity="0.55" fontFamily="Inter, sans-serif" fontSize="13">
            <text x="40" y="418">Research</text>
            <text x="268" y="418">Pre-approval</text>
            <text x="494" y="418">Home</text>
          </g>
        </svg>
      )
    case 'legal':
      return (
        <svg {...common}>
          <defs>
            <linearGradient id={`${u}le-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#1A2858" />
              <stop offset="1" stopColor="#0A1230" />
            </linearGradient>
            <linearGradient id={`${u}le-col`} x1="0" y1="0" x2="1" y2="0">
              <stop offset="0" stopColor="#f8f8f5" stopOpacity="0.95" />
              <stop offset="0.55" stopColor="#f8f8f5" stopOpacity="0.55" />
              <stop offset="1" stopColor="#f8f8f5" stopOpacity="0.15" />
            </linearGradient>
          </defs>
          <rect width="600" height="450" fill={`url(#${u}le-bg)`} />
          <circle cx="300" cy="470" r="300" fill="none" stroke="#fff" strokeOpacity="0.06" />
          <circle cx="300" cy="470" r="380" fill="none" stroke="#fff" strokeOpacity="0.04" />
          {/* pediment */}
          <path d="M120 150 300 70l180 80Z" fill="none" stroke="#f8f8f5" strokeOpacity="0.85" strokeWidth="2" />
          <rect x="110" y="150" width="380" height="14" fill="#f8f8f5" fillOpacity="0.9" />
          {/* columns */}
          {[140, 210, 280, 350, 420].map((x, i) => (
            <g key={x}>
              <rect x={x} y="176" width="40" height="8" fill="#f8f8f5" fillOpacity="0.7" />
              <rect x={x + 6} y="184" width="28" height="170" fill={`url(#${u}le-col)`} />
              {[0, 1, 2].map((f) => (
                <line key={f} x1={x + 13 + f * 7} y1="190" x2={x + 13 + f * 7} y2="348" stroke="#0C1532" strokeOpacity="0.25" />
              ))}
              <rect x={x} y="354" width="40" height="8" fill={i === 2 ? '#7CC4FA' : '#f8f8f5'} fillOpacity={i === 2 ? 1 : 0.7} />
            </g>
          ))}
          <rect x="96" y="362" width="408" height="12" fill="#f8f8f5" fillOpacity="0.85" />
          <rect x="80" y="374" width="440" height="12" fill="#f8f8f5" fillOpacity="0.45" />
          {/* balance line */}
          <line x1="60" y1="40" x2="540" y2="40" stroke="#7CC4FA" strokeOpacity="0.5" />
          <circle cx="60" cy="40" r="4" fill="#7CC4FA" />
          <circle cx="540" cy="40" r="4" fill="#7CC4FA" />
        </svg>
      )
    case 'small-business':
      return (
        <svg {...common}>
          <rect width="600" height="450" fill="#7CC4FA" />
          {Array.from({ length: 8 }).map((_, i) => (
            <line key={i} x1="0" y1={60 + i * 50} x2="600" y2={60 + i * 50} stroke="#15224D" strokeOpacity="0.08" />
          ))}
          {[
            { x: 60, h: 1 },
            { x: 150, h: 2 },
            { x: 240, h: 2 },
            { x: 330, h: 3 },
            { x: 420, h: 4 },
            { x: 510, h: 5 },
          ].map((c, i) =>
            Array.from({ length: c.h }).map((_, r) => (
              <rect
                key={`${i}-${r}`}
                x={c.x - 36}
                y={390 - (r + 1) * 66}
                width="72"
                height="60"
                rx="6"
                fill={r === c.h - 1 && i === 5 ? '#f8f8f5' : '#15224D'}
                fillOpacity={r === c.h - 1 && i === 5 ? 1 : 0.9 - r * 0.12}
              />
            )),
          )}
          <path d="M40 330 C 200 300, 320 220, 470 90" fill="none" stroke="#15224D" strokeWidth="2.5" strokeDasharray="2 8" strokeLinecap="round" />
          <path d="M452 84 474 86 470 108" fill="none" stroke="#15224D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <line x1="0" y1="396" x2="600" y2="396" stroke="#15224D" strokeWidth="2" />
        </svg>
      )
  }
}

/**
 * Media slot for industry cards and page heroes. Supply `image` (a licensed,
 * optimized photo in /public/images) to show photography; otherwise the
 * matching illustration is used.
 */
export function IndustryMedia({
  slug,
  alt,
  image,
  className = '',
}: {
  slug: IndustrySlug
  alt: string
  image?: { src: string; width: number; height: number }
  className?: string
}) {
  if (image) {
    return (
      <img
        src={image.src}
        width={image.width}
        height={image.height}
        alt={alt}
        loading="lazy"
        decoding="async"
        className={`h-full w-full object-cover ${className}`}
      />
    )
  }
  return (
    <div className={`h-full w-full ${className}`}>
      <IndustryArt slug={slug} title={alt} />
    </div>
  )
}
