// A single-file programme. The two MP4s stay beside it. The same cuts can
// be played from the embedded individual plates when offline media is unavailable.
import { imprint } from '../src/imprint.js'
import { icon, directory } from './symbols.js'
import { build } from 'esbuild'
import { readFileSync, writeFileSync, existsSync, copyFileSync, mkdirSync, renameSync } from 'node:fs'
import { strict as assert } from 'node:assert'
const fast = process.argv.includes('--draft')
const f = (p) => readFileSync(p, 'utf-8'),
  data = (p) => readFileSync(p).toString('base64')
const image = (p) => 'data:image/webp;base64,' + data(p + '.webp')
const arts = {}
for (const key of ['paper', 'mask', 'c', 't', 0, 1, 2, 3, 4, 5, 6, 7, 8])
  arts[key] = image('album/art/' + key)
arts.sculpture = image('assets/atelier/proof')
const films = ['dawn/reel.json', 'film/sequence.json'].map((p) => JSON.parse(f(p)))
const frames = films.map((film, i) =>
  film.subs.map((_, k) => {
    const key = `album/art/roll-${i}-${k}`
    return fast && !existsSync(key + '.webp') ? '' : image(key)
  })
)
const resource = {
  pics: arts,
  posters: ['desk', 'packet'].map((p) => image('dawn/art/' + p)),
  prints: JSON.parse(f('dawn/type/masters.json')),
  slides: frames
}
const dir = 'node_modules/@fontsource/'
const src = (name, b = '500-normal') => dir + name + '/files/' + name + '-latin-' + b + '.woff2'
const faces = [
  ['Job', '350 700', 'dawn/type/job.woff2'],
  ['Book', '300 800', 'dawn/type/book.woff2'],
  ['Old', 500, src('cormorant-garamond')],
  ['Poet', 500, src('cormorant-garamond', '500-italic')],
  ['Plex', 400, src('ibm-plex-mono', '400-normal')]
]
  .map(
    ([name, weight, link]) =>
      `@font-face{font-family:'${name}';font-display:swap;font-weight:${weight};src:url(data:font/woff2;base64,${data(link)}) format('woff2')}`
  )
  .join('\n')
const bundle = (
  await build({
    entryPoints: ['album/album.js'],
    bundle: true,
    write: false,
    minify: true,
    charset: 'utf8',
    legalComments: 'none',
    format: 'iife'
  })
).outputFiles[0].text
const css = ['main', 'theater', 'stubs'].map((n) => f('album/' + n + '.css')).join('\n')
const legal = f('LICENSES.txt').replaceAll('--', '−−')
const html = f('album/main.html')
  .replace(/<a href="制作源包\.zip".*?<\/a>/, (entry) => (fast ? '' : entry))
  .replace(/\[\[(\w+)\]\]/g, (_, k) => icon(k))
  .replace('<!-- IMPRINT -->', () =>
    imprint(
      'data:image/svg+xml;base64,' + data('assets/brand/seal.svg'),
      'data:image/svg+xml;base64,' + data('assets/brand/miniN.svg')
    )
  )
  .replace('/* FACES */', () => faces)
  .replace('/* PAGE */', () => css + '\n' + f('src/imprint.css'))
  .replace('/* ART */', () => JSON.stringify(resource).replaceAll('<', '\\u003c'))
  .replace('/* BUNDLE */', () => bundle.replaceAll('</script', '<\\/script'))
  .replace('<!-- PROJECT LICENSES -->', () => `<!--\n${legal}\n-->`)
assert(!html.includes('d="undefined"') && !html.includes('/* ART */'))
mkdirSync('dist', { recursive: true })
function publish(data, target, output = writeFileSync) {
  const staged = target + '.' + process.pid + '.tmp'
  output(staged, data)
  renameSync(staged, target)
}
if (existsSync('dist/缘起经济学.html'))
  publish('dist/缘起经济学.html', 'dist/' + directory, (f, d) => copyFileSync(d, f))
copyFileSync('assets/workshop.pdf', 'dist/共读工作纸.pdf')
copyFileSync('assets/handover.pdf', 'dist/换班·双人纸上实验.pdf')
const path = fast ? 'dist/proof.html' : 'dist/从这里开始.html'
publish(html, path)
console.log(
  path,
  Math.ceil(Buffer.byteLength(html) / 1024),
  'KiB',
  frames.map((f) => f.filter(Boolean).length),
  'stills'
)
