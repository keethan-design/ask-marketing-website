import { useState } from 'react'
import type { FAQ } from '../../content/industries'
import { Plus } from '../ui/Icons'

/**
 * Accessible FAQ accordion. Every answer is always rendered in the HTML (collapsed
 * only visually), so the content behind FAQPage schema is present on the page.
 */
export function FAQSection({ faqs, title = 'Frequently Asked Questions', intro }: { faqs: FAQ[]; title?: string; intro?: string }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <section className="on-light bg-white py-24 lg:py-32" aria-labelledby="faq-title">
      <div className="container-x grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="eyebrow mb-6 text-grey-ink" data-reveal>Related questions</p>
          <h2 id="faq-title" className="text-title font-bold leading-[1.05] text-ink" data-reveal>{title}</h2>
          {intro && <p className="mt-5 text-grey-ink" data-reveal>{intro}</p>}
        </div>
        <div className="divide-y divide-ink/10 border-y border-ink/10 lg:col-span-8">
          {faqs.map((f, i) => {
            const isOpen = open === i
            const id = `faq-${i}`
            return (
              <div key={f.q}>
                <h3 className="font-sans text-base tracking-normal">
                  <button
                    type="button"
                    id={`${id}-q`}
                    aria-expanded={isOpen}
                    aria-controls={`${id}-a`}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-start justify-between gap-6 py-6 text-left font-display text-lg font-semibold text-ink transition-colors hover:text-night sm:text-xl"
                  >
                    {f.q}
                    <span className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300 ${isOpen ? 'rotate-45 border-ink bg-ink text-sky' : 'border-ink/20'}`}>
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`${id}-a`}
                  role="region"
                  aria-labelledby={`${id}-q`}
                  aria-hidden={!isOpen}
                  className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl pb-7 pr-12 leading-relaxed text-grey-ink">{f.a}</p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
