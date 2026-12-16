// One clock for the bulbs and the stereo relay.
import { scene } from '../src/bell/night.js'
export const passes = [
  { at: 27.32, m: 7 },
  { at: 34.22, m: 5 }
].map((p) => ({ ...p, trace: scene(p.m) }))
export const firing = (pass, j) => pass.at + 0.117 * j
export const arrival = (pass, j) => firing(pass, j) + 0.081
