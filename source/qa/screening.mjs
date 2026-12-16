// A complete real-time screening. No time jumps, media stubs or playback-rate changes.
// This run needs a browser with native H.264/AAC support.
import assert from 'node:assert/strict'
import { resolve } from 'node:path'
import { writeFileSync } from 'node:fs'
import { pathToFileURL } from 'node:url'
import { boot, setup, ready, qaPath, engine } from './env.mjs'
import { pauses } from '../album/prompts.js'
const original = resolve(process.env.DIST_DIR || 'dist', '从这里开始.html')
const b = await boot(),
  { p, requests, errors } = await setup(b)
const snapshots = []
const stamp = () =>
  p.locator('video').evaluate((v) => ({
    elapsed: v.currentTime,
    frames: v.getVideoPlaybackQuality().totalVideoFrames,
    skips: v.getVideoPlaybackQuality().droppedVideoFrames,
    rate: v.playbackRate,
    paused: v.paused
  }))
try {
  for (let id = 0; id < 2; id++) {
    await p.goto(pathToFileURL(original).href + (id ? '#second' : '#top'))
    await ready(p)
    await p.locator('video').evaluate((v) => {
      v.muted = true
    })
    await p.locator(`[data-view="${id}"]`).first().click()
    const start = Date.now()
    await p.waitForFunction(() => document.querySelector('video').currentTime > 0.08)
    let t = 0
    for (const cue of pauses[id]) {
      await p.locator('#gate').waitFor({ state: 'visible', timeout: 60000 + (cue.when - t) * 1000 })
      const shot = await stamp()
      assert.equal(await p.locator('#stop-name').textContent(), cue.heading)
      assert(shot.paused && Math.abs(shot.elapsed - cue.when) < 0.1)
      assert.equal(shot.rate, 1)
      const artwork = p.locator('#cueStill')
      await artwork.waitFor({ state: 'visible' })
      const size = await artwork.evaluate(async (image) => {
        await image.decode()
        return image.naturalWidth
      })
      assert(size > 950)
      t = cue.when
      snapshots.push({ id, cue: cue.heading, ...shot })
      console.log(id, t, shot.frames, cue.heading)
      const op = p.locator('#gate button.vote')
      if (await op.count()) await op.first().click()
      await p.locator('#roll').click()
      assert(await artwork.isHidden())
      await p.locator('#gate').waitFor({ state: 'hidden' })
    }
    await p.locator('#invite').waitFor({ state: 'visible', timeout: 75000 })
    const last = await stamp(),
      duration = (Date.now() - start) / 1000
    const expected = id ? 96 : 124
    assert(Math.abs(last.elapsed - expected) < 0.1)
    assert(duration >= expected - 0.5)
    assert(last.frames > expected * 20)
    console.log(id, duration, last)
    snapshots.push({ id, duration, ...last })
    await p.locator('#leave').click()
  }
  assert.deepEqual(errors.concat(requests), [])
  writeFileSync(qaPath('-screening.json'), JSON.stringify(snapshots, null, 2))
  console.log(engine, 'completed both full-length offline screenings.')
} finally {
  await b.close()
}
