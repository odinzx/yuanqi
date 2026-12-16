import assert from 'node:assert/strict'
import {
  derivative,
  capital,
  runEI,
  fieldDefs,
  low,
  high,
  standard,
  stopped,
  singularTime
} from '../src/math.js'
const course = runEI(500, standard)
console.table(course)
assert.deepEqual(
  course.slice(1).map((x) => Math.round(x.value)),
  [553, 642, 911, 1359, 1835, 2877]
)
assert.equal(Math.round(runEI(500, stopped)[6].value), 911)
for (const p of [high, low]) console.table({ slope: derivative(p), Q8: capital(p, 8) })
assert.ok(derivative(high) > 0 && derivative(low) < 0)
function close(a, b, e = 1e-7) {
  assert.ok(Math.abs(a - b) < e * Math.max(1, Math.abs(a)), 'expected ' + a + ' got ' + b)
}
close(capital({ ...high, gamma: 0, mu: 0 }, 8), 4.2)
close(capital({ ...high, gamma: 1, mu: 0.4 }, 8), 1)
close(singularTime({ ...high, gamma: 2, mu: 0 }), 2.5)
assert.equal(capital({ ...high, gamma: 2, mu: 0 }, 3), Infinity)
let seed = 20261209
const rnd = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296
let checked = 0,
  worst = 0
for (let k = 0; k < 2100; k++) {
  const p = Object.fromEntries(
    Object.entries(fieldDefs).map(([key, [sym, label, l, h, s]]) => [
      key,
      Number((l + Math.floor(rnd() * ((h - l) / s + 1)) * s).toFixed(3))
    ])
  )
  if (k % 5 === 0) p.gamma = [1, 0, 1.4, 0.99, 1.01][(k / 5) % 5]
  if (k % 8 === 0) p.mu = 0
  const q = 1 + Math.floor(rnd() * 8),
    exact = capital(p, q)
  if (exact > 1e5) continue
  let m = p.m,
    dt = q / 4096
  for (let i = 0; i < 4096; i++) {
    const a = derivative(p, m),
      b = derivative(p, m + (dt * a) / 2),
      c = derivative(p, m + (dt * b) / 2),
      d = derivative(p, m + dt * c)
    m += ((a + 2 * b + 2 * c + d) * dt) / 6
  }
  worst = Math.max(worst, Math.abs(m - exact) / exact)
  checked++
  close(exact, m, 3e-6)
}
console.log('RK4 crosscheck:', checked, 'max relative error', worst)
