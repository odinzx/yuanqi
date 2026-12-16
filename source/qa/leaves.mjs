import { boot, setup, target, mobile, engine, qaPath, shot, ready } from './env.mjs'
import { canonical, infer } from '../src/leaf/ledger.js'
import { unwrap, wrap, limit } from '../src/leaf/post.js'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import 'node:path'
const b = await boot()
const trace = []
const test = await setup(b),
  { p, ctx, errors, requests, notices } = test
const storage = 'yuanqi.local.2026.v2'
const state = (page = p) => page.evaluate((k) => JSON.parse(localStorage.getItem(k)), storage)
const goto = async (page, hash) => {
  await page.goto(target + hash)
  await page.waitForFunction((h) => location.hash === h, hash)
  await ready(page)
}
const wait = (s, page = p) => page.locator(s).first().waitFor({ state: 'visible', timeout: 5500 })
const loc = (s, page = p) => page.locator(s).first()
const cmd = (k) => '[data-do="' + k + '"]'
const checkVisible = async (page = p) => {
  await ready(page)
  const body = await page.locator('body').innerText()
  assert(!/undefined|\[object Object\]|NaN/.test(body), 'A dynamic text was not bound: ' + body.slice(0, 210))
  const geom = await page.evaluate(() => {
    const box = document.querySelector('dialog[open]') || document.documentElement
    return [box.scrollWidth, box.clientWidth]
  })
  assert(geom[0] <= geom[1] + 2, 'Unexpected width ' + geom.join(' vs ') + page.url().split('#').at(-1))
}
const click = async (s, page = p) => {
  const el = loc(s, page)
  trace.push(s)
  if (mobile) await el.tap()
  else await el.click()
}
const hit = (s, page = p) => click(cmd(s), page)
const txt = async (s, page = p) => (await loc(s, page).innerText()).trim()
const see = async (s, re, page = p) => {
  await wait(s, page)
  assert.match(await txt(s, page), re)
}
const fill = async (k, v) => {
  trace.push(k)
  await loc('#write-' + k).fill(String(v))
}
const slider = async (s, v, page = p) => {
  await loc(s, page).evaluate((t, n) => {
    t.value = String(n)
    t.dispatchEvent(new Event('input', { bubbles: true }))
    t.dispatchEvent(new Event('change', { bubbles: true }))
  }, v)
}
const pins = async (page = p) =>
  page.locator('.cross-dot span').evaluateAll((es) => es.map((el) => +el.textContent))
const pic = async (n, page = p) => {
  await checkVisible(page)
  if (process.env.LEAF_SHOTS === '1') await shot(page, '-leaf-' + n, n.includes('long'))
}
const capture = async (s, name, page = p) => {
  const [d] = await Promise.all([page.waitForEvent('download'), click(s, page)])
  const path = qaPath('-' + name)
  await d.saveAs(path)
  return path
}
let visitor
try {
  await goto(p, '#home')
  await wait('.paper-show')
  const ready3d = await p
    .waitForFunction(() => document.querySelector('.has-model') !== null, null, { timeout: 2600 })
    .then(() => true)
    .catch(() => false)
  console.log('Three dimensional cover', ready3d)
  await pic('start')
  await slider('.scrub', 22)
  await see('.browse-open', /经验复利/)
  await click('.browse-open')
  await see('.slide-meta', /经验复利/)
  await hit('close')
  await click('.press-actions a.primary')
  await wait('.nocturne')
  await see('.night-page h1', /19/)
  await pic('guess')
  await hit('wGuess:0')
  await see('.night-page h1', /36/)
  await hit('wInspect')
  await see('#overlay', /18 分钟/)
  await hit('wOrder:1')
  await see('#overlay', /第 02 单/)
  await hit('close')
  await hit('wStep:2')
  await see('.lesson-lede', /144 分钟/)
  await hit('wSplit')
  await see('#overlay', /348/)
  await hit('close')
  await hit('wStep:3')
  await slider('#repeat-n', 16)
  await see('.work-diff', /少用 6 分钟/)
  await hit('wPolicy:4')
  await slider('#repeat-n', 7)
  await see('.work-diff', /少用 2 分钟/)
  await pic('better')
  await slider('#repeat-n', 1)
  await hit('wPolicy:3')
  await hit('wAttach')
  await wait('.letter-piece')
  await see('.reader-reply', /19 条用例/)
  await see('.reader-reply', /144/)
  await see('.answer-index', /三本账/)
  await pic('saved')
  const initial = await state(),
    lab = initial.leaves[0].record
  assert.equal(initial.leaves.length, 1)
  assert.equal(infer(lab).tone, 'trade')
  await hit('leafPaper:' + lab.id)
  await wait('.glass')
  await hit('plainInk')
  await see('.plain-letter', /144|240/)
  await hit('close')
  await hit('leafCompare:' + lab.id)
  await wait('.cross-page')
  assert.deepEqual(await pins(), [22, 98])
  await see('.cross-explain', /教学演算/)
  await pic('route')
  await hit('inkPath')
  assert.deepEqual(await pins(), [22, 62, 98])
  await see('#compare-layer', /已关/)
  await hit('inkPath')
  assert.deepEqual(await pins(), [22, 98])
  await hit('keepLine')
  await hit('crossRead:22')
  await see('.ink-margin', /续页/)
  await hit('bridge')
  await hit('atlas')
  await wait('[data-ink-count="1"]')
  await pic('atlas')
  await hit('close')
  await hit('unstitch:' + lab.id)
  assert.equal((await state()).leaves[0].on, false)
  await hit('leafCompare:' + lab.id)
  assert.deepEqual(await pins(), [22, 62, 98])
  await hit('close')
  await hit('unstitch:' + lab.id)
  await click('.leaf-wordmark')
  await wait('.paper-show')
  await p.locator('.held path').first().waitFor({ state: 'attached' })
  await see('.press-epigraph', /22 页和第 98/)
  await pic('home-linked')
  await click('.press-actions a.primary')
  await wait('.single-folio')
  await hit('leafAgain:' + lab.id)
  await wait('#write-name')
  await fill('name', '复核要不要提前')
  const injection = '甲 + 乙 <script>window.SHOULD_NOT_RUN=1<\/script> & 同批复核'
  await fill('bet', injection)
  await hit('inkSeal:pre')
  await wait('#write-count')
  await hit('inkLater')
  await wait('.unfinished')
  await p.reload()
  await wait('.unfinished')
  await click('.unfinished')
  await wait('#write-count')
  assert.equal(await p.locator('#write-name').count(), 0)
  assert((await txt('.folded-bet')).includes(injection))
  for (let [k, v] of Object.entries({
    count: 12,
    oldTime: 120.3,
    newTime: 80.7,
    oldFails: 2,
    newFails: 13,
    proof: '同一批题，交换两位复核员。',
    doubt: '换人还会一样吗？'
  }))
    await fill(k, v)
  await hit('inkCommit')
  await see('.ink-error', /不能多于/)
  await fill('newFails', 1)
  await pic('numbers-long')
  await hit('inkCommit')
  await wait('.reader-reply')
  assert.equal(await p.evaluate(() => window.SHOULD_NOT_RUN), undefined)
  const pair = (await state()).leaves[0].record
  assert.equal(pair.parent, lab.id)
  assert.equal(infer(pair).tone, 'yes')
  assert.equal(pair.first, true)
  await see('.answer-index', /不同判读/)
  await pic('compare')
  await hit('leafAgain:' + pair.id)
  await wait('#write-name')
  await hit('inkKind:story')
  await fill('name', '交给另一位同事')
  await fill('bet', '另一位同事也能独立交付。')
  await hit('inkSeal:post')
  await hit('inkEvent:miss')
  await fill('proof', '新版本更改了字段定义，旧记录少了一种例外。')
  await hit('inkCommit')
  await wait('.reader-reply')
  const story = (await state()).leaves[0].record
  assert.equal(story.parent, pair.id)
  assert.equal(story.first, false)
  assert.equal(infer(story).tone, 'no')
  assert.equal((await state()).leaves.length, 3)
  await pic('reply')
  await hit('leafPack:' + story.id)
  await wait('#pack-down a')
  const png = await capture('#pack-down a', 'receive.png')
  const bytes = readFileSync(png)
  assert.equal(canonical(unwrap(bytes)), canonical(story))
  assert(!bytes.includes(Buffer.from('SHOULD_NOT_RUN')))
  assert(!bytes.includes(Buffer.from(lab.id)))
  assert(!bytes.includes(Buffer.from('复核要不要提前')))
  const broken = Buffer.from(bytes)
  broken[broken.length - 19] ^= 1
  assert.throws(() => unwrap(broken))
  assert.throws(() => unwrap(bytes.subarray(0, -2)))
  assert.throws(() => unwrap(new Uint8Array(limit + 1)))
  const hitNotice = async (text) => see('.inbox-status', text, visitor.p)
  visitor = await setup(b)
  const other = visitor.p
  await goto(other, '#leaf/receive')
  const send = async (buffer = bytes) =>
    other
      .locator('.choose-file input')
      .setInputFiles({ name: '续页.png', mimeType: 'image/png', buffer: Buffer.from(buffer) })
  await send(broken)
  await hitNotice(/校验|不完整/)
  await send()
  await hitNotice(/尚未核实/)
  assert.equal((await state(other)).leaves.length, 0)
  await pic('import', other)
  await hit('returnMail', other)
  await wait('.envelope', other)
  assert.equal((await state(other)).leaves.length, 0)
  await send()
  await hit('receiveInk', other)
  await wait('.reader-reply', other)
  const got = (await state(other)).leaves
  assert.equal(got.length, 1)
  assert.equal(got[0].received, true)
  assert.equal(canonical(got[0].record), canonical(story))
  await goto(other, '#leaf/receive')
  await send()
  await hitNotice(/已经在/)
  assert.equal(await other.locator('[data-do="receiveInk"]').count(), 0)
  await send(wrap(bytes, { ...story, proof: '更新过的正文' }))
  await hitNotice(/差异/)
  assert.equal((await state(other)).leaves.length, 1)
  await send(wrap(bytes, pair))
  await hit('receiveInk', other)
  await wait('.reader-reply', other)
  assert.equal(await other.evaluate(() => window.SHOULD_NOT_RUN), undefined)
  assert.equal((await state(other)).leaves.length, 2)
  await hit('leafErase:' + pair.id, other)
  await hit('leafRemove:' + pair.id, other)
  await wait('.letter-case', other)
  assert.equal((await state(other)).leaves.length, 1)
  await hit('close')
  await goto(p, '#8/draft')
  await p.locator('[data-draft=name]').first().fill('只带我的名称')
  await click('a[href="#leaf/workshop"]')
  await wait('#write-name')
  assert.equal(await p.inputValue('#write-name'), '只带我的名称')
  await hit('inkDiscard')
  await hit('inkAbandon')
  await wait('.letter-case')
  await click('.letter-list-row a')
  await wait('.reader-reply')
  await click('.leaf-tail button[data-do="notes"]')
  await wait('.memo-leaf')
  const printed = await capture(cmd('export'), 'leaf-notes.html')
  assert(!readFileSync(printed, 'utf8').includes('undefined'))
  assert(!readFileSync(printed, 'utf8').includes('<script>window.SHOULD_NOT_RUN'))
  await click('details.carry summary')
  const copy = await capture(cmd('carry'), 'saved-book.html')
  const child = await ctx.newPage()
  await child.goto(pathToFileURL(copy).href)
  await wait('.reader-reply', child)
  await see('.reader-reply', /交给另一位同事/, child)
  await checkVisible(child)
  assert.equal(await child.evaluate(() => window.SHOULD_NOT_RUN), undefined)
  await child.close()
  assert.deepEqual(errors, [])
  assert.deepEqual(requests, [])
  assert.deepEqual(visitor.errors, [])
  assert.deepEqual(visitor.requests, [])
  console.log(
    engine,
    mobile ? 'touch' : 'desk',
    trace.length,
    'actions, original, wager, comparison, three editions, PNG, private copy and print. PNG bytes',
    bytes.length,
    'Notices',
    notices.length
  )
} catch (e) {
  console.error(trace.slice(-8), await p.evaluate(() => location.hash), errors)
  try {
    await shot(p, '-leaf-error')
  } catch {}
  throw e
} finally {
  if (visitor) await visitor.ctx.close()
  await b.close()
}
