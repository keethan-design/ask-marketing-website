import { Link } from 'react-router'
import { PageHero } from '../components/sections/PageHero'
import { SchemaMarkup } from '../components/seo/SchemaMarkup'
import { graph, webPage, breadcrumbList, ID } from '../lib/schema'
import { getPageMeta } from '../config/routes'
import { SITE } from '../config/site'

/*
 * TEMPLATE LEGAL TEXT — have both documents reviewed by qualified legal counsel
 * for your jurisdiction (e.g. PIPEDA, provincial/state law, GDPR, CCPA) before
 * launch. Bracketed items are placeholders.
 */
const EFFECTIVE = '[Effective date]'

export function PrivacyPolicy() {
  const meta = getPageMeta('/privacy-policy/')
  return (
    <Legal meta={meta} title="Privacy Policy">
      <p>
        This Privacy Policy explains how {SITE.name} (“we”, “us”) collects, uses and protects personal information submitted through this website. Effective: {EFFECTIVE}.
      </p>
      <h2>What information do we collect?</h2>
      <p>When you submit our contact form we collect the information you provide: your name, business name, email address, phone number, industry, the services you are interested in, an optional budget range and your project details.</p>
      <p>Like most websites, our hosting provider may automatically log technical information such as IP address, browser type and pages visited, for security and performance purposes. [Describe any analytics tools in use, or state that none are used.]</p>
      <h2>How do we use your information?</h2>
      <ul>
        <li>To respond to your inquiry and discuss your project.</li>
        <li>To prepare proposals and provide services you request.</li>
        <li>To maintain the security and performance of this website.</li>
      </ul>
      <p>We do not sell your personal information. We do not use contact form submissions for unrelated marketing without your consent.</p>
      <h2>Who do we share it with?</h2>
      <p>We use service providers to operate this website and receive form submissions, such as our hosting and form-processing providers. They process data on our behalf and only as needed to provide their services. [List providers, e.g. hosting provider and form service.]</p>
      <h2>How long do we keep it?</h2>
      <p>We retain inquiry information only as long as needed to respond and for reasonable business record-keeping. [State retention period.]</p>
      <h2>What are your rights?</h2>
      <p>Depending on where you live, you may have the right to access, correct or delete your personal information, or to withdraw consent. To make a request, contact us at {SITE.contact.email.value}.</p>
      <h2>Changes to this policy</h2>
      <p>We may update this policy from time to time. The effective date above shows when it was last revised.</p>
      <h2>Contact</h2>
      <p>Questions about this policy can be sent to {SITE.contact.email.value} or through our <Link to="/contact/">contact page</Link>.</p>
    </Legal>
  )
}

export function Terms() {
  const meta = getPageMeta('/terms/')
  return (
    <Legal meta={meta} title="Terms and Conditions">
      <p>These terms govern your use of the {SITE.name} website. By using the website you agree to them. Effective: {EFFECTIVE}.</p>
      <h2>Use of this website</h2>
      <p>You may browse and share this website for lawful, personal and business purposes. You must not attempt to disrupt the website, access it by automated means that impose an unreasonable load, or use it in a way that breaches any applicable law.</p>
      <h2>Information on this website</h2>
      <p>Content on this website, including our Insights articles, is provided for general information only. It is not legal, financial or professional advice, and you should seek advice specific to your circumstances. While we aim to keep information accurate and current, we make no guarantee that it is complete or up to date.</p>
      <h2>No guaranteed results</h2>
      <p>Search engines and AI platforms are operated by third parties and change frequently. We do not guarantee any specific ranking, placement, citation or mention on any search engine or AI platform.</p>
      <h2>Intellectual property</h2>
      <p>The {SITE.name} name, logo, website design and content are owned by or licensed to {SITE.legalName}. Third-party names and trademarks mentioned on this website belong to their respective owners and do not imply any affiliation or endorsement.</p>
      <h2>Links to other websites</h2>
      <p>We are not responsible for the content or practices of third-party websites linked from this website.</p>
      <h2>Limitation of liability</h2>
      <p>To the extent permitted by law, {SITE.legalName} is not liable for any loss arising from your use of, or reliance on, this website. [Have counsel confirm wording for your jurisdiction.]</p>
      <h2>Client engagements</h2>
      <p>Website projects and services are governed by a separate written agreement between {SITE.legalName} and each client.</p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of [jurisdiction].</p>
      <h2>Contact</h2>
      <p>Questions about these terms can be sent to {SITE.contact.email.value} or through our <Link to="/contact/">contact page</Link>.</p>
    </Legal>
  )
}

function Legal({ meta, title, children }: { meta: ReturnType<typeof getPageMeta>; title: string; children: React.ReactNode }) {
  return (
    <>
      <SchemaMarkup
        data={graph(
          webPage(meta.path, title, meta.description, 'WebPage', { breadcrumb: { '@id': ID.breadcrumb(meta.path) } }),
          breadcrumbList(meta.path, meta.breadcrumbs!),
        )}
      />
      <PageHero crumbs={meta.breadcrumbs} title={title} intro={meta.description} />
      <section className="on-light bg-white py-20 lg:py-28">
        <div className="container-x">
          <div className="prose-ask mx-auto max-w-3xl">{children}</div>
        </div>
      </section>
    </>
  )
}
