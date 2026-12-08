import { INDUSTRIES } from '../../content/industries'
import { SectionHeading } from '../ui/SectionHeading'
import { ServiceCard } from './ServiceCard'

export function IndustrySection({
  title = 'Digital Solutions Built Around Your Industry.',
  intro,
  eyebrow = 'Industry expertise',
}: {
  title?: string
  intro?: string
  eyebrow?: string
}) {
  return (
    <section className="on-light bg-white py-24 lg:py-36" aria-label="Industry expertise">
      <div className="container-x">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading eyebrow={eyebrow} title={title} intro={intro} />
        </div>
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:gap-8">
          {INDUSTRIES.map((i, idx) => (
            <ServiceCard key={i.slug} industry={i} index={idx} />
          ))}
        </div>
      </div>
    </section>
  )
}
