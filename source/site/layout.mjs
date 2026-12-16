import assert from 'node:assert/strict'
import { boot, engine, ready } from '../qa/env.mjs'
import { serve } from './server.mjs'
const browser = await boot()
const server = await serve()
const p = await browser.newPage({ reducedMotion: 'reduce', locale: 'zh-CN' })
const issues = []
const samples = [
  [320, 568],
  [350, 700],
  [360, 740],
  [365, 720],
  [366, 723],
  [374, 667],
  [375, 812],
  [390, 844],
  [398, 775],
  [399, 823],
  [414, 886],
  [430, 932],
  [480, 816],
  [568, 320],
  [600, 870],
  [635, 934],
  [636, 936],
  [640, 900],
  [720, 1050],
  [760, 820],
  [768, 1024],
  [790, 960],
  [800, 1220],
  [801, 646],
  [820, 1180],
  [844, 390],
  [900, 660],
  [960, 754],
  [973, 790],
  [974, 780],
  [1024, 768],
  [1120, 746],
  [1200, 620],
  [1280, 720],
  [1440, 900],
  [1728, 1117],
  [1920, 1080],
  [2560, 1440]
]
await p.addInitScript(() => {
  const ctx = HTMLCanvasElement.prototype.getContext
  HTMLCanvasElement.prototype.getContext = function (id, ...args) {
    if (id.startsWith('webgl')) return null
    return ctx.call(this, id, ...args)
  }
})
try {
  for (const path of ['', 'cinema.html', 'cinema.html#second']) {
    const cinema = path !== ''
    await p.goto(server.base + path)
    if (!cinema) await p.waitForFunction(() => document.documentElement.dataset.chapter === '0')
    await p.evaluate(() =>
      Promise.all([...document.querySelectorAll('.maker-line img')].map((i) => i.decode()))
    )
    for (let [width, height] of samples) {
      await p.setViewportSize({ width, height })
      await ready(p)
      const seen = await p.evaluate((cinema) => {
        const selector = cinema
          ? '.mast .brand,.mast nav,.alternates,.lower,.maker-line,.go,#movieName'
          : '.brand,.tools,.maker-line,.press-actions,.press-rubric,.press-title h1,.browse-slot,.rail,.press-epigraph'
        const bad = []
        if (document.documentElement.scrollWidth > innerWidth + 1)
          bad.push('body width ' + document.documentElement.scrollWidth)
        function test(elems, overlap = 1) {
          const visible = [...document.querySelectorAll(elems)].filter((e) => e.clientWidth > 0)
          for (const [i, e] of visible.entries()) {
            const a = e.getBoundingClientRect()
            if (a.left < -0.5 || a.right > innerWidth + 0.5) bad.push(e.className + ' edge')
            // The stamp paints a glow and a 44px hit area outside its square.
            if (e.matches('.maker-stamp')) {
              const img = e.querySelector('img').getBoundingClientRect()
              const delta = Math.max(...['x', 'y', 'height', 'width'].map((k) => Math.abs(img[k] - a[k])))
              if (delta > 0.15 || getComputedStyle(e).transform !== 'none') bad.push(['stamp bounds', delta])
            }
            if (e.scrollWidth > e.clientWidth + 2 && !e.matches('.rail,.maker-stamp'))
              bad.push([e.className, 'crop', e.clientWidth, e.scrollWidth])
            for (const peer of visible.slice(i + 1)) {
              const b = peer.getBoundingClientRect()
              const w = Math.min(a.right, b.right) - Math.max(a.left, b.left)
              const h = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top)
              if (w > overlap && h > 1)
                bad.push([e.className, peer.className, 'collision', Math.round(w), Math.round(h)])
            }
          }
        }
        test(selector)
        test('.maker-line > *', 3)
        test('.alternates button,.go a,.go button,.tools a,.tools button')
        if (!cinema) {
          const brand = document.querySelector('.brand').getBoundingClientRect()
          const tools = document.querySelector('.tools').getBoundingClientRect()
          if (brand.height > 47 || tools.left - brand.right < 2)
            bad.push(['brand gap', Math.round(tools.left - brand.right), brand.height])
        }
        return bad
      }, cinema)
      if (seen.length) issues.push([path || 'home', width, height, ...seen])
    }
  }
  console.log(engine, samples.length * 3, 'sizes,', issues.length, 'issues')
  if (issues.length) console.log(JSON.stringify(issues.slice(0, 17)))
  assert.equal(issues.length, 0)
} finally {
  await browser.close()
  server.close()
}
