import { build } from 'esbuild'
import { readFileSync as read, writeFileSync as write, mkdirSync, renameSync } from 'node:fs'
import { execFileSync } from 'node:child_process'
import { join } from 'node:path'
const fast = process.argv.includes('--fast')
const source = (p) => read(p, 'utf-8'),
  base64 = (p) => read(p).toString('base64')
if (process.argv.includes('--font'))
  execFileSync(process.env.PYTHON || 'python3', ['chars.py'], { stdio: 'inherit' })
const fonts = [
  ['YQSerif', 'assets/font/reading.woff2', 'normal', '350 850'],
  [
    'Garamond',
    'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2',
    'italic',
    '500'
  ],
  [
    'Garamond',
    'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-normal.woff2',
    'normal',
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
    ([f, p, style, wt]) =>
      '@font-face{font-family:' +
      f +
      ';font-style:' +
      style +
      ';font-weight:' +
      wt +
      ';font-display:swap;src:url(data:font/woff2;base64,' +
      base64(p) +
      ') format("woff2")}'
  )
  .join('')
const libs = [
  'lucide',
  'three',
  'simplex-noise',
  'd3-shape',
  'd3-path',
  'd3-delaunay',
  'delaunator',
  'robust-predicates',
  '@fontsource/cormorant-garamond',
  '@fontsource/ibm-plex-mono'
]
const notices =
  'Noto Serif SC (variable font subset) · (c) 2017-2024 Adobe (http://www.adobe.com/).\n' +
  source('assets/font/OFL.txt') +
  '\n\nNoto Sans SC (print worksheet)\n' +
  source('assets/font/OFL-sans.txt') +
  '\n\n' +
  libs.map((x) => x + '\n' + source('node_modules/' + x + '/LICENSE')).join('\n\n')
const bundle = async (f, extra = {}) =>
  (
    await build({
      entryPoints: ['src/' + f],
      bundle: true,
      minify: !fast,
      charset: 'utf8',
      legalComments: 'none',
      write: false,
      target: 'safari16',
      ...extra
    })
  ).outputFiles[0].text
const js = await bundle('app.js', {
  format: 'iife',
  loader: { '.webp': 'dataurl', '.png': 'dataurl', '.svg': 'dataurl' },
  define: { __DEV__: String(fast), __WEB__: 'false' }
})
const css = await bundle('volume.css')
const images = Array.from({ length: 123 }, (_, i) => {
  let path = 'assets/original/' + String(i + 1).padStart(3, '0') + '.webp'
  return (
    '<script type="application/octet-stream" id="p' +
    (i + 1) +
    '">' +
    (fast ? '' : base64(path)) +
    '</script>'
  )
}).join('\n')
const html =
  '<!doctype html><html lang="zh-Hans"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="theme-color" content="#f8f6ef"><meta name="color-scheme" content="light"><meta name="description" content="从一张工单到一家会学习的企业。檀林《智启未来 · 心驭 AI》课程交互读本。"><title>缘起经济学 · 第 124 页</title><link id="yqIcon" rel="icon" href="data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 50 50%22%3E%3Ccircle cx=%2225%22 cy=%2225%22 r=%2225%22 fill=%22%23c4462a%22/%3E%3Cpath d=%22M25 25C3 -3 3 53 25 25S47 53 25 25Z%22 fill=%22none%22 stroke=%22white%22 stroke-width=%223%22/%3E%3C/svg%3E"><style id="yqStyle">' +
  fonts +
  css +
  '</style></head><body><div id="app"></div><div id="live" role="status" aria-live="polite"></div><dialog id="overlay"></dialog><noscript>请在允许 JavaScript 的浏览器中打开这本离线交互书。</noscript><script type="text/plain" id="licenses">' +
  notices.replace(/<\/script/gi, '&lt;/script') +
  '</script>' +
  '<script id="yqPaper" type="application/pdf">' +
  base64('assets/workshop.pdf') +
  '</script>' +
  '<script id="yqShift" type="application/pdf">' +
  base64('assets/handover.pdf') +
  '</script>' +
  images +
  '<script id="yqEdition" type="application/json">{}</script><script id="yqBundle">' +
  js.replace(/<\/script/gi, '<\\/script') +
  '</script></body></html>'
const dir = fast ? 'tmp' : process.env.DIST_DIR || 'dist'
mkdirSync(dir, { recursive: true })
const target = join(dir, fast ? 'index.html' : '缘起经济学.html')
const staged = target + '.' + process.pid + '.tmp'
write(staged, html)
renameSync(staged, target)
console.log('Built', target, Math.round(Buffer.byteLength(html) / 1024) + ' KiB')
