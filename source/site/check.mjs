import { createHash } from 'node:crypto'
import { strict as assert } from 'node:assert'
import { readFileSync, mkdirSync, mkdtempSync, rmSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { pathToFileURL } from 'node:url'
import { serve } from './server.mjs'
import { origin } from './links.mjs'
import { boot, engine, opts, mobile, ready } from '../qa/env.mjs'
const live = process.argv.includes('--live')
const quick = process.argv.includes('--quick')
const pfx = (live ? 'live' : 'site') + '-' + engine + (mobile ? '-touch' : '')
mkdirSync('tmp/proof', { recursive: true })
const stash = mkdtempSync(resolve('tmp/check-'))
const browser = await boot()
const server = live ? null : await serve()
const site = live ? origin : server.base
const errors = [],
  requests = [],
  responses = [],
  fake = 'page124-test-ZR4'
const memo = fake + ' </script><b> & $& $1 余音'
const ctx = await browser.newContext({ ...opts, serviceWorkers: 'block' })
ctx.on('request', (r) => {
  if (!/^https?:/.test(r.url())) return
  const u = new URL(r.url())
  requests.push(u.pathname)
  if (!r.url().startsWith(site) || r.method() !== 'GET' || r.url().includes(fake) || r.postData())
    errors.push('Unexpected request ' + u.pathname)
})
ctx.on('response', (r) => {
  if (r.url().startsWith(site)) responses.push([r.status(), new URL(r.url()).pathname])
  if (r.status() >= 400) errors.push('HTTP ' + r.status() + ' ' + r.url().slice(0, 155))
})
const p = await ctx.newPage()
p.setDefaultTimeout(live ? 45000 : 12000)
const log = (s) => console.log(pfx, s)
function track(page) {
  page.on('pageerror', (e) => {
    errors.push(e.message)
    console.log('page error', String(e).slice(0, 180))
  })
  page.on('console', (m) => {
    if (m.type() === 'error') {
      errors.push(m.text().slice(0, 210))
      console.log('console', m.text().slice(0, 210))
    }
  })
}
track(p)
const q = (s) => p.locator(s).first()
const tap = async (s) => {
  await q(s).click()
}
const cmd = (s) => tap('[data-do="' + s + '"]')
const shot = async (s) => {
  await ready(p)
  await p.screenshot({ path: 'tmp/proof/' + pfx + '-' + s + '.png' })
}
const width = async () =>
  assert(
    await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
    'horizontal overflow at ' + p.url()
  )
const image = async (sel) => {
  await q(sel).waitFor({ state: 'visible' })
  return q(sel).evaluate(async (i) => {
    await i.decode()
    return [i.naturalWidth, i.naturalHeight]
  })
}
async function signature() {
  const line = q('.maker-line')
  assert.equal(await line.getAttribute('aria-label'), 'Made by Karma 郑 · Powered by GPT-6.3 Astra')
  const assets = await line.evaluate(async (node) =>
    Promise.all(
      [...node.querySelectorAll('img')].map(async (el) => {
        await el.decode()
        return el.naturalWidth
      })
    )
  )
  assert.equal(assets.length, 2)
  assert.deepEqual(assets, [1000, 2048])
  const stamp = line.locator('button.maker-stamp')
  const metrics = await stamp.evaluate((e) => {
    const r = e.getBoundingClientRect()
    const name = e.parentNode.querySelector('.maker-name')
    return [
      getComputedStyle(e).transform,
      r.width,
      r.height,
      name.getBoundingClientRect().width / parseFloat(getComputedStyle(name).fontSize)
    ]
  })
  assert.equal(metrics[0], 'none')
  assert(Math.abs(metrics[1] - metrics[2]) < 0.05)
  assert(Math.abs(metrics[3] - 4.42) < 0.01)
  const before = p.url()
  await stamp.click()
  assert.equal(p.url(), before)
  const w = await line.boundingBox()
  assert(w && w.x >= 0 && w.x + w.width <= (await p.viewportSize()).width + 1)
}
async function pageImage(n) {
  await cmd('search')
  await q('#lookup').fill(String(n))
  await cmd('read:' + n)
  const [w, h] = await image('.slide-holder img')
  assert(w > 1000 && w / h > 1.6)
  assert((await q('.slide-holder img').getAttribute('src')).endsWith(('00' + n).slice(-3) + '.webp'))
}
async function carry() {
  await cmd('annotate')
  await q('#margin-text').fill(memo)
  await cmd('annotate')
  await cmd('close')
  await cmd('notes')
  await tap('.carry summary')
  const [file] = await Promise.all([
    p.waitForEvent('download', { timeout: live ? 120000 : 18000 }),
    cmd('carry')
  ])
  const name = join(stash, 'offline.html')
  await file.saveAs(name)
  const raw = readFileSync(name, 'utf8')
  assert(raw.includes(fake + ' \\u003c/script\\u003e'))
  const packed = JSON.parse(raw.match(/<script id="yqEdition" type="application\/json">([^<]+)<\/script>/)[1])
  assert.equal(packed.content.margins['120'], memo)
  assert(!raw.includes('data-book='))
  assert.equal(raw.match(/type="application\/octet-stream" id="p\d+"/g).length, 123)
  const isolated = await browser.newContext(opts)
  if (engine === 'chrome') await isolated.setOffline(true)
  await isolated.route(/^https?:/, (r) => {
    errors.push('Offline network')
    return r.abort()
  })
  const local = await isolated.newPage()
  track(local)
  await local.goto(pathToFileURL(name).href)
  await local.locator('[data-do="search"]').first().click()
  await local.locator('#lookup').fill('120')
  await local.locator('[data-do="read:120"]').first().click()
  await local.locator('.slide-holder img').evaluate((i) => i.decode())
  await local.locator('.iconbtn[data-do="annotate"]').click()
  assert.equal(await local.locator('#margin-text').inputValue(), memo)
  await isolated.close()
  log('Private book saved with test margin and all 123 originals, reopened on a separate offline profile.')
  await p.keyboard.press('Escape')
}
try {
  log(site)
  const result = await p.goto(site, { waitUntil: 'domcontentloaded' })
  assert(result.ok())
  await p.waitForFunction(() => document.documentElement.dataset.chapter === '0')
  await ready(p)
  await signature()
  await width()
  assert.equal(await p.locator('.press-rubric').getByText('檀林 主讲').count(), 1)
  assert.equal(await q('.screening').getAttribute('href'), 'cinema.html')
  const coverId = createHash('sha256').update(readFileSync('site/cover.jpg')).digest('hex').slice(0, 12)
  for (const meta of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
    assert.equal(await q(meta).getAttribute('content'), origin + 'cover.jpg?v=' + coverId)
  }
  assert.equal(requests.filter((p) => /\/pages\/|\/files\/|\.mp4/.test(p)).length, 0)
  await q('.first-proof').evaluate((i) => i.decode())
  await p
    .waitForFunction(() => document.querySelector('.has-model'), null, { timeout: live ? 8000 : 2500 })
    .catch(() => {})
  await shot('book')
  log(
    await p.evaluate(() => ({
      loaded: !!document.querySelector('.has-model'),
      view: [innerWidth, innerHeight],
      resources: performance.getEntriesByType('resource').length,
      bytes: performance.getEntriesByType('resource').reduce((a, b) => a + b.encodedBodySize, 0)
    }))
  )
  await pageImage(120)
  await shot('source')
  if (!quick) await carry()
  else await cmd('close')
  await tap('.screening')
  await image('.backdrop img')
  await signature()
  await width()
  await shot('cinema')
  assert.equal(await p.locator('.route').count(), 8)
  await tap('[data-select="1"]')
  await q('.backdrop:last-child img').evaluate((i) => i.decode())
  await tap('[data-select="0"]')
  const verifyCue = async (i) => {
    await tap('[data-where="' + i + '"]')
    await q('#gate').waitFor()
    const still = (await q('#cinema').isVisible()) ? '#cueStill' : '#stillPhoto'
    const [width] = await image(still)
    assert(width > 950)
    assert.equal(await q('[data-where="' + i + '"]').getAttribute('aria-pressed'), 'true')
    return q(still).getAttribute('src')
  }
  const checkReel = async () => {
    const shown = new Set()
    for (const n of [0, 1, 2, 3]) {
      shown.add(await verifyCue(n))
      await tap('#roll')
      assert(await q('#cueStill').isHidden())
    }
    assert.equal(shown.size, 4)
    log('Four distinct cue frames and resumes verified.')
  }
  await q('video').evaluate((v) => {
    v.muted = true
  })
  await tap('[data-view="0"]')
  await q('#theater[open]').waitFor()
  if (engine === 'chrome') {
    await p.waitForFunction(() => document.querySelector('#cinema')?.currentTime > 0.15)
    const src = await q('#cinema').evaluate((v) => v.currentSrc)
    assert(src.endsWith('/files/dawn.mp4'))
    log('First film is playing.')
  }
  await tap('[data-where="0"]')
  await tap('[data-attr="sig"][data-vote="1"]')
  await tap('[data-attr="night"][data-vote="4"]')
  assert((await q('.quote-lines').innerText()).includes('实际响 12 间'))
  if (await q('#cinema').isVisible()) assert((await image('#cueStill'))[0] > 950)
  await shot('decision')
  await tap('#roll')
  await checkReel()
  await tap('#leave')
  await tap('[data-select="1"]')
  await tap('[data-view="1"]')
  if (engine === 'chrome') {
    await p.waitForFunction(() => document.querySelector('#cinema')?.currentTime > 0.15)
    assert((await q('#cinema').evaluate((v) => v.currentSrc)).endsWith('/files/letters.mp4'))
    log('Second film is playing.')
  }
  await checkReel()
  await tap('#asText')
  await image('#stillPhoto')
  await tap('#leave')
  await tap('.direct')
  await p.waitForFunction(() => document.title.startsWith('第 124 页') && location.hash === '#leaf/duet')
  await ready(p)
  await width()
  await shot('duet')
  await p.goto(site + '#7/receipt')
  await p.waitForFunction(
    () => document.documentElement.dataset.chapter === '7' && document.querySelector('#receipt')
  )
  await width()
  await p.goto(site + 'design.html')
  await p.waitForFunction(() => document.documentElement.dataset.print === 'ready')
  await image('.cover-photo img')
  await width()
  await shot('journal')
  if (!quick) {
    await tap(mobile ? '.shelf-note [data-compose]' : '.cover-type[data-compose]')
    await p.waitForFunction(() => document.documentElement.dataset.letterpress === 'ready', null, {
      timeout: live ? 100000 : 25000
    })
    await shot('type')
    log('Type controls and local typesetting engine loaded.')
  }
  log({ http: responses.length, methods: 'GET', assetErrors: errors.slice(0, 4) })
  assert.deepEqual(errors, [])
  log('PASS')
} catch (e) {
  console.error('Failure on', p.url(), errors.slice(0, 8))
  await shot('error').catch(() => {})
  throw e
} finally {
  await browser.close()
  server?.close()
  rmSync(stash, { recursive: true, force: true })
}
