import { build } from 'esbuild'
import { readFileSync as read, mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'
import { boot } from '../qa/env.mjs'
const bundle = (
  await build({
    entryPoints: ['paper/figures.js'],
    format: 'iife',
    write: false,
    bundle: true,
    charset: 'utf8'
  })
).outputFiles[0].text
const fonts = [
  ['YQ', 'assets/font/paper-serif-630.woff2', 'normal', '630'],
  ['YQS', 'assets/font/paper-sans-412.woff2', 'normal', '400'],
  ['YQS', 'assets/font/paper-sans-560.woff2', 'normal', '550'],
  [
    'Garamond',
    'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2',
    'italic',
    '500'
  ],
  ['Plex', 'node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2', 'normal', '400']
]
  .map(
    ([f, p, style, wt]) =>
      '@font-face{font-family:' +
      f +
      ';font-style:' +
      style +
      ';font-weight:' +
      wt +
      ';src:url(data:font/woff2;base64,' +
      read(p).toString('base64') +
      ')}'
  )
  .join('')
const browser = await boot()
try {
  const p = await browser.newPage({
    viewport: { width: 794, height: 1123 },
    deviceScaleFactor: 1,
    locale: 'zh-CN'
  })
  const errors = []
  p.on('pageerror', (e) => errors.push(e.message))
  await p.context().setOffline(true)
  await p.emulateMedia({ media: 'print' })
  await p.setContent(read('paper/layout.html', 'utf8'))
  await p.addStyleTag({ content: fonts + read('paper/paper.css', 'utf8') })
  await p.addScriptTag({ content: bundle })
  await p.evaluate(async () => {
    await document.fonts.ready
    await document.querySelector('#silk').decode()
  })
  const check = await p.evaluate(() =>
    Array.from(document.querySelectorAll('article')).map((a) => {
      const rect = (e) => e.getBoundingClientRect(),
        parts = [...a.querySelectorAll('main section')],
        footer = a.querySelector('footer')
      return {
        gaps: parts.slice(1).map((e, i) => Math.round(rect(e).top - rect(parts[i]).bottom)),
        safe: Math.round(rect(a).bottom - rect(footer).bottom),
        over: [...a.querySelectorAll('td,th,h1,h2,p,div')]
          .filter((e) => e.clientWidth && e.scrollWidth > e.clientWidth + 1)
          .map((e) => e.textContent.slice(0, 30))
      }
    })
  )
  console.log(check)
  assert.deepEqual(errors, [])
  if (!process.env.PROOF) {
    for (const c of check) {
      assert.ok(Math.min(...c.gaps) > 10)
      assert.ok(c.safe > 32)
      assert.deepEqual(c.over, [])
    }
  }
  const path = process.env.PROOF ? 'tmp/workshop.pdf' : 'assets/workshop.pdf'
  mkdirSync('tmp', { recursive: true })
  const pdf = await p.pdf({
    path,
    format: 'A4',
    preferCSSPageSize: true,
    printBackground: true,
    margin: { top: '0', bottom: '0', left: '0', right: '0' },
    tagged: true,
    outline: true
  })
  console.log(path, pdf.length)
} finally {
  await browser.close()
}
