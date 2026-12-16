import { chromium } from 'playwright'
import { readFileSync as read } from 'node:fs'
import { coverTitle } from '../src/atelier/front.js'
import { imprint } from '../src/imprint.js'
import { mark } from '../src/ui.js'
const paste = (path, mime) => 'data:' + mime + ';base64,' + read(path).toString('base64')
const art = paste('assets/atelier/proof.webp', 'image/webp')
const chinese = paste('assets/font/reading.woff2', 'font/woff2')
const latin = paste(
  'node_modules/@fontsource/cormorant-garamond/files/cormorant-garamond-latin-500-italic.woff2',
  'font/woff2'
)
const stamp = imprint(
  paste('assets/brand/seal.svg', 'image/svg+xml'),
  paste('assets/brand/mini.svg', 'image/svg+xml')
)
const title = coverTitle(JSON.parse(read('src/atelier/letters.json')).title)
const css = `
@font-face{font-family:Folio;src:url("${chinese}");font-weight:350 850}
@font-face{font-family:Garamond;src:url("${latin}");font-weight:500;font-style:italic}
${read('src/imprint.css', 'utf8')}
*{box-sizing:border-box}
:root{--paper:#faf8f1;--roman:Garamond,serif}
html,body{height:100%;margin:0;overflow:hidden}
body{background:radial-gradient(ellipse 71% 140% at 59% 33%,#fdfbf4,transparent 88%),linear-gradient(110deg,#fbf9f2,#eeeadd);color:#112f33;font:510 24px/1.62 Folio}
.cover{position:absolute;width:716px;top:16px;left:480px;filter:drop-shadow(13px 25px 17px #3e2c1430)}
.bar{display:flex;align-items:center;gap:16px;position:absolute;left:74px;top:70px;letter-spacing:.13em;font-size:20px}
.bar svg{width:47px}
.bar b{font-weight:480;line-height:1.05;padding-left:19px;color:#ad371d;border-left:1px solid #60746a69}
.title{width:475px;margin:0;position:absolute;top:157px;left:72px}
.title svg{display:block;width:100%}
.latin{font:italic 500 27px/1.2 Garamond;letter-spacing:.008em;color:#46605f;margin:14px 0 0 -1px}
.line{position:absolute;left:74px;top:364px;font-size:26.5px;line-height:1.83;letter-spacing:.061em}
.maker-line{position:absolute;left:74px;bottom:65px;font-size:19px}
.square .cover{width:580px;top:153px;left:25px}
.square .title{left:135px;top:57px;width:370px}
.square .bar{left:0;right:0;justify-content:center;gap:17px;font-size:22px;top:131px;letter-spacing:.19em;color:#af391d}
.square .bar::before,.square .bar::after{display:block;content:'';width:34px;background:#b53a20;height:1.4px}
`
const html = (
  sq
) => `<!doctype html><html lang="zh-Hans"><meta charset="utf-8"><title>第 124 页</title><style>${css}</style>
<body class="${sq ? 'square' : 'wide'}">
<img class="cover" alt="" src="${art}"><div class="title">${title}${sq ? '' : '<div class="latin">Dependent Origination Economics</div>'}</div>
${
  sq
    ? '<div class="bar">交互书 · 第 124 页</div>'
    : `<div class="bar">${mark}交互书 · 第 124 页<b>檀林 主讲</b></div>
<div class="line">讲义写到第 123 页。<br>下一页，发生在你这里。</div>${stamp}`
}
</body></html>`
const browser = await chromium.launch(process.env.USE_CHROME ? { channel: 'chrome' } : {})
try {
  for (const [name, w, h] of [
    ['cover.jpg', 1200, 630],
    ['thumbnail.jpg', 640, 640],
    ['apple-touch-icon.png', 180, 180]
  ]) {
    const icon = w === 180
    // Give each size its own compositor surface, particularly the 180 px touch icon.
    const p = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 })
    await p.route(/^https?:/, (r) => r.abort())
    await p.setContent(
      icon
        ? `<body style="margin:0;background:#102f32"><img width="180" height="180" src="${paste('site/icon.svg', 'image/svg+xml')}"></body>`
        : html(w === 640)
    )
    await p.evaluate(() =>
      Promise.all([document.fonts.ready, ...Array.from(document.images, (i) => i.decode())])
    )
    await p.evaluate(() => new Promise((ok) => requestAnimationFrame(() => requestAnimationFrame(ok))))
    const data = await p.screenshot({ path: 'site/' + name, ...(icon ? {} : { quality: 93 }) })
    await p.close()
    console.log(name, w, h, data.length)
  }
} finally {
  await browser.close()
}
