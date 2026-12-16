import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
const output = join(process.env.DIST_DIR || 'dist', '缘起经济学.html')
const html = readFileSync(output, 'utf-8')
assert.ok(html.startsWith('<!doctype html>'))
assert.ok(html.trim().endsWith('</html>'))
const pages = Array.from(
  html.matchAll(/<script type="application\/octet-stream" id="p(\d+)">([A-Za-z0-9+/=]+)<\/script>/g)
)
assert.equal(pages.length, 123)
for (const [i, item] of pages.entries()) {
  assert.equal(i + 1, +item[1])
  const img = readFileSync('assets/original/' + item[1].padStart(3, '0') + '.webp')
  assert.ok(img.equals(Buffer.from(item[2], 'base64')), 'Image mismatch on page ' + item[1])
}
const pdf = html.match(/<script id="yqPaper" type="application\/pdf">([A-Za-z0-9+/=]+)<\/script>/)
assert.ok(pdf && Buffer.from(pdf[1], 'base64').equals(readFileSync('assets/workshop.pdf')))
const handover = html.match(/<script id="yqShift" type="application\/pdf">([A-Za-z0-9+/=]+)<\/script>/)
assert.ok(handover && Buffer.from(handover[1], 'base64').equals(readFileSync('assets/handover.pdf')))
const fonts = Array.from(html.matchAll(/url\(data:font\/woff2;base64,([A-Za-z0-9+/=]+)\)/g))
assert.equal(fonts.length, 4)
assert.ok(Buffer.from(fonts[0][1], 'base64').equals(readFileSync('assets/font/reading.woff2')))
assert.ok(html.includes('<script type="text/plain" id="licenses">Noto Serif SC'))
assert.ok(html.includes('<script id="yqEdition" type="application/json">{}</script>'))
assert.doesNotMatch(
  html,
  /<script[^>]*\ssrc=|<link[^>]*href="https?:|<img[^>]*src="https?:|url\(["']?https?:|file:\/\/\/Users\//i
)
console.log('Clean single file, 123 embedded WebPs, 4 fonts, both print experiments, no initial user state.')
