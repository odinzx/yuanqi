import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { boot, setup, ready, engine, mobile, qaPath, shot } from './env.mjs'
import { seal, unseal } from '../src/reprise/register.js'
import { makeTicket, scenario, topics } from '../src/reprise/conditions.js'
const b = await boot(),
  { p, ctx, requests, errors } = await setup(b)
const base = pathToFileURL(resolve(process.env.DIST_DIR || 'dist', '从这里开始.html')).href
const c = (q) => p.locator(q).first(),
  tap = (q) => (mobile ? c(q).tap() : c(q).click())
const stamp = async () => unseal(await c('#ticket-number').textContent())
const set = (key, n) =>
  c(key).evaluate((el, n) => {
    el.value = n
    el.dispatchEvent(new Event('input', { bubbles: true }))
  }, n)
const shots = [],
  out = []
async function inspect(n) {
  await ready(p)
  if (process.env.PROOF) await shot(p, '-ticket-' + n)
  if (engine === 'chrome') {
    const list = await p.evaluate(async () => {
      const a = await window.axe.run({
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }
      })
      return a.violations.map((x) => [x.id, x.nodes.map((n) => [n.target, n.failureSummary])])
    })
    if (list.length) shots.push([n, list])
  }
}
async function save(t, id) {
  const [file] = await Promise.all([p.waitForEvent('download', { timeout: 12000 }), tap('#keep-stub')])
  const name = qaPath('-ticket-' + id + '.png')
  await file.saveAs(name)
  const bytes = readFileSync(name)
  assert.equal(bytes.readUInt32BE(16), 1920)
  assert.equal(bytes.readUInt32BE(20), 3200)
  assert(file.suggestedFilename().includes(seal(t)))
  assert(bytes.length < 16 * 1024 * 1024)
  console.log('Downloaded', id, seal(t), bytes.length, 'bytes')
  return name
}
const after = (q) => c(q).waitFor({ state: 'visible' })
const close = async () => {
  await tap('#leave-tickets')
  await c('#ticketDesk').waitFor({ state: 'hidden' })
  await ready(p)
}
const open = async (q) => {
  await tap(q)
  await c('#ticketDesk').waitFor()
  await ready(p)
}
const check = async (t) => assert.deepEqual(await stamp(), t)
try {
  await p.goto(base)
  await p.evaluate(() => {
    const e = document.createElement('input')
    e.id = 'test-reencode'
    e.type = 'file'
    e.hidden = true
    document.body.append(e)
  })
  if (engine === 'chrome') await p.addScriptTag({ path: resolve('node_modules/axe-core/axe.min.js') })
  for (let id of [0, 1]) {
    const t = makeTicket(id)
    if (!(await c('#more').evaluate((el) => el.open))) await tap('#more summary')
    await tap(`[data-read="${id}"]`)
    for (let k = 0; k < 4; k++) {
      await tap(`[data-where="${k}"]`)
      const [key, , values] = topics[id][k],
        at = id ? [0, 1, 0, 2][k] : [0, 2, 1, 1][k]
      t.a[k] = at
      await tap(`[data-attr="${key}"][data-vote="${values[at]}"]`)
      await tap(`[data-attr="${key}"][data-vote="${values[(at + 1) % values.length]}"]`)
      if (id && k === 1) await set('#gate-k', (t.k = 15))
      if (id && k === 2) await set('#gate-cost', (t.cost = 7))
      if (id && k === 3) {
        await set('#gate-k', 17)
        await set('#gate-cost', 14)
      }
      await tap('#roll')
    }
    await open('#stubNow')
    await check(t)
    assert(await c('#ticketArt').evaluate((el) => el.width > 1000))
    await inspect('original-' + id)
    const start = await save(t, 'first' + id)
    for (const n of [0, 1, 2, 3]) {
      await tap(`[data-ticket-row="${n}"]`)
      const { a, b } = scenario(t, n)
      assert.equal(await c('#ticket-question').textContent(), b.question)
      assert((await c('.my-call').textContent()).includes(a.options[t.a[n]]))
      await tap(`[data-restamp="${b.result}"]`)
      t.b[n] = b.result
      assert((await c('.reply-stamp').textContent()).includes(b.why))
      await check(t)
      if (n === 2) await inspect('b-' + id)
      await tap('[data-side="a"]')
      assert((await c('.reply-stamp').textContent()).includes(a.why))
      await tap('[data-side="b"]')
    }
    await tap('[data-flip-end]')
    assert.equal(await p.locator('.pass-review button').count(), 4)
    await inspect('final-' + id)
    const done = await save(t, 'final' + id)
    await close()
    assert(await c('#theater').isVisible())
    await open('#stubNow')
    await check(t)
    await close()
    await tap('#leave')
    await c('#theater').waitFor({ state: 'hidden' })
    await open('#redeem')
    await inspect('recover-' + id)
    await c('#pass-code').fill('D0000414B2B4')
    await tap('#givenTicket button[type=submit]')
    assert((await c('#ticket-msg').textContent()).includes('检票孔'))
    await c('#pass-code').fill(seal(t).replaceAll(' ', '-').toLowerCase())
    await tap('#givenTicket button[type=submit]')
    await check(t)
    await close()
    for (let copy of [start, done, 'jpeg', 'webp']) {
      await open('#redeem')
      if (copy === 'jpeg' || copy === 'webp') {
        await c('#test-reencode').setInputFiles(done)
        const data = await p.evaluate(async (type) => {
          const url = URL.createObjectURL(document.getElementById('test-reencode').files[0])
          const img = new Image()
          img.src = url
          await img.decode()
          const c = document.createElement('canvas')
          c.width = type === 'webp' ? 258 : 384
          c.height = Math.round((c.width * 5) / 3)
          const x = c.getContext('2d')
          x.fillStyle = '#e5d9c7'
          x.fillRect(0, 0, c.width, c.height)
          x.drawImage(img, 0, 0, c.width, c.height)
          URL.revokeObjectURL(url)
          return c.toDataURL('image/' + type, 0.56)
        }, copy)
        const type = data.split(';')[0].slice(5)
        await c('#ticket-file').setInputFiles({
          name: 'small.' + type.split('/')[1],
          mimeType: type,
          buffer: Buffer.from(data.split(',')[1], 'base64')
        })
        out.push(type)
      } else await c('#ticket-file').setInputFiles(copy)
      await after('#ticket-number')
      await check(copy === start ? { ...t, b: Array(4).fill(-1) } : t)
      await close()
    }
  }
  await open('#redeem')
  await c('#ticket-file').setInputFiles('album/art/0.webp')
  await p.waitForFunction(
    () =>
      document.querySelector('#ticket-msg').textContent.includes('完整') ||
      document.querySelector('#ticket-msg').textContent.includes('边缘')
  )
  await c('#ticket-file').setInputFiles({
    name: 'test.png',
    mimeType: 'image/png',
    buffer: Buffer.from('x'.repeat(400))
  })
  await p.waitForFunction(() => document.querySelector('#ticket-msg').textContent.includes('请使用票根'))
  await tap('[data-trial="0"]')
  await check(makeTicket(0))
  await tap('[data-restamp="0"]')
  await tap('.after-steps [data-side="b"]')
  await tap('[data-restamp="1"]')
  await inspect('new')
  await close()
  assert.deepEqual(errors, [])
  assert.deepEqual(requests, [])
  assert.equal(await p.evaluate(() => Object.keys(localStorage).length), 0)
  writeFileSync(qaPath('-ticket-axe.json'), JSON.stringify(shots))
  if (shots.length) console.log(JSON.stringify(shots).slice(0, 940))
  assert.equal(shots.length, 0)
  console.log(
    engine,
    mobile ? 'touch' : 'desktop',
    'Two films, eight first choices and changed conditions, PNG, number, resampling and rejection OK',
    out
  )
} finally {
  await b.close()
}
