import { boot, target, opts, prefix, mobile, engine, final, setup, ready, shot, qaPath } from './env.mjs'
import { resolve } from 'node:path'
import { writeFileSync, readFileSync, statSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import assert from 'node:assert/strict'
const browser = await boot(),
  { ctx, p, errors, requests, notices } = await setup(browser)
let t = p
const loc = (s) => t.locator(s).first(),
  press = async (cmd) => {
    const el = loc(((await loc('#overlay').isVisible()) ? '#overlay ' : '') + '[data-do="' + cmd + '"]')
    if (mobile) await el.tap()
    else await el.click()
  }
const sample = '原页批注 <b>型</b> “一页” & 00127\n第二行 </script> 保留文本'
const more = '我会让下一单先跑旧例。'
const download = async (cmd, name) => {
  const [dl] = await Promise.all([t.waitForEvent('download', { timeout: 5500 }), press(cmd)])
  assert.equal(await dl.failure(), null)
  const fn = qaPath(name + '.html')
  await dl.saveAs(fn)
  return fn
}
const check = async (s, re) => assert.match((await loc(s).innerText()).replace(/\s+/g, ' '), re)
try {
  await t.goto(target + '#8/draft')
  await t.locator('#trial').waitFor()
  await press('kit:3')
  await loc('[data-draft=name]').fill('编码示例')
  await press('check:0')
  await press('check:6')
  await loc('[data-note="8"]').fill(more)
  await press('search')
  await loc('#lookup').fill('120')
  await press('read:120')
  await press('annotate')
  await loc('#margin-text').fill(sample)
  await shot(t, 'margin')
  await press('annotate')
  await press('bookmark')
  await press('bookmark')
  await press('close')
  await press('notes')
  await press('jumpBookmarks')
  await check('.margin-item', /原页批注/)
  await press('notedPage:120')
  await press('annotate')
  assert.equal(await loc('#margin-text').inputValue(), sample)
  await t.keyboard.press('Escape')
  assert.equal(await loc('#page-notes').isVisible(), false)
  await press('notes')
  const fn = await download('export', 'margin-handout')
  const data = readFileSync(fn, 'utf-8')
  assert.ok(data.includes('&lt;/script&gt;'))
  await loc('.carry summary').click()
  await shot(t, 'carry')
  const book = await download('carry', 'private')
  assert.ok(statSync(book).size > 16e6)
  const raw = readFileSync(book, 'utf-8')
  assert.ok(!raw.includes('原页批注 <b>'))
  assert.ok(raw.includes('原页批注 \\u003c'))
  let c = await browser.newContext(opts)
  if (engine === 'chrome') await c.setOffline(true)
  else await c.route(/^https?:/, (r) => r.abort())
  t = await c.newPage()
  t.setDefaultTimeout(5500)
  t.on('pageerror', (x) => errors.push(x.message))
  t.on('request', (r) => {
    if (r.url().startsWith('http')) requests.push(r.url())
  })
  await t.goto(pathToFileURL(book).href)
  await ready(t)
  assert.equal(await loc('[data-draft=name]').inputValue(), '编码示例')
  await check('#eightparts', /2 \/ 8/)
  assert.equal(await loc('[data-note="8"]').inputValue(), more)
  await press('search')
  await loc('#lookup').fill('120')
  await press('read:120')
  await press('annotate')
  await loc('.slide-holder img').evaluate((el) => el.decode())
  assert.equal(await loc('#margin-text').inputValue(), sample)
  await loc('#margin-text').fill('重新打开验证。')
  await press('close')
  await t.reload()
  await ready(t)
  await press('notes')
  await press('jumpBookmarks')
  await check('.margin-item', /重新打开验证/)
  const other = await download('export', 'private-check')
  assert.ok(readFileSync(other, 'utf-8').includes('重新打开验证。'))
  await press('close')
  await press('menu')
  const [pdf] = await Promise.all([t.waitForEvent('download'), press('workshop')])
  const pdfPath = qaPath('-personal-sheet.pdf')
  await pdf.saveAs(pdfPath)
  assert.ok(readFileSync(pdfPath).equals(readFileSync('assets/workshop.pdf')))
  assert.equal(requests.length + errors.length, 0)
  console.log(
    'passed',
    prefix,
    'private copy independent round trip, notes, PDF page comments',
    errors,
    requests,
    notices.slice(0, 3)
  )
} catch (e) {
  console.error(e, errors, requests)
  await shot(t, '-pers-error')
  process.exitCode = 1
} finally {
  await browser.close()
}
