import { note as fundamental, audioOn } from '../core.js'

const pending = new Set()
function note(...args) {
  const tone = fundamental(...args)
  if (!tone) return
  pending.add(tone)
  tone.onended = () => pending.delete(tone)
}
export function silence() {
  for (const n of pending) {
    try {
      n.stop()
    } catch {}
  }
  pending.clear()
}
// The two bells have slightly different inharmonic modes. The attack and
// release of each partial occur at the programmed time, never over the network.
export function peal(dt = 0) {
  if (!audioOn) return
  for (let n = 0; n < 6; n++) {
    let t = dt + n * 0.075
    const f = n % 2 ? 893 : 762
    for (let [ratio, len, gain] of [
      [1, 0.55, 0.025],
      [1.029, 0.59, 0.014],
      [1.824, 0.389, 0.014],
      [2.388, 0.269, 0.009],
      [3.61, 0.14, 0.005],
      [5.05, 0.039, 0.005]
    ]) {
      note(ratio * f, t, len, gain * (n < 1 ? 0.73 : n === 5 ? 0.82 : 1))
    }
    note(235, t, 0.064, 0.006, 'triangle')
  }
}
export function lever(on, dt = 0) {
  note(on ? 503 : 453, dt, 0.044, 0.035, 'triangle')
  note(on ? 243 : 203, dt + 0.052, 0.085, 0.031, 'triangle')
  note(1440, dt + 0.045, 0.078, 0.01)
}
export function playPair(a, b) {
  lever(true)
  if (a) peal(0.085)
  lever(false, 1.08)
  if (b) peal(1.165)
}
