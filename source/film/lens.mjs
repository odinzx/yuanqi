import { boot } from '../qa/env.mjs'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
export async function stage() {
  const browser = await boot()
  const ctx = await browser.newContext({
    locale: 'zh-CN',
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: Number(process.env.DPR || 1.5),
    timezoneId: 'Asia/Shanghai',
    reducedMotion: 'no-preference'
  })
  await ctx.setOffline(true)
  const p = await ctx.newPage(),
    errors = []
  p.on('pageerror', (e) => {
    console.log('error', e.message)
    errors.push(e.message)
  })
  p.on('console', (x) => {
    if (x.type() === 'error') console.log('console', x.text())
  })
  await p.addInitScript(() => {
    if (window === window.top) return
    let time = 30000,
      cn = 0
    const due = new Map(),
      delay = window.setTimeout.bind(window),
      clear = window.clearTimeout.bind(window)
    window.setTimeout = (cb, len, ...args) => {
      if (len !== 2550) return delay(cb, len, ...args)
      due.set(--tid, { when: time + len, action: () => cb(...args) })
      return tid
    }
    let tid = -1
    window.clearTimeout = (id) => (id < 0 ? due.delete(id) : clear(id))
    const queue = new Map(),
      held = new WeakMap()
    Object.defineProperty(performance, 'now', { value: () => time })
    window.requestAnimationFrame = (cb) => {
      queue.set(++cn, cb)
      return cn
    }
    window.cancelAnimationFrame = (id) => queue.delete(id)
    window.__renderFrame = (n) => {
      time = n + 30000
      for (let [id, a] of due) {
        if (a.when <= time) {
          due.delete(id)
          a.action()
        }
      }
      let callbacks = [...queue.values()]
      queue.clear()
      callbacks.forEach((cb) => cb(time))
      for (let node of document.querySelectorAll('svg.diagram,.silk>svg,.cross-tape>svg')) {
        if (!node.querySelector('animateMotion')) continue
        node.pauseAnimations()
        node.setCurrentTime(n / 1000)
      }
      for (const anim of document.getAnimations()) {
        if (!held.has(anim)) {
          held.set(anim, time)
          anim.pause()
        }
        const start = held.get(anim)
        anim.currentTime = (anim.animationName === 'rise' ? 800 : 0) + time - start
      }
    }
  })
  await p.goto(pathToFileURL(resolve('film/window.html')).href)
  const f = p.frames()[1]
  await f.waitForSelector('.press-cover')
  await f.addStyleTag({
    content:
      '*{scroll-behavior:auto!important}.play{animation:none!important}dialog[open],dialog::backdrop{animation:none!important}.knot-brief{animation:none!important}*:focus{outline:none!important}*{caret-color:transparent!important}'
  })
  await p.evaluate(() => document.fonts.ready)
  await f.evaluate(() => document.fonts.ready)

  await p.evaluate(() => document.querySelector('#airmail img').decode())
  await f.evaluate(async () => {
    await document.querySelector('.first-proof').decode()
    window.__renderFrame(0)
  })
  await p.waitForTimeout(320)
  await f.evaluate(() => window.__renderFrame(0))
  const draw = async (params) => {
    await f.evaluate((t) => window.__renderFrame(t), params.t * 1000)
    const check = await p.evaluate((args) => window.pose(args), params)
    if (process.env.TRACE) console.log(check)
  }
  return { browser, p, f, draw, errors }
}
