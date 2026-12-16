import { boot, setup, engine, mobile, ready, shot, target } from './env.mjs'
import { stories } from '../src/stories.js'
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
const b = await boot()
const { p, errors, requests } = await setup(b)
const hit = async (sel) => {
  const el = p.locator(sel).first()
  await (mobile ? el.tap() : el.click())
  await ready(p)
}
const go = async () => {
  await p.goto(target + '#home')
  await p.locator('.press-cover').waitFor()
  await hit('[data-do=menu]')
}
try {
  await go()
  if (engine === 'chrome') await p.addScriptTag({ path: resolve('node_modules/axe-core/axe.min.js') })
  await hit('[data-do="tocScroll:stories"]')
  assert.equal(await p.evaluate(() => document.activeElement.id), 'story-title')
  const y = await p.locator('#story-title').boundingBox()
  const head = await p.locator('.sheet-top').boundingBox()
  assert(y.y >= head.y + head.height - 1 && y.y < 180, JSON.stringify([y, head]))
  if (process.env.PROOF) await shot(p, '-contents')
  if (engine === 'chrome') {
    const flags = await p.evaluate(async () =>
      (
        await axe.run(document.querySelector('#overlay'), {
          runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }
        })
      ).violations.map((v) => [v.id, v.nodes[0].failureSummary])
    )
    assert.deepEqual(flags, [])
  }
  await hit('[data-do="tocScroll:chapters"]')
  assert.equal(await p.locator('dialog[open]').evaluate((e) => e.scrollTop), 0)
  const targets = [
    '.receiver',
    '.dates-model',
    '.shift-greeting',
    '.night-page',
    '.duet-desk',
    '.weft',
    '.fork-view',
    '#receipt-sums'
  ]
  for (let [i, [hash, label]] of stories.entries()) {
    if (i) await go()
    await hit('[data-do="tocScroll:stories"]')
    const item = '[data-do="special:' + hash + '"]'
    assert((await p.locator(item).innerText()).includes(label))
    await hit(item)
    await p.locator(targets[i]).first().waitFor()
    assert.equal(await p.evaluate(() => location.hash), '#' + hash)
  }
  assert.deepEqual(errors.concat(requests), [])
  console.log(engine, mobile ? 'touch' : 'desktop', 'all 8 stories via table of contents')
} finally {
  await b.close()
}
