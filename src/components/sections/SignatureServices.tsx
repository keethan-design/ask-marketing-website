import { SIGNATURE_SERVICES } from '../../content/core'
import { ServiceGlyph } from '../art/ServiceGlyph'

export function SignatureServices({ headingLevel = 'h2' }: { headingLevel?: 'h2' | 'h3' }) {
  const H = headingLevel
  return (
    <section className="relative overflow-hidden bg-ink py-24 text-white lg:py-36" aria-labelledby="signature-title">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow mb-6 text-white/60" data-reveal>Signature services</p>
            <H id="signature-title" className="text-display font-bold leading-[1.02]" data-reveal>
              More Than a Website. A Digital Growth Platform.
            </H>
          </div>
          <p className="text-lg leading-relaxed text-white/60 lg:col-span-5" data-reveal>
            Five specialist capabilities that sit on top of every build, turning a well-designed website into a platform for authority and discovery.
          </p>
        </div>
        <ul className="mt-16 grid gap-px overflow-hidden rounded-[28px] border border-white/10 bg-white/10 md:grid-cols-2 lg:grid-cols-3">
          {SIGNATURE_SERVICES.map((s, i) => (
            <li
              key={s.id}
              id={s.id}
              className={`group flex flex-col bg-ink p-8 transition-colors duration-500 hover:bg-[#1B2A5E] sm:p-10 ${
                i === 0 ? 'bg-[radial-gradient(ellipse_at_100%_0%,rgba(124,196,250,0.12),transparent_60%)] md:col-span-2 md:grid md:grid-cols-2 md:gap-10' : ''
              }`}
              data-reveal
              style={{ ['--reveal-delay' as string]: `${i * 60}ms` }}
            >
              <div className="flex flex-col justify-between text-white/80 transition-colors group-hover:text-white">
                <ServiceGlyph id={s.id} />
                {i === 0 && (
                  <p className="mt-10 hidden max-w-xs font-display text-[1.75rem] font-bold leading-tight text-white md:block">
                    Architecture first. <span className="text-white/40">Everything else builds on it.</span>
                  </p>
                )}
              </div>
              <div className={i === 0 ? 'mt-10 md:mt-0' : 'mt-10'}>
                <h3 className="text-xl font-bold sm:text-2xl">{s.title}</h3>
                <p className="mt-4 leading-relaxed text-white/60">{s.description}</p>
                <ul className="mt-6 space-y-2 border-t border-white/10 pt-5">
                  {s.points.map((p) => (
                    <li key={p} className="flex items-center gap-3 text-sm text-white/75">
                      <span className="h-1 w-1 rounded-full bg-sky" aria-hidden="true" />
                      {p}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
