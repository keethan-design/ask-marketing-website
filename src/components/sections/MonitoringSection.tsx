import { MONITORING_CONCEPTS } from '../../content/core'

export function MonitoringSection() {
  return (
    <section id="monitoring" className="on-light bg-paper py-24 lg:py-32" aria-labelledby="monitoring-title">
      <div className="container-x grid gap-14 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="eyebrow mb-6 text-grey-ink" data-reveal>AI search monitoring</p>
          <h2 id="monitoring-title" className="text-title font-bold leading-[1.05] text-ink" data-reveal>
            How do you know if AI assistants mention your business?
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-grey-ink" data-reveal>
            You test, consistently. Our monitoring service runs a defined set of real customer questions across ChatGPT, Gemini, Perplexity and Google AI Overviews on a regular schedule, records how your brand and competitors appear, and turns the findings into content priorities.
          </p>
          <p className="mt-5 text-sm leading-relaxed text-grey-ink" data-reveal>
            AI answers vary by wording, location and time, so we report trends and patterns rather than fixed “rankings”, and we never present a single answer as a guarantee.
          </p>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
          {MONITORING_CONCEPTS.map((c, i) => (
            <li key={c.title} className="rounded-[22px] border border-ink/10 bg-white p-7" data-reveal style={{ ['--reveal-delay' as string]: `${i * 50}ms` }}>
              <span className="mb-5 block h-1.5 w-8 rounded-full bg-sky" aria-hidden="true" />
              <h3 className="text-lg font-bold text-ink">{c.title}</h3>
              <p className="mt-2 text-[0.9375rem] leading-relaxed text-grey-ink">{c.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
