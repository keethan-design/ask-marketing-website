import { PROCESS } from '../../content/core'

export function ProcessSection({
  title = 'A Smarter Approach to Building Your Digital Presence.',
  eyebrow = 'Process',
  tone = 'light',
}: {
  title?: string
  eyebrow?: string
  tone?: 'light' | 'paper'
}) {
  return (
    <section className={`on-light ${tone === 'paper' ? 'bg-paper' : 'bg-white'} py-24 lg:py-36`} aria-labelledby="process-title">
      <div className="container-x">
        <div className="max-w-3xl">
          <p className="eyebrow mb-6 text-grey-ink" data-reveal>{eyebrow}</p>
          <h2 id="process-title" className="text-display font-bold leading-[1.02] text-ink" data-reveal>{title}</h2>
        </div>
        <ol className="relative mt-16 grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          <div className="absolute left-0 right-0 top-[27px] hidden h-px bg-ink/15 lg:block" aria-hidden="true" />
          {PROCESS.map((s, i) => (
            <li key={s.id} className="relative" data-reveal style={{ ['--reveal-delay' as string]: `${i * 90}ms` }}>
              <div className="flex items-center gap-4">
                <span className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-ink/15 bg-white font-display text-lg font-bold text-ink">
                  {i + 1}
                  {i === 0 && <span className="absolute -right-0.5 -top-0.5 h-3 w-3 rounded-full bg-sky ring-4 ring-white" aria-hidden="true" />}
                </span>
              </div>
              <h3 className="mt-8 text-2xl font-bold text-ink">{s.title}</h3>
              <p className="mt-3 leading-relaxed text-grey-ink">{s.description}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
