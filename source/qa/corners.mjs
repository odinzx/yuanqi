// A conservative pass on the physical corners of the work. No layout-only
// snapshot substitutes for the end-to-end touch and keyboard checks.
import { boot, setup, target, engine, qaPath, ready } from './env.mjs'
import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const b = await boot()
const { ctx, p, errors, requests } = await setup(b)
const sizes = [
  [320, 568],
  [350, 680],
  [360, 780],
  [375, 670],
  [390, 844],
  [430, 932],
  [480, 868],
  [540, 920],
  [600, 860],
  [667, 375],
  [700, 880],
  [768, 1024],
  [810, 1080],
  [844, 390],
  [861, 800],
  [880, 860],
  [890, 690],
  [915, 412],
  [960, 720],
  [1024, 768],
  [1112, 834],
  [1180, 820],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1536, 960],
  [1600, 900],
  [1920, 1080],
  [2230, 1100],
  [2800, 1730]
]
const results = []
const issues = []
const hit = async (cmd) => {
  await p
    .locator('[data-do="' + cmd + '"]')
    .first()
    .evaluate((el) => el.click())
  await ready(p)
}
const page = async (h, s) => {
  await p.goto(target + '#' + h)
  await p.locator(s).first().waitFor()
  await ready(p)
}
const inventory = async (name, list = sizes) => {
  for (const [width, height] of list) {
    await p.setViewportSize({ width, height })
    await ready(p)
    const value = await p.evaluate(() => {
      const round = Math.round,
        all = (sel) => Array.from(document.querySelectorAll(sel))
      const b = (e) => e?.getBoundingClientRect()
      const visible = (e) => e && !!e.getClientRects().length && getComputedStyle(e).visibility !== 'hidden'
      const intersect = (a, b) =>
        a && b
          ? Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left)) *
            Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top))
          : 0
      const text = (e) =>
        (e.className || e.getAttribute('data-do') || e.textContent.trim()).toString().slice(0, 38)
      const clipped = all(
        '.rack-view .rack-main button,.rack-ops a,.rack-output,.rack-lead,.rack-controls,.rack-sequence,.pbx-fifth,.fork-view button,.fork-lead,.readout,.fork-foot a,.fork-foot button,.tine-row span,.fork-ratios,.archive-time button,.slip-mask h2,.dates-head h1,.pbx-next,.early-call,.bell-entry button:not(.receiver),.bell-report button,.bell-bench button,.phone-tools a,.greeting-text p,.overnight-key,.pbx-trace,.tap-pair,.bell-ledger,.pbx,.pbx-key,.scanner,.dawn-slip,.shift-link,.shift-answers button, .shift-tools button, .unit-reason p, .ticket-question, .sheet-turn, .sheet-turn span, .store-column button, .case-run, .punch-paper, .shift-file, .thread-route button,.zipper label,.weave-read,.woven,.weave-intro,.weave-types div,.serial, .slip-face, .choice-slip button,.four-value span,.leaf-mast nav>*, .press-cover .tools>*,.leaf-wordmark,.leaf-tail>*,.night-foot>*, .choose-claim button,.price-steps button,.copper-head button,.cost-lines div,.lesson-low button,.take-letter,.paper-actions a,.paper-actions button,.leaf-choices button,.ink-field input,.w-policies button,.w-turn button,.browse-slot,.tally-well,.duet-open,.answer-top>a,.paper-preview,.envelope,.press-actions>a,.press-title h1,.press-subtitle,h1'
      )
        .filter(visible)
        .filter(
          (el) =>
            b(el).left < -2 ||
            b(el).right > innerWidth + 2 ||
            ((el.matches('button,a,h1,.cost-lines div,.leaf-wordmark,.take-letter') ||
              el.matches('.press-subtitle')) &&
              el.scrollWidth > el.clientWidth + 4 &&
              el.clientWidth)
        )
        .map((el) => [text(el), [round(b(el).left), round(b(el).right)], el.scrollWidth - el.clientWidth])
      const collided = []
      for (const sel of [
        '.rack-tabs',
        '.rack-ops',
        '.rack-small',
        '.rack-key',
        '.rack-controls',
        '.rack-sequence',
        '.rack-records li',
        '.pbx-ends',
        '.readout',
        '.bridge-set',
        '.fork-ratios',
        '.osc-caption',
        '.fork-foot>div',
        '.date-caption',
        '.fast-dates',
        '.slip-keys',
        '.receipt-days',
        '.strip-meta',
        '.pair-dates',
        '.dates-tabs',
        '.phone-tools',
        '.docket-join',
        '.bell-report',
        '.pbx-trace',
        '.probe-verdict',
        '.meter-line',
        '.pbx-key',
        '.switch-row',
        '.pbx-serial',
        '.call-bank',
        '.claim-pair',
        '.further button',
        '.overnight-key',
        '.tap-pair',
        '.pbx-actions',
        '.sheet-turn',
        '.case-run',
        '.shift-answers',
        '.shift-tools',
        '.store-column',
        '.batch-result',
        '.shift-cover',
        '.rule-lesson',
        '.leaf-mast',
        '.leaf-mast nav',
        '.press-actions',
        '.press-cover .topbar',
        '.press-cover .tools',
        '.leaf-tail',
        '.w-turn',
        '.w-policies',
        '.night-foot',
        '.paper-actions',
        '.leaf-choices',
        '.answer-top',
        '.copper-head',
        '.zipper',
        '.weave-types',
        '.weave-read dl',
        '.thread-route',
        '.choice-slip',
        '.verified-figures',
        '.cohort'
      ]) {
        for (const host of all(sel)) {
          const arr = Array.from(host.children).filter(visible)
          for (let i = 1; i < arr.length; i++) {
            const a = arr[i - 1],
              z = arr[i]
            if (intersect(b(a), b(z)) > 40) collided.push([sel, text(a), text(z)])
          }
        }
      }
      const sign = all('.dates-tabs button')
      for (let el of sign) {
        if (intersect(b(el.querySelector('span')), b(document.querySelector('.dates-head'))) > 1)
          collided.push(['time-title', text(el)])
        for (let other of sign)
          if (el !== other && intersect(b(el), b(other)) > 1) collided.push(['time', text(el), text(other)])
      }
      const e = document.documentElement
      const tit = b(document.querySelector('.press-title h1'))
      const art = b(document.querySelector('.paper-show'))
      const dark = b(document.querySelector('.night-page'))
      const wheel = b(document.querySelector('.tally-well'))
      const under = art && tit ? round(art.right - art.width * 0.04 - innerWidth) : 0
      const over = round(intersect(dark, wheel))
      return {
        sw: e.scrollWidth,
        sh: e.scrollHeight,
        clipped,
        collided,
        under,
        over,
        ix: round(intersect(art, tit))
      }
    })
    const rec = { name, width, height, ...value }
    results.push(rec)
    if (
      value.sw > width + 2 ||
      value.clipped.length ||
      value.collided.length ||
      value.under > 10 ||
      value.over > 1000
    )
      issues.push(rec)
  }
}
try {
  await ctx.addInitScript(() => {
    const old = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (type, ...a) {
      return type.startsWith('webgl') ? null : old.call(this, type, ...a)
    }
  })
  await page('home', '.press-cover')
  await inventory('cover')
  assert.equal(await p.locator('.has-model').count(), 0)
  const thumb = p.locator('.scrub')
  await thumb.focus()
  await p.keyboard.press('End')
  await p.keyboard.press('Enter')
  await p.locator('.night-page h1').waitFor()
  await inventory('guess')
  await hit('wGuess:1')
  await inventory(
    'result',
    sizes.filter((_, i) => i % 2 === 0)
  )
  await hit('wStep:2')
  await inventory(
    'isolate',
    sizes.filter((_, i) => i % 2 === 0)
  )
  await hit('wStep:3')
  await inventory('repeat')
  await hit('wAttach')
  await p.locator('.answer-top').waitFor()
  await inventory('folio')
  await page('leaf/duet', '.duet-desk')
  await inventory('samples')
  await page('leaf/map/2/8', '.weft')
  await inventory('allowance')
  await page('7/receipt', '#receipt-sums')
  await hit('sixSlip:3')
  await inventory('receipts')
  await page('leaf/write', '#quill')
  await inventory('write')
  await page('leaf/receive', '.letter-in')
  await inventory('receive')
  await page('leaf/archive', '.letter-case')
  await inventory('archive')
  await page('home', '.press-cover')
  await inventory('linked')
  await page('leaf/shift', '.ticket-art.impression')
  await inventory('knot')
  await p.locator('[data-vote="0"]').click()
  await inventory('reverse')
  await p.locator('[data-shift-step="1"]').click()
  await inventory('handover')
  await page('leaf/shift/7', '.punch-paper')
  await inventory('transfer')
  await page('leaf/call', '.receiver')
  await inventory('phone')
  await p.locator('[data-hoist]').click()
  await inventory('off-hook')
  await page('leaf/call/log', '.log-blank')
  await inventory('report')
  await page('leaf/call/check/7', '.docket-left')
  await inventory('decision')
  await page('leaf/call/test/0', '.pbx')
  await inventory('silence')
  await page('leaf/call/test/5', '.pbx')
  await inventory('heard')
  await page('leaf/fifth', '.room-cabinet')
  await inventory('fifth')
  await p.locator('.rack-tabs [data-action=to-1]').click()
  await p.locator('[data-tag="7"]').click()
  await inventory('extra')
  await p.locator('.rack-tabs [data-action=to-2]').click()
  await p.locator('[data-action=ring]').click()
  await inventory('blind')
  await p.locator('.rack-tabs [data-action=to-3]').click()
  await p.locator('[data-action=all]').click()
  await p.locator('[data-action=add]').click()
  await inventory('schedule')
  await page('leaf/time', '.date-stock')
  await inventory('filing')
  await p.locator('[data-at="2026-06-20"]').click()
  await p.locator('[data-pull]').click()
  await inventory('backwards')
  await page('leaf/time/mine', '.date-stock')
  await inventory('mine')
  await p.locator('[data-slip="4"]').click()
  await p.locator('[data-author]').click()
  await inventory('writing')
  await page('leaf/tone', '.oscillator')
  await inventory('straight')
  await p.locator('[data-tug="10"]').click()
  await inventory('plucked')
  await page('leaf/tone/pair', '.fork-ratios')
  await p.locator('[data-retune="2"]').click()
  await inventory('two')
  writeFileSync(qaPath('-corners.json'), JSON.stringify({ issues, results }))
  const counts = {}
  for (const i of issues) counts[i.name] = (counts[i.name] || 0) + 1
  console.log(engine, results.length, 'layouts checked with WebGL off.', issues.length, 'exceptions', counts)
  for (const k of Object.keys(counts))
    console.log(JSON.stringify(issues.find((r) => r.name === k)).slice(0, 320))
  assert.deepEqual(errors, [])
  assert.deepEqual(requests, [])
  assert.equal(issues.length, 0)
} finally {
  await b.close()
}
