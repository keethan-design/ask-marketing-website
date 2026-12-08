import { Link } from 'react-router'
import { PageHero } from '../components/sections/PageHero'
import { CTASection } from '../components/sections/CTASection'
import { SchemaMarkup } from '../components/seo/SchemaMarkup'
import { graph, webPage, breadcrumbList, organization, ID } from '../lib/schema'
import { getPageMeta } from '../config/routes'
import { INSIGHTS, INSIGHT_CATEGORIES, insightPath } from '../content/insights'
import { ArrowRight } from '../components/ui/Icons'
import { abs } from '../config/site'

export const formatDate = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })

export default function Insights() {
  const meta = getPageMeta('/insights/')
  const [featured, ...rest] = INSIGHTS
  return (
    <>
      <SchemaMarkup
        data={graph(
          webPage('/insights/', meta.title, meta.description, 'CollectionPage', {
            breadcrumb: { '@id': ID.breadcrumb('/insights/') },
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: INSIGHTS.map((a, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(insightPath(a.slug)), name: a.title })),
            },
          }),
          organization(),
          breadcrumbList('/insights/', meta.breadcrumbs!),
        )}
      />
      <PageHero
        crumbs={meta.breadcrumbs}
        eyebrow="Insights"
        title="Clear thinking on search, AI discovery and digital authority."
        intro="Practical, plain-language resources on generative engine optimization, answer-first content, structured data and the websites that bring them together."
      />
      <section className="on-light bg-white py-20 lg:py-28" aria-label="Articles">
        <div className="container-x">
          <ul className="flex flex-wrap gap-2" aria-label="Topics">
            {INSIGHT_CATEGORIES.map((c) => (
              <li key={c} className="rounded-full border border-ink/15 px-4 py-2 text-sm font-medium text-ink">{c}</li>
            ))}
          </ul>
          <Link
            to={insightPath(featured.slug)}
            className="group mt-10 grid overflow-hidden rounded-[28px] bg-night text-white lg:grid-cols-2"
            data-reveal
          >
            <div className="grid-lines relative flex min-h-[260px] items-end bg-[radial-gradient(ellipse_at_30%_30%,rgba(124,196,250,0.25),transparent_60%)] p-10">
              <span className="font-display text-[clamp(3rem,8vw,7rem)] font-extrabold leading-none tracking-[-0.05em] text-sky">GEO</span>
            </div>
            <div className="flex flex-col justify-center p-10 lg:p-14">
              <span className="text-sm text-white/50">{featured.category} · {formatDate(featured.datePublished)}</span>
              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl">{featured.title}</h2>
              <p className="mt-4 text-white/65">{featured.description}</p>
              <span className="mt-8 inline-flex items-center gap-2 font-semibold text-sky">
                Read the article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </span>
            </div>
          </Link>
          <div className="mt-6 grid gap-6 md:grid-cols-2">
            {rest.map((a) => (
              <Link
                key={a.slug}
                to={insightPath(a.slug)}
                className="group flex flex-col rounded-[28px] border border-line p-9 transition-all hover:border-ink/25 hover:shadow-[0_30px_60px_-30px_rgba(21,34,77,0.25)]"
                data-reveal
              >
                <span className="text-sm text-grey-ink">{a.category} · {formatDate(a.datePublished)}</span>
                <h2 className="mt-4 text-2xl font-bold leading-snug text-ink">{a.title}</h2>
                <p className="mt-3 flex-1 text-grey-ink">{a.description}</p>
                <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink">
                  Read the article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <CTASection title="Want These Principles Applied to Your Website?" text="We turn this thinking into websites that are built to be understood, trusted and found." button="LET'S TALK" />
    </>
  )
}
