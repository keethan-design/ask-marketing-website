import { VISIBILITY_FACTORS } from '../../content/core'
import { AIVisual } from '../art/AIVisual'
import { ButtonLink } from '../ui/Button'

export function AISearchSection({ ctaTo = '/services/#approach' }: { ctaTo?: string }) {
  return (
    <section className="on-light relative overflow-hidden bg-paper py-24 lg:py-36" aria-labelledby="ai-title">
      <div className="container-x grid items-center gap-16 lg:grid-cols-2">
        <div className="order-2 lg:order-1" data-reveal>
          <AIVisual />
          <p className="mx-auto mt-4 max-w-md text-center text-xs leading-relaxed text-grey-ink">
            Platform names are trademarks of their respective owners and are shown for illustration only. ASK Marketing is not affiliated with, endorsed by or partnered with any of these platforms.
          </p>
        </div>
        <div className="order-1 lg:order-2">
          <p className="eyebrow mb-6 text-grey-ink" data-reveal>AI search visibility</p>
          <h2 id="ai-title" className="text-display font-bold leading-[1.02] text-ink" data-reveal>
            Be Present Where Your Customers Are Asking Questions.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-grey-ink" data-reveal>
            Search is evolving beyond traditional search results. We build websites with the content, structure and technical foundations needed to improve discoverability across AI-powered platforms.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-grey-ink" data-reveal>
            There is no single setting that makes a business visible to AI assistants. Visibility comes from a combination of signals, and we build every one of them into the website:
          </p>
          <dl className="mt-8 divide-y divide-ink/10 border-y border-ink/10" data-reveal>
            {VISIBILITY_FACTORS.map((f) => (
              <div key={f.title} className="grid gap-1 py-4 sm:grid-cols-[180px_1fr] sm:gap-6">
                <dt className="font-display font-bold text-ink">{f.title}</dt>
                <dd className="text-grey-ink">{f.text}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-10" data-reveal>
            <ButtonLink to={ctaTo} variant="dark">Discover Our Approach</ButtonLink>
          </div>
        </div>
      </div>
    </section>
  )
}
