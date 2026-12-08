import { useEffect } from 'react'
import { useLocation } from 'react-router'
import { getPageMeta } from '../../config/routes'
import { buildHeadTags } from '../../lib/seo'

/**
 * Keeps <head> in sync during client-side navigation. The initial HTML for every
 * route is prerendered with the same tags (scripts/prerender.mjs), so crawlers
 * never depend on this effect.
 */
export function SEOHead() {
  const { pathname } = useLocation()
  useEffect(() => {
    const tags = buildHeadTags(getPageMeta(pathname))
    document.head.querySelectorAll('[data-seo]').forEach((el) => el.remove())
    for (const t of tags) {
      if (t.tag === 'title') {
        document.title = t.text ?? ''
        continue
      }
      const el = document.createElement(t.tag)
      for (const [k, v] of Object.entries(t.attrs)) el.setAttribute(k, v)
      el.setAttribute('data-seo', '')
      document.head.appendChild(el)
    }
  }, [pathname])
  return null
}
