import { boot, target, opts, prefix, mobile, engine, final, setup, ready, shot, qaPath } from './env.mjs'
import { resolve } from 'node:path'
import { writeFileSync, readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
const browser = await boot(),
  { ctx, p, errors, requests, notices } = await setup(browser)
const loc = (v) => p.locator(v).first(),
  hit = async (cmd) => {
    const el = loc('[data-do="' + cmd + '"]')
    if (mobile) await el.tap()
    else await el.click()
  }
const wait = () => ready(p)
const read = async (sel, re) => assert.match((await loc(sel).innerText()).replace(/\s+/g, ' '), re)
const k = () => p.evaluate(() => JSON.parse(localStorage.getItem('yuanqi.local.2026.v2')).parallel)
const change = (sel, v) =>
  loc(sel).evaluate((el, v) => {
    el.value = v
    el.dispatchEvent(new Event('input', { bubbles: true }))
  }, v)
try {
  await p.goto(target)
  await hit('menu')
  await hit('special:replay')
  await loc('#rep-choices').waitFor()
  await ready(p)
  await read('#rep-flow', /186 分钟/)
  await read('#rep-flow', /88 分钟/)
  await read('#breakeven', /32.50/)
  if (engine === 'chrome') {
    await p.addScriptTag({ path: resolve('node_modules/axe-core/axe.min.js') })
    let probs = await p.evaluate(async () => {
      const r = await axe.run({
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }
      })
      return r.violations.map(({ id, nodes }) => [id, nodes.map((x) => [x.target.join(), x.failureSummary])])
    })
    console.log('axe', JSON.stringify(probs).slice(0, 650))
  }
  await hit('repScene:1')
  await read('#rep-flow', /240 分钟/)
  await read('#rep-stats', /额外用时 36/)
  await shot(p, 'labUnique')
  await change('#build-min', 6)
  await read('#rep-stats', /节省时间 2/)
  await hit('repReset')
  await hit('repScene:2')
  await read('#rep-flow', /108 分钟/)
  await change('#rep-t', 13)
  await read('#rep-now', /改版生效/)
  await shot(p, 'labChange')
  await hit('repSwitch:learn')
  await hit('repSwitch:guard')
  await read('#rep-stats', /节省时间 0/)
  await hit('repPolicy:2')
  await hit('repMine')
  await hit('repMore')
  await read('.rep-table', /订单号/)
  await hit('repLook:2')
  await read('#rep-now', /00038/)
  await read('#rep-now', /用例复用/)
  await p.keyboard.press('ArrowRight')
  assert.equal((await k()).point, 3)
  await hit('repPlay')
  await p.waitForTimeout(1550)
  assert.equal((await k()).point, 4)
  await hit('repPlay')
  await hit('repStep:-1')
  assert.equal((await k()).point, 3)
  await hit('repInspect')
  assert.ok([12, 13].includes((await k()).point))
  assert.equal(await loc('.rep-playback>span').innerText(), (await k()).point + ' / 24')
  const box = await loc('.silk').boundingBox()
  await p.mouse.move(box.x + box.width * 0.25, box.y + box.height * 0.4)
  await p.mouse.down()
  await p.mouse.move(box.x + 0.87 * box.width, box.y + box.height * 0.4, { steps: 12 })
  await p.mouse.up()
  assert.equal((await k()).point, 21)
  await read('.rep-playback>span', /21 \/ 24/)
  assert.equal(await loc('#silk-current').textContent(), '21')
  await hit('repReset')
  assert.equal(await p.locator('#order-table tbody tr').count(), 24)
  await p.keyboard.press('Escape')
  await loc('.cover-view').waitFor()
  await loc('.rail a[href="#2"]').click()
  await loc('#lifefigure').waitFor()
  await hit('life:1')
  await loc('.open-replay').click()
  await loc('.lab-out').waitFor()
  await hit('repMine')
  assert.equal((await k()).model.learn, false)
  await loc('.lab-out').click()
  await loc('#lifefigure').waitFor()
  await wait()
  assert.ok(await p.evaluate(() => scrollY > 250))
  await hit('notes')
  await read('#overlay', /平行实验/)
  const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 5800 }), hit('export')])
  assert.equal(await dl.failure(), null)
  await dl.saveAs(qaPath('-lab-export.html'))
  const doc = readFileSync(qaPath('-lab-export.html'), 'utf-8')
  assert.ok(doc.includes('改变一件事的代价'))
  assert.ok(!doc.includes('undefined'))
  const pr = await ctx.newPage()
  await pr.goto(pathToFileURL(qaPath('-lab-export.html')).href)
  assert.equal(await pr.evaluate(() => document.body.scrollWidth <= innerWidth), true)
  await hit('memoParallel')
  await loc('#rep-choices').waitFor()
  await p.reload()
  await ready(p)
  assert.equal((await k()).model.learn, false)
  let sizes = mobile
    ? [
        [320, 568],
        [360, 760],
        [375, 819],
        [390, 844],
        [428, 926],
        [600, 800]
      ]
    : [
        [768, 1024],
        [965, 729],
        [1024, 768],
        [1180, 820],
        [1280, 720],
        [1366, 768],
        [1440, 900],
        [1512, 982],
        [1728, 1117],
        [1920, 1080],
        [2560, 1440]
      ]
  for (const [width, height] of sizes) {
    await p.setViewportSize({ width, height })
    await ready(p)
    const d = await p.evaluate(() => [
      document.body.scrollWidth,
      Math.round(document.querySelector('#rep-now').getBoundingClientRect().bottom),
      Math.round(document.querySelector('#rep-choices').getBoundingClientRect().bottom)
    ])
    assert.ok(d[0] <= width)
    if (d[1] > height && width > 960) console.log('reading requires scroll', width, d)
  }
  assert.equal(requests.length, 0)
  assert.equal(errors.length, 0)
  console.log('passed', prefix, notices.length, notices.slice(0, 3))
} catch (e) {
  console.error(e, errors, requests)
  await shot(p, '-lab-error')
  process.exitCode = 1
} finally {
  await browser.close()
}
