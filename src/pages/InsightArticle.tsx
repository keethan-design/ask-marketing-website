import { Link } from 'react-router'
import type { Insight } from '../content/insights'
import { INSIGHTS, insightPath } from '../content/insights'
import { getPageMeta } from '../config/routes'
import { SITE } from '../config/site'
import { PageHero } from '../components/sections/PageHero'
import { CTASection } from '../components/sections/CTASection'
import { SchemaMarkup } from '../components/seo/SchemaMarkup'
import { graph, webPage, breadcrumbList, organization, article, person, ID } from '../lib/schema'
import { formatDate } from './Insights'
import { INDUSTRIES } from '../content/industries'
import { ArrowRight } from '../components/ui/Icons'

const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')

export default function InsightArticle({ insight: a }: { insight: Insight }) {
  const path = insightPath(a.slug)
  const meta = getPageMeta(path)
  const author = a.authorId ? SITE.team.find((t) => t.name === a.authorId) : undefined
  const more = INSIGHTS.filter((x) => x.slug !== a.slug)
  const relatedServices = a.related
    .map((p) => (p === '/services/' ? { name: 'All services', path: p } : INDUSTRIES.find((i) => i.path === p)))
    .filter(Boolean) as { name: string; path: string }[]

  return (
    <>
      <SchemaMarkup
        data={graph(
          webPage(path, a.title, a.description, 'WebPage', {
            breadcrumb: { '@id': ID.breadcrumb(path) },
            mainEntity: { '@id': ID.article(path) },
          }),
          article({ path, headline: a.title, description: a.description, datePublished: a.datePublished, dateModified: a.dateModified, authorName: a.authorId }),
          organization(),
          author && person(author),
          breadcrumbList(path, meta.breadcrumbs!),
        )}
      />
      <PageHero crumbs={meta.breadcrumbs} eyebrow={a.category} title={a.title}>
        <p className="text-sm text-white/55">
          By {author ? author.name : `${SITE.name} editorial team`} · Published <time dateTime={a.datePublished}>{formatDate(a.datePublished)}</time>
          {a.dateModified && (
            <> · Updated <time dateTime={a.dateModified}>{formatDate(a.dateModified)}</time></>
          )}
        </p>
      </PageHero>
      <article className="on-light bg-white py-20 lg:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <aside className="order-2 lg:order-1 lg:col-span-3" aria-label="On this page">
            <nav className="lg:sticky lg:top-28">
              <p className="text-sm font-semibold text-ink">On this page</p>
              <ul className="mt-4 space-y-2.5 border-l border-line">
                {a.sections.map((s) => (
                  <li key={s.heading}>
                    <a href={`#${slugify(s.heading)}`} className="-ml-px block border-l border-transparent pl-4 text-sm text-grey-ink hover:border-ink hover:text-ink">
                      {s.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
          <div className="order-1 lg:order-2 lg:col-span-7">
            <div className="rounded-[22px] border-l-4 border-sky bg-paper p-7 sm:p-9">
              <p className="text-sm font-semibold text-ink">The short answer</p>
              <p className="mt-3 font-display text-xl font-medium leading-relaxed text-ink">{a.summary}</p>
            </div>
            <div className="prose-ask mt-4">
              {a.sections.map((s) => (
                <section key={s.heading} aria-labelledby={slugify(s.heading)}>
                  <h2 id={slugify(s.heading)}>{s.heading}</h2>
                  {s.paragraphs.map((p) => (
                    <p key={p.slice(0, 32)}>{p}</p>
                  ))}
                  {s.list && (
                    <ul>
                      {s.list.map((li) => (
                        <li key={li}>{li}</li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
              <h2>Related services</h2>
              <p>
                {relatedServices.map((r, i) => (
                  <span key={r.path}>
                    {i > 0 && ' · '}
                    <Link to={r.path}>{r.name === 'All services' ? 'Explore all services' : `${r.name} websites`}</Link>
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </article>
      <section className="on-light bg-paper py-20" aria-labelledby="more-title">
        <div className="container-x">
          <h2 id="more-title" className="text-2xl font-bold text-ink sm:text-3xl">More insights</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {more.map((m) => (
              <Link key={m.slug} to={insightPath(m.slug)} className="group rounded-[22px] bg-white p-8 ring-1 ring-ink/[0.06] transition-shadow hover:shadow-[0_30px_60px_-30px_rgba(21,34,77,0.25)]">
                <span className="text-sm text-grey-ink">{m.category}</span>
                <span className="mt-3 block font-display text-xl font-bold text-ink">{m.title}</span>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink">
                  Read <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTASection />
    </>
  )
}
