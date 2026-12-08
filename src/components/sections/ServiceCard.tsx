import { Link } from 'react-router'
import type { Industry } from '../../content/industries'
import { IndustryMedia } from '../art/IndustryArt'
import { ArrowRight } from '../ui/Icons'

export function ServiceCard({ industry, index, headingLevel = 'h3' }: { industry: Industry; index: number; headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel
  return (
    <article
      className="group relative flex h-full flex-col overflow-hidden rounded-[28px] border border-line bg-white transition-all duration-500 hover:-translate-y-1 hover:border-ink/15 hover:shadow-[0_40px_80px_-40px_rgba(21,34,77,0.35)]"
      data-reveal
      style={{ ['--reveal-delay' as string]: `${index * 80}ms` }}
    >
      <div className="relative aspect-[4/3] overflow-hidden">
        <div className="h-full w-full transition-transform duration-[1.2s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]">
          <IndustryMedia slug={industry.slug} alt={industry.imageAlt} />
        </div>
        <span className="absolute left-5 top-5 rounded-full bg-white/90 px-3 py-1 font-display text-xs font-bold text-ink backdrop-blur">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-7 sm:p-9">
        <H className="text-[1.75rem] font-bold leading-tight text-ink">{industry.name}</H>
        <p className="mt-4 flex-1 text-[0.98rem] leading-relaxed text-grey-ink">{industry.cardDescription}</p>
        <Link
          to={industry.path}
          className="mt-8 inline-flex items-center gap-3 self-start text-sm font-semibold text-ink after:absolute after:inset-0 after:content-['']"
        >
          <span className="border-b border-ink/25 pb-1 transition-colors group-hover:border-sky-deep">{industry.cardCta}</span>
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-ink text-white transition-all duration-300 group-hover:bg-sky group-hover:text-ink">
            <ArrowRight className="h-4 w-4" />
          </span>
        </Link>
      </div>
    </article>
  )
}
