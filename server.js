import { createServer } from 'node:http'
import { readFile } from 'node:fs/promises'
import { extname } from 'node:path'
import { booking } from './booking.js'

const submit = booking(process.env)
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.json': 'application/json',
  '.txt': 'text/plain; charset=utf-8',
}

createServer(async (req, res) => {
  res.setHeader(
    'Content-Security-Policy',
    "default-src 'self'; base-uri 'none'; frame-ancestors 'none'; form-action 'self'",
  )
  res.setHeader('X-Content-Type-Options', 'nosniff')
  const path = req.url.split('?')[0]
  if (path === '/api/booking') return submit(req, res)
  const file = path === '/' ? '/index.html' : path
  const type = types[extname(file)]
  if (
    type &&
    /^\/(?:assets\/|images\/|\.well-known\/)?[\w.-]+$/.test(file) &&
    ['GET', 'HEAD'].includes(req.method)
  ) {
    try {
      const contents = await readFile(new URL('./dist' + file, import.meta.url))
      res.setHeader('Content-Type', type)
      res.setHeader(
        'Cache-Control',
        file.startsWith('/assets/')
          ? 'public,max-age=31536000,immutable'
          : 'no-cache',
      )
      return res.end(contents)
    } catch {}
  }
  res.writeHead(404).end()
}).listen(Number(process.env.PORT || 3000))
