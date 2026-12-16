// No network, no browser storage. Read both films even with no media decoder.
import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import { stories } from '../src/stories.js'
import { boot, setup, ready, engine, mobile, shot } from './env.mjs'
const base = resolve(process.env.DIST_DIR || 'dist')
const index = pathToFileURL(resolve(base, '从这里开始.html')).href
const b = await boot(),
  { ctx, p, requests, errors } = await setup(b)
const c = (q) => p.locator(q).first()
const pressed = async (q, yes = true) => assert.equal(await c(q).getAttribute('aria-pressed'), String(yes), q)
const tap = (q) => (mobile ? c(q).tap() : c(q).click())
const text = (q) => c(q).textContent()
const dst = async (q, hash) => assert.equal((await c(q).getAttribute('href')).split('#')[1], hash, q)
const visible = (q) => c(q).isVisible()
const pass = async (n) => {
  await ready(p)
  let x = await p.evaluate(() => [
    document.documentElement.scrollWidth,
    innerWidth,
    Array.from(
      document.querySelectorAll('dialog[open],.theater-inside,.gate,.score,.under,.breaks,#timeline')
    )
      .filter((el) => el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1)
      .map((el) => [el.className, el.clientWidth, el.scrollWidth])
  ])
  assert.ok(x[0] <= x[1], n + ' overflow ' + x)
  assert.deepEqual(x[2], [], n + ' overflow ' + JSON.stringify(x))
  if (process.env.PROOF) await shot(p, '-entry-' + n)
}
const choose = async (key, value) => {
  const q = `[data-attr="${key}"][data-vote="${value}"]`
  await tap(q)
  await pressed(q)
}
const tune = async (key, val) => {
  const q = '#gate-' + key
  await c(q).evaluate((el, val) => {
    el.value = val
    el.dispatchEvent(new Event('input', { bubbles: true }))
  }, val)
  assert.equal(await c(q).inputValue(), String(val))
}
const now = async (id, cut) => {
  assert.equal(await visible('#gate'), true)
  assert.equal(await p.evaluate(() => document.activeElement.id), 'stop-name')
  const where = `[data-where="${cut}"]`
  await pressed(where)
  assert(await c('#cinema').evaluate((v) => v.paused && v.inert))
  if (!id) {
    if (cut === 0) {
      assert.equal(await visible('#follow'), false)
      await choose('sig', 1)
      for (const [m, num] of [
        [4, 12],
        [1, 0],
        [7, 8]
      ]) {
        await choose('night', m)
        assert((await text('.quote-lines')).includes('实际响 ' + num + ' 间'))
        await dst('#follow', 'leaf/call/test/' + m)
      }
    } else if (cut === 1) {
      for (const [m, num] of [
        [3, 0],
        [6, 24],
        [5, 20]
      ]) {
        await choose('m', m)
        assert.equal(await p.locator('.fl.on').count(), num)
        await dst('#follow', 'leaf/call/test/' + m)
      }
    } else if (cut === 2) {
      for (const day of [1, 0, 2]) await choose('day', day)
      assert((await text('#reply')).includes('6 月 4 日'))
      await dst('#follow', 'leaf/time')
    } else {
      await choose('until', 4)
      for (const [m, num] of [
        [4, 5],
        [2, 3],
        [6, 2]
      ]) {
        await choose('trace', m)
        assert.equal(await p.locator('.trail span').count(), num)
      }
    }
  } else if (cut === 0) {
    for (const n of [2, 0, 1]) await choose('remove', n)
    assert((await text('#reply')).includes('144 分钟'))
    await dst('#follow', 'leaf/trial')
  } else if (cut === 1) {
    await choose('threshold', 5)
    await tune('k', 16)
    await dst('#follow', 'leaf/map/16/8')
    assert((await text('#reply')).includes('少 6 分钟'))
  } else if (cut === 2) {
    await choose('costguess', 2)
    await tune('cost', 10)
    assert((await text('#reply')).includes('多 2 分钟'))
    await dst('#follow', 'leaf/duet/play/16/10')
  } else {
    await choose('wait', 3)
    assert.equal(await c('#gate-cost').inputValue(), '10')
    assert.equal(await c('#gate-k').inputValue(), '16')
    await choose('wait', 3)
    await choose('wait', 4)
    assert((await text('#reply')).includes('少 16 分钟'))
    await tune('cost', 2)
    await tune('k', 7)
    await dst('#follow', 'leaf/map/7/2')
  }
  await pass(id + '-' + cut)
}
try {
  await p.goto(index)
  await ready(p)
  assert.equal(await text('#movieName'), '清晨五点')
  assert.equal(await p.locator('.route').count(), 8)
  assert.equal(await p.locator('.entry canvas').count(), 0)
  await pressed('[data-select="0"]')
  await tap('[data-select="1"]')
  await pressed('[data-select="1"]')
  await dst('.direct', 'leaf/duet')
  assert.equal(await text('#movieName'), '两封信')
  await pass('second')
  await tap('[data-select="0"]')
  await pass('front')
  await dst('.direct', 'leaf/call')
  for (let i = 0; i < stories.length; i++) {
    const route = p.locator('.route').nth(i)
    assert((await route.getAttribute('href')).endsWith('#' + stories[i][0]))
    await route.focus()
    await dst('#sample', stories[i][0])
    assert.equal(await text('#samplePage'), 'P. ' + ('' + stories[i][3]).padStart(2, '0'))
  }
  await p.locator('#objects .after-paper').first().focus()
  await dst('#sample', 'home')
  await tap('details#more summary')
  await pass('more')
  const links = await p.locator('a[href]').evaluateAll((a) =>
    a
      .map((el) => el.getAttribute('href'))
      .filter((t) => !t.startsWith('#'))
      .map((t) => t.split('#')[0])
  )
  const missing = [...new Set(links)].filter(
    (t) => !(t === '制作源包.zip' && !process.env.RELEASE) && !existsSync(resolve(base, t))
  )
  if (process.env.RELEASE) assert.deepEqual(missing, [])
  else if (missing.length) console.log('Links requiring final folder', missing)
  for (let id = 0; id <= 1; id++) {
    const opener = `[data-read="${id}"]`
    const { subs } = JSON.parse(readFileSync(['dawn/reel.json', 'film/sequence.json'][id], 'utf-8'))
    await tap(opener)
    await pressed('#asText')
    assert.equal(await visible('#cinema'), false)
    await pass('still' + id)
    await tap('#rack')
    await pass('rack' + id)
    assert.equal(await p.locator('[data-line]').count(), subs.length)
    await tap('[data-line="2"]')
    assert.equal(await text('#stillSub'), subs[2][2])
    await tap('#stepBack')
    await p.keyboard.press('ArrowLeft')
    assert.equal(await c('#stepBack').isDisabled(), true)
    let num = 0
    for (let n = 0; n < subs.length; n++) {
      assert.equal(await text('#stillSub'), subs[n][2])
      const size = await c('#stillPhoto').evaluate(async (img) => {
        await img.decode()
        return img.naturalWidth
      })
      assert(size > 950)
      assert.equal(+(await text('#where')).split(' / ')[0], n + 1)
      const keyboard = !mobile && n % 2 === 0
      if (keyboard) await p.keyboard.press('ArrowRight')
      else await tap('#stepAhead')
      if (await visible('#gate')) {
        await now(id, num++)
        await tap('#roll')
        assert.equal(await visible('#gate'), false)
      }
    }
    assert.equal(num, 4)
    assert(await visible('#invite'))
    await dst('.lastword a', id ? 'leaf/map/7/2' : 'leaf/time/trace/7')
    await pass('invite' + id)
    await tap('[data-repeat]')
    assert.equal(await text('#stillSub'), subs[0][2])
    assert.equal(await p.locator('.breaks .answered').count(), 0)
    await tap('#rack')
    await tap(`[data-line="${subs.length - 1}"]`)
    await tap('#stepAhead')
    await tap('[data-another]')
    assert.equal(await text('#watch-title'), id ? '清晨五点' : '两封信')
    await tap('[data-where="2"]')
    assert(await visible('#gate'))
    if (mobile) await tap('#leave')
    else await p.keyboard.press('Escape')
    await c('#theater').waitFor({ state: 'hidden' })
    await ready(p)
    if (!mobile)
      assert.equal(
        await p.evaluate((q) => document.activeElement === document.querySelector(q), opener),
        true,
        'focus return'
      )
  }
  assert.deepEqual(requests, [])
  assert.deepEqual(errors, [])
  assert.equal(await p.evaluate(() => Object.keys(localStorage).length), 0)
  console.log(
    engine,
    mobile ? 'touch' : 'desktop',
    'entry + 8 routes, 49 illustrated cues, 8 pauses and two end cards OK',
    links.length,
    'links',
    missing.length,
    'pending.'
  )
} finally {
  await b.close()
}
