import { boot, setup, ready, engine, mobile, qaPath } from './env.mjs'
import { writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
const base = pathToFileURL(resolve(process.env.DIST_DIR || 'dist', '从这里开始.html')).href
const b = await boot(),
  { p, errors, requests } = await setup(b)
const sizes = [
  [310, 550],
  [320, 568],
  [345, 720],
  [360, 748],
  [375, 660],
  [390, 844],
  [430, 932],
  [502, 930],
  [568, 320],
  [645, 890],
  [648, 996],
  [668, 375],
  [712, 912],
  [768, 1024],
  [784, 580],
  [795, 655],
  [808, 1080],
  [843, 390],
  [896, 702],
  [923, 550],
  [961, 720],
  [971, 710],
  [1024, 677],
  [1040, 1000],
  [1178, 730],
  [1196, 1006],
  [1280, 720],
  [1366, 768],
  [1440, 900],
  [1520, 712],
  [1680, 975],
  [1920, 1080],
  [2314, 1215],
  [2800, 1770]
]
const axe = engine === 'chrome'
const hit = (q) =>
  p
    .locator(q)
    .first()
    .evaluate((el) => el.click())
const fails = [],
  a11y = [],
  states = []
async function test(name) {
  await ready(p)
  if (axe) {
    const result = await p.evaluate(async () => {
      const { violations } = await window.axe.run({
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }
      })
      return violations.map(({ id, impact, nodes }) => [
        id,
        impact,
        nodes.map((n) => [n.target, n.failureSummary])
      ])
    })
    if (result.length) a11y.push([name, result])
  }
  if (mobile) return
  for (const [width, height] of sizes) {
    await p.setViewportSize({ width, height })
    const out = await p.evaluate(() => {
      const issues = [],
        q = (s) => document.querySelector(s),
        shown = (el) => el.clientWidth > 0 && el.getClientRects().length
      const current = q('#ticketDesk[open]') || q('#theater[open]')
      const modal = !!current
      const root = current || document.body
      const box = (el) => el.getBoundingClientRect()
      const label = (el) => el.id || String(el.className) || el.textContent.trim().slice(0, 9)
      const check = (a, b) => {
        if (a && b && shown(a) && shown(b)) {
          const l = box(a),
            r = box(b),
            w = Math.min(l.right, r.right) - Math.max(l.left, r.left),
            h = Math.min(l.bottom, r.bottom) - Math.max(l.top, r.top)
          if (w > 2 && h > 2) issues.push(['overlap', label(a), label(b), Math.round(w * h)])
        }
      }
      if (document.documentElement.scrollWidth > innerWidth + 1)
        issues.push(['body', document.documentElement.scrollWidth, innerWidth])
      for (const el of root.querySelectorAll(
        '#ticketBody, .stamp-desk,#tickets-nav,.code-body,.manual-ticket,.ticket-top,.flip-card,.reply-stamp,.redo-offers,.print-this,button[aria-pressed], button, .section a, a.brand, .go a, #action, h2,h3,.hook,.hour, .copy,#reply, .score, .gate, .under,.theater-inside,.breaks,.colophon, .lastword,.cap,.methods,.goods,.alternates,.takeaways,.go,.read-turn,.lampkey,.film-title,summary'
      )) {
        if (shown(el)) {
          const x = box(el)
          if (x.left < -2 || x.right > innerWidth + 2 || el.scrollWidth > el.clientWidth + 3)
            issues.push([
              'clipped',
              label(el),
              [Math.round(x.left), Math.round(x.right)],
              Math.round(el.scrollWidth - el.clientWidth)
            ])
        }
      }
      for (const row of root.querySelectorAll(
        '.ticket-top,.print-this,.watch-close,.st-delay,.code-body,.redo-offers,#tickets-nav,.manual-ticket,.my-call,.after-steps, .go, .alternates, .mast,.mast nav,.program,.answers,.goods,.cap,.methods,.under,.breaks,.lastword>div,.score footer,.catch,.colophon,.route,.quick,summary,.takeaways,.takeaways section,.hour,.vote,.program,.object-top,.quote-lines>div'
      )) {
        if (!shown(row)) continue
        const kids = [...row.children]
        for (let i = 0; i < kids.length; i++)
          for (let j = i + 1; j < kids.length; j++) check(kids[i], kids[j])
      }
      if (current?.id === 'ticketDesk') {
        check(q('.ticket-top'), q('#ticketBody'))
        check(q('.stamp-desk'), q('.stub-bottom'))
        check(q('.slip-holder'), q('.stamp-desk'))
      } else if (modal) {
        check(q('.cap'), q('.theater-inside'))
        check(q('.gate'), q('.reel-space'))
        if (!q('#invite').hidden && box(q('.lastword')).height > box(q('.stage')).height + 1)
          issues.push(['obstructed end'])
      } else {
        check(q('.mast'), q('.copy'))
        check(q('.program'), q('.copy'))
        if (document.querySelector('.entry').clientWidth < innerWidth - 30) issues.push(['margin'])
      }
      return issues
    })
    if (out.length) fails.push({ name, width, height, out })
    states.push([name, width, height])
  }
  if (!mobile) await p.setViewportSize({ width: 1440, height: 900 })
}
try {
  await p.goto(base)
  if (axe) await p.addScriptTag({ path: resolve('node_modules/axe-core/axe.min.js') })
  await hit('#more summary')
  await test('menu')
  await hit('[data-select="1"]')
  await test('second')
  for (let i = 0; i < 2; i++) {
    await hit(`[data-read="${i}"]`)
    await test('read' + i)
    await hit('#rack')
    await test('list' + i)
    await hit('#rack')
    for (let j = 0; j < 4; j++) {
      await hit(`[data-where="${j}"]`)
      const choice = await p.locator('.vote').count()
      if (choice) await hit('.vote')
      await test(i + '-' + j)
    }
    await hit('#asText')
    await hit('#rack')
    await hit('[data-line="' + (i ? 19 : 28) + '"]')
    await hit('#stepAhead')
    await test('end' + i)
    await hit('[data-show-pass]')
    await test('ticket' + i)
    for (let n = 0; n < 4; n++) {
      await hit('[data-ticket-row="' + n + '"]')
      await hit('[data-restamp="0"]')
      await test(i + '-new-' + n)
    }
    await hit('[data-flip-end]')
    await test('complete' + i)
    await hit('#leave-tickets')
    await ready(p)
    await hit('#leave')
  }
  await hit('#redeem')
  await test('scan')
  writeFileSync(qaPath('-theater-grid.json'), JSON.stringify({ states, fails, a11y }, null, 2))
  console.log(
    engine,
    'visual probes',
    states.length,
    'issues',
    fails.length,
    'accessibility failures',
    a11y.length
  )
  const types = new Set()
  for (let f of fails) {
    let k = JSON.stringify(f.out.map((x) => x.slice(0, 2)))
    if (!types.has(k)) {
      console.log(JSON.stringify(f).slice(0, 320))
      types.add(k)
    }
  }
  if (a11y.length) console.log(JSON.stringify(a11y).slice(0, 1320))
  assert.deepEqual(requests, [])
  assert.deepEqual(errors, [])
  assert.equal(fails.length + a11y.length, 0)
} finally {
  await b.close()
}
