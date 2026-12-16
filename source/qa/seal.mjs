// Validate the actual reader and cinema, including their offline entries.
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { boot, engine, opts, mobile, ready } from './env.mjs'
import { origin } from '../site/links.mjs'
import { serve } from '../site/server.mjs'
const browser = await boot()
const live = process.argv.includes('--live')
const service = live ? null : await serve()
const base = live ? origin : service.base
const entries = [base, base + 'cinema.html']
if (!live)
  for (const path of ['缘起经济学·第124页.html', '从这里开始.html'])
    entries.push(pathToFileURL(resolve(process.env.DIST_DIR || 'dist', path)).href)
const errors = []
try {
  for (const address of entries) {
    const p = await browser.newPage({ ...opts, reducedMotion: 'no-preference' })
    p.setDefaultTimeout(live ? 45000 : 13000)
    p.on('pageerror', (e) => errors.push(e.message))
    const offline = address.startsWith('file:')
    p.on('request', (r) => {
      if (/^https?:/.test(r.url()) && (offline || !r.url().startsWith(base)))
        errors.push(r.url().slice(0, 125))
    })
    // WebKit's network switch also prevents file: navigation. Reject every remote request there.
    if (offline && engine === 'webkit') await p.context().route(/^https?:/, (route) => route.abort())
    else if (offline) await p.context().setOffline(true)
    await p.goto(address)
    await ready(p)
    const stamp = p.getByRole('button', { name: '点亮 Karma 郑的朱印' })
    await stamp.waitFor()
    await stamp.scrollIntoViewIfNeeded()
    const metrics = await stamp.evaluate(async (el) => {
      const img = el.querySelector('img')
      await img.decode()
      const rect = el.getBoundingClientRect()
      const name = el.parentElement.querySelector('.maker-name'),
        css = getComputedStyle(name)
      const rubric = document.querySelector('.press-rubric span')
      const mask = getComputedStyle(el.querySelector('.k-gold')).maskImage
      const a = el.parentElement
      return {
        square: Math.abs(rect.width - rect.height) < 0.05,
        natural: [img.naturalWidth, img.naturalHeight],
        transform: getComputedStyle(el).transform,
        live:
          document
            .elementFromPoint(rect.x + rect.width / 2, rect.y + rect.height / 2)
            ?.closest('.maker-stamp') === el,
        touch: parseFloat(getComputedStyle(el, '::before').width),
        masked: mask !== 'none',
        opacity: +css.opacity,
        width: parseFloat(css.width) / parseFloat(css.fontSize),
        speaker: rubric && rubric.innerText.includes('檀林'),
        label: a.getAttribute('aria-label')
      }
    })
    assert.deepEqual(metrics.natural, [1000, 1000])
    assert.equal(metrics.transform, 'none')
    assert(metrics.square && metrics.live && metrics.masked && metrics.touch >= 44, JSON.stringify(metrics))
    assert(Math.abs(metrics.width - 4.42) < 0.01 && metrics.opacity < 0.9)
    if (!address.includes('cinema') && !decodeURI(address).includes('从这里开始')) assert(metrics.speaker)
    const before = p.url()
    const tap = () => (mobile ? stamp.tap() : stamp.click())
    await tap()
    const moving = await stamp.evaluate((el) =>
      el.getAnimations({ subtree: true }).map((a) => a.effect.target.className)
    )
    assert(moving.includes('k-silk') && moving.includes('k-light'), moving.join())
    await p.waitForTimeout(1200)
    assert.equal(await stamp.locator('.k-body').evaluate((e) => getComputedStyle(e).transform), 'none')
    assert.equal(p.url(), before)
    await p.emulateMedia({ reducedMotion: 'reduce' })
    await p.waitForFunction(() => matchMedia('(prefers-reduced-motion: reduce)').matches)
    await stamp.focus()
    await p.keyboard.press('Enter')
    const quiet = await stamp.evaluate((el) =>
      el.getAnimations({ subtree: true }).map((a) => a.effect.target.className)
    )
    assert(
      quiet.every((n) => n === 'k-light' || n === 'k-rest'),
      quiet.join()
    )
    assert.equal(p.url(), before)
    console.log(
      engine,
      mobile ? 'touch' : 'desk',
      offline ? 'offline' : 'http',
      metrics.speaker ? 'book' : 'cinema',
      'PASS'
    )
    await p.close()
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  service?.close()
}
