import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router'
import { INDUSTRIES } from '../../content/industries'
import { SITE } from '../../config/site'
import { Logo } from '../ui/Logo'
import { ArrowRight, ChevronDown, CloseIcon } from '../ui/Icons'

export function MobileNavigation({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [servicesOpen, setServicesOpen] = useState(false)
  const panelRef = useRef<HTMLDivElement>(null)
  const { pathname } = useLocation()

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const panel = panelRef.current
    panel?.querySelector<HTMLElement>('button, a')?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panel) {
        const items = Array.from(panel.querySelectorAll<HTMLElement>('a, button')).filter((el) => el.offsetParent !== null)
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      document.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  const item = (to: string, label: string, i: number) => (
    <li
      className={`border-b border-white/10 transition-all duration-500 ${open ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'}`}
      style={{ transitionDelay: open ? `${120 + i * 50}ms` : '0ms' }}
    >
      <Link
        to={to}
        aria-current={pathname === to ? 'page' : undefined}
        className="flex items-center justify-between py-5 font-display text-[1.75rem] font-semibold tracking-tight text-white"
      >
        {label}
        <ArrowRight className="h-5 w-5 text-white/40" />
      </Link>
    </li>
  )

  return (
    <div className={`fixed inset-0 z-[60] lg:hidden ${open ? 'visible' : 'invisible delay-500'}`} inert={!open}>
      <div
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-500 ${open ? 'opacity-100' : 'opacity-0'}`}
        onClick={onClose}
      />
      <div
        id="mobile-menu"
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        className={`absolute inset-y-0 right-0 flex w-full max-w-[460px] flex-col overflow-y-auto bg-night grid-lines transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          open ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex h-[88px] shrink-0 items-center justify-between px-6">
          <Link to="/" aria-label="ASK Marketing home">
            <Logo className="h-11 w-auto" />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white"
            aria-label="Close menu"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 px-6 pt-4">
          <ul>
            {item('/', 'Home', 0)}
            <li
              className={`border-b border-white/10 transition-all duration-500 ${open ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'}`}
              style={{ transitionDelay: open ? '170ms' : '0ms' }}
            >
              <div className="flex items-center justify-between">
                <Link to="/services/" className="py-5 font-display text-[1.75rem] font-semibold tracking-tight text-white">
                  Services
                </Link>
                <button
                  type="button"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white"
                  aria-expanded={servicesOpen}
                  aria-controls="mobile-services"
                  aria-label="Show industry services"
                  onClick={() => setServicesOpen((v) => !v)}
                >
                  <ChevronDown className={`h-5 w-5 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                </button>
              </div>
              <ul id="mobile-services" hidden={!servicesOpen} className="pb-5">
                {INDUSTRIES.map((i) => (
                  <li key={i.slug}>
                    <Link to={i.path} className="flex items-center gap-3 py-2.5 text-lg text-white/75 hover:text-white">
                      <span className="h-1.5 w-1.5 rounded-full bg-sky" aria-hidden="true" />
                      {i.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            {item('/about/', 'About Us', 2)}
            {item('/contact/', 'Contact', 3)}
            {item('/insights/', 'Insights', 4)}
          </ul>
        </nav>
        <div className="shrink-0 space-y-5 px-6 pb-10 pt-8">
          <Link
            to="/contact/"
            className="flex h-14 w-full items-center justify-center gap-3 rounded-full bg-sky text-sm font-bold tracking-[0.08em] text-ink"
          >
            LET&apos;S TALK <ArrowRight className="h-4 w-4" />
          </Link>
          <p className="text-center text-sm text-white/60">{SITE.tagline}</p>
        </div>
      </div>
    </div>
  )
}
