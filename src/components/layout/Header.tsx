import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'
import { Logo } from '../ui/Logo'
import { ArrowRight, ArrowUpRight, ChevronDown, MenuIcon } from '../ui/Icons'
import { INDUSTRIES } from '../../content/industries'
import { DROPDOWN_BLURBS } from './navigation'
import { MobileNavigation } from './MobileNavigation'
import { IndustryGlyph } from '../art/IndustryGlyph'

const linkBase =
  'relative inline-flex h-10 items-center px-1 text-[0.9375rem] font-medium text-white/75 transition-colors hover:text-white'
const activeLine =
  'after:absolute after:inset-x-1 after:-bottom-0.5 after:h-px after:origin-left after:bg-sky after:transition-transform'

export function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { pathname } = useLocation()
  const ddRef = useRef<HTMLLIElement>(null)
  const closeTimer = useRef<number | undefined>(undefined)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
    setMobileOpen(false)
  }, [pathname])

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenuOpen(false)
    const onClick = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) setMenuOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [menuOpen])

  const open = () => {
    window.clearTimeout(closeTimer.current)
    setMenuOpen(true)
  }
  const scheduleClose = () => {
    closeTimer.current = window.setTimeout(() => setMenuOpen(false), 160)
  }
  const servicesActive = pathname.startsWith('/services')

  return (
    <>
      <a
        href="#main"
        className="fixed left-4 top-3 z-[100] -translate-y-24 rounded-full bg-sky px-5 py-3 text-sm font-semibold text-ink focus:translate-y-0"
      >
        Skip to content
      </a>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled || menuOpen
            ? 'border-b border-white/[0.07] bg-night/85 backdrop-blur-xl backdrop-saturate-150'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className={`container-x flex items-center justify-between transition-all duration-500 ${scrolled ? 'h-[72px]' : 'h-[88px]'}`}>
          <Link to="/" className="shrink-0 rounded-md" aria-label="ASK Marketing home">
            <Logo className={`w-auto transition-all duration-500 ${scrolled ? 'h-11' : 'h-14'}`} />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-9">
              <li>
                <NavLink to="/" end className={({ isActive }) => `${linkBase} ${activeLine} ${isActive ? 'text-white after:scale-x-100' : 'after:scale-x-0'}`}>
                  Home
                </NavLink>
              </li>
              <li className="relative" ref={ddRef} onMouseEnter={open} onMouseLeave={scheduleClose}>
                <div className="flex items-center">
                  <NavLink
                    to="/services/"
                    className={`${linkBase} ${activeLine} ${servicesActive ? 'text-white after:scale-x-100' : 'after:scale-x-0'}`}
                  >
                    Services
                  </NavLink>
                  <button
                    type="button"
                    className="ml-0.5 inline-flex h-10 w-7 items-center justify-center rounded-md text-white/70 hover:text-white"
                    aria-expanded={menuOpen}
                    aria-controls="services-menu"
                    aria-label="Show industry services"
                    onClick={() => setMenuOpen((v) => !v)}
                  >
                    <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${menuOpen ? 'rotate-180' : ''}`} />
                  </button>
                </div>
                <div
                  id="services-menu"
                  className={`absolute left-1/2 top-full w-[720px] -translate-x-1/2 pt-5 transition-all duration-300 ${
                    menuOpen ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0'
                  }`}
                >
                  <div className="grid grid-cols-[1fr_220px] overflow-hidden rounded-2xl border border-white/10 bg-[#111B3E] shadow-[0_40px_80px_-20px_rgba(5,10,30,0.7)]">
                    <ul className="grid grid-cols-2 gap-1 p-3">
                      {INDUSTRIES.map((i) => (
                        <li key={i.slug}>
                          <Link
                            to={i.path}
                            className="group flex gap-4 rounded-xl p-4 transition-colors hover:bg-white/[0.05] focus-visible:bg-white/[0.05]"
                          >
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-sky">
                              <IndustryGlyph slug={i.slug} />
                            </span>
                            <span>
                              <span className="flex items-center gap-1.5 font-display text-[0.9375rem] font-semibold text-white">
                                {i.name}
                                <ArrowUpRight className="h-3.5 w-3.5 opacity-0 transition-opacity group-hover:opacity-100" />
                              </span>
                              <span className="mt-1 block text-[0.8125rem] leading-snug text-white/55">{DROPDOWN_BLURBS[i.path]}</span>
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-col justify-between border-l border-white/10 bg-gradient-to-b from-sky/[0.09] to-transparent p-6">
                      <p className="font-display text-[0.95rem] font-semibold leading-snug text-white">
                        Industry-specific platforms, built for search and AI discovery.
                      </p>
                      <Link to="/services/" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-sky hover:gap-3 transition-all">
                        All services <ArrowRight className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                </div>
              </li>
              <li>
                <NavLink to="/about/" className={({ isActive }) => `${linkBase} ${activeLine} ${isActive ? 'text-white after:scale-x-100' : 'after:scale-x-0'}`}>
                  About Us
                </NavLink>
              </li>
              <li>
                <NavLink to="/contact/" className={({ isActive }) => `${linkBase} ${activeLine} ${isActive ? 'text-white after:scale-x-100' : 'after:scale-x-0'}`}>
                  Contact
                </NavLink>
              </li>
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link
              to="/contact/"
              className="group hidden h-11 items-center gap-2.5 rounded-full bg-sky px-6 text-[0.8125rem] font-bold tracking-[0.08em] text-ink transition-all hover:bg-[#A6D8FC] hover:shadow-[0_10px_40px_-10px_rgba(124,196,250,0.6)] sm:inline-flex"
            >
              LET&apos;S TALK
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
            <button
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-white/40 lg:hidden"
              aria-label="Open menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen(true)}
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>
      <MobileNavigation open={mobileOpen} onClose={() => setMobileOpen(false)} />
    </>
  )
}
