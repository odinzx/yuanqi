import { engine, boot, setup, ready, qaPath } from './env.mjs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
import { writeFileSync } from 'node:fs'
const b = await boot()
const { p, errors, requests } = await setup(b)
const file = pathToFileURL(resolve(process.env.DIST_DIR || 'dist', '装帧手记.html')).href
const sizes = [
  [320, 568],
  [344, 800],
  [375, 667],
  [390, 844],
  [412, 915],
  [430, 932],
  [460, 710],
  [480, 800],
  [540, 720],
  [600, 920],
  [670, 375],
  [768, 1024],
  [800, 1280],
  [801, 605],
  [844, 390],
  [880, 780],
  [881, 680],
  [911, 619],
  [960, 600],
  [1024, 768],
  [1100, 950],
  [1170, 716],
  [1171, 705],
  [1180, 800],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1536, 845],
  [1680, 1050],
  [1920, 1080],
  [2048, 1152],
  [2560, 1440],
  [2800, 1250]
]
const survey = () =>
  p.evaluate(() => {
    let bad = []
    const rect = (e) => e.getBoundingClientRect()
    const name = (e) => e.id || e.className || e.tagName
    const pick = (s) => document.querySelector(s)
    for (const el of document.querySelectorAll('.plate')) {
      let page = rect(el)
      for (const it of el.querySelectorAll(
        'p,h1,h2,h3,.line-head,.lower-line,button,a,svg,#gauge,.cloth-key,.check-sheet,figcaption,input,.mark-knobs,label,.opt-remark,.credits,.tally-lens'
      )) {
        const r = rect(it)
        if (!r.width || !r.height) continue
        if (
          r.left < page.left - 1.2 ||
          r.right > page.right + 1.2 ||
          r.top < page.top - 2 ||
          r.bottom > page.bottom + 2
        )
          bad.push([
            el.id,
            'outside ' + name(it),
            Math.round(r.left - page.left),
            Math.round(r.right - page.right),
            Math.round(r.bottom - page.bottom)
          ])
      }
    }
    if (innerWidth <= 880) {
      for (const s of ['#gauge', '.pace-art', '#engraving']) {
        const r = rect(pick(s))
        if (Math.abs(r.x + r.width * 0.5 - innerWidth / 2) > 2)
          bad.push([s, 'not centered', r.x + r.width * 0.5])
      }
    }
    for (let [a, b] of [
      ['.model-text', '.chosen'],
      ['.chosen', '#shape .lower-line'],
      ['.proof-side', '#shape .lower-line'],
      ['.opt-heading', '#ink-line'],
      ['#ink-line', '.opt-remark'],
      ['.opt-remark', '.opt-bottom'],
      ['.opt-bottom', '#ink .lower-line'],
      ['.pace-copy', '.pace-keys'],
      ['.pace-keys', '#time .lower-line'],
      ['.night-copy', '#beads .lower-line'],
      ['.night-result', '#beads .lower-line'],
      ['.cloth-copy', '#warp .lower-line'],
      ['.cloth', '#warp .lower-line'],
      ['.mark-copy', '.etch'],
      ['.etch', '.mark-knobs'],
      ['.mark-knobs', '#proof .lower-line'],
      ['.credits', '.check-sheet'],
      ['.credits', '#last .lower-line'],
      ['.jacket-letter', '#leaves .lower-line']
    ]) {
      let x = rect(pick(a)),
        y = rect(pick(b))
      let gap = Math.min(x.bottom, y.bottom) - Math.max(x.top, y.top)
      if (gap > 1.25) bad.push([a, b, Math.round(gap * 10) / 10])
    }
    const room = pick('#type-studio')
    if (room.open) {
      if (room.scrollWidth - room.clientWidth > 1)
        bad.push(['type overflow', room.scrollWidth - room.clientWidth])
      const r = rect(room)
      for (const k of room.querySelectorAll(
        'input,label,button,.photo-type,.type-keys,.type-foot,.fineprint,#type-strips,.type-heading'
      )) {
        const e = rect(k)
        if (!e.width || !e.height) continue
        if (e.left < r.left - 1 || e.right > r.right + 1) bad.push(['type', name(k), e.left, e.right])
      }
    }
    if (document.documentElement.scrollWidth > innerWidth + 1) bad.push('page overflow')
    return bad
  })
try {
  await p.addInitScript(() => {
    const ctx = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (k, ...args) {
      return k.startsWith('webgl') ? null : ctx.call(this, k, ...args)
    }
  })
  await p.goto(file + '#type')
  await p.waitForFunction(() => document.documentElement.dataset.letterpress === 'ready')
  await p.locator('#personal-title').fill('一二三四五六七八九十')
  await p.locator('#set-type button').click()
  await p.locator('#thumbnail').click()
  await p.locator('#invert').click()
  const problems = []
  for (const [width, height] of sizes) {
    await p.setViewportSize({ width, height })
    await ready(p)
    const bad = await survey()
    if (bad.length) problems.push({ width, bad })
  }
  writeFileSync(qaPath('-press-layout.json'), JSON.stringify({ sizes, problems }, null, 2))
  console.log(engine, sizes.length * 9, 'layouts, issues', problems.length)
  if (problems.length) console.log(JSON.stringify(problems).slice(0, 1330))
  assert.deepEqual(errors, [])
  assert.deepEqual(requests, [])
  assert.equal(problems.length, 0)
} finally {
  await b.close()
}
