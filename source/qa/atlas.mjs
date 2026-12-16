import { boot, target, opts, prefix, mobile, engine, final, setup, ready, shot, qaPath } from './env.mjs'
import { resolve } from 'node:path'
import { writeFileSync } from 'node:fs'
import { trails, destinations } from '../src/trails.js'
import assert from 'node:assert/strict'
const browser = await boot(),
  { ctx, p, errors, requests, notices } = await setup(browser)
const loc = (v) => p.locator(v).first()
const hit = async (cmd) => {
  const el = loc('#overlay [data-do="' + cmd + '"]')
  if (mobile) await el.tap()
  else await el.click()
}
const expect = async (sel, re) => assert.match((await loc(sel).innerText()).replace(/\s+/g, ' '), re)
const str = () => p.evaluate(() => JSON.parse(localStorage.getItem('yuanqi.local.2026.v2')).thread)
try {
  await p.goto(target)
  await loc('[data-do=search]').click()
  await shot(p, '-shelf')
  await hit('atlas')
  await shot(p, '-atlas')
  await expect('#atlas-page', /从一线看起/)
  if (engine === 'chrome') {
    await p.addScriptTag({ path: resolve('node_modules/axe-core/axe.min.js') })
    const violations = await p.evaluate(async () => {
      const r = await axe.run({
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }
      })
      return r.violations.map(({ id, nodes }) => [id, nodes.map((x) => [x.target.join(), x.failureSummary])])
    })
    console.log('axe', JSON.stringify(violations).slice(0, 970))
  }
  await hit('trail:4')
  await shot(p, '-atlas4')
  await hit('waypoint:6')
  await expect('#atlas-page', /反例/)
  await hit('mapMark')
  await hit('mapRead')
  await expect('.slide-meta', /耗散/)
  await hit('atlas')
  await expect('#atlas-page', /反例/)
  await p.keyboard.press('ArrowRight')
  await expect('#atlas-page', /投放次序/)
  await hit('atlasStep:-1')
  await expect('#atlas-page', /反例/)
  await hit('trail:8')
  await expect('#atlas-page', /耗散/)
  await hit('mapMark')
  assert.equal((await str()).path, 7)
  await loc('#atlas-slider').evaluate((el) => {
    el.value = 123
    el.dispatchEvent(new Event('input', { bubbles: true }))
  })
  assert.equal((await str()).place, 122)
  await hit('atlasStart:0')
  await expect('#atlas-page', /智启未来/)
  await hit('trail:0')
  let passed = 0
  for (const [i, [title, row]] of trails.entries()) {
    await hit('trail:' + i)
    for (const [j, [n, name]] of row.entries()) {
      await loc('[data-do="waypoint:' + j + '"]').evaluate((e) => e.click())
      await loc('.way-source img').evaluate((el) => el.decode())
      assert.equal(await loc('.way-reading h3').innerText(), name)
      assert.equal(await loc('.way-source img').getAttribute('alt'), '原稿第 ' + n + ' 页')
      passed++
    }
    assert.equal(await loc('.way-links .way-enter').getAttribute('data-target'), destinations[i])
  }
  await hit('trail:4')
  await loc('.way-links>.way-enter').click()
  await loc('#contrast').waitFor()
  await ready(p)
  assert.ok(Math.abs((await loc('#contrast').boundingBox()).y) < 120)
  await loc('.tools [data-do=menu]').click()
  await hit('atlas')
  let sizes = mobile
    ? [
        [320, 568],
        [360, 740],
        [375, 812],
        [390, 844],
        [430, 932]
      ]
    : [
        [750, 980],
        [840, 670],
        [980, 900],
        [999, 740],
        [1024, 768],
        [1180, 750],
        [1366, 768],
        [1440, 900],
        [1728, 1117],
        [1920, 1080]
      ]
  for (const [width, height] of sizes) {
    await p.setViewportSize({ width, height })
    await ready(p)
    const stats = await p.evaluate(() => {
      const o = document.querySelector('#overlay'),
        w = document.querySelector('.ring-wrap'),
        a = document.querySelector('.atlas-focus')
      return [o.scrollWidth, o.scrollHeight, w.clientWidth, a.clientWidth]
    })
    assert.ok(stats[0] <= width + 1, JSON.stringify(stats))
  }
  console.log(prefix, 'passed', passed, errors, requests, notices.slice(0, 3))
  assert.equal(errors.length + requests.length, 0)
} catch (e) {
  console.error(e, errors, requests)
  await shot(p, '-atlas-error')
  process.exitCode = 1
} finally {
  await browser.close()
}
