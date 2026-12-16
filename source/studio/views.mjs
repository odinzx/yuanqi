import { chromium, webkit, firefox } from 'playwright'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
const args = process.argv.slice(2)
const engine = process.env.ENGINE || 'chrome'
const browser =
  engine === 'chrome'
    ? await chromium.launch({ channel: 'chrome', headless: true })
    : await { webkit, firefox }[engine].launch()
const fast = !process.env.FINAL
const file = pathToFileURL(
  resolve(process.env.OPEN || (fast ? 'tmp/index.html' : 'dist/缘起经济学.html'))
).href
try {
  for (const arg of args) {
    let [name, dims, hash = 'home', clicks = ''] = arg.split(':')
    const [width, height] = dims.split('x').map(Number)
    const p = await browser.newPage({
      viewport: { width, height },
      isMobile: width < 660 && engine !== 'firefox',
      hasTouch: width < 660,
      deviceScaleFactor: Number(process.env.DPR) || 1,
      reducedMotion: process.env.MOTION ? 'no-preference' : 'reduce',
      locale: 'zh-CN'
    })
    p.on('console', (x) => {
      if (['error', 'warning'].includes(x.type())) console.log(name, x.text().slice(0, 120))
    })
    p.on('pageerror', (e) => console.log('PAGEERROR', e.message.slice(0, 280)))
    p.setDefaultTimeout(4000)
    await p.route(/^https?:/i, (r) => r.abort())
    if (process.env.NO_WEBGL)
      await p.addInitScript(() => {
        const old = HTMLCanvasElement.prototype.getContext
        HTMLCanvasElement.prototype.getContext = function (type, ...a) {
          return type.startsWith('webgl') ? null : old.call(this, type, ...a)
        }
      })
    await p.goto(file + '#' + hash)
    for (let x of clicks.split(',').filter(Boolean)) await p.locator(x.replaceAll('~', ':')).first().click()
    await p.evaluate(() => document.fonts.ready)
    if (hash === 'home' && !process.env.NO_WEBGL)
      await p
        .waitForFunction(() => document.querySelector('.paper-show.has-model'), null, { timeout: 1800 })
        .catch(() => {})
    await p.waitForTimeout(Number(process.env.MOTION) || 215)
    console.log(
      name,
      await p.evaluate(() => [
        document.title,
        document.documentElement.scrollWidth,
        document.documentElement.scrollHeight,
        !!document.querySelector('.has-model')
      ])
    )
    await p.screenshot({ path: 'tmp/proof/' + name + '.png', fullPage: !!process.env.FULL })
    await p.close()
  }
} finally {
  await browser.close()
}
