// Real MP4 and native playback events. Separately read a detached programme.
import { boot, setup, ready, engine, mobile, qaPath, shot } from './env.mjs'
import { pauses } from '../album/prompts.js'
import assert from 'node:assert/strict'
import { copyFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
const original = resolve(process.env.DIST_DIR || 'dist', '从这里开始.html')
const alt = qaPath('-detached.html')
copyFileSync(original, alt)
const b = await boot(),
  { ctx, p, requests, errors } = await setup(b)
const c = (q) => p.locator(q).first()
const tap = (q) => (mobile ? c(q).tap() : c(q).click())
const movie = (fn) => c('#cinema').evaluate(fn)
const start = async (file, id) => {
  await p.goto(pathToFileURL(file).href + (id ? '#second' : '#top'))
  await movie((v) => (v.muted = true))
  await tap(`[data-view="${id}"]`)
  await p.waitForFunction(() => {
    const v = document.getElementById('cinema')
    return !document.querySelector('#folioStill').hidden || (!v.seeking && !v.paused && v.currentTime > 0.065)
  })
}
const end = async () => {
  await tap('#leave')
  await p.waitForFunction(
    () => !document.querySelector('dialog').open && !document.querySelector('video').hasAttribute('src')
  )
  assert(await movie((v) => v.paused))
}
const playhead = async (t) => {
  await c('#cinema').evaluate((v, t) => {
    v.currentTime = t
    return v.play()
  }, t)
}
const wait = async () =>
  p.waitForFunction(() => {
    const v = document.querySelector('video')
    return !v.paused && !v.seeking && v.readyState >= 2
  })
let runs = 0
try {
  for (let id = 0; id < 2; id++) {
    await start(original, id)
    const can = await movie((v) => v.canPlayType('video/mp4; codecs="avc1.640028, mp4a.40.2"'))
    if (await c('#folioStill').isVisible()) {
      assert(!can || engine !== 'chrome', 'Missing H264 despite native support')
      assert((await c('#soundHint').textContent()).includes('逐幕读'))
      console.log('Still fallback', engine, 'codec', can, id)
      await end()
      continue
    }
    assert(Math.abs((await movie((v) => v.duration)) - (id ? 96 : 124)) < 0.05)
    assert.equal(await movie((v) => v.videoWidth), 1920)
    const cues = await movie(async (v) => {
      const tr = v.querySelector('track')
      tr.track.mode = 'hidden'
      for (let k = 0; k < 50 && tr.readyState < 2; k++) await new Promise((r) => setTimeout(r, 35))
      const count = tr.track?.cues?.length
      tr.track.mode = 'disabled'
      return [tr.readyState, count]
    })
    assert.deepEqual(cues, [2, id ? 20 : 29])
    for (const [k, { when, heading }] of pauses[id].entries()) {
      await playhead(when - 0.52)
      await c('#gate').waitFor()
      assert(await movie((v) => v.paused && v.inert))
      assert((await c('#stop-name').textContent()) === heading)
      assert(Math.abs((await movie((v) => v.currentTime)) - when) < 0.12)
      if (process.env.PROOF) await shot(p, '-cut-' + id + k)
      await tap('#roll')
      await wait()
    }
    await tap('#rack')
    await c('#timeline').waitFor()
    assert(await movie((v) => v.paused))
    await tap('[data-line="2"]')
    await wait()
    assert(Math.abs((await movie((v) => v.currentTime)) - (id ? 9.8 : 5.92)) < 0.72)
    await tap('#asText')
    assert((await c('#where').textContent()).startsWith('03 /'))
    await tap('#linear')
    await wait()
    await playhead(id ? 95.45 : 123.5)
    await c('#invite').waitFor()
    await tap('[data-repeat]')
    await wait()
    assert((await movie((v) => v.currentTime)) < 1.52)
    await playhead(pauses[id][0].when - 0.35)
    await p.waitForFunction((t) => document.querySelector('video').currentTime > t, pauses[id][0].when + 0.3)
    assert(await c('#gate').isHidden())
    await tap('#act')
    await tap('[data-where="2"]')
    assert(await movie((v) => v.paused))
    await tap('#asText')
    assert(await c('#gate').isHidden())
    assert(await c('#folioStill').isVisible())
    await end()
    runs++
  }
  assert.deepEqual(
    errors.filter((x) => !/decode|resource|media|mp4|format|codec/i.test(x)),
    []
  )
  const len = errors.length
  for (let id = 0; id < 2; id++) {
    await start(alt, id)
    await c('#folioStill').waitFor()
    assert((await c('#soundHint').textContent()).includes('逐幕读'))
    assert(
      await c('#stillPhoto').evaluate(async (i) => {
        await i.decode()
        return i.naturalWidth > 950
      })
    )
    await tap('[data-where="0"]')
    assert(await c('#gate').isVisible())
    await tap('#roll')
    assert(await c('#gate').isHidden())
    await end()
  }
  assert.deepEqual(
    errors.slice(len).filter((x) => !/decode|resource|media|mp4|format|codec|not found/i.test(x)),
    []
  )
  assert.deepEqual(requests, [])
  if (engine === 'chrome' && process.env.USE_CHROME === '1') assert.equal(runs, 2)
  console.log(
    engine,
    mobile ? 'touch' : 'desktop',
    runs,
    'movies × 4 automatic stops plus replay, seeking, continuous and still modes. Both detached copies readable.'
  )
} finally {
  await b.close()
}
