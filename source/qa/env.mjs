import * as playwright from 'playwright'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { mkdirSync } from 'node:fs'
const { ENGINE = 'chrome', MOB = '', OUT = '', USE_CHROME = '' } = process.env
export const engine = ENGINE,
  mobile = MOB === '1',
  final = true,
  prefix = OUT + ENGINE + (mobile ? 'm' : '')
mkdirSync('qa/output/playwright', { recursive: true })
export const boot = async () =>
  ENGINE === 'chrome'
    ? playwright.chromium.launch({ headless: true, ...(USE_CHROME === '1' ? { channel: 'chrome' } : {}) })
    : playwright[ENGINE].launch({ headless: true })
export const target = pathToFileURL(resolve(process.env.DIST_DIR || 'dist', '缘起经济学.html')).href

export const size = mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 }
export const opts = {
  viewport: size,
  deviceScaleFactor: 1,
  hasTouch: mobile,
  isMobile: mobile && engine !== 'firefox',
  locale: 'zh-CN',
  reducedMotion: 'reduce',
  acceptDownloads: true,
  timezoneId: 'Asia/Shanghai'
}
export const qaPath = (n) => resolve('qa/output/playwright/' + prefix + n)
export const setup = async (browser) => {
  const ctx = await browser.newContext(opts),
    p = await ctx.newPage(),
    errors = [],
    requests = [],
    notices = []
  const bind = (page) => {
    page.on('console', (x) => {
      if (['warning', 'error'].includes(x.type())) {
        const s = x.text().slice(0, 240)
        if (x.type() === 'error' || s.includes('Missing action')) errors.push(s)
        else notices.push(s)
      }
    })
    page.on('pageerror', (x) => {
      console.error(x)
      errors.push(x.message)
    })
    page.on('request', (r) => {
      if (r.url().startsWith('http')) requests.push(r.url().slice(0, 130))
    })
  }
  bind(p)
  ctx.on('page', bind)
  p.setDefaultTimeout(9000)
  if (final && engine === 'chrome') await ctx.setOffline(true)
  else if (final) await ctx.route(/^https?:/, (r) => r.abort())
  return { ctx, p, errors, requests, notices }
}
export const ready = (p) =>
  p.evaluate(async () => {
    await document.fonts.ready
    await new Promise((a) => requestAnimationFrame(() => requestAnimationFrame(a)))
  })
export const shot = async (p, t, full = false) => {
  await ready(p)
  await p.screenshot({ path: qaPath(t + '.png'), fullPage: full })
}
