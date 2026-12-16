// A real touch and keyboard pass, including blind trials, individual painted
// pixels, an independent receiving context, and a fresh calculation after import.
import assert from 'node:assert/strict'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { engine, boot, setup, ready, mobile, qaPath, shot, target } from './env.mjs'
import { unwrap } from '../src/leaf/post.js'
import { check, canonical, infer } from '../src/leaf/ledger.js'
import { c17, floor, compact } from '../src/rack/math.js'
const b = await boot(),
  { p, requests, errors } = await setup(b)
const grab = (q) => p.locator(q).first()
const end = async () => {
  await p.keyboard.press('Escape')
  await p.locator('dialog[open]').waitFor({ state: 'detached' })
}
const tap = async (q) => {
  await (mobile ? grab(q).tap() : grab(q).click())
  await ready(p)
}
const select = (x) => '[data-action="' + x + '"]'
const act = (x) => tap(select(x))
const tag = (d) => '[data-tag="' + d + '"]'
const measure = async (x) => assert.equal(await grab('.rack-measure b').innerText(), String(x))
const bulbs = async (name, s) =>
  assert.deepEqual(
    await p.locator('[data-bulb="' + name + '"]').evaluateAll((es) => es.map((e) => e.dataset.tag)),
    [...s].sort()
  )
const queue = async (s) =>
  assert.deepEqual(
    await p.locator('.rack-sequence i').allTextContents(),
    [...s].map((c) => String(500 + parseInt(c, 16)))
  )
const sheets = () => p.evaluate(() => JSON.parse(localStorage.getItem('yuanqi.local.2026.v2')).leaves)
const report = []
const inspect = async (stage) => {
  const issue = await p.evaluate(async (axeEnabled) => {
    const x = document.querySelector('dialog[open]') || document.documentElement
    const invalid = /undefined|NaN|\[object Object\]/.test(x.innerText)
    const flags = axeEnabled
      ? (
          await axe.run({
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }
          })
        ).violations.map((x) => [x.id, x.nodes[0].target[0], x.nodes[0].failureSummary])
      : []
    return { flags, invalid, over: x.scrollWidth - x.clientWidth }
  }, engine === 'chrome')
  if (issue.flags.length) console.log(stage, JSON.stringify(issue.flags).slice(0, 400))
  report.push({ stage, ...issue })
  assert(!issue.invalid && issue.over <= 1)
  if (process.env.PROOF) await shot(p, '-floor-' + stage, true)
}
try {
  await p.goto(target + '#leaf/call/test/5')
  if (engine === 'chrome') await p.addScriptTag({ path: resolve('node_modules/axe-core/axe.min.js') })
  await tap('.pbx-fifth')
  await p.waitForFunction(() => {
    const e = document.querySelector('.room-cabinet canvas')
    return e && e.getContext('2d').getImageData(e.width * 0.391, e.height * 0.235, 1, 1).data[3] > 128
  })
  await inspect('first')
  await measure(256)
  await bulbs('pass', c17)
  await queue(c17)
  if (mobile) assert((await grab(select('more')).boundingBox()).y < 820)
  await tap('[data-do=rackRule]')
  await inspect('rules')
  await end()
  await act('inspect')
  await measure(256)
  await act('more')
  await measure(16)
  await queue('1346')
  await act('fresh')
  await queue('79AC')
  await act('inspect')
  await measure(1)
  await bulbs('pass', floor)
  await inspect('all')
  await act('to-1')
  await measure(0)
  if (!mobile) {
    await p.emulateMedia({ reducedMotion: 'no-preference' })
    await grab('.room-cabinet[data-motion=ready]').waitFor()
    await p.evaluate(() => {
      const f = CanvasRenderingContext2D.prototype.drawImage
      window.shifts = []
      CanvasRenderingContext2D.prototype.drawImage = function (...a) {
        if (this.canvas.parentElement?.classList.contains('room-cabinet'))
          window.shifts.push([a[0].width, a[2], a[5]])
        return f.apply(this, a)
      }
    })
    await grab(tag('1')).focus()
    await p.keyboard.press('Space')
    await p.waitForTimeout(695)
    const xs = await p.evaluate(() => window.shifts)
    assert(
      new Set(xs.filter((x) => x[0] === 2592).map((x) => x[1])).size >= 3,
      JSON.stringify(xs).slice(0, 100)
    )
    assert.equal(xs.at(-1)[0], 1728)
    assert.equal(new Set(xs.map((x) => x[2])).size, 1)
    await p.emulateMedia({ reducedMotion: 'reduce' })
  } else await tap(tag('1'))
  await measure(1)
  await bulbs('miss', '1')
  await queue(c17 + '1')
  await act('shift')
  await bulbs('miss', '2')
  await queue('58B12')
  await inspect('five')
  await act('four')
  await act('increase')
  await bulbs('miss', '1')
  await act('to-2')
  await measure(272)
  await act('ring')
  await measure(3)
  await bulbs('miss', 'C')
  await inspect('blind')
  await act('ring')
  assert.equal(await p.locator('.rack-records li').count(), 1)
  await act('suggest')
  await queue('C')
  await act('ring')
  await measure(2)
  await inspect('pair')
  await act('undo')
  await measure(3)
  await act('ring')
  await measure(2)
  await act('annex')
  await queue(floor + 'D')
  await act('ring')
  await measure(1)
  await inspect('known')
  await act('use')
  // The prior trial singled out one machine. Four pairs are still
  // indistinguishable in the full set, even after that success.
  await measure(268)
  await act('drop-2')
  await act('drop-1')
  await measure(266)
  await inspect('caught')
  await act('copy-0')
  await queue(floor)
  await act('clear')
  assert(await grab(select('add')).isDisabled())
  await tap(tag('6'))
  await act('extra')
  await queue('6D')
  await act('reverse')
  await queue('D6')
  await act('add')
  await measure(267)
  await act('save')
  await grab('.paper-preview').waitFor()
  const prior = (await sheets())[0].record
  assert.equal(infer(prior).tone, 'no')
  await tap('.replay-shift')
  await measure(267)
  await act('short')
  await inspect('proof')
  await tap('[data-rack-solve]')
  await measure(272)
  await inspect('compact')
  assert.match(await grab('.rack-output').innerText(), /16 次取消/)
  await act('save')
  await p.waitForFunction(() => document.querySelector('.paper-preview')?.dataset.inkEnd)
  const final = (await sheets())[0].record
  assert.equal(check(final), '')
  assert.equal(infer(final).tone, 'yes')
  assert.deepEqual(final.tests, compact)
  assert(+(await grab('.paper-preview').getAttribute('data-ink-end')) <= 2076)
  await inspect('saved')
  await tap('[data-do^="leafPack:"]')
  const [dl] = await Promise.all([p.waitForEvent('download'), tap('#pack-down a')])
  const path = qaPath('-fifth.png')
  await dl.saveAs(path)
  assert.equal(canonical(unwrap(new Uint8Array(readFileSync(path)))), canonical(final))
  await end()
  await tap('.duet-open')
  assert.match(await grab('.context-why').innerText(), /相同的 272 台/)
  await inspect('duet')
  const other = await setup(b)
  await other.p.goto(target + '#leaf/receive')
  await other.p.locator('.choose-file input').setInputFiles(path)
  await other.p.locator('.mail-confirm').waitFor()
  assert.match(await other.p.locator('.inbox-status').innerText(), /模拟数据/)
  assert.match(await other.p.locator('.leaf-words').first().textContent(), /507、509、510/)
  await other.p.locator('[data-do=receiveInk]').click()
  await other.p.locator('.replay-shift').click()
  await other.p.locator('.rack-measure b').waitFor()
  assert.equal(await other.p.locator('.rack-measure b').innerText(), '272')
  assert.equal(await other.p.locator('.rack-records li').count(), 2)
  await other.p.locator(select('to-2')).click()
  await other.p.locator(select('another')).click()
  await other.p.locator(select('show')).click()
  assert.match(await other.p.locator('.rack-output').innerText(), /揭晓/)
  assert.deepEqual(other.requests.concat(other.errors), [])
  await other.ctx.close()
  assert.deepEqual(errors.concat(requests), [])
  writeFileSync(qaPath('-fifth-checks.json'), JSON.stringify(report, null, 2))
  assert.equal(report.flatMap((r) => r.flags).length, 0)
  console.log(
    engine,
    mobile ? 'touch' : 'desktop',
    report.length,
    'states; rotating numbers, blind identification, 16 requests, independent PNG replay verified'
  )
} finally {
  await b.close()
}
