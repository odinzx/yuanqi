import { boot, setup, target, mobile, engine, qaPath, shot, ready } from './env.mjs'
import { readFileSync } from 'node:fs'
import { canonical } from '../src/leaf/ledger.js'
import { unwrap } from '../src/leaf/post.js'
import { exemplars, printRun, intervals } from '../src/leaf/overprint.js'
import assert from 'node:assert/strict'
const browser = await boot()
const { ctx, p, requests, errors } = await setup(browser)
const loc = (s) => p.locator(s).first()
const press = async (s) => (mobile ? loc(s).tap() : loc(s).click())
const wait = async (s) => loc(s).waitFor({ state: 'visible' })
const read = async (s) => loc(s).innerText()
const state = () => p.evaluate(() => JSON.parse(localStorage.getItem('yuanqi.local.2026.v2')).leaves)
const close = async () => {
  await p.keyboard.press('Escape')
  await p.locator('dialog[open]').waitFor({ state: 'detached' })
}
const shotIf = async (n) => {
  if (process.env.PROOF === '1') await shot(p, '-mail-' + n, true)
}
const jump = async (h, selector) => {
  await p.goto(target + '#' + h)
  await wait(selector)
  await ready(p)
}
const drag = async (file, sel) => {
  let f = await p.evaluateHandle(() => {
    const z = document.createElement('input')
    z.type = 'file'
    z.multiple = true
    z.style.display = 'none'
    document.body.append(z)
    return z
  })
  await f.setInputFiles(file)
  const transferred = await p.evaluateHandle((el) => {
    const d = new DataTransfer()
    for (const item of el.files) d.items.add(item)
    el.remove()
    return d
  }, f)
  for (const type of ['dragenter', 'dragover'])
    await p.dispatchEvent(sel, type, { dataTransfer: transferred })
  if (sel === '.press-cover') {
    await wait('.has-mail .press-arrival')
    await shotIf('over')
  }
  await p.dispatchEvent(sel, 'drop', { dataTransfer: transferred })
  await transferred.dispose()
  await f.dispose()
}
try {
  await jump('home', '.press-mail')
  await press('.press-mail')
  await wait('.duet-example')
  await press('.duet-example')
  await wait('.duet-desk')
  const letters = []
  for (let i = 0; i < 2; i++) {
    await press('[data-reprint="' + i + '"]')
    await wait('#take-sample')
    await press('#take-sample')
    await wait('#pack-down a')
    const [d] = await Promise.all([p.waitForEvent('download'), press('#pack-down a')])
    const file = qaPath('-letter-' + i + '.png')
    await d.saveAs(file)
    assert.equal(canonical(unwrap(readFileSync(file))), canonical(exemplars[i]))
    letters.push(file)
    await close()
  }
  assert.deepEqual(await state(), [])
  await press('.close-measure')
  assert.equal(await loc('.close-measure').getAttribute('aria-pressed'), 'true')
  await shotIf('near')
  const adjust = async (s, n) =>
    loc(s).evaluate((el, n) => {
      el.value = n
      el.dispatchEvent(new Event('input', { bubbles: true }))
    }, n)
  for (let [price, k] of [
    [8, 16],
    [10, 16],
    [7, 1],
    [7, 2],
    [7, 6],
    [0, 2],
    [16, 18],
    [16, 1]
  ]) {
    await adjust('#duet-price', price)
    await adjust('#duet-repeat', k)
    const row = printRun(price)[k - 1]
    const minutes = await p
      .locator('.cost-lines b')
      .evaluateAll((xs) => xs.map((e) => parseInt(e.textContent)))
    assert.deepEqual(minutes, [row.only.minutes, row.now.minutes, row.again.minutes])
    const c = await read('.compare-tips')
    for (const q of ['now', 'again']) for (const z of intervals(printRun(price), q)) assert.ok(c.includes(z))
  }
  await press('.go-weave a')
  await wait('.threads .pattern')
  assert.equal(await p.locator('.pattern>g').count(), 306)
  assert.equal(await p.inputValue('#weave-k'), '1')
  assert.equal(await p.inputValue('#weave-cost'), '16')
  await press('[data-pick="1"]')
  assert.match(await read('.weave-read'), /只人审/)
  assert.match(await read('.weave-read'), /104 分钟/)
  await adjust('#weave-allow', 7)
  assert.match(await read('.weave-read'), /超.*1 分钟/)
  await press('[data-pick="3"]')
  assert.match(await read('.weave-read'), /正好/)
  await press('[data-do="matrixKey"]')
  assert.match(await read('#overlay'), /120 分钟/)
  await close()
  const matrix = loc('.weft')
  await matrix.scrollIntoViewIfNeeded()
  const box = await matrix.boundingBox()
  // Hit the exact centre of k=5, cost=12. The viewport midpoint is on a row boundary.
  const position = { x: ((44 + 4 * 32) * box.width) / 614, y: ((20 + 4 * 27) * box.height) / 500 }
  if (mobile) await matrix.tap({ position })
  else await matrix.click({ position })
  assert.equal(await p.inputValue('#weave-cost'), '12')
  assert.equal(await p.inputValue('#weave-k'), '5')
  await adjust('#weave-cost', 1)
  await adjust('#weave-k', 16)
  await adjust('#weave-allow', 0)
  assert.match(await read('.weave-read'), /两种写法都可以/)
  await press('#to-slice')
  await wait('#duet-repeat')
  assert.equal(await p.inputValue('#duet-repeat'), '16')
  assert.equal(await p.inputValue('#duet-price'), '1')
  await press('[data-reprint="0"]')
  await wait('.glass canvas')
  await press('[data-do="plainInk"]')
  assert.match(await read('.plain-letter'), /240/)
  await close()
  await press('.take-letter')
  assert.equal(await p.inputValue('#duet-repeat'), '1')
  assert.equal(await p.inputValue('#duet-price'), '8')
  await press('[data-do="plateKey"]')
  await press('[data-do="special:leaf/trial"]')
  await wait('.tally')
  await jump('home', '.press-cover')
  if (!mobile) {
    await drag([letters[0], letters[1]], '.press-cover')
    assert.deepEqual(await state(), [])
    await drag(letters[0], '.press-cover')
  } else {
    await press('.press-mail')
    await loc('.choose-file input').setInputFiles(letters[0])
  }
  await wait('[data-do="receiveInk"]')
  assert.deepEqual(await state(), [])
  assert.match(await read('.inbox-status'), /演算|复算/)
  await press('[data-do="receiveInk"]')
  await wait('.single-folio')
  assert.match(await read('.answer-index'), /43/)
  assert.equal((await state()).length, 1)
  if (!mobile) await drag(letters[1], '.single-folio')
  else {
    await press('a[href="#leaf/receive"]')
    await loc('.choose-file input').setInputFiles(letters[1])
  }
  await wait('[data-do="receiveInk"]')
  assert.equal((await state()).length, 1)
  await press('[data-do="receiveInk"]')
  await wait('.duet-open')
  assert.equal((await state()).length, 2)
  assert.match(await read('.answer-index'), /52/)
  await shotIf('paired')
  await press('.leaf-wordmark')
  await wait('.press-cover')
  await p.waitForFunction(() => document.querySelectorAll('.held path').length === 4)
  assert.match(await read('.press-epigraph'), /两种/)
  await shotIf('threads')
  await press('.press-actions .primary')
  await wait('.duet-desk')
  assert.equal(await p.locator('[data-reprint]').count(), 0)
  assert.equal(await p.locator('.dyad a').count(), 2)
  await press('.go-weave a')
  await wait('.weave-cap')
  await press('[data-pick="2"]')
  await press('#to-slice')
  await wait('.dyad a')
  assert.equal(await p.inputValue('#duet-repeat'), '6')
  assert.equal(await p.locator('.dyad a').count(), 2)
  assert.equal(await p.locator('[data-reprint]').count(), 0)
  await press('.dyad a')
  await wait('.single-folio')
  await press('[data-do^="unstitch:"]')
  assert.equal((await state()).filter((l) => l.on).length, 1)
  await press('.leaf-mast a[href="#leaf/archive"]')
  await wait('.letter-case')
  await p.locator('.letter-list-row a').nth(1).click()
  await wait('.reader-reply')
  assert.match(await read('.answer-index'), /43/)
  await jump('leaf/write', '#quill')
  await loc('#write-name').fill('串读后的一点怀疑')
  await loc('#write-bet').fill('把第一次的记录直接交给另一位同事。')
  await press('[data-do="inkSeal:pre"]')
  await loc('#write-proof').fill('他发现规则已变，旧用例使新任务失败。')
  await press('[data-do="inkEvent:miss"]')
  await press('[data-do="inkCommit"]')
  await wait('.reader-reply')
  await press('.duet-open')
  await wait('.facing')
  assert.match(await read('.context-why'), /演算/)
  await shotIf('mixed')
  assert.deepEqual(requests, [])
  assert.deepEqual(errors, [])
  console.log(
    engine,
    mobile ? 'touch' : 'desktop',
    'two letters confirmed, zoom and sensitivities, selective intake, changed reading 43 → 52 → 43 and a mixed pair verified'
  )
} catch (e) {
  console.error(await p.evaluate(() => location.hash), errors, requests)
  await shot(p, '-mail-error')
  throw e
} finally {
  await browser.close()
}
