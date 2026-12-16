import { boot, setup, target, mobile, engine, ready, qaPath, shot } from './env.mjs'
import { lastQuarter } from '../src/fork/strings.js'

import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'

const b = await boot()
const { p, errors, requests } = await setup(b)
const access = [],
  issues = []
const item = (s) => p.locator(s).first()
const wait = (s) => item(s).waitFor({ state: 'visible' })
const text = (s) => item(s).innerText()
const where = () => p.evaluate(() => JSON.parse(localStorage.getItem('yuanqi.local.2026.v2')))
const close = async () => {
  await p.keyboard.press('Escape')
  await p.locator('dialog[open]').waitFor({ state: 'detached' })
}
const click = async (s) => {
  if (mobile) await item(s).tap()
  else await item(s).click()
  await ready(p)
}
const jump = async (hash, sel) => {
  await p.goto(target + '#' + hash)
  await wait(sel)
  await ready(p)
}
const inspect = async (n) => {
  await ready(p)
  const result = await p.evaluate(async (run) => {
    const el = document.querySelector('dialog[open]') || document.documentElement
    const width = el.scrollWidth - el.clientWidth
    const words = el.innerText
    const flags = run
      ? (
          await axe.run({
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }
          })
        ).violations.map((t) => [t.id, t.nodes[0].target, t.nodes[0].failureSummary])
      : []
    return { width, empty: /NaN|undefined|\[object Object\]/u.test(words), flags }
  }, engine === 'chrome')
  assert(result.width < 2, n + ' width ' + result.width)
  assert.equal(result.empty, false, n + ' missing word')
  for (let f of result.flags) {
    issues.push([n, ...f])
    console.log('flag', n, JSON.stringify(f).slice(0, 235))
  }
  access.push({ n, ...result })
  if (process.env.PROOF === '1') await shot(p, '-fork-' + n, true)
}
const files = async (s, guess, q = p) => {
  const [dl] = await Promise.all([q.waitForEvent('download'), q.locator(s).first().click()])
  const fn = qaPath('-fork-' + guess + '.html')
  assert.equal(await dl.failure(), null)
  await dl.saveAs(fn)
  return fn
}
const verify = async (split, mode) => {
  const cases = await p.evaluate(
    (mode) => {
      const $ = (s) => document.querySelector(s)
      if (mode !== -1) $('[data-retune="' + mode + '"]').click()
      const key = (k) =>
        $('.fork-handle').dispatchEvent(new KeyboardEvent('keydown', { bubbles: true, key: k }))
      const out = []
      for (let i = -20; i <= 20; i++) {
        key(i === -20 ? 'Home' : 'ArrowUp')
        const control = $('.fork-handle')
        const paths = Array.from(document.querySelectorAll('.curve-ink')).map((path) => {
          const d = path.getPointAtLength(path.getTotalLength())
          return [d.x, d.y]
        })
        const m = $('.tracks').viewBox.baseVal.width
        const values = Array.from(document.querySelectorAll('.readout b')).map((el) => el.textContent)
        out.push({ i, value: +control.getAttribute('aria-valuenow'), paths, m, values })
      }
      return out
    },
    split ? mode : -1
  )
  assert.equal(cases.length, 41)
  for (const { i, value, paths, m, values } of cases) {
    assert.equal(i, value)
    const out = lastQuarter(split, i, mode)
    assert.deepEqual(
      values,
      out.map((v) => v.end.toFixed(3))
    )
    assert.equal(paths.length, split ? (mode === 2 ? 2 : 1) : i ? 3 : 1)
    for (let [j, [x, y]] of paths.entries()) {
      assert(Math.abs(x - (m === 920 ? 752 : 1216)) < 0.05)
      assert(Math.abs(y - ((split ? 304 : 375) + (1 - out[j].end) * (split ? 338 : 420))) < 0.02)
      assert(y > 157 && y < 590)
    }
  }
}
const tap = async (i) => click('[data-tug="' + i + '"]')
const levels = async (arr) => assert.deepEqual(await p.locator('.readout b').allTextContents(), arr)
try {
  await jump('6', '.stock-figure')
  if (engine === 'chrome') await p.addScriptTag({ path: resolve('node_modules/axe-core/axe.min.js') })
  await click('a[href="#leaf/tone"]')
  await wait('.fork-handle')
  await p.evaluate(() => document.querySelector('.soundboard').decode())
  await inspect('still')
  await levels(['1.000', '1.000', '1.000'])
  assert.equal(await p.locator('.curve-ink').count(), 0)
  await click('[data-wait]')
  await inspect('same')
  assert.equal(await p.locator('.curve-ink').count(), 1)
  if (!mobile || engine === 'chrome') {
    const r = await item('.fork-handle').boundingBox()
    const q = await item('.tracks').boundingBox()
    const x = r.x + r.width * 0.5,
      y = r.y + r.height * 0.5
    const travel = q.height * 0.056
    if (mobile) {
      const c = await p.context().newCDPSession(p)
      const touch = (type, y) =>
        c.send('Input.dispatchTouchEvent', { type, touchPoints: y ? [{ x, y }] : [] })
      await touch('touchStart', y)
      for (let step = 1; step <= 10; step++) await touch('touchMove', y - (travel * step) / 10)
      await touch('touchEnd')
      await c.detach()
    } else {
      await p.mouse.move(x, y)
      await p.mouse.down()
      await p.mouse.move(x, y - travel, { steps: 7 })
      await p.mouse.up()
    }
    await ready(p)
    const d = +(await item('.fork-handle').getAttribute('aria-valuenow'))
    assert(Math.abs(d - 10) <= 1, 'drag to 10: ' + d)
  }
  await tap(10)
  await inspect('gain')
  await levels(['1.030', '1.100', '1.220'])
  await tap(-10)
  await inspect('loss')
  await levels(['0.969', '0.900', '0.808'])
  await click('[data-calculation]')
  await wait('.fork-table')
  assert.equal(await p.locator('.fork-table tbody tr').count(), 9)
  assert.match(await text('.fork-table'), /0\.8082/)
  await inspect('model')
  await close()
  await verify(false, 0)
  await inspect('max')
  await tap(10)
  await click('.fork-next')
  await wait('.fork-ratios')
  await inspect('twin')
  for (let step of [0, 1, 2]) {
    await tap(0)
    await click('[data-retune="' + step + '"]')
    await levels(
      [
        ['1.000', '1.000'],
        ['0.619', '0.619'],
        ['0.383', '1.000']
      ][step]
    )
    await inspect('turn' + step)
    await verify(true, step)
  }
  await tap(-10)
  await inspect('both')
  await click('[data-calculation]')
  assert.equal(await p.locator('.fork-table tbody tr').count(), 9)
  await inspect('second')
  await close()
  await click('[data-ear]')
  await wait('.sounding')
  await click('[data-ear]')
  await item('.sounding').waitFor({ state: 'detached' })
  await click('[data-do="sound"]')
  await jump('leaf/tone', '.turn-drum')
  await levels(['1.030', '1.100', '1.220'])
  await click('[data-wait]')
  assert.equal(await p.locator('.curve-ink').count(), 0)
  await p.emulateMedia({ reducedMotion: 'no-preference' })
  await p.evaluate(() => {
    window.plotFrames = []
    new MutationObserver(() => {
      const line = document.querySelector('.curve-ink')
      if (line) plotFrames.push(line.getTotalLength())
    }).observe(document.querySelector('.traces'), { childList: true })
  })
  await tap(-10)
  await p.waitForFunction(() => window.plotFrames.at(-1) >= 291.99)
  await p.waitForFunction(() => document.querySelectorAll('.traces [data-track=kite]').length === 4)
  assert((await p.evaluate(() => new Set(window.plotFrames).size)) > 2)
  await jump('6', '.stock-figure')
  await click('[data-do="notes"]')
  await wait('#overlay[open]')
  const data = readFileSync(await files('[data-do="export"]', 'record'), 'utf8')
  assert(data.includes('0.8082') && data.includes('都调到 0.60'))
  assert.deepEqual(errors.concat(requests), [])
  writeFileSync(qaPath('-fork-access.json'), JSON.stringify(access, null, 2))
  console.log(
    engine,
    mobile ? 'touch' : 'desktop',
    '164 settings plot vs readouts, sound trigger, motion + report;',
    access.length,
    'scenes, flags',
    issues.length
  )
  assert.deepEqual(issues, [])
} catch (e) {
  console.error(e, errors, requests)
  await shot(p, '-fork-fail', true)
  process.exitCode = 1
} finally {
  await b.close()
}
