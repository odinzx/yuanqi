import { note, audioOn } from '../core.js'
import { roll, sampleTrace, pitchHz } from './strings.js'
const pace = 1.95
// A curve is heard in 1.58 s. No audio files. Frequency is strictly proportional
// to M, with a second partial for clarity on a small speaker.
export function ear(light) {
  let current = [],
    delays = []
  const cue = (ms, func) => delays.push(setTimeout(func, ms))
  function cancel() {
    for (let n of current) {
      try {
        n.stop()
      } catch {}
    }
    current = []
    for (let j of delays) clearTimeout(j)
    delays = []
    light(-1)
  }
  function hear(split, delta, mode) {
    cancel()
    if (!audioOn) return
    const rows = roll(split, delta, mode)
    for (let [i, p] of rows.entries()) {
      const offset = 0.058 + i * pace
      for (let [ratio, gain] of [
        [1, 0.14],
        [2, 0.034],
        [3, 0.012]
      ]) {
        const line = new Float32Array(97)
        for (let j = 0; j < 97; j++) line[j] = pitchHz(sampleTrace(p, j / 12)) * ratio
        const n = note(line[0], offset, 1.811, gain * 0.62, 'sine', 0.9)
        if (!n) continue
        const when = n.context.currentTime + offset
        n.frequency.setValueCurveAtTime(line, when + 0.085, 1.58)
        // Keep the note audible for the last quarter, too.
        current.push(n)
      }
      cue(1000 * offset, () => light(i))
    }
    cue((rows.length * pace + 0.031) * 1000, cancel)
  }
  return { cancel, hear }
}
