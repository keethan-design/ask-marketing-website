/**
 * Static prerendering + SEO file generation.
 *
 * After `vite build` (client) and `vite build --ssr` (server bundle), this script:
 *   1. Renders every route in PAGES to dist/<route>/index.html with its own
 *      <title>, meta description, canonical, Open Graph, Twitter tags and JSON-LD.
 *   2. Writes dist/404.html (noindex).
 *   3. Generates dist/sitemap.xml, dist/robots.txt and dist/llms.txt from the
 *      same config, so they can never drift from the site.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const dist = path.join(root, 'dist')
const ssr = await import(pathToFileURL(path.join(root, 'dist-ssr', 'entry-server.js')).href)

// Preload the two latin font files used above the fold (prevents late font swap / CLS).
const fontPreloads = fs
  .readdirSync(path.join(dist, 'assets'))
  .filter((f) => /^(manrope|inter)-latin-wght-normal-.*\.woff2$/.test(f))
  .map((f) => `<link rel="preload" href="/assets/${f}" as="font" type="font/woff2" crossorigin>`)
  .join('\n    ')
const template = fs
  .readFileSync(path.join(dist, 'index.html'), 'utf8')
  .replace('<!--app-head-->', `${fontPreloads}\n    <!--app-head-->`)
const today = new Date().toISOString().slice(0, 10)

const page = (url, meta) =>
  template.replace('<!--app-head-->', ssr.head(url, meta)).replace('<!--app-html-->', ssr.render(url))

for (const p of ssr.PAGES) {
  const outDir = path.join(dist, p.path)
  fs.mkdirSync(outDir, { recursive: true })
  fs.writeFileSync(path.join(outDir, 'index.html'), page(p.path))
  console.log('  ✓', p.path)
}
fs.writeFileSync(path.join(dist, '404.html'), page('/404/', ssr.NOT_FOUND))
fs.writeFileSync(path.join(dist, 'sitemap.xml'), ssr.sitemapXml(today))
fs.writeFileSync(path.join(dist, 'robots.txt'), ssr.robotsTxt())
fs.writeFileSync(path.join(dist, 'llms.txt'), ssr.llmsTxt())
fs.rmSync(path.join(root, 'dist-ssr'), { recursive: true, force: true })
console.log(`\nPrerendered ${ssr.PAGES.length} pages + 404, sitemap.xml, robots.txt, llms.txt`)
