import { boot, target, opts, setup, ready, shot, prefix } from './env.mjs'
import assert from 'node:assert/strict'
const browser = await boot(),
  { ctx, p, errors, requests } = await setup(browser)
try {
  const $ = (s) => p.locator(s).first()
  const get = () => p.evaluate(() => JSON.parse(localStorage.getItem('yuanqi.local.2026.v2')))
  const shape = async (sel, x, y) => {
    await $(sel).evaluate((el) => el.scrollIntoView({ behavior: 'instant', block: 'center' }))
    await ready(p)
    let b = await $(sel).boundingBox()
    const xy = [Math.round(b.x + x * b.width), Math.round(b.y + y * b.height)]
    const tgt = await p.evaluate(([x, y]) => {
      const el = document.elementFromPoint(x, y)
      return [el?.tagName, el?.closest('[data-do]')?.dataset.do, el?.closest('[data-petal]')?.dataset.petal]
    }, xy)
    await p.touchscreen.tap(...xy)
    await ready(p)
    console.log(sel, ...tgt)
  }
  const goto = async (n) => {
    await p.evaluate((i) => (location.hash = String(i)), n)
    await $('.ch' + n).waitFor()
    await ready(p)
  }
  await p.goto(target + '#replay')
  await $('.silk').waitFor()
  await ready(p)
  for (const id of [12, 1, 2, 24, 13]) {
    await shape('.silk', (17 + (646 * (id - 1)) / 23) / 680, 0.47)
    assert.equal((await get()).parallel.point, id)
    assert.equal(await $('.rep-playback>span').innerText(), String(id).padStart(2, '0') + ' / 24')
  }
  await goto(4)
  await shape('.layer-view svg.diagram', 248 / 620, 416 / 530)
  assert.equal((await get()).layer, 0)
  await shape('.layer-view svg.diagram', 248 / 620, 89 / 530)
  assert.equal((await get()).layer, 2)
  await goto(8)
  for (const id of [0, 2, 4, 6, 0]) {
    let a = (id * Math.PI) / 4
    await shape('#flower svg', (307 + 154 * Math.sin(a)) / 614, (285 - 154 * Math.cos(a)) / 570)
  }
  assert.deepEqual((await get()).drafts[0].checked, [2, 4, 6])
  await goto(6)
  await shape('.curve-plot', 0.5, 0.62)
  assert.match(await $('#stock-chart').innerText(), /Q4 · 当前/)
  await $('.tools [data-do=search]').tap()
  await $('#overlay [data-do=atlas]').tap()
  await shape('.ring-canvas', 0.5, 80 / 680)
  let t = (await get()).thread
  assert.deepEqual(t, { path: 7, place: 0 })
  await shape('.ring-canvas', 600 / 680, 0.5)
  t = (await get()).thread
  assert.ok([30, 31].includes(t.place))
  await $('[data-do="trail:4"]').tap()
  await shape('[data-do="atlasDirect:91"]', 0.5, 0.5)
  assert.deepEqual((await get()).thread, { path: 4, place: 3 })
  console.log(prefix, 'Touch passed', errors, requests)
  assert.deepEqual(errors, [])
  assert.deepEqual(requests, [])
} catch (e) {
  console.error(e)
  await shot(p, '-path-error')
  process.exitCode = 1
} finally {
  await browser.close()
}
