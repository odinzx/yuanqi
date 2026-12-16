// Measure produced PCM with the engine's own oscillators and gain ramps.
// The OfflineAudioContext only changes the clock and the output destination.
import { boot, engine, setup, target } from './env.mjs'
import { roll, pitchHz, sampleTrace } from '../src/fork/strings.js'
import assert from 'node:assert/strict'
const b = await boot()
const mixes = []
async function sound(hash, setupScene, startButton, expectation) {
  const { p, ctx, errors, requests } = await setup(b)
  await p.addInitScript(() => {
    Object.defineProperty(window, 'AudioContext', {
      configurable: true,
      value: class {
        constructor() {
          const ac = new OfflineAudioContext(1, 48000 * 6, 48000)
          Object.defineProperty(ac, 'resume', { value: async () => {} })
          window.take = ac
          return ac
        }
      }
    })
  })
  await p.goto(target + '#' + hash)
  await p.locator(startButton).first().waitFor()
  assert.equal(await p.evaluate(() => !!window.take), false)
  for (let x of setupScene) await p.locator(x).first().click()
  const result = await p.evaluate(
    async ({ startButton, expectation }) => {
      document.querySelector(startButton).click()
      for (let i = 0; i < 8; i++) await Promise.resolve()
      if (!window.take) throw Error('No audio clock')
      const f = window.take.sampleRate
      const buffer = await window.take.startRendering()
      const z = buffer.getChannelData(0)
      const rms = (a, b) => {
        const v = z.slice(a * f, b * f)
        return Math.sqrt(v.reduce((s, v) => s + v * v, 0) / v.length)
      }
      const peak = z.reduce((s, v) => Math.max(s, Math.abs(v)), 0)
      const freq = (at) => {
        const period = []
        for (let i = Math.round(f * (at - 0.04)); i < f * (at + 0.04); i++)
          if (z[i] <= 0 && z[i + 1] > 0) period.push(i - z[i] / (z[i + 1] - z[i]))
        const span = period.at(-1) - period[0]
        return span > 0 ? (f * (period.length - 1)) / span : 0
      }
      const voices = expectation.map(({ center }) => ({
        center,
        frequency: freq(center),
        rms: rms(center - 0.04, center + 0.04)
      }))
      return {
        peak,
        voices,
        call: [rms(0.22, 0.47), rms(1.3, 1.55)],
        click: [rms(0.014, 0.099), rms(1.094, 1.178)],
        tail: rms(5.9, 6)
      }
    },
    { startButton, expectation }
  )
  assert(result.peak > 0 && result.peak < 0.65, JSON.stringify(result))
  assert(result.tail < 1e-5)
  assert.deepEqual([...errors, ...requests], [])
  await ctx.close()
  return result
}
try {
  for (const [choice, a, b] of [
    [5, 1, 0],
    [7, 0, 0],
    [4, 1, 1],
    [1, 0, 0]
  ]) {
    const r = await sound('leaf/call/test/' + choice, [], '[data-listen]', [])
    assert(r.click.every((v) => v > 0.0001))
    assert.deepEqual(
      r.call.map((m) => Number(m > 0.0005)),
      [a, b]
    )
    mixes.push(['508', choice, r.call.map((v) => v.toFixed(6)), r.peak])
  }
  for (let [split, d, mode] of [
    [false, 10, 0],
    [false, -10, 0],
    [false, 0, 0],
    [true, 0, 1],
    [true, 0, 2],
    [true, -10, 2]
  ]) {
    const planned = roll(split, d, mode).flatMap((p, i) =>
      [0.11, 0.5, 0.89].map((q) => ({
        center: 0.058 + i * 1.95 + 0.085 + q * 1.58,
        hz: pitchHz(sampleTrace(p, q * 8))
      }))
    )
    const r = await sound(
      'leaf/tone' + (split ? '/pair' : ''),
      ['[data-tug="' + d + '"]', ...(split ? ['[data-retune="' + mode + '"]'] : [])],
      '[data-ear]',
      planned
    )
    const worst = Math.max(...r.voices.map((v, i) => Math.abs(v.frequency - planned[i].hz)))
    if (worst >= 1.5) console.log('frequency check', r.voices, planned)
    assert(worst < 1.5)
    assert(r.voices.every((v) => v.rms > 0.004))
    mixes.push(['chart', split, d, mode, worst, r.peak])
  }
  console.log(
    engine,
    'PCM OK · 4 ring pairs, 45 measured pitches · max Hz error',
    Math.max(...mixes.slice(4).map((r) => r[4])).toFixed(3),
    'peak',
    Math.max(...mixes.map((r) => r.at(-1))).toFixed(4)
  )
} finally {
  await b.close()
}
