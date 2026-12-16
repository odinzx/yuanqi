import { boot, setup, target, engine, ready, shot } from './env.mjs'
import assert from 'node:assert/strict'
const browser = await boot()
const { p, ctx, requests, errors } = await setup(browser)
const key = (code) => p.keyboard.press(code)
const l = (s) => p.locator(s).first()
const wait = (s) => l(s).waitFor({ state: 'visible' })
const text = (s) => l(s).innerText()
const focus = async (s) => {
  await l(s).focus()
  await ready(p)
}
const enter = async (s) => {
  await focus(s)
  await key('Enter')
}
const hit = (cmd) => enter('[data-do="' + cmd + '"]')
const esc = async () => {
  await key('Escape')
  await p.locator('dialog[open]').waitFor({ state: 'detached' })
}
try {
  await ctx.addInitScript(() => {
    Object.defineProperty(window, 'localStorage', {
      get() {
        throw new DOMException('blocked', 'SecurityError')
      }
    })
    const ctx = HTMLCanvasElement.prototype.getContext
    HTMLCanvasElement.prototype.getContext = function (k, ...args) {
      return k.startsWith('webgl') ? null : ctx.call(this, k, ...args)
    }
  })
  await p.goto(target)
  await wait('.first-proof')
  await ready(p)
  assert.equal(await p.locator('.has-model').count(), 0)
  await focus('.scrub')
  await key('Home')
  await key('ArrowRight')
  assert.equal(await p.inputValue('.scrub'), '2')
  await key('Enter')
  await wait('.slide-holder')
  assert.match(await l('.slide-holder img').getAttribute('alt'), /第 2 页/)
  await key('ArrowRight')
  assert.match(await l('.slide-holder img').getAttribute('alt'), /第 3 页/)
  await esc()
  assert.equal(await p.evaluate(() => document.activeElement.matches('.scrub')), true)
  await key('End')
  await key('Space')
  await wait('.nocturne')
  await hit('wGuess:0')
  await focus('.tally')
  await key('ArrowRight')
  await key('Enter')
  await wait('.spindle-paper')
  assert.match(await text('#overlay'), /第 02 单/)
  await esc()
  await hit('wStep:2')
  await hit('wStep:3')
  await focus('#repeat-n')
  await key('End')
  await key('ArrowLeft')
  assert.equal(await p.inputValue('#repeat-n'), '17')
  await hit('wAttach')
  await wait('.reader-reply')
  assert.match(await text('#live'), /会话/)
  await enter('.leaf-mast a[href="#leaf/write"]')
  await wait('#write-name')
  assert.match(await text('.savehint'), /本次/)
  await l('#write-name').fill('先做一次测试')
  await l('#write-bet').fill('下一次不需要返工。')
  await hit('inkSeal:pre')
  await hit('inkEvent:unknown')
  await l('#write-proof').fill('本周尚未出现下一次。')
  await hit('inkCommit')
  await wait('.reader-reply')
  assert.match(await text('.reader-reply'), /尚难判断/)
  await enter('.leaf-mast a[href="#leaf/archive"]')
  await wait('.letter-case')
  assert.equal(await p.locator('.letter-list-row').count(), 2)
  await enter('.letter-list-row a')
  await wait('.letter-piece')
  await enter('.letter-piece')
  await wait('.glass')
  await hit('plainInk')
  await wait('.plain-letter')
  assert.match(await text('.plain-letter'), /本周尚未出现下一次/)
  await esc()
  await enter('.leaf-mast a[href="#leaf/receive"]')
  await enter('.duet-example')
  await wait('.duet-desk')
  await enter('.close-measure')
  await focus('#duet-price')
  await key('ArrowLeft')
  assert.match(await text('.compare-tips'), /1、6–18/)
  await focus('#duet-repeat')
  await key('Home')
  assert.equal(await p.inputValue('#duet-repeat'), '1')
  await enter('.leaf-wordmark')
  await wait('.held path')
  assert.match(await text('.press-epigraph'), /来自你/)
  await p.reload()
  await wait('.press-cover')
  assert.match(await text('.press-epigraph'), /写到第/)
  assert.deepEqual(requests, [])
  assert.deepEqual(errors, [])
  console.log(engine, 'Keyboard navigation, focus, WebGL off, blocked storage, no residue after refresh.')
} catch (e) {
  console.log(
    await p.evaluate(() => [location.hash, document.activeElement?.outerHTML.slice(0, 160)]),
    errors
  )
  await shot(p, '-keys-error')
  throw e
} finally {
  await browser.close()
}
