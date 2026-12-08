import { StrictMode, useEffect } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { BrowserRouter, MemoryRouter, useLocation, useNavigate } from 'react-router'
import { AppRoutes } from './App'
import { PAGES } from './config/routes'
import './styles/main.css'

const root = document.getElementById('root')!

/**
 * PREVIEW MODE ONLY (`npm run build:preview`): the click-through preview is served
 * from a single file inside a sandboxed frame, so routes are kept in memory and
 * mirrored to a plain #hash (e.g. #services-real-estate). Production uses real URLs.
 */
const toHash = (path: string) => '#' + (path.replace(/^\/|\/$/g, '').replace(/\//g, '--') || 'home')
const KNOWN = new Set(PAGES.map((p) => p.path))
const fromHash = (hash: string) => {
  const h = hash.replace(/^#/, '')
  if (!h || h === 'home') return '/'
  const path = '/' + h.split('--').join('/') + '/'
  return KNOWN.has(path) ? path : null // anything else is an in-page anchor
}
function HashMirror() {
  const loc = useLocation()
  const navigate = useNavigate()
  useEffect(() => {
    const target = toHash(loc.pathname)
    if (window.location.hash !== target && !loc.hash) history.replaceState(null, '', target)
  }, [loc.pathname, loc.hash])
  useEffect(() => {
    const onHash = () => {
      const p = fromHash(window.location.hash)
      if (p && p !== loc.pathname) navigate(p)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [loc.pathname, navigate])
  return null
}

if (import.meta.env.MODE === 'preview') {
  const start = fromHash(window.location.hash) ?? '/'
  createRoot(root).render(
    <StrictMode>
      <MemoryRouter initialEntries={[start]}>
        <HashMirror />
        <AppRoutes />
      </MemoryRouter>
    </StrictMode>,
  )
} else {
  const app = (
    <StrictMode>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </StrictMode>
  )
  if (root.firstElementChild) hydrateRoot(root, app)
  else createRoot(root).render(app)
}
