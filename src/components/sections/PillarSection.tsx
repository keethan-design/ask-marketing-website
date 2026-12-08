import { PILLARS } from '../../content/core'
import { Check } from '../ui/Icons'

export function PillarSection({
  title = 'Built for Visibility. Designed for Authority.',
  intro = 'Successful digital platforms require more than attractive design. We build websites around five fundamental pillars that help businesses establish a strong and sustainable digital presence.',
  eyebrow = 'Our approach',
  id = 'approach',
}: {
  title?: string
  intro?: string
  eyebrow?: string
  id?: string
}) {
  return (
    <section id={id} className="relative overflow-hidden bg-night py-24 text-white lg:py-36" aria-labelledby={`${id}-title`}>
      <div className="absolute -left-40 bottom-0 h-[560px] w-[560px] rounded-full bg-sky/[0.05] blur-[120px]" />
      <div className="container-x relative grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <p className="eyebrow mb-6 text-white/60" data-reveal>{eyebrow}</p>
            <h2 id={`${id}-title`} className="text-display font-bold leading-[1.02]" data-reveal>{title}</h2>
            <p className="mt-6 max-w-md text-lg leading-relaxed text-white/65" data-reveal>{intro}</p>
          </div>
        </div>
        <ol className="space-y-4 lg:col-span-7">
          {PILLARS.map((p, i) => (
            <li
              key={p.id}
              className="group rounded-[24px] border border-white/10 bg-white/[0.02] p-7 transition-colors duration-500 hover:border-sky/40 hover:bg-white/[0.04] sm:p-9"
              data-reveal
            >
              <div className="flex items-start gap-6">
                <span className="font-display text-sm font-bold text-sky" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="flex-1">
                  <h3 className="text-xl font-bold leading-snug sm:text-2xl">{p.title}</h3>
                  <p className="mt-3 text-white/60">{p.summary}</p>
                  <ul className="mt-6 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
                    {p.items.map((it) => (
                      <li key={it} className="flex items-start gap-2.5 text-[0.9375rem] text-white/80">
                        <Check className="mt-1 h-3.5 w-3.5 shrink-0 text-sky" />
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
