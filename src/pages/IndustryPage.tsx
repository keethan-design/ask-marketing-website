import { Link } from 'react-router'
import type { Industry } from '../content/industries'
import { INDUSTRIES } from '../content/industries'
import { INSIGHTS, insightPath } from '../content/insights'
import { PageHero } from '../components/sections/PageHero'
import { ProcessSection } from '../components/sections/ProcessSection'
import { FAQSection } from '../components/sections/FAQSection'
import { CTASection } from '../components/sections/CTASection'
import { IndustryMedia } from '../components/art/IndustryArt'
import { IndustryGlyph } from '../components/art/IndustryGlyph'
import { ButtonLink } from '../components/ui/Button'
import { ArrowRight, Check } from '../components/ui/Icons'
import { SchemaMarkup } from '../components/seo/SchemaMarkup'
import { graph, webPage, breadcrumbList, service, faqPage, organization, ID } from '../lib/schema'
import { getPageMeta } from '../config/routes'

export default function IndustryPage({ industry: ind }: { industry: Industry }) {
  const meta = getPageMeta(ind.path)
  const related = INSIGHTS.filter((a) => ind.relatedInsights.includes(a.slug))
  const others = INDUSTRIES.filter((i) => i.slug !== ind.slug)

  return (
    <>
      <SchemaMarkup
        data={graph(
          webPage(ind.path, meta.title, meta.description, 'WebPage', {
            breadcrumb: { '@id': ID.breadcrumb(ind.path) },
            mainEntity: { '@id': ID.service(ind.path) },
          }),
          service(ind.path, `${ind.name} Websites`, ind.answer.text, ind.serviceType, ind.services),
          organization(),
          breadcrumbList(ind.path, meta.breadcrumbs!),
          faqPage(ind.path, ind.faqs),
        )}
      />

      <PageHero
        crumbs={meta.breadcrumbs}
        eyebrow={`${ind.name} websites`}
        title={ind.headline}
        intro={ind.intro}
        aside={
          <div className="relative overflow-hidden rounded-[28px] border border-white/10 shadow-[0_60px_120px_-40px_rgba(5,10,30,0.8)]">
            <div className="aspect-[4/3]">
              <IndustryMedia slug={ind.slug} alt={ind.imageAlt} />
            </div>
          </div>
        }
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
          <ButtonLink to="/contact/" size="lg">Book a Consultation</ButtonLink>
          <ButtonLink to="#included" size="lg" variant="outline-light">What&apos;s Included</ButtonLink>
        </div>
      </PageHero>

      {/* 1–2. Direct answer + who it is for */}
      <section className="on-light bg-paper py-24 lg:py-32" aria-labelledby="answer-title">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7" data-reveal>
            <h2 id="answer-title" className="text-title font-bold leading-[1.05] text-ink">{ind.answer.question}</h2>
            <p className="mt-7 font-display text-xl font-medium leading-relaxed text-ink sm:text-[1.375rem]">{ind.answer.text}</p>
          </div>
          <div className="lg:col-span-4 lg:col-start-9" data-reveal>
            <div className="rounded-[24px] border border-ink/10 bg-white p-8">
              <h2 className="font-display text-lg font-bold text-ink">{ind.audienceQuestion}</h2>
              <ul className="mt-5 space-y-3.5">
                {ind.audience.map((a) => (
                  <li key={a} className="flex gap-3 text-[0.9375rem] leading-snug text-grey-ink">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky text-ink">
                      <Check className="h-3 w-3" />
                    </span>
                    {a}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Problems */}
      <section className="on-light bg-white py-24 lg:py-32" aria-labelledby="problems-title">
        <div className="container-x">
          <div className="max-w-3xl">
            <p className="eyebrow mb-6 text-grey-ink" data-reveal>The challenge</p>
            <h2 id="problems-title" className="text-title font-bold leading-[1.05] text-ink" data-reveal>
              What problems does this solve?
            </h2>
          </div>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-[24px] border border-line bg-line sm:grid-cols-2">
            {ind.problems.map((p, i) => (
              <li key={p.title} className="bg-white p-8 sm:p-10" data-reveal style={{ ['--reveal-delay' as string]: `${i * 60}ms` }}>
                <span className="font-display text-sm font-bold text-sky-deep">{String(i + 1).padStart(2, '0')}</span>
                <h3 className="mt-4 text-xl font-bold text-ink">{p.title}</h3>
                <p className="mt-3 leading-relaxed text-grey-ink">{p.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. What is included */}
      <section id="included" className="relative overflow-hidden bg-night py-24 text-white lg:py-32" aria-labelledby="included-title">
        <div className="absolute -right-40 -top-20 h-[480px] w-[480px] rounded-full bg-sky/[0.06] blur-[110px]" />
        <div className="container-x relative">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-6 text-white/60" data-reveal>Services</p>
              <h2 id="included-title" className="text-title font-bold leading-[1.05]" data-reveal>What is included?</h2>
            </div>
            <p className="text-white/60 lg:col-span-5" data-reveal>
              Every engagement is scoped to your goals. These are the capabilities we bring to {ind.name.toLowerCase()} projects.
            </p>
          </div>
          <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ind.services.map((s, i) => (
              <li
                key={s}
                className="flex items-center gap-4 rounded-2xl border border-white/10 bg-white/[0.025] px-6 py-5 transition-colors hover:border-sky/40"
                data-reveal
                style={{ ['--reveal-delay' as string]: `${(i % 6) * 40}ms` }}
              >
                <span className="font-display text-xs font-bold text-sky">{String(i + 1).padStart(2, '0')}</span>
                <span className="font-medium text-white/90">{s}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Feature section from the brief */}
      <section className="on-light bg-paper py-24 lg:py-32" aria-labelledby="feature-title">
        <div className="container-x grid items-center gap-16 lg:grid-cols-2">
          <div>
            <p className="eyebrow mb-6 text-grey-ink" data-reveal>Topical authority</p>
            <h2 id="feature-title" className="text-title font-bold leading-[1.05] text-ink" data-reveal>{ind.feature.title}</h2>
            <div className="mt-7 space-y-5 text-lg leading-relaxed text-grey-ink" data-reveal>
              {ind.feature.paragraphs.map((p) => (
                <p key={p.slice(0, 24)}>{p}</p>
              ))}
            </div>
          </div>
          <TopicCluster industry={ind} />
        </div>
      </section>

      {/* 5. How it works */}
      <ProcessSection title="How does the process work?" eyebrow="How it works" />

      {/* 6. Benefits */}
      <section className="on-light bg-paper py-24 lg:py-32" aria-labelledby="benefits-title">
        <div className="container-x">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-7">
              <p className="eyebrow mb-6 text-grey-ink" data-reveal>Benefits and outcomes</p>
              <h2 id="benefits-title" className="text-title font-bold leading-[1.05] text-ink" data-reveal>
                What should the website achieve?
              </h2>
            </div>
            <p className="text-grey-ink lg:col-span-5" data-reveal>
              Results depend on your market, competition and content. We set measurable goals with you at the start and report against them, without promising rankings no one can guarantee.
            </p>
          </div>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ind.benefits.map((b, i) => (
              <li key={b.title} className="rounded-[22px] bg-white p-7 ring-1 ring-ink/[0.06]" data-reveal style={{ ['--reveal-delay' as string]: `${i * 60}ms` }}>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-ink text-sky">
                  <IndustryGlyph slug={ind.slug} className="h-5 w-5" />
                </span>
                <h3 className="mt-6 text-lg font-bold text-ink">{b.title}</h3>
                <p className="mt-2 text-[0.9375rem] leading-relaxed text-grey-ink">{b.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. Related questions */}
      <FAQSection faqs={ind.faqs} title={`${ind.name} website questions, answered.`} />

      {ind.disclaimer && (
        <aside className="on-light bg-white pb-8" aria-label="Disclaimer">
          <div className="container-x">
            <p className="rounded-2xl border border-ink/10 bg-paper px-6 py-5 text-sm leading-relaxed text-grey-ink">
              <strong className="font-semibold text-ink">Please note: </strong>
              {ind.disclaimer}
            </p>
          </div>
        </aside>
      )}

      {/* 8. Supporting resources */}
      <section className="on-light bg-white pb-24 pt-16 lg:pb-32" aria-labelledby="resources-title">
        <div className="container-x">
          <h2 id="resources-title" className="text-2xl font-bold text-ink sm:text-3xl" data-reveal>Related resources</h2>
          <div className="mt-10 grid gap-5 lg:grid-cols-3">
            {related.map((a) => (
              <Link
                key={a.slug}
                to={insightPath(a.slug)}
                className="group flex flex-col justify-between rounded-[22px] border border-line p-7 transition-all hover:border-ink/25 hover:shadow-[0_30px_60px_-30px_rgba(21,34,77,0.25)]"
                data-reveal
              >
                <span className="text-xs font-semibold text-sky-deep">{a.category}</span>
                <span className="mt-4 font-display text-xl font-bold leading-snug text-ink">{a.title}</span>
                <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-ink">
                  Read the article <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            ))}
            <div className="rounded-[22px] bg-ink p-7 text-white" data-reveal>
              <span className="text-xs font-semibold text-sky">Other industries</span>
              <ul className="mt-4 space-y-1">
                {others.map((o) => (
                  <li key={o.slug}>
                    <Link to={o.path} className="group flex items-center justify-between border-b border-white/10 py-3 font-display font-semibold">
                      {o.name} websites
                      <ArrowRight className="h-4 w-4 text-white/50 transition-all group-hover:translate-x-1 group-hover:text-sky" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title={`Let's Build Your ${ind.name} Digital Platform.`}
        text="Book a consultation to discuss your goals, your market and the website that will move your business forward."
        button="BOOK A CONSULTATION"
        secondary={{ label: 'Explore Our Services', to: '/services/' }}
      />
    </>
  )
}

function TopicCluster({ industry }: { industry: Industry }) {
  const topics = industry.feature.topics
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[520px]" data-reveal>
      <svg viewBox="0 0 400 400" className="absolute inset-0 h-full w-full" aria-hidden="true">
        <circle cx="200" cy="200" r="150" fill="none" stroke="#15224D" strokeOpacity="0.1" strokeDasharray="2 6" />
        <circle cx="200" cy="200" r="95" fill="none" stroke="#15224D" strokeOpacity="0.07" />
        {topics.map((_, i) => {
          const a = ((-90 + (360 / topics.length) * i) * Math.PI) / 180
          return <line key={i} x1="200" y1="200" x2={200 + 150 * Math.cos(a)} y2={200 + 150 * Math.sin(a)} stroke="#15224D" strokeOpacity="0.18" />
        })}
      </svg>
      <div className="absolute left-1/2 top-1/2 flex h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-ink p-3 text-center text-white shadow-[0_30px_60px_-20px_rgba(21,34,77,0.6)]">
        <IndustryGlyph slug={industry.slug} className="h-6 w-6 text-sky" />
        <span className="mt-2 font-display text-sm font-bold leading-tight sm:text-base">Your website</span>
      </div>
      <ul aria-label="Topic cluster">
        {topics.map((t, i) => {
          const a = ((-90 + (360 / topics.length) * i) * Math.PI) / 180
          const left = 50 + 37.5 * Math.cos(a)
          const top = 50 + 37.5 * Math.sin(a)
          return (
            <li
              key={t}
              className="absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-full border border-ink/10 bg-white px-3.5 py-2 text-xs font-semibold text-ink shadow-sm sm:text-sm"
              style={{ left: `${left}%`, top: `${top}%` }}
            >
              {t}
            </li>
          )
        })}
      </ul>
    </div>
  )
}
