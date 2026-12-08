import { Link } from 'react-router'
import { SITE } from '../../config/site'
import { INDUSTRIES } from '../../content/industries'
import { Logo } from '../ui/Logo'
import { ArrowUpRight } from '../ui/Icons'
import { ContactDetail } from '../ui/ContactDetail'

const cols = [
  { title: 'Services', links: [{ label: 'All Services', to: '/services/' }, ...INDUSTRIES.map((i) => ({ label: i.name, to: i.path }))] },
  {
    title: 'Company',
    links: [
      { label: 'Home', to: '/' },
      { label: 'About Us', to: '/about/' },
      { label: 'Contact Us', to: '/contact/' },
      { label: 'Insights', to: '/insights/' },
    ],
  },
]

export function Footer() {
  const { email, phone, location } = SITE.contact
  return (
    <footer className="relative overflow-hidden bg-night text-white">
      <div className="container-x relative pt-20 pb-10 lg:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Link to="/" aria-label="ASK Marketing home" className="inline-block">
              <Logo className="h-14 w-auto" />
            </Link>
            <p className="mt-8 max-w-md font-display text-2xl font-semibold leading-snug tracking-tight text-white sm:text-[1.75rem]">
              {SITE.tagline}
            </p>
            <p className="mt-5 max-w-md text-[0.9375rem] leading-relaxed text-white/55">{SITE.valueProposition}</p>
          </div>
          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            {cols.map((c) => (
              <div key={c.title}>
                <h2 className="font-sans text-[0.8125rem] font-medium tracking-normal text-white/60">{c.title}</h2>
                <ul className="mt-5 space-y-3">
                  {c.links.map((l) => (
                    <li key={l.to}>
                      <Link to={l.to} className="text-[0.9375rem] text-white/80 transition-colors hover:text-sky">
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="col-span-2 sm:col-span-1">
              <h2 className="font-sans text-[0.8125rem] font-medium tracking-normal text-white/60">Get in touch</h2>
              <ul className="mt-5 space-y-3 text-[0.9375rem] text-white/80">
                <li><ContactDetail field={email} /></li>
                <li><ContactDetail field={phone} /></li>
                <li><ContactDetail field={location} /></li>
              </ul>
              {SITE.sameAs.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-4">
                  {SITE.sameAs.map((s) => (
                    <li key={s.url}>
                      <a href={s.url} rel="me noopener" target="_blank" className="inline-flex items-center gap-1 text-sm text-white/70 hover:text-sky">
                        {s.label} <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </nav>
        </div>

        <svg aria-hidden="true" viewBox="0 0 1000 150" className="pointer-events-none mt-20 w-full select-none">
          <text x="0" y="128" textLength="1000" lengthAdjust="spacingAndGlyphs" fill="#ffffff" fillOpacity="0.04" fontFamily="Manrope Variable, Manrope, sans-serif" fontWeight="800" fontSize="168" letterSpacing="-6">
            ask marketing
          </text>
        </svg>

        <div className="mt-8 flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {SITE.year} {SITE.name}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link to="/privacy-policy/" className="hover:text-white">Privacy Policy</Link></li>
            <li><Link to="/terms/" className="hover:text-white">Terms and Conditions</Link></li>
            <li><a href={`${import.meta.env.BASE_URL}sitemap.xml`} className="hover:text-white">Sitemap</a></li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
