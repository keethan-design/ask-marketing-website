import { HeroSection } from '../components/sections/HeroSection'
import { IntroSection } from '../components/sections/IntroSection'
import { IndustrySection } from '../components/sections/IndustrySection'
import { PillarSection } from '../components/sections/PillarSection'
import { AISearchSection } from '../components/sections/AISearchSection'
import { SignatureServices } from '../components/sections/SignatureServices'
import { ProcessSection } from '../components/sections/ProcessSection'
import { CTASection } from '../components/sections/CTASection'
import { SchemaMarkup } from '../components/seo/SchemaMarkup'
import { graph, organization, website, webPage, ID } from '../lib/schema'
import { getPageMeta } from '../config/routes'

export default function Home() {
  const meta = getPageMeta('/')
  return (
    <>
      <SchemaMarkup
        data={graph(
          organization(),
          website(),
          webPage('/', meta.title, meta.description, 'WebPage', { about: { '@id': ID.org } }),
        )}
      />
      <HeroSection />
      <IntroSection />
      <IndustrySection />
      <PillarSection id="approach" />
      <AISearchSection ctaTo="/services/#approach" />
      <SignatureServices />
      <ProcessSection tone="paper" />
      <CTASection />
    </>
  )
}
