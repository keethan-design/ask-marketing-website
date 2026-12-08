import type { ReactNode } from 'react'
import { Breadcrumbs } from '../seo/Breadcrumbs'
import type { Crumb } from '../../config/routes'

/** Dark editorial hero shared by inner pages. Holds the page's single H1. */
export function PageHero({
  title,
  intro,
  crumbs,
  eyebrow,
  aside,
  children,
}: {
  title: ReactNode
  intro?: ReactNode
  crumbs?: Crumb[]
  eyebrow?: string
  aside?: ReactNode
  children?: ReactNode
}) {
  return (
    <section className="grain relative isolate overflow-hidden bg-night text-white">
      <div className="grid-lines absolute inset-0 -z-10 [mask-image:linear-gradient(to_bottom,black,transparent_90%)]" />
      <div className="absolute -right-32 top-0 -z-10 h-[520px] w-[520px] rounded-full bg-sky/[0.07] blur-[110px]" />
      <div className="container-x pb-20 pt-36 lg:pb-28 lg:pt-44">
        {crumbs && <Breadcrumbs items={crumbs} />}
        <div className={`mt-10 grid gap-12 ${aside ? 'lg:grid-cols-12 lg:items-end' : ''}`}>
          <div className={aside ? 'lg:col-span-7' : 'max-w-5xl'}>
            {eyebrow && <p className="eyebrow mb-6 text-white/60" data-reveal>{eyebrow}</p>}
            <h1 className="text-display font-extrabold leading-[1] tracking-[-0.04em]">
              {title}
            </h1>
            {intro && (
              <div className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70 sm:text-xl" data-reveal style={{ ['--reveal-delay' as string]: '100ms' }}>
                {intro}
              </div>
            )}
            {children && <div className="mt-10" data-reveal style={{ ['--reveal-delay' as string]: '180ms' }}>{children}</div>}
          </div>
          {aside && <div className="lg:col-span-5" data-reveal style={{ ['--reveal-delay' as string]: '160ms' }}>{aside}</div>}
        </div>
      </div>
    </section>
  )
}
