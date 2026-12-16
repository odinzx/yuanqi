import { build } from 'esbuild'
import { resolve } from 'node:path'
import { readFileSync, writeFileSync, mkdirSync, renameSync } from 'node:fs'
import assert from 'node:assert/strict'
const read = (p) => readFileSync(p, 'utf8'),
  data = (p) => readFileSync(p).toString('base64')
const source = (d) => 'design/' + d
const image = (k) => 'data:image/webp;base64,' + data(k)
const hb = source('node_modules/harfbuzzjs/')
const css = [
  ['PrintSong', 'design/font/serif.woff2', 'normal', '300 800'],
  ['PrintHei', 'design/font/text.woff2', 'normal', '350 700'],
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
    ([face, path, style, weight]) =>
      `@font-face{font-family:${face};font-style:${style};font-weight:${weight};font-display:swap;src:url(data:font/woff2;base64,${data(path)}) format("woff2")}`
  )
  .join('\n')
const setup = {
  name: 'local-only',
  setup(b) {
    // Start the pinned Emscripten library when the type tool is first opened.
    b.onLoad({ filter: /harfbuzzjs\/dist\/index\.mjs$/ }, (args) => {
      let unmodified = read(args.path)
      const from = 'init(await createHarfBuzz());'
      assert(unmodified.includes(from))
      return {
        contents: unmodified.replace(
          from,
          'export async function start(wasmBinary){init(await createHarfBuzz({wasmBinary}));}'
        ),
        loader: 'js',
        resolveDir: resolve(hb + 'dist')
      }
    })
    // Reuse the dial without importing the reader's storage and dialog controller.
    b.onResolve({ filter: /^\.\.\/core\.js$/ }, (args) =>
      args.importer.endsWith('/leaf/chronos.js') ? { path: resolve('design/common.js') } : undefined
    )
  }
}
const bundle = (
  await build({
    entryPoints: ['design/plates.js'],
    plugins: [setup],
    format: 'iife',
    platform: 'browser',
    define: { 'import.meta.url': '"file:///letterpress/"', process: 'undefined' },
    external: ['module', 'fs', 'url', 'path'],
    loader: { '.webp': 'dataurl' },
    bundle: true,
    minify: true,
    write: false,
    charset: 'utf8',
    legalComments: 'none'
  })
).outputFiles[0].text
const photos = Array.from(
  { length: 36 },
  (_, i) =>
    `<button type="button" aria-label="${i === 35 ? '查看定稿' : '看第 ' + (i + 1) + ' 张试样'}" aria-pressed="false">${i === 35 ? '<span>定稿</span>' : `<img alt="" src="${image(source('plates/' + String(i + 1).padStart(2, '0') + '.webp'))}">`}</button>`
).join('')
const lic = [
  'HARFBUZZ',
  'Unicode',
  'HarfBuzz.js',
  'Noto Serif SC',
  'Noto Sans SC',
  'Three.js',
  'Lucide',
  'Simplex Noise',
  'D3 Delaunay',
  'Delaunator',
  'Robust Predicates',
  'Cormorant Garamond',
  'IBM Plex Mono'
]
const licenses = [
  'design/HARFBUZZ.txt',
  'design/UNICODE.txt',
  hb + 'LICENSE',
  'assets/font/OFL.txt',
  'assets/font/OFL-sans.txt',
  ...[
    'three',
    'lucide',
    'simplex-noise',
    'd3-delaunay',
    'delaunator',
    'robust-predicates',
    '@fontsource/cormorant-garamond',
    '@fontsource/ibm-plex-mono'
  ].map((pkg) => 'node_modules/' + pkg + '/LICENSE')
]
  .map((p, k) => lic[k] + '\n' + read(p))
  .join('\n\n')
const dial = read('src/leaf/leaf.css')
const flags = {
  FACES: css,
  STYLE:
    read('design/notes.css') +
    ' ' +
    read('design/small.css') +
    '\n' +
    read('design/type.css') +
    '\n' +
    dial.slice(dial.indexOf('.tally {'), dial.indexOf('.lens-unit {')) +
    dial.slice(dial.indexOf('.lens-unit {')).split('}')[0] +
    '}',
  STUDIO: read('design/type.html'),
  COVER: image('assets/atelier/proof.webp'),
  PROOFS: photos,
  LICENSES: licenses.replaceAll('&', '&amp;').replaceAll('<', '&lt;'),
  WASM: data(hb + 'dist/harfbuzz.wasm'),
  FONT: data('design/font/serif.ttf.gz'),
  RUN: bundle.replaceAll('</script', '<\\/script')
}
const html = read('design/notes.html').replace(/__([A-Z]+)__/g, (_, name) => {
  assert(Object.hasOwn(flags, name))
  return flags[name]
})
const dest = process.env.DIST_DIR || 'dist'
mkdirSync(dest, { recursive: true })
assert(!html.includes('/Users/'))
assert(!bundle.includes('localStorage'))
const target = dest + '/装帧手记.html'
const staged = target + '.' + process.pid + '.tmp'
writeFileSync(staged, html)
renameSync(staged, target)
console.log('Journal', Buffer.byteLength(html), 'bytes', bundle.length, 'JS characters')
