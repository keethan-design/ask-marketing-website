import { PageHero } from '../components/sections/PageHero'
import { IndustrySection } from '../components/sections/IndustrySection'
import { PillarSection } from '../components/sections/PillarSection'
import { SignatureServices } from '../components/sections/SignatureServices'
import { MonitoringSection } from '../components/sections/MonitoringSection'
import { ProcessSection } from '../components/sections/ProcessSection'
import { CTASection } from '../components/sections/CTASection'
import { ButtonLink } from '../components/ui/Button'
import { SchemaMarkup } from '../components/seo/SchemaMarkup'
import { graph, webPage, breadcrumbList, service, organization, ID } from '../lib/schema'
import { getPageMeta } from '../config/routes'
import { INDUSTRIES } from '../content/industries'

export default function Services() {
  const meta = getPageMeta('/services/')
  return (
    <>
      <SchemaMarkup
        data={graph(
          webPage('/services/', meta.title, meta.description, 'CollectionPage', {
            breadcrumb: { '@id': ID.breadcrumb('/services/') },
            mainEntity: {
              '@type': 'ItemList',
              itemListElement: INDUSTRIES.map((i, n) => ({ '@type': 'ListItem', position: n + 1, item: { '@id': ID.service(i.path) } })),
            },
          }),
          ...INDUSTRIES.map((i) => service(i.path, `${i.name} Websites`, i.cardDescription, i.serviceType, i.services)),
          organization(),
          breadcrumbList('/services/', meta.breadcrumbs!),
        )}
      />
      <PageHero
        crumbs={meta.breadcrumbs}
        eyebrow="Services"
        title="Digital Solutions Designed to Build Authority."
        intro="Every industry has different challenges, customers and search behaviours. We develop industry-specific digital platforms that combine strategic design, modern development and AI search optimization."
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
          <ButtonLink to="/contact/" size="lg">Let&apos;s Talk</ButtonLink>
          <ButtonLink to="#approach" size="lg" variant="outline-light">Our Methodology</ButtonLink>
        </div>
      </PageHero>
      <IndustrySection
        eyebrow="Industries"
        title="Choose your industry."
        intro="Each industry page explains who the service is for, the problems it solves, what is included and the questions clients ask most."
      />
      <PillarSection
        id="approach"
        eyebrow="The ASK Marketing methodology"
        title="Five pillars behind every website we build."
        intro="Our methodology is the same whether we are building for a brokerage, a law firm or a growing local business. Every project is planned, designed and engineered around five pillars that together build lasting authority."
      />
      <SignatureServices />
      <MonitoringSection />
      <ProcessSection />
      <CTASection
        title="Let's Find the Right Approach for Your Business."
        text="Tell us about your goals and we will recommend a scope that fits your industry, timeline and budget."
        button="LET'S TALK"
      />
    </>
  )
}
