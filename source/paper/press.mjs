import { build } from 'esbuild'
import { mkdirSync, writeFileSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { boot, setup, ready } from '../qa/env.mjs'
import assert from 'node:assert/strict'
const { outputFiles } = await build({
  entryPoints: ['paper/roster.js'],
  format: 'iife',
  charset: 'utf8',
  loader: { '.webp': 'dataurl' },
  bundle: true,
  write: false,
  legalComments: 'none'
})
const fonts = [
  ['YQSerif', 'assets/font/pass-serif.woff2', 'normal', '400 720'],
  ['YQText', 'assets/font/pass-sans.woff2', 'normal', '400 720'],
  [
    'Garamond',
    'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2',
    'normal',
    '500'
  ],
  [
    'Garamond',
    'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2',
    'italic',
    '500'
  ],
  [
    'Plex',
    'node_modules/@fontsource/ibm-plex-mono/files/ibm-plex-mono-latin-400-normal.woff2',
    'normal',
    '400'
  ]
]
  .map(
    ([family, file, style, weight]) =>
      `@font-face{font-family:${family};font-weight:${weight};font-style:${style};src:url(data:font/woff2;base64,${readFileSync(file).toString('base64')})}`
  )
  .join('\n')
const b = await boot()
const { p, errors, requests } = await setup(b)
const out = resolve(process.env.DIST_DIR || 'dist')
mkdirSync(out, { recursive: true })
mkdirSync('tmp/fold', { recursive: true })
try {
  await p.emulateMedia({ media: 'print' })
  await p.setViewportSize({ width: 794, height: 1123 })
  await p.setContent(readFileSync('paper/pass.html', 'utf8'))
  await p.addStyleTag({ content: fonts + '\n' + readFileSync('paper/pass.css', 'utf8') })
  await p.addScriptTag({ content: outputFiles[0].text })
  await p.waitForFunction(() => document.documentElement.dataset.printed === 'yes')
  await ready(p)
  const proof = await p.evaluate(() => {
    const mm = (px) => +((px * 25.4) / 96).toFixed(2)
    return [...document.querySelectorAll('article')].map((a) => {
      const page = a.getBoundingClientRect()
      const box = (x) => {
        const r = x.getBoundingClientRect()
        return [mm(r.left - page.left), mm(r.top - page.top), mm(r.width), mm(r.height)]
      }
      const position = [...a.children].map((el) => [el.className || el.tagName, ...box(el)])
      const overflow = []
      for (const e of a.querySelectorAll('*:not(svg *)')) {
        if (e.clientWidth > 0 && (e.scrollWidth > e.clientWidth + 2 || e.scrollHeight > e.clientHeight + 2)) {
          overflow.push([
            e.tagName,
            e.className,
            e.textContent.slice(0, 18),
            e.scrollWidth - e.clientWidth,
            e.scrollHeight - e.clientHeight
          ])
        }
      }
      return {
        position,
        overflow,
        columns: [...a.querySelectorAll('.visor,.blank-lot .top-row .square')].map(box)
      }
    })
  })
  const pdf = await p.pdf({
    path: resolve(out, '换班·双人纸上实验.pdf'),
    printBackground: true,
    preferCSSPageSize: true,
    tagged: true,
    outline: true
  })
  writeFileSync('tmp/fold/check.json', JSON.stringify(proof, null, 2))
  for (const page of proof)
    console.log(JSON.stringify(page.position), JSON.stringify(page.overflow).slice(0, 260))
  assert.deepEqual(errors, [])
  assert.deepEqual(requests, [])
  if (!process.env.PROOF) {
    for (const page of proof) {
      assert.deepEqual(page.overflow, [])
      for (const [name, x, y, w, h] of page.position)
        assert(x >= 12.9 && y > 8 && y + h < 288 && x + w < 197.1, name + ' print margin')
    }
    assert.equal(proof[1].columns.length, 3)
    assert.equal(proof[2].columns.length, 14)
    for (let i of [2, 3, 4]) {
      const [x, y, w] = proof[2].columns[i]
      assert.equal(x, proof[2].columns[i + 7][0])
      assert.equal(w, 23)
      assert(y > proof[1].columns[0][1])
    }
    writeFileSync('assets/handover.pdf', pdf)
  }
  console.log('Print', pdf.length, 'bytes')
} finally {
  await b.close()
}
