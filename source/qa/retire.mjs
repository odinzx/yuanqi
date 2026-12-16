import { boot, setup, engine, ready, target } from './env.mjs'
import assert from 'node:assert/strict'
const browser = await boot()
const { p, ctx, errors, requests } = await setup(browser)
try {
  await ctx.addInitScript(() => {
    window.paintEvents = []
    const fn = HTMLCanvasElement.prototype.getContext
    const seen = new WeakSet()
    HTMLCanvasElement.prototype.getContext = function (kind, ...args) {
      const gl = fn.call(this, kind, ...args)
      if (!gl || kind !== 'webgl2' || seen.has(gl)) return gl
      seen.add(gl)
      const ext = gl.getExtension('WEBGL_lose_context')
      let intentional = false
      if (ext) {
        const lose = ext.loseContext.bind(ext)
        ext.loseContext = function () {
          intentional = true
          paintEvents.push(['release', location.hash])
          return lose()
        }
      }
      this.addEventListener('webglcontextlost', () =>
        paintEvents.push([intentional ? 'intentional' : 'lost', location.hash])
      )
      return gl
    }
  })
  await p.goto(target + '#home')
  const open = async () => p.locator('.paper-show.has-model').waitFor({ timeout: 5000 })
  const available = await open().then(
    () => true,
    () => false
  )
  if (available) {
    for (let i = 0; i < 3; i++) {
      await ready(p)
      await p.locator('.press-actions a.primary').first().click()
      await p.locator('.night-page').waitFor()
      await p.locator('.leaf-wordmark').click()
      await open()
    }
    const before = await p.evaluate(() => paintEvents)
    assert.equal(before.filter((e) => e[0] === 'release').length, 3)
    assert(!before.some((e) => e[0] === 'lost'))
    assert(before.filter((e) => e[0] === 'release').every((e) => e[1].startsWith('#leaf')))
    console.log(engine, 'cover exited three times', before)
    await p.evaluate(() =>
      document
        .querySelector('canvas.mobiletype')
        .getContext('webgl2')
        .getExtension('WEBGL_lose_context')
        .loseContext()
    )
    await p.locator('.has-model').waitFor({ state: 'detached' })
  } else console.log(engine, 'no native 3D, testing fallback')
  await p.locator('.first-proof').waitFor()
  await p.locator('.scrub').focus()
  await p.keyboard.press('Home')
  await p.keyboard.press('ArrowRight')
  await p.keyboard.press('Enter')
  await p.locator('.slide-meta').first().waitFor()
  assert.match(await p.locator('.slide-holder img').getAttribute('alt'), /^原稿第 2 页，讲者/)
  assert.deepEqual(errors, [])
  assert.deepEqual(requests, [])
  console.log(engine, 'static fallback after loss opened the original page')
} finally {
  await browser.close()
}
