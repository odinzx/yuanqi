import { boot, target, opts, prefix, engine, setup, mobile, shot, qaPath, ready } from './env.mjs'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import { readFileSync, writeFileSync } from 'node:fs'
import { pathBetween } from '../src/edges.js'
const browser = await boot(),
  { ctx, p, errors, requests, notices } = await setup(browser)
const l = (x) => p.locator(x).first(),
  cmd = (s) => l('#overlay [data-do="' + s + '"]')
const hit = async (s) => {
  const el = cmd(s)
  if (mobile) await el.tap()
  else await el.click()
}
const get = () => p.evaluate(() => JSON.parse(localStorage.getItem('yuanqi.local.2026.v2')))
const list = () =>
  p
    .locator('.cross-dot span')
    .allTextContents()
    .then((a) => a.map(Number))
const pair = () => p.locator('.cross-page').evaluateAll((ps) => ps.map((q) => +q.dataset.do.split(':')[1]))
const decode = async () =>
  p.locator('.cross-page img').evaluateAll((els) => Promise.all(els.map((t) => t.decode())))
const capture = async (n) => {
  await decode()
  await shot(p, '-cmp' + n)
}
const select = (id, n) => l('#' + id).selectOption(String(n))
try {
  await p.goto(target + '#home')
  await l('.tools [data-do="search"]').click()
  await hit('bridge')
  await capture('start')
  assert.deepEqual(await list(), [12, 20, 50, 114, 115])
  assert.deepEqual(await pair(), [12, 115])
  await hit('joinStep:1')
  assert.deepEqual(await pair(), [12, 20])
  await capture('first')
  if (engine === 'chrome') {
    await p.addScriptTag({ path: resolve('node_modules/axe-core/axe.min.js') })
    let probs = await p.evaluate(async () => {
      const res = await axe.run({
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }
      })
      return res.violations.map(({ id, nodes }) => [id, nodes.map((x) => [x.target.join(), x.failureSummary])])
    })
    console.log('axe', JSON.stringify(probs).slice(0, 2400))
  }
  await p.keyboard.press('ArrowRight')
  assert.deepEqual(await pair(), [20, 50])
  await hit('joinAt:4')
  assert.deepEqual(await pair(), [114, 115])
  await hit('crossRead:115')
  await l('.slide-holder img').evaluate((el) => el.decode())
  await hit('bridge')
  assert.deepEqual(await pair(), [114, 115])
  await hit('keepLine')
  await select('skip-via', 20)
  await hit('keepLine')
  assert.equal((await get()).lines.length, 2)
  assert.deepEqual(await list(), [12, 13, 14, 119, 118, 115])
  await capture('detour')
  await hit('exchange')
  assert.deepEqual(await list(), [115, 118, 119, 14, 13, 12])
  await hit('joinReset')
  await hit('freshLine')
  await decode()
  await select('pick-from', 112)
  await select('pick-to', 115)
  assert.deepEqual(await list(), [112, 115])
  await hit('reroute')
  assert.deepEqual(await list(), [112, 113, 114, 115])
  await hit('reroute')
  await select('pick-from', 91)
  assert.deepEqual(await list(), [91, 120, 112, 115])
  await hit('joinAt:1')
  await capture('stock')
  await hit('crossRead:120')
  await hit('pairFrom:120')
  assert.deepEqual(await pair(), [120, 115])
  await hit('close')
  await l('.tools [data-do=menu]').click()
  await hit('bridge')
  await hit('atlas')
  await hit('bridge')
  await hit('close')
  await l('.tools [data-do=notes]').click()
  await hit('memoLine:0')
  assert.deepEqual(await pair(), [114, 115])
  await hit('close')
  await l('.tools [data-do=notes]').click()
  const [download] = await Promise.all([p.waitForEvent('download'), hit('export')])
  const printed = qaPath('-two-pages.html')
  await download.saveAs(printed)
  let content = readFileSync(printed, 'utf8')
  assert.ok(
    content.includes('2 条对读路径') && content.includes('绕开第 20 页') && !content.includes('undefined')
  )
  const print = await ctx.newPage()
  await print.goto(pathToFileURL(printed).href)
  await ready(print)
  if (engine === 'chrome' && !mobile)
    await print.pdf({
      path: qaPath('-two-pages.pdf'),
      preferCSSPageSize: true,
      format: 'A4',
      printBackground: true
    })
  assert.equal(await print.evaluate(() => document.body.scrollWidth <= innerWidth), true)
  await hit('memoLine:1')
  await hit('keepLine')
  assert.equal((await get()).lines.length, 1)
  await p.reload()
  await l('.tools [data-do=menu]').click()
  await hit('bridge')
  assert.deepEqual(await list(), [12, 13, 14, 119, 118, 115])
  await select('pick-from', 67)
  await select('pick-to', 93)
  assert.deepEqual(await list(), pathBetween(67, 93))
  await capture('long')
  const dims = mobile
    ? [
        [320, 568],
        [360, 800],
        [375, 812],
        [390, 844],
        [430, 920],
        [568, 320],
        [600, 850]
      ]
    : [
        [700, 940],
        [768, 1024],
        [860, 770],
        [900, 940],
        [1024, 768],
        [1180, 720],
        [1280, 720],
        [1366, 768],
        [1440, 900],
        [1600, 1000],
        [1920, 1080],
        [2536, 1356]
      ]
  for (let [w, h] of dims) {
    await p.setViewportSize({ width: w, height: h })
    await ready(p)
    let item = await p.evaluate(() => {
      let o = document.querySelector('#overlay'),
        nodes = Array.from(o.querySelectorAll('.cross-dot')),
        box = (e) => e.getBoundingClientRect(),
        text = (e) => box(e.querySelector('b'))
      let problems = []
      if (o.scrollWidth > innerWidth + 1) problems.push('wide')
      nodes.forEach((el, i) => {
        if (i > 0 && text(el).width > 0 && text(nodes[i - 1]).right > text(el).left) problems.push('labels')
        if (i > 0 && box(nodes[i - 1]).right > box(el).left) problems.push('buttons')
      })
      return [
        o.scrollWidth,
        o.scrollHeight,
        Math.round(box(o.querySelector('#cross-reading')).bottom),
        [...new Set(problems)]
      ]
    })
    console.log(w, h, JSON.stringify(item))
    assert.deepEqual(item[3], [])
    if ([320, 768, 1280, 1920].includes(w)) await capture(w)
  }
  assert.deepEqual(errors, [])
  assert.deepEqual(requests, [])
  console.log(prefix, 'compare passed', notices.slice(0, 3))
} catch (e) {
  console.error(e, errors, requests)
  await shot(p, '-compare-error')
  process.exitCode = 1
} finally {
  await browser.close()
}
