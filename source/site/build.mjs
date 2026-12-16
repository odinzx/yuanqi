// Reuse the tested, self-contained editions. Publish into a fresh staging
// directory. No filesystem globs, accounts, personal editions or network I/O.
import { build } from 'esbuild'
import { createHash } from 'node:crypto'
import { readFileSync, writeFileSync, existsSync, mkdirSync, statSync } from 'node:fs'
import { join, resolve, dirname, extname } from 'node:path'
import { strict as assert } from 'node:assert'
import { cover, coverTitle } from '../src/atelier/front.js'
import { files, origin, source, previews, metadata, book } from './links.mjs'

const output = resolve(process.env.SITE_DIR || 'tmp/site')
const media = resolve(process.env.MEDIA_DIR || '../docs')
const content = (p) => readFileSync(p, 'utf8')
const edition = (n) => content('dist/' + n + '.html')
const sha = (v, enc = 'hex') => createHash('sha256').update(v).digest(enc)
const paths = new Map()
const size = () => Array.from(paths.values()).reduce((n, x) => n + x.bytes, 0)
function put(name, bytes) {
  assert(/^[A-Za-z0-9_.-]+(\/[A-Za-z0-9_.-]+)*$/.test(name) && !name.includes('..'), name)
  const dest = join(output, name)
  const hash = sha(bytes)
  if (paths.has(name)) {
    assert.equal(paths.get(name).hash, hash, name)
    return name
  }
  assert(Buffer.byteLength(bytes) < 100 * 1024 ** 2, name)
  mkdirSync(dirname(dest), { recursive: true })
  if (existsSync(dest)) assert(statSync(dest).isFile(), dest)
  writeFileSync(dest, bytes)
  paths.set(name, { hash, bytes: Buffer.byteLength(bytes) })
  return name
}
function versioned(name, bytes) {
  put(name, bytes)
  return name + '?v=' + paths.get(name).hash.slice(0, 12)
}
function stash(data, ext) {
  return put((ext === 'woff2' ? 'type/' : 'art/') + sha(data).slice(0, 18) + '.' + ext, data)
}
const unpack = (s) =>
  s.replace(
    /data:(?:image\/(png|webp|svg\+xml)|font\/(woff2));base64,([a-zA-Z0-9+/]+=*)/g,
    (_, image, font, base64) =>
      stash(Buffer.from(base64, 'base64'), image === 'svg+xml' ? 'svg' : image || font)
  )
const marker = (s, before, after) => {
  const i = s.indexOf(before)
  assert(i >= 0, 'Missing ' + before)
  const j = s.indexOf(after, i + before.length)
  assert(j >= 0, after)
  return s.slice(i + before.length, j)
}
const links = (page, { style, script, preload = '' }) => {
  const [id, title, blurb] = metadata[page]
  const purpose = page === 'design' ? " 'wasm-unsafe-eval'" : ''
  return `<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'self'${purpose}; img-src 'self' data: blob:; style-src 'self' 'unsafe-inline'; font-src 'self' data:; media-src 'self' blob: data:; connect-src 'self' blob: data:; base-uri 'none'; object-src 'none'; form-action 'none'">
<title>${title}</title>
<meta name="author" content="Karma 郑">
<meta name="description" content="${blurb}">
<meta name="theme-color" content="${page === 'cinema' ? '#071218' : '#f8f6ef'}">
<meta property="og:locale" content="zh_CN">
<meta property="og:type" content="${page === 'book' ? 'book' : 'website'}">
<meta property="og:site_name" content="缘起经济学 · 第 124 页">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${blurb}">
<meta property="og:url" content="${origin + id}">
<meta property="og:image" content="${origin}cover.jpg?v=${paths.get('cover.jpg').hash.slice(0, 12)}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="缘起经济学，123 页讲义折成一册双环书，红书签指向读者的第 124 页。">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${title}">
<meta name="twitter:description" content="${blurb}">
<meta name="twitter:image" content="${origin}cover.jpg?v=${paths.get('cover.jpg').hash.slice(0, 12)}">
<link rel="canonical" href="${origin + id}">
<link rel="image_src" href="${origin}thumbnail.jpg">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="icon" type="image/svg+xml" href="icon.svg">
${preload}<link rel="stylesheet" href="${style}">
<script defer src="${script}"></script>`
}
const prefix = (page, params) => `<!doctype html><html lang="zh-Hans"><head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
${links(page, params)}
</head><body>`

put('.nojekyll', '')
put('icon.svg', readFileSync('site/icon.svg'))
for (const k of previews) put(k, readFileSync('site/' + k))
for (const [local, web] of Object.entries(files)) {
  // Finished movies, posters and print editions are already in docs/files in
  // a checkout, and in dist when building from the film production directory.
  const p = 'dist/' + local
  put(web, readFileSync(existsSync(p) ? p : join(media, web)))
}
for (let n = 1; n <= 123; n++) {
  const file = String(n).padStart(3, '0') + '.webp'
  put('pages/' + file, readFileSync('assets/original/' + file))
}
const offline = edition('缘起经济学')
const blank = '<script id="yqEdition" type="application/json">{}</script>'
assert.equal(offline.split(blank).length, 2)
assert(!offline.includes('<title>缘起经济学 · 私人副本</title><link'))
const getBook = versioned(book, offline)
const hash = 'sha256-' + sha(offline, 'base64')
const file = (p) => stash(readFileSync(p), extname(p).slice(1))
const photo = file('assets/atelier/proof.webp')
const render = cover(null, {
  state: { last: 0, visited: [] },
  site: true,
  proof: photo,
  seal: file('assets/brand/seal.svg'),
  autograph: file('assets/brand/mini.svg'),
  title: coverTitle(JSON.parse(content('src/atelier/letters.json')).title)
})
const js = await build({
  entryPoints: ['src/app.js'],
  format: 'iife',
  target: 'safari16',
  bundle: true,
  write: false,
  minify: true,
  charset: 'utf8',
  legalComments: 'none',
  define: { __WEB__: 'true', __DEV__: 'false' },
  plugins: [
    {
      name: 'same-origin-print',
      setup(b) {
        b.onLoad({ filter: /\.(png|webp|svg)$/ }, (args) => ({
          contents: 'export default ' + JSON.stringify(file(args.path)),
          loader: 'js'
        }))
      }
    }
  ]
})
const script = versioned('reader.js', js.outputFiles[0].contents)
const style = versioned('reader.css', unpack(marker(offline, '<style id="yqStyle">', '</style>')))
const preload = `<link rel="preload" as="image" href="${photo}" fetchpriority="high">
<link rel="preload" as="font" href="${file('assets/font/reading.woff2')}" type="font/woff2" crossorigin>
`
const license = marker(offline, '<script type="text/plain" id="licenses">', '</script>')
put('notices.txt', license)
put(
  'index.html',
  prefix('book', { script, style, preload }) +
    `
<noscript>请在启用 JavaScript 的浏览器打开交互书。也可以<a href="files/worksheet.pdf">下载共读工作纸</a>。</noscript>
<div id="app">${render}</div>
<div id="live" role="status" aria-live="polite"></div><dialog id="overlay"></dialog>
<script id="yqEdition" type="application/json" data-book="${getBook}" data-integrity="${hash}">{}</script>
</body></html>`
)

const change = (copy) => {
  let out = copy.replaceAll('缘起经济学·第124页.html', './').replaceAll('装帧手记.html', 'design.html')
  for (const [key, path] of Object.entries(files)) {
    out = out
      .replaceAll(
        'href="' + key + '" download',
        'href="' + path + '" download="' + key.split('/').pop() + '"'
      )
      .replaceAll('href="' + key + '"', 'href="' + path + '"')
  }
  return out
}
const programme = edition('从这里开始')
const article = marker(programme, '<body>', '<script type="application/json" id="art">')
const room = unpack(change(article))
  .replace(
    '<video id="cinema"',
    '<video id="cinema" data-reel0="files/dawn.mp4" data-reel1="files/letters.mp4"'
  )
  .replaceAll('<img data-asset=', '<img loading="lazy" data-asset=')
  .replace(
    '离线使用时请保留同层文件。',
    '<a href="files/book.html" download="缘起经济学·第124页.html">下载空白离线读本（约 31 MB）</a>　'
  )
  .replace('源包内有模型说明、片场脚本与测试。', '项目仓库内有模型说明、片场脚本与测试。')
  .replace(
    '请用浏览器打开。也可以直接打开同一文件夹的读本、两部影片和印刷品。',
    '请启用 JavaScript，或在「逐件取用」打开影片和印刷品。'
  )
  .replace(
    /<a href="制作源包\.zip" download>制作源包 · ZIP/,
    `<a href="${source}" rel="noopener noreferrer" target="_blank">项目与源码 · GitHub`
  )
assert(!room.includes('制作源包.zip'))
const resource = unpack(marker(programme, '<script type="application/json" id="art">', '</script>'))
const { posters } = JSON.parse(resource)
const cinema = {
  style: versioned('cinema.css', unpack(marker(programme, '<style>', '</style>'))),
  script: versioned('cinema.js', change(marker(programme, '<script>', '</script>'))),
  preload: `<link rel="preload" as="image" href="${posters[0]}">`
}
put(
  'cinema.html',
  prefix('cinema', cinema) +
    room +
    `<script type="application/json" id="art">${resource}</script>
<!-- See notices.txt for third party credits. --></body></html>`
)
const journal = edition('装帧手记')
const tools = {
  style: versioned('design.css', unpack(marker(journal, '<style>', '</style>'))),
  script: versioned('design.js', unpack(marker(journal, '<script>', '</script>'))),
  preload: `<link rel="preload" as="image" href="${photo}">`
}
const typekit = ['shaper', 'fulltype']
  .map((id, i) => {
    const data = marker(journal, '<script type="application/octet-stream" id="' + id + '">', '</script>')
    const path = versioned(i ? 'type/serif.bin' : 'type/harfbuzz.wasm', Buffer.from(data, 'base64'))
    return `<script type="application/octet-stream" id="${id}" data-src="${path}"></script>`
  })
  .join('\n')
const specimen = unpack(marker(journal, '<body>', '<script type="application/octet-stream" id="shaper">'))
  .replace(
    '<a href="#leaves" class="return-book">装帧手记</a>',
    '<a href="./" class="return-book">← 回到读本</a>'
  )
  .replace(
    '<span>《缘起经济学》　第 124 页</span>',
    '<a href="./" aria-label="回到缘起经济学交互书">←　《缘起经济学》　第 124 页</a>'
  )
  .replace('<a href="#leaves">回到卷首 ↑</a>', '<a href="./">回到读本 ↗</a>')
  .replaceAll('><img alt="" src="art/', '><img loading="lazy" alt="" src="art/')
put('design.html', prefix('design', tools) + specimen + typekit + '</body></html>')
const manifest =
  [...paths.keys()]
    .sort()
    .map((key) => paths.get(key).hash + '  ' + key)
    .join('\n') + '\n'
put('SHA256SUMS', manifest)
const stats = (key) => key + ' ' + (paths.get(key).bytes / 1024).toFixed(1) + ' KiB'
console.log([...'index.html reader.js reader.css cinema.html design.html'.split(' ')].map(stats).join(' / '))
console.log('Site', paths.size, 'files,', (size() / 1024 ** 2).toFixed(1), 'MiB,', sha(manifest).slice(0, 16))
