import { boot, setup, engine, mobile, ready, qaPath, shot } from './env.mjs'
import { resolve } from 'node:path'
import { readFileSync, writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
const b = await boot()
const { p, errors, requests } = await setup(b)
const file = pathToFileURL(resolve(process.env.DIST_DIR || 'dist', '装帧手记.html')).href
const loc = (s) => p.locator(s).first()
const click = async (s) => {
  if (mobile) await loc(s).tap()
  else await loc(s).click()
  await ready(p)
}
const capture = async (s, name) => {
  const [d] = await Promise.all([p.waitForEvent('download'), click(s)])
  const out = qaPath('-press-' + name)
  await d.saveAs(out)
  return readFileSync(out)
}
const read = (s) => loc(s).innerText()
const move = async (s, v) =>
  loc(s).evaluate((el, v) => {
    el.value = String(v)
    el.dispatchEvent(new Event('input', { bubbles: true }))
    el.dispatchEvent(new Event('change', { bubbles: true }))
  }, v)
const fails = []
const ax = async (name) => {
  if (engine !== 'chrome') return
  await ready(p)
  const flags = await p.evaluate(async () =>
    (
      await axe.run({
        runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }
      })
    ).violations.map(({ id, nodes }) => [
      id,
      nodes.slice(0, 6).map((n) => n.target.join()),
      nodes[0].failureSummary
    ])
  )
  for (const f of flags) {
    fails.push([name, ...f])
    console.log('flag', name, JSON.stringify(f).slice(0, 278))
  }
}
const png = (file) => [file.readUInt32BE(16), file.readUInt32BE(20)]
const sample = async (n) => {
  if (process.env.PROOF) await shot(p, '-press-' + n, n === 'full')
}
try {
  p.setDefaultTimeout(15000)
  await p.goto(file)
  await p.waitForFunction(() => document.documentElement.dataset.print === 'ready')
  if (engine === 'chrome') await p.addScriptTag({ path: resolve('node_modules/axe-core/axe.min.js') })
  await ready(p)
  assert.equal(await p.locator('.plate').count(), 8)
  assert.equal(await p.locator('#rack button').count(), 36)
  await p.evaluate(() => Promise.all([...document.images].filter((a) => a.src).map((a) => a.decode())))
  await sample('full')
  await ax('notebook')
  if (mobile) {
    await click('.open-index')
    await ax('mobile menu')
    await click('#colophon a[href="#shape"]')
    await p.waitForFunction(() => location.hash === '#shape')
  }
  await click('#rack button')
  assert.match(await read('#proof-name'), /折线/)
  await loc('#rack button').focus()
  await p.keyboard.press('ArrowRight')
  if (!mobile) assert.match(await read('#proof-name'), /02/)
  await click('#rack button:last-child')
  await click('#overlay-grid')
  assert(await loc('#ink-line').evaluate((el) => el.classList.contains('no-grid')))
  await click('#overlay-grid')
  if (!(await loc('#beat').isDisabled())) {
    await move('#beat', 750)
    assert.equal(await read('#clock-value'), '0.75')
    await click('#again')
    await p.waitForFunction(() => document.querySelector('#beat').value === '2250')
    assert.equal(await read('#pace-state'), '落定')
  }
  await click('[data-dial="1"]')
  assert.match(await read('#dial-line'), /36/)
  await click('[data-dial="0"]')
  assert.match(await read('#dial-line'), /20/)
  await p.evaluate(() => dispatchEvent(new Event('beforeprint')))
  await ready(p)
  assert.match(await read('#dial-line'), /36/)
  await p.evaluate(() => dispatchEvent(new Event('afterprint')))
  await ready(p)
  assert.match(await read('#dial-line'), /20/)
  await move('#bound', 24)
  assert.match(await read('#cloth-count'), /有 0 格/)
  await move('#bound', 0)
  assert.match(await read('#cloth-count'), /有 86 格/)
  await move('#enter-page', 98)
  assert.equal(await p.inputValue('#exit-page'), '22')
  const etch = await capture('#keep-mark', 'engraving.png')
  assert.deepEqual(png(etch), [2520, 976])
  const sheet = await capture('#keep-check', 'questions.md')
  assert.equal((sheet.toString().match(/## /gu) || []).length, 6)
  await click('#credits')
  await ax('licenses')
  await click('#close-credit')
  await click(mobile ? '.shelf-note [data-compose]' : '.opt-bottom [data-compose]')
  await p.waitForFunction(() => document.documentElement.dataset.letterpress === 'ready')
  const live = await read('#type-details')
  console.log('initial', live)
  assert.match(live, /505[34567]\D+95[678]/)
  await sample('type')
  await ax('typeset')
  await click('#tb-switch')
  assert(await loc('[data-send="svg"]').isDisabled())
  await click('#tb-switch')
  await click('#measure')
  await click('#measure')
  const set = async (s) => {
    await loc('#personal-title').fill(s)
    await click('#set-type button')
  }
  await set('<img>')
  assert.match(await read('#status-type'), /汉字/)
  await set('一纸相逢')
  assert.equal(await p.locator('#hero-type path[transform]').count(), 4)
  let y = await p
    .locator('#hero-type path[transform]')
    .evaluateAll((es) => es.map((e) => e.getBoundingClientRect().top))
  assert(y[0] > y[1] + 5, '一 must sit below the top edge of 纸')
  await click('[data-letter="0"]')
  assert(await loc('#cut-gap').isDisabled())
  await click('[data-letter="2"]')
  await move('#cut-wght', 695)
  await move('#cut-gap', 170)
  await move('#cut-top', 35)
  await move('#cut-x', 1008)
  await move('#cut-y', 993)
  await click('[data-ink="#b4381f"]')
  await sample('original')
  await click('#invert')
  await click('#thumbnail')
  assert.equal(await loc('#measure').isDisabled(), true)
  assert(await loc('#hero-type').evaluate((g) => g.getBoundingClientRect().width <= 107))
  const alt = (await capture('[data-send="svg"]', 'test-view.svg')).toString()
  await click('#invert')
  await click('#thumbnail')
  const vector = (await capture('[data-send="svg"]', 'new.svg')).toString()
  assert.equal((vector.match(/<path /g) || []).length, 4)
  assert.equal(alt, vector)
  assert.match(vector, /一纸相逢/)
  assert.match(vector, /#b4381f/)
  assert(!/<script|<rect|<image|<text|<foreignObject|javascript:/i.test(vector))
  const data = await capture('[data-send="png"]', 'new.png')
  const [w, h] = png(data)
  assert(w >= 3900 && w <= 5600 && h >= 900 && h <= 2060)
  const saved = await capture('[data-send="json"]', 'new.json')
  const details = JSON.parse(saved.toString())
  assert.deepEqual(details.edits[2], { wght: 695, gap: 170, top: 35, x: 1008, y: 993 })
  await click('#tb-reset')
  assert.equal(await p.inputValue('#cut-wght'), '510')
  await click('#tb-undo')
  assert.equal(await p.inputValue('#cut-wght'), '695')
  await set('一二三四五六七八九十')
  await sample('ten')
  assert.equal(await p.locator('#type-tabs button').count(), 10)
  const select = async (blob) =>
    loc('#type-data').setInputFiles({ name: '版样.json', mimeType: 'application/json', buffer: blob })
  await select(Buffer.from(JSON.stringify({ ...details, ink: '<img onerror="x">' })))
  await p.waitForFunction(() => document.querySelector('#status-type').textContent.includes('无法读入'))
  await select(saved)
  await p.waitForFunction(() => document.querySelector('#personal-title').value === '一纸相逢')
  await click('[data-letter="2"]')
  assert.equal(await p.inputValue('#cut-wght'), '695')
  assert.equal((await capture('[data-send="svg"]', 'from-note.svg')).toString(), vector)
  await click('[data-ink="#fffaed"]')
  assert(await loc('.photo-type').evaluate((e) => e.classList.contains('reverse')))
  await click('#exit-type')
  assert.equal(await p.locator('dialog[open]').count(), 0)
  assert.equal(await p.evaluate(() => document.documentElement.scrollWidth - innerWidth), 0)
  assert.deepEqual(errors, [])
  assert.deepEqual(requests, [])
  writeFileSync(qaPath('-studio-a11y.json'), JSON.stringify(fails, null, 2))
  console.log(
    engine,
    mobile ? 'touch' : 'desk',
    'press kit, type export and restore, PNG',
    w,
    h,
    'flags',
    fails.length
  )
  assert.deepEqual(fails, [])
} finally {
  await b.close()
}
