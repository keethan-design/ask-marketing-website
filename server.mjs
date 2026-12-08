/**
 * Minimal zero-dependency static server for container hosts (Firebase App Hosting,
 * Cloud Run, Render, Railway…). Serves the prerendered `dist/` folder on $PORT.
 * Classic static hosts (Firebase Hosting, Netlify, Vercel) do not need this.
 */
import http from 'node:http'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), 'dist')
const port = Number(process.env.PORT) || 8080
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.json': 'application/json', '.webmanifest': 'application/manifest+json', '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2',
}

function send(res, file, status = 200) {
  const ext = path.extname(file)
  const headers = { 'Content-Type': TYPES[ext] || 'application/octet-stream', 'X-Content-Type-Options': 'nosniff' }
  headers['Cache-Control'] = file.includes(`${path.sep}assets${path.sep}`) ? 'public, max-age=31536000, immutable'
    : ext === '.html' ? 'public, max-age=0, must-revalidate' : 'public, max-age=86400'
  res.writeHead(status, headers)
  fs.createReadStream(file).pipe(res)
}

http.createServer((req, res) => {
  let pathname
  try { pathname = decodeURIComponent(new URL(req.url, 'http://x').pathname) } catch { res.writeHead(400).end(); return }
  const file = path.normalize(path.join(root, pathname))
  if (!file.startsWith(root)) { res.writeHead(403).end(); return }
  try {
    const stat = fs.statSync(file)
    if (stat.isDirectory()) {
      if (!pathname.endsWith('/')) { res.writeHead(301, { Location: pathname + '/' }).end(); return }
      const index = path.join(file, 'index.html')
      if (fs.existsSync(index)) return send(res, index)
    } else return send(res, file)
  } catch { /* fall through to 404 */ }
  // /about → /about/ when that folder exists
  if (!path.extname(pathname) && fs.existsSync(path.join(file, 'index.html'))) {
    res.writeHead(301, { Location: pathname + '/' }).end(); return
  }
  send(res, path.join(root, '404.html'), 404)
}).listen(port, '0.0.0.0', () => console.log(`Serving dist/ on port ${port}`))
