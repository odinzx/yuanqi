import { boot, setup, target, mobile, engine, ready, qaPath, shot } from './env.mjs'
import { scene, finding } from '../src/bell/night.js'
import { check, canonical, infer } from '../src/leaf/ledger.js'
import { unwrap } from '../src/leaf/post.js'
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
  if (process.env.PROOF === '1') await shot(p, '-telephone-' + n, true)
}
const original = async (el, n) => {
  const [dl] = await Promise.all([p.waitForEvent('download'), click(el)])
  const out = qaPath('-telephone-' + n + '.png')
  await dl.saveAs(out)
  return out
}
try {
  p.setDefaultTimeout(9000)
  await jump('home', '.press-cover')
  if (engine === 'chrome') await p.addScriptTag({ path: resolve('node_modules/axe-core/axe.min.js') })
  await click('[data-do="menu"]')
  await click('[data-do="special:leaf/call"]')
  await wait('.receiver')
  await inspect('lobby')
  assert.equal(await item('.receiver').getAttribute('aria-pressed'), 'false')
  if (!mobile) {
    await item('.receiver').focus()
    await p.keyboard.press('Enter')
    await wait('.on-line')
    await p.keyboard.press('Space')
    await wait('[data-hoist]')
    await p.emulateMedia({ reducedMotion: 'no-preference' })
    await p.evaluate(() => {
      window.framesSeen = []
      const img = document.querySelector('.bakelite')
      const observe = new MutationObserver(() => window.framesSeen.push(img.src.length))
      observe.observe(img, { attributes: true, attributeFilter: ['src'] })
    })
    const box = await item('.receiver').boundingBox()
    const mid = box.x + box.width * 0.52
    await p.mouse.move(mid, box.y + box.height * 0.34)
    await p.mouse.down()
    await p.mouse.move(mid, box.y + box.height * 0.145, { steps: 12 })
    await p.mouse.up()
    await p.waitForFunction(() => document.querySelector('.receiver[aria-pressed=true]:not(.in-transit)'))
    assert((await p.evaluate(() => new Set(window.framesSeen).size)) >= 3)
    await p.emulateMedia({ reducedMotion: 'reduce' })
  } else await click('.receiver')
  await wait('.on-line')
  await inspect('voice')
  await click('[data-do="callRules"]')
  await inspect('rules')
  await close()
  await click('.phone-tools .brass-go')
  await wait('.statement')
  await inspect('docket')
  await click('[data-sign="1"]')
  await wait('.booking[data-night]')
  await inspect('fifteen')
  const total = async (n) => {
    assert.equal(await p.locator('.stamp[data-hit=true]').count(), n)
    assert.equal(await text('.docket-left h1 b'), String(n))
  }
  await total(15)
  for (const [i, n] of [
    [4, 7],
    [1, 3],
    [2, 1],
    [1, 3],
    [2, 7],
    [4, 15],
    [1, 7],
    [2, 3]
  ]) {
    await click('[data-check="' + i + '"]')
    await total(n)
    if (n === 1) await inspect('one')
  }
  await click('[data-night="7"]')
  await wait('.pbx')
  await inspect('desk')
  await click('.call-bottom a')
  await wait('.docket-left')
  await total(3)
  await click('[data-check="4"]')
  await total(1)
  await click('.docket-join a')
  await wait('.probe-target')
  const state = async (m) => {
    const lights = await p.evaluate(() =>
      [...document.querySelectorAll('[data-room]')].map((b) => [
        b.getAttribute('aria-label'),
        ...[...b.querySelectorAll('[data-channel]')].map((x) => x.dataset.on === 'true')
      ])
    )
    const r = scene(m)
    const mask = await p.evaluate(() =>
      [...document.querySelectorAll('[data-wire][aria-checked=true]')].reduce(
        (a, b) => a + +b.dataset.wire,
        0
      )
    )
    assert.equal(mask, m)
    assert.equal(lights.length, 12)
    for (let i = 0; i < 12; i++) {
      const [label, ...flags] = lights[i]
      assert.deepEqual(flags, [r.old.trace[i].ring, r.fresh.trace[i].ring])
      assert(label.startsWith(String(501 + i)))
    }
    assert.deepEqual(
      await p.locator('.meter-line b').allTextContents(),
      [r.old, r.fresh].flatMap((x) => [
        x.wrong + ' / ' + x.revoked,
        x.missed + ' / ' + x.wanted,
        x.manual + ' 间'
      ])
    )
    assert.equal(await text('.probe-summary h2'), finding(m)[0])
  }
  let m = 5
  await state(m)
  await inspect('different')
  await click('[data-solve]')
  await inspect('hint')
  for (const flag of [1, 2, 1, 4, 1, 2, 1, 4]) {
    m ^= flag
    await click('[data-wire="' + flag + '"]')
    await state(m)
    if (m === 0) await inspect('quiet')
    if (m === 4) assert.match(await text('.ratio-help'), /没有可算/)
  }
  await click('[data-solve]')
  for (let j = 0; j < 12; j++) {
    const room = 501 + j
    await click('[data-room="' + room + '"]')
    assert.equal(await text('.trace-caption b'), String(room))
    assert.equal(await text('[data-pair="0"] b'), j % 3 === 1 ? '误响' : '响')
    assert.equal(await text('[data-pair="1"] b'), j % 3 === 1 ? '静' : '响')
  }
  await click('[data-room="508"]')
  if (engine === 'chrome') {
    await click('[data-listen]')
    await wait('[data-do="sound"][aria-pressed=true]')
    await p.waitForTimeout(70)
    await click('[data-do="sound"]')
    await wait('[data-do="sound"][aria-pressed=false]')
  }
  await click('[data-call-save]')
  await wait('.paper-preview')
  await p.waitForFunction(() => document.querySelector('.paper-preview')?.dataset.inkEnd)
  const first = (await where()).leaves[0].record
  assert.equal(first.mask, 5)
  assert.equal(first.kind, 'call')
  assert.equal(infer(first).tone, 'yes')
  assert(+(await item('.paper-preview').getAttribute('data-ink-end')) <= 2076)
  await inspect('folio')
  await click('[data-do^="leafPack:"]')
  await wait('#pack-down a')
  const path = await original('#pack-down a', 'wakeup')
  const e = unwrap(new Uint8Array(readFileSync(path)))
  assert.equal(check(e), '')
  assert.equal(canonical(first), canonical(e))
  await close()
  await click('.replay-shift')
  await wait('.pbx')
  await state(5)
  await click('[data-call-save]')
  await wait('.reader-reply')
  assert.equal((await where()).leaves.length, 1)
  await jump('leaf/call/test/7', '.pbx')
  await click('[data-call-save]')
  await wait('.duet-open')
  await click('.duet-open')
  await wait('.double-item')
  await inspect('two')
  assert.match(await text('.context-why'), /人工复核/)
  await jump('leaf/reply/' + first.id, '#write-name')
  assert.equal(await item('#write-name').inputValue(), '')
  const incoming = await setup(b)
  await incoming.p.goto(target + '#leaf/receive')
  await incoming.p.locator('.choose-file input').setInputFiles(path)
  await incoming.p.locator('.mail-confirm').waitFor({ state: 'visible' })
  assert.match(await incoming.p.locator('.inbox-status').innerText(), /模拟数据/)
  await incoming.p.locator('[data-do=receiveInk]').click()
  await incoming.p.locator('.replay-shift').waitFor({ state: 'visible' })
  assert.match(await incoming.p.locator('.leaf-origin').first().innerText(), /收到的演算/)
  await incoming.p.locator('.replay-shift').click()
  await incoming.p.locator('.pbx').waitFor({ state: 'visible' })
  assert.equal(await incoming.p.locator('[data-diff=true]').count(), 4)
  assert.deepEqual(incoming.errors.concat(incoming.requests), [])
  await incoming.ctx.close()
  await jump('5', '.early-call')
  await click('.early-call')
  await wait('.receiver')
  assert.deepEqual(errors.concat(requests), [])
  writeFileSync(qaPath('-telephone-access.json'), JSON.stringify(access, null, 2))
  console.log(
    engine,
    mobile ? 'touch' : 'desktop',
    'call, 8 combinations, 192 lamps checked, PNG reopened,',
    access.length,
    'scenes, flags',
    issues.length
  )
  assert.deepEqual(issues, [])
} finally {
  await b.close()
}
