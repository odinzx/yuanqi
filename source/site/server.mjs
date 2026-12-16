// Loopback only, with a /yuanqi/ base path and byte ranges for the two MP4s.
import { createServer } from 'node:http'
import { readFileSync, createReadStream, statSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
const mime = {
  css: 'text/css',
  js: 'text/javascript',
  html: 'text/html',
  json: 'application/json',
  svg: 'image/svg+xml',
  png: 'image/png',
  jpg: 'image/jpeg',
  webp: 'image/webp',
  mp4: 'video/mp4',
  pdf: 'application/pdf',
  usdz: 'model/vnd.usdz+zip',
  woff2: 'font/woff2',
  wasm: 'application/wasm',
  md: 'text/markdown',
  txt: 'text/plain'
}
export async function serve(port = 0) {
  const folder = resolve(process.env.SITE_DIR || 'tmp/site')
  const names = new Set(
    readFileSync(join(folder, 'SHA256SUMS'), 'utf8')
      .trimEnd()
      .split('\n')
      .map((s) => s.slice(66))
  )
  names.add('SHA256SUMS')
  const server = createServer((req, res) => {
    const path = new URL(req.url, 'http://localhost/').pathname
    const name = path.slice('/yuanqi/'.length) || 'index.html'
    if (
      !['GET', 'HEAD'].includes(req.method) ||
      !path.startsWith('/yuanqi/') ||
      !names.has(name) ||
      name.includes('..')
    ) {
      res.writeHead(404).end()
      return
    }
    const file = join(folder, name),
      length = statSync(file).size
    const span = req.headers.range?.match(/^bytes=(\d+)-(\d*)$/)
    const start = span ? Number(span[1]) : 0,
      end = Math.min(span?.[2] ? Number(span[2]) : Infinity, length - 1)
    if (span && end < start) return res.writeHead(416, { 'Content-Range': 'bytes */' + length }).end()
    res.writeHead(span ? 206 : 200, {
      'Content-Length': end + 1 - start,
      'Content-Type': mime[name.split('.').pop()] || 'application/octet-stream',
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=60',
      ...(span ? { 'Content-Range': 'bytes ' + start + '-' + end + '/' + length } : {})
    })
    if (req.method === 'HEAD' || !length) return res.end()
    const stream = createReadStream(file, { start, end })
    stream.on('error', () => res.destroy())
    res.on('close', () => stream.destroy())
    stream.pipe(res)
  })
  await new Promise((done, reject) => server.once('error', reject).listen(port, '127.0.0.1', done))
  return {
    base: 'http://127.0.0.1:' + server.address().port + '/yuanqi/',
    close: () => {
      server.close()
      server.closeAllConnections()
    }
  }
}
if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const app = await serve(Number(process.env.PORT || 4147))
  console.log(app.base)
  process.once('SIGINT', () => app.close())
}
