import { boot, setup, ready, engine } from '../qa/env.mjs'
import { mkdirSync, readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'
import { pathToFileURL } from 'node:url'
const dest = resolve(process.env.DIST_DIR || 'dist')
const b = await boot()
const { p, errors, requests, notices } = await setup(b)
const shots = process.env.PLATES || 'tmp/pdfs'
mkdirSync(shots, { recursive: true })
const report = async () =>
  p.evaluate(() =>
    [...document.querySelectorAll('.plate')].map((q) => {
      const rect = (e) => e.getBoundingClientRect(),
        { left, right, top, bottom } = rect(q)
      const bad = Array.from(
        q.querySelectorAll('.line-head,h2,.lower-line,p,figcaption,button,.opt-bottom,.opt-remark')
      )
        .filter((e) => {
          const b = rect(e)
          return (
            b.width > 0 &&
            (b.left < left - 1 || b.right > right + 1 || b.top < top - 1 || b.bottom > bottom + 1)
          )
        })
        .map((e) => e.textContent.slice(0, 22))
      return [q.id, Math.round(bottom - top), bad]
    })
  )
try {
  p.on('pageerror', (e) => console.log('runtime error', e.message.slice(0, 200)))
  p.on('console', (msg) => {
    if (['error', 'warning'].includes(msg.type())) console.log(msg.type(), msg.text().slice(0, 128))
  })
  await p.setViewportSize({ width: 1440, height: 900 })
  p.setDefaultTimeout(16500)
  await p.goto(pathToFileURL(resolve(dest, '装帧手记.html')).href)
  await p.waitForFunction(() => document.documentElement.dataset.print === 'ready')
  await p.waitForFunction(() => document.querySelector('#gauge').width >= 620)
  await ready(p)
  await p.evaluate(() => Promise.all([...document.images].filter((i) => i.src).map((i) => i.decode())))
  console.log(
    'book',
    await report(),
    await p.evaluate(() => ({
      width: document.documentElement.scrollWidth,
      library: !!document.querySelector('.is-three')
    }))
  )
  if (engine === 'chrome') {
    if (process.env.PLATES_WEB) {
      await p.screenshot({ path: shots + '/all.jpg', quality: 85, fullPage: true })
      await p.locator('#time').scrollIntoViewIfNeeded()
      await p.locator('#beat').evaluate((e) => {
        e.value = 720
        e.dispatchEvent(new Event('input', { bubbles: true }))
      })
      await ready(p)
      await p.locator('#time').screenshot({ path: shots + '/film.png' })
    }
    await p.locator('#beat').evaluate((e) => {
      e.value = 2250
      e.dispatchEvent(new Event('input', { bubbles: true }))
    })
    await p.evaluate(() => scrollTo(0, 0))
    await p.emulateMedia({ media: 'print' })
    await p.evaluate(async () => {
      dispatchEvent(new Event('proofPrint'))
      await Promise.all([...document.images].filter((i) => i.src).map((i) => i.decode()))
    })
    await ready(p)
    console.log('print', await report())
    const data = await p.pdf({
      path: resolve(dest, '装帧手记.pdf'),
      printBackground: true,
      preferCSSPageSize: true,
      outline: true,
      tagged: true
    })
    assert(data.length > 900000, 'Unexpectedly small PDF')
    console.log('PDF', data.length)

    await p.emulateMedia({ media: 'screen' })
  }
  await p.locator('.opt-bottom [data-compose]').click()
  await p.waitForFunction(() => document.documentElement.dataset.letterpress === 'ready')
  await ready(p)
  await p.screenshot({ path: shots + '/' + engine + '-type.png' })
  console.log('type preview', await p.locator('#type-details').textContent())
  if (engine === 'chrome') {
    const sample = resolve(dest, '字样与校对单')
    mkdirSync(sample, { recursive: true })
    const emit = async (selector, name) => {
      const [f] = await Promise.all([p.waitForEvent('download'), p.locator(selector).click()])
      const file = resolve(sample, name)
      await f.saveAs(file)
      return readFileSync(file)
    }
    for (const ext of ['json', 'svg', 'png']) {
      const bytes = await emit('[data-send="' + ext + '"]', '缘起经济学.' + ext)
      if (ext === 'json') assert.equal(JSON.parse(bytes).text, '缘起经济学')
      if (ext === 'svg') {
        assert.equal((bytes.toString().match(/<path /g) || []).length, 5)
        assert(!/<text|<script|<image|<rect/.test(bytes.toString()))
      }
      if (ext === 'png') assert.equal(bytes.readUInt32BE(16), 5600)
    }
    await p.locator('#exit-type').click()
    const md = await emit('#keep-check', '交稿前六问.md')
    assert.equal((md.toString().match(/## /g) || []).length, 6)
  }
  assert.deepEqual(errors, [])
  assert.deepEqual(requests, [])
  console.log('proof finished', engine, notices.length)
} finally {
  await b.close()
}
