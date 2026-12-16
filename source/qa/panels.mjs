import { boot, target, opts, engine, setup, mobile, prefix, shot, ready } from './env.mjs'
import assert from 'node:assert/strict'
const browser = await boot(),
  { ctx, p, errors, requests, notices } = await setup(browser)
const l = (s) => p.locator(s).first(),
  h = (cmd) =>
    p.evaluate(
      (cmd) =>
        document
          .querySelector(
            (document.querySelector('#overlay').open ? '#overlay' : '.tools') + ' [data-do="' + cmd + '"]'
          )
          .click(),
      cmd
    )
const geom = () =>
  p.evaluate(() => {
    const o = document.querySelector('#overlay'),
      r = o.getBoundingClientRect()
    let bad = []
    const bounds = (el) => el.getBoundingClientRect()
    const name = (el) =>
      (el.parentElement?.className || '').toString().slice(0, 36) + '/' + el.tagName + '.' + el.className
    for (let el of o.querySelectorAll('*:not(svg *)')) {
      let b = bounds(el)
      if (b.width === 0 || b.height === 0) continue
      if (b.right > r.right + 1.2 || b.left < r.left - 1.2)
        bad.push([name(el), [Math.round(b.left), Math.round(b.right)]])
      let kids = [...el.children].filter((n) => n.getBoundingClientRect().width > 0)
      if (
        !el.matches(
          '.cross-head,.cross-head nav,.sheet-top,.atlas-head,.atlas-head>div,.slide-top,.slide-top>div,.slide-foot,.slide-meta'
        )
      )
        continue
      kids.forEach((q, i) =>
        kids.slice(i + 1).forEach((k) => {
          let a = bounds(q),
            b = bounds(k)
          if (
            Math.min(a.right, b.right) - Math.max(a.left, b.left) > 2 &&
            Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top) > 2
          )
            bad.push('Overlap ' + name(q) + ' & ' + name(k))
        })
      )
    }
    return { w: o.scrollWidth, width: o.clientWidth, bad: bad.slice(0, 6) }
  })
try {
  await p.goto(target + '#home')
  const resolutions = mobile
    ? [
        [320, 568],
        [360, 760],
        [375, 812],
        [390, 844],
        [414, 896],
        [430, 932],
        [500, 802],
        [600, 899]
      ]
    : [
        [700, 940],
        [735, 900],
        [760, 800],
        [801, 650],
        [840, 860],
        [900, 940],
        [995, 750],
        [998, 802],
        [1025, 768],
        [1120, 760],
        [1210, 720],
        [1280, 720],
        [1366, 768],
        [1440, 900],
        [1920, 1080]
      ]
  let n = 0
  for (const [width, height] of resolutions) {
    await p.setViewportSize({ width, height })
    await ready(p)
    for (const cmd of ['menu', 'about', 'menu', 'search', 'atlas', 'bridge', 'crossRead:12', 'notes']) {
      if (cmd === 'notes') {
        await p.keyboard.press('Escape')
        await l('.tools [data-do=notes]').evaluate((e) => e.click())
      } else await h(cmd)
      await ready(p)
      const g = await geom()
      if (g.w > g.width + 1 || g.bad.length) {
        console.log(width, cmd, JSON.stringify(g).slice(0, 570))
        n++
      }
      if (
        ((mobile && [320, 390].includes(width)) || (!mobile && width === 1440)) &&
        ['menu', 'search', 'atlas', 'bridge', 'crossRead:12'].includes(cmd)
      )
        await shot(p, '-pan' + width + cmd.split(':')[0])
    }
    await p.keyboard.press('Escape')
  }
  assert.equal(n, 0)
  assert.deepEqual(errors, [])
  assert.deepEqual(requests, [])
  console.log(prefix, 'Total reported', n, 'page errors', errors, 'requests', requests)
} catch (e) {
  console.error(e, errors, requests)
  await shot(p, '-pan-error')
  process.exitCode = 1
} finally {
  await browser.close()
}
