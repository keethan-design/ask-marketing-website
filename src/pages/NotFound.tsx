import { PageHero } from '../components/sections/PageHero'
import { ButtonLink } from '../components/ui/Button'

export default function NotFound() {
  return (
    <PageHero
      eyebrow="404"
      title="This page could not be found."
      intro="The link may be out of date, or the page may have moved. These pages are a good place to continue."
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:gap-4">
        <ButtonLink to="/">Back to Home</ButtonLink>
        <ButtonLink to="/services/" variant="outline-light">Explore Our Services</ButtonLink>
        <ButtonLink to="/contact/" variant="outline-light">Contact Us</ButtonLink>
      </div>
    </PageHero>
  )
}
