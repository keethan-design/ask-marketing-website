import { PageHero } from '../components/sections/PageHero'
import { CTASection } from '../components/sections/CTASection'
import { SchemaMarkup } from '../components/seo/SchemaMarkup'
import { graph, webPage, breadcrumbList, organization, person, ID } from '../lib/schema'
import { getPageMeta } from '../config/routes'
import { DIFFERENTIATORS } from '../content/core'
import { SITE } from '../config/site'
import { ButtonLink } from '../components/ui/Button'

const APPROACH = ['Discover', 'Strategize', 'Design', 'Develop', 'Optimize']

export default function About() {
  const meta = getPageMeta('/about/')
  return (
    <>
      <SchemaMarkup
        data={graph(
          webPage('/about/', meta.title, meta.description, 'AboutPage', {
            about: { '@id': ID.org },
            mainEntity: { '@id': ID.org },
            breadcrumb: { '@id': ID.breadcrumb('/about/') },
          }),
          organization(),
          breadcrumbList('/about/', meta.breadcrumbs!),
          ...SITE.team.map(person),
        )}
      />
      <PageHero
        crumbs={meta.breadcrumbs}
        eyebrow="About ASK Marketing"
        title="Good Marketing Gets Attention. Great Digital Strategy Builds Authority."
      />

      <section className="on-light bg-paper py-24 lg:py-32" aria-label="Introduction">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <p className="font-display text-[1.625rem] font-semibold leading-[1.35] tracking-tight text-ink sm:text-[2rem] lg:col-span-8" data-reveal>
            ASK Marketing is a strategy-led digital agency focused on helping businesses build stronger brands and more authoritative digital experiences.
          </p>
          <p className="text-lg leading-relaxed text-grey-ink lg:col-span-6 lg:col-start-7" data-reveal>
            We bring together creative thinking, modern web development and advanced search strategies to create digital platforms designed for a changing online landscape.
          </p>
        </div>
      </section>

      <section className="on-light bg-white py-24 lg:py-32" aria-label="Philosophy and mission">
        <div className="container-x grid gap-6 lg:grid-cols-2">
          <article className="flex flex-col justify-between rounded-[28px] bg-night p-10 text-white sm:p-14" data-reveal>
            <h2 className="text-sm font-medium tracking-normal text-sky">Our Philosophy</h2>
            <p className="mt-16 font-display text-[1.75rem] font-bold leading-[1.2] tracking-tight sm:text-[2.25rem]">
              We believe a website should be more than a digital brochure. It should be one of your most valuable business assets.
            </p>
          </article>
          <article className="flex flex-col justify-between rounded-[28px] bg-sky p-10 text-ink sm:p-14" data-reveal style={{ ['--reveal-delay' as string]: '100ms' }}>
            <h2 className="text-sm font-semibold tracking-normal">Our Mission</h2>
            <p className="mt-16 font-display text-[1.75rem] font-bold leading-[1.2] tracking-tight sm:text-[2.25rem]">
              To help businesses communicate their value, establish digital authority and become more discoverable in an increasingly AI-driven world.
            </p>
          </article>
        </div>
      </section>

      <section className="on-light bg-white pb-24 lg:pb-32" aria-labelledby="different-title">
        <div className="container-x">
          <div className="grid gap-8 border-t border-line pt-20 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="eyebrow mb-6 text-grey-ink" data-reveal>Why ASK Marketing</p>
              <h2 id="different-title" className="text-title font-bold leading-[1.05] text-ink" data-reveal>What Makes Us Different</h2>
            </div>
            <ul className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-8">
              {DIFFERENTIATORS.map((d, i) => (
                <li key={d.title} data-reveal style={{ ['--reveal-delay' as string]: `${(i % 2) * 80}ms` }}>
                  <span className="block h-px w-full bg-ink/10" aria-hidden="true">
                    <span className="block h-px w-12 bg-ink" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold text-ink">{d.title}</h3>
                  <p className="mt-3 leading-relaxed text-grey-ink">{d.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-night py-24 text-white lg:py-32" aria-labelledby="approach-title">
        <div className="grid-lines absolute inset-0 opacity-70" />
        <div className="container-x relative">
          <p className="eyebrow mb-6 text-white/60" data-reveal>Our Approach</p>
          <h2 id="approach-title" className="sr-only">Our Approach</h2>
          <ol className="flex flex-col gap-2 lg:flex-row lg:flex-wrap lg:items-baseline lg:gap-x-6" data-reveal>
            {APPROACH.map((step, i) => (
              <li key={step} className="font-display text-[clamp(2.5rem,1rem+5vw,5.5rem)] font-extrabold leading-[1] tracking-[-0.045em]">
                <span className={i === APPROACH.length - 1 ? 'text-sky' : 'text-white'}>{step}</span>
                <span className="text-white/25">.</span>
              </li>
            ))}
          </ol>
          <p className="mt-12 max-w-2xl text-lg leading-relaxed text-white/65" data-reveal>
            Every engagement follows the same disciplined sequence: we understand your business before we plan, plan before we design, and keep measuring after launch so the platform keeps improving.
          </p>
          <div className="mt-10" data-reveal>
            <ButtonLink to="/services/#approach" variant="outline-light">See the five pillars</ButtonLink>
          </div>
        </div>
      </section>

      {SITE.team.length > 0 && (
        <section className="on-light bg-white py-24 lg:py-32" aria-labelledby="team-title">
          <div className="container-x">
            <h2 id="team-title" className="text-title font-bold text-ink">The people behind ASK Marketing</h2>
            <ul className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {SITE.team.map((m) => (
                <li key={m.name} id={`person-${m.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`}>
                  {m.image && <img src={m.image} alt={`Portrait of ${m.name}`} loading="lazy" className="aspect-[4/5] w-full rounded-[22px] object-cover" />}
                  <h3 className="mt-5 text-xl font-bold text-ink">{m.name}</h3>
                  <p className="text-sm font-medium text-grey-ink">{m.role}</p>
                  <p className="mt-3 text-grey-ink">{m.bio}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CTASection title="Let's Talk About Where Your Business Is Going." text="Tell us what you are building and we will show you how a strategy-led website can support it." button="LET'S TALK" />
    </>
  )
}
