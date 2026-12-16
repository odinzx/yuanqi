import assert from 'node:assert/strict'
import { constants, gammas, value, meter, pitchHz } from '../src/fork/strings.js'
const near = (a, b, tol = 1e-10) => assert.ok(Math.abs(a - b) < tol, [a, b])
function rk(m, g, h = 1 / 200) {
  const d = (y) => 0.3 * (y ** g - y)
  const a = d(m),
    b = d(m + (a * h) / 2),
    c = d(m + (b * h) / 2),
    e = d(m + c * h)
  return m + (h * (a + 2 * b + 2 * c + e)) / 6
}
let cases = 0
for (let j = -20; j <= 20; j++)
  for (const g of gammas) {
    const k = gammas.indexOf(g)
    const base = 1 + j / 100
    let m = base
    for (let i = 0; i <= 1600; i++) {
      if (i % 10 === 0) {
        const t = i / 200
        const a = meter(j, t, 0)[k],
          b = meter(j, t, 1)[k]
        assert.deepEqual(a, b)
        assert.equal(a.a, 0.3)
        near(m, a.end)
        near(a.hz, pitchHz(m), 1e-7)
        assert(a.end >= 0.64 && a.end <= 1.48)
        if (g === 1 || !j) assert.equal(a.end, base)
        if (g === 0.5) near((1 + (Math.sqrt(base) - 1) * Math.exp(-0.15 * t)) ** 2, a.end)
        if (!j) assert.equal(a.retained, null)
        else if (!i || g === 1) near(a.retained, 1)
        else if (g < 1) assert(a.retained < 1 && a.retained > 0)
        else assert(a.retained > 1)
        cases++
      }
      m = rk(m, g)
    }
  }
for (let args of [
  [0.5, 21],
  [0.5, -21],
  [1, Infinity],
  [1, NaN],
  [0.5, 1, 3],
  [1.8, 1]
])
  assert.throws(() => constants(...args))
for (let t of [-1, 9, NaN, '3', null]) assert.throws(() => value(1, 3, t))
console.log('Recorder:', cases, 'pairs agree to 1e-10 against independent RK4.')
for (let d of [0, 10, -10])
  console.log(
    d,
    meter(d).map((r) => r.end.toFixed(4))
  )

import { pairs, rewire } from '../src/fork/strings.js'
let tries = 0
for (let j = -20; j <= 20; j++)
  for (let n = 0; n <= 160; n++) {
    for (let m = 0; m <= 2; m++) {
      const t = n / 20
      const [a, b] = pairs(j, m, t)
      const r = 1 + j / 100
      near(a.end, r * Math.exp([0, -0.06, -0.12][m] * t))
      near(b.end, r * Math.exp([0, -0.06, 0][m] * t))
      near(a.a, [0.3, 0.24, 0.18][m])
      near(b.a, [0.3, 0.24, 0.3][m])
      assert(a.end >= 0.3 && a.end <= 1.2 && b.end >= 0.3 && b.end <= 1.2)
      if (m === 2 && t > 0) assert(b.end > a.end)
      else assert.equal(a.end, b.end)
      tries++
    }
  }
assert.throws(() => rewire(0, 3, 0))
assert.throws(() => pairs(0, 1, 25))
console.log('Two firms:', tries, 'pairs against analytic controls, .8ρ vs fixed .60.')
