// Typeset both teaching letters through the ordinary, offline reader controls.
import { boot, setup, target, ready } from '../qa/env.mjs'
import { exemplars } from '../src/leaf/overprint.js'
import { canonical, infer } from '../src/leaf/ledger.js'
import { unwrap } from '../src/leaf/post.js'
import { mkdirSync, readFileSync } from 'node:fs'
import { resolve, join } from 'node:path'
import assert from 'node:assert/strict'
const folder = resolve(process.env.LETTERS_DIR || 'dist/两封来信')
mkdirSync(folder, { recursive: true })
const b = await boot()
try {
  const { p, ctx, errors, requests } = await setup(b)
  await p.goto(target + '#leaf/duet')
  await ready(p)
  for (const [i, r] of exemplars.entries()) {
    await p.locator('[data-reprint]').nth(i).click()
    await p.waitForFunction(() => +document.querySelector('.glass canvas')?.dataset.inkEnd > 500)
    assert.ok((await p.locator('.glass canvas').getAttribute('data-ink-end')) < 2040)
    await p.locator('#take-sample').click()
    const [download] = await Promise.all([p.waitForEvent('download'), p.locator('#pack-down a').click()])
    const out = join(folder, ['其一 · 多花144分钟.png', '其二 · 省下6分钟.png'][i])
    await download.saveAs(out)
    const bytes = readFileSync(out)
    const decoded = unwrap(bytes)
    assert.equal(canonical(decoded), canonical(r))
    console.log('Confirmed', r.id, infer(decoded).reason, bytes.length)
    await p.keyboard.press('Escape')
  }
  assert.equal(
    await p.evaluate(() => JSON.parse(localStorage.getItem('yuanqi.local.2026.v2')).leaves.length),
    0
  )
  assert.deepEqual(errors, [])
  assert.deepEqual(requests, [])
} finally {
  await b.close()
}
