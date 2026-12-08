import { Link } from 'react-router'
import type { Crumb } from '../../config/routes'

export function Breadcrumbs({ items, tone = 'dark' }: { items: Crumb[]; tone?: 'dark' | 'light' }) {
  const muted = tone === 'dark' ? 'text-white/55 hover:text-white' : 'text-grey hover:text-ink'
  return (
    <nav aria-label="Breadcrumb" className="text-sm">
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
        {items.map((c, i) => {
          const last = i === items.length - 1
          return (
            <li key={c.path} className="flex items-center gap-2">
              {last ? (
                <span aria-current="page" className={tone === 'dark' ? 'text-white/90' : 'text-ink'}>
                  {c.name}
                </span>
              ) : (
                <>
                  <Link to={c.path} className={`transition-colors ${muted}`}>
                    {c.name}
                  </Link>
                  <span aria-hidden="true" className="text-sky/80">/</span>
                </>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
