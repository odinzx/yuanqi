import { boot, setup, target, mobile, engine, ready, qaPath, shot } from './env.mjs'
import { audit, switches } from '../src/leaf/shift-table.js'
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
  if (process.env.PROOF === '1') await shot(p, '-roster-' + n, true)
}
const original = async (el, n) => {
  const [dl] = await Promise.all([p.waitForEvent('download'), click(el)])
  const out = qaPath('-roster-' + n + '.png')
  await dl.saveAs(out)
  return out
}
try {
  p.setDefaultTimeout(9000)
  await jump('home', '.press-cover')
  if (engine === 'chrome') await p.addScriptTag({ path: resolve('node_modules/axe-core/axe.min.js') })
  await click('[data-do="menu"]')
  await click('[data-do="special:leaf/shift"]')
  await wait('.ticket-art.impression')
  await inspect('labels')
  const [paper] = await Promise.all([p.waitForEvent('download'), click('.in-paper')])
  assert.equal(paper.suggestedFilename(), '换班·双人纸上实验.pdf')
  const paperPath = qaPath('-cut.pdf')
  await paper.saveAs(paperPath)
  assert(readFileSync(paperPath).equals(readFileSync('assets/handover.pdf')))

  if (!mobile) {
    const art = item('.ticket-art')
    await art.focus()
    await p.keyboard.press('Space')
    await wait('.ticket-finding')
    await p.keyboard.press('Enter')
    await wait('[data-vote]')
    const r = await art.boundingBox()
    await p.mouse.move(r.x + r.width * 0.24, r.y + r.height * 0.53)
    await p.mouse.down()
    await p.mouse.move(r.x + r.width * 0.71, r.y + r.height * 0.56, { steps: 10 })
    await p.mouse.up()
  } else await click('.ticket-art')
  await wait('.ticket-finding')
  await inspect('verso')
  for (const button of [0, 1, 2]) {
    await click('[data-vote="-1"]')
    await click('[data-vote="' + button + '"]')
    assert.match(await text('h1'), [/台账/, /吊牌/, /哪儿/][button])
  }
  await click('[data-do="shiftRule"]')
  await inspect('source')
  await close()
  await click('[data-shift-step="1"]')
  await wait('.unit-reason')
  await inspect('ledger')
  await click('[data-why]')
  await inspect('bound')
  assert.match(await text('.desk-total'), /1 \+ 1 \+ 1 = 3/)
  await close()
  await click('[data-unit="3"]')
  assert.match(await text('.unit-reason'), /3 张要文本/)
  await click('[data-col="4"]')
  await inspect('remember')
  assert.equal(await p.locator('.action-mark.correct').count(), 12)
  await click('[data-shift-step="2"]')
  await wait('.case-run')
  await inspect('transfer')
  assert.equal(await p.locator('.action-mark.wrong').count(), 6)
  assert.match(await text('.unit-reason'), /应写数字 7/)
  await click('[data-unit="2"]')
  assert.match(await text('.unit-reason'), /应写文本 007/)
  await click('[data-survey]')
  await inspect('compare')
  for (const mask of switches) {
    await click('[data-setting="' + mask + '"]')
    const stats = audit(mask).fresh
    assert.equal(await p.locator('.action-mark.correct').count(), stats.correct)
    assert.equal(await p.locator('.action-mark.wrong').count(), stats.wrong)
    assert.equal(await p.locator('.action-mark.missing').count(), stats.missing)
    assert.equal(await p.locator('.action-mark.conflict').count(), stats.conflict)
    assert.equal(
      await p.locator('[data-col][aria-pressed=true]').count(),
      (mask.toString(2).match(/1/g) || []).length
    )
  }
  await click('[data-unit="1"]')
  assert.match(await text('.unit-reason'), /找不到/)
  await click('[data-setting="4"]')
  await click('[data-save-shift]')
  await wait('.paper-preview')
  await p.waitForFunction(() => document.querySelector('.paper-preview')?.dataset.inkEnd)
  const first = (await where()).leaves[0].record
  assert.equal(first.mask, 4)
  assert.equal(infer(first).tone, 'no')
  assert(+(await item('.paper-preview').getAttribute('data-ink-end')) <= 2076)
  await inspect('folio')
  await click('[data-do^="leafPack:"]')
  await wait('#pack-down a')
  await inspect('file')
  const path = await original('#pack-down a', 'shift')
  const e = unwrap(new Uint8Array(readFileSync(path)))
  assert.equal(check(e), '')
  assert.equal(canonical(first), canonical(e))
  await close()
  await click('.replay-shift')
  await wait('[data-setting="4"][aria-pressed="true"]')
  await click('[data-save-shift]')
  await wait('.reader-reply')
  assert.equal((await where()).leaves.length, 1)
  await jump('leaf/shift/3', '[data-setting="3"][aria-pressed=true]')
  await click('[data-save-shift]')
  await wait('.duet-open')
  await click('.duet-open')
  await wait('.double-item')
  await inspect('two')
  assert.match(await text('.context-why'), /交接/)
  await jump('leaf/reply/' + first.id, '#write-name')
  assert.equal(await item('#write-name').inputValue(), '')
  await inspect('reply')
  const incoming = await setup(b)
  await incoming.p.goto(target + '#leaf/receive')
  await incoming.p.locator('.choose-file input').setInputFiles(path)
  await incoming.p.locator('.mail-confirm').waitFor({ state: 'visible' })
  assert.match(await incoming.p.locator('.inbox-status').innerText(), /模拟数据/)
  await incoming.p.locator('[data-do=receiveInk]').click()
  await incoming.p.locator('.replay-shift').waitFor({ state: 'visible' })
  assert.match(await incoming.p.locator('.leaf-origin').first().innerText(), /收到的演算/)
  const saved = (await incoming.p.evaluate(() => JSON.parse(localStorage.getItem('yuanqi.local.2026.v2'))))
    .leaves[0].record
  assert.equal(canonical(first), canonical(saved))
  assert.deepEqual(incoming.errors.concat(incoming.requests), [])
  await incoming.ctx.close()
  await jump('3', '.shift-link')
  await click('.shift-link')
  await wait('.ticket-art.impression')
  await jump('5', '.shift-link')
  await click('.shift-link')
  await wait('.ticket-art.impression')
  assert.deepEqual(errors.concat(requests), [])
  writeFileSync(qaPath('-roster-access.json'), JSON.stringify(access, null, 2))
  console.log(
    engine,
    mobile ? 'touch' : 'desktop',
    'two labels, 8 tables, re-opened on fresh reader,',
    access.length,
    'scenes, flags',
    issues.length
  )
  assert.deepEqual(issues, [])
} finally {
  await b.close()
}
