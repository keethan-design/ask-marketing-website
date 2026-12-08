import { PageHero } from '../components/sections/PageHero'
import { ContactForm } from '../components/ContactForm'
import { ContactDetail } from '../components/ui/ContactDetail'
import { SchemaMarkup } from '../components/seo/SchemaMarkup'
import { graph, webPage, breadcrumbList, organization, ID } from '../lib/schema'
import { getPageMeta } from '../config/routes'
import { SITE } from '../config/site'

export default function Contact() {
  const meta = getPageMeta('/contact/')
  const c = SITE.contact
  return (
    <>
      <SchemaMarkup
        data={graph(
          webPage('/contact/', meta.title, meta.description, 'ContactPage', {
            about: { '@id': ID.org },
            breadcrumb: { '@id': ID.breadcrumb('/contact/') },
          }),
          organization(),
          breadcrumbList('/contact/', meta.breadcrumbs!),
        )}
      />
      <PageHero
        crumbs={meta.breadcrumbs}
        eyebrow="Contact us"
        title="Let's Build Something That Matters."
        intro="Whether you're launching a new business, modernizing your website or improving your AI search visibility, we'd love to hear about your goals."
      />
      <section className="on-light bg-white py-20 lg:py-28" aria-label="Contact form and details">
        <div className="container-x grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-7 lg:pr-6">
            <h2 className="text-2xl font-bold text-ink sm:text-3xl">Tell us about your project</h2>
            <p className="mt-3 mb-10 text-grey-ink">A few details help us prepare for a useful first conversation.</p>
            <ContactForm />
          </div>
          <aside className="lg:col-span-5" aria-labelledby="details-title">
            <div className="rounded-[28px] bg-night p-9 text-white sm:p-11 lg:sticky lg:top-28">
              <h2 id="details-title" className="font-display text-2xl font-bold">Contact details</h2>
              <dl className="mt-8 divide-y divide-white/10">
                {[c.email, c.phone, c.location, c.responseTime].map((f) => (
                  <div key={f.label} className="py-5">
                    <dt className="text-sm text-white/50">{f.label}</dt>
                    <dd className="mt-1.5 text-lg font-medium text-white">
                      <ContactDetail field={f} />
                    </dd>
                  </div>
                ))}
              </dl>
              <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.03] p-6">
                <h3 className="font-display font-bold text-white">What happens next?</h3>
                <ol className="mt-4 space-y-3 text-[0.9375rem] text-white/70">
                  <li className="flex gap-3"><span className="font-display font-bold text-sky">1</span>We review your inquiry and goals.</li>
                  <li className="flex gap-3"><span className="font-display font-bold text-sky">2</span>We arrange a discovery conversation.</li>
                  <li className="flex gap-3"><span className="font-display font-bold text-sky">3</span>You receive a clear, fixed-scope proposal.</li>
                </ol>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
