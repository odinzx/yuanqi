import { rule, territory, coords, within } from '../src/leaf/swatches.js'
import assert from 'node:assert/strict'
let tests = 0
for (let a = 0; a <= 24; a++) {
  const { cells, totals } = territory(a)
  assert.equal(cells.length, 306)
  const counts = [0, 0, 0, 0]
  for (let [i, c] of cells.entries()) {
    const k = (i % 18) + 1,
      p = 16 - Math.floor(i / 18)
    assert.deepEqual([c.k, c.cost], [k, p])
    const x = (44 + (k - 1) * 32) / 614,
      y = (20 + 27 * (16 - p)) / 500
    assert.deepEqual(coords(x, y), [k, p])
    const now = 90 - 2 * k + (20 - k) * p,
      later = k === 1 ? 88 + p : 92 - 2 * k + 2 * p
    assert.deepEqual(c.minutes, [96, now, later])
    assert.deepEqual(c.returns, [2, 1, 1])
    const withinBound = [now, later].filter((n) => n <= 96 + a)
    const winner = !withinBound.length ? 0 : now < later ? 1 : now > later ? 2 : 3
    assert.equal(c.pick, winner)
    counts[winner]++
    tests++
  }
  assert.deepEqual(counts, totals)
  if (a === 0) assert.deepEqual(totals, [86, 34, 183, 3])
  if (a === 24) assert.deepEqual(totals, [0, 34, 269, 3])
}
assert.equal(rule(2, 8, 7).pick, 0)
assert.equal(rule(2, 8, 8).pick, 2)
assert.equal(rule(1, 8).pick, 2)
assert.equal(rule(6, 8).pick, 2)
assert.equal(rule(16, 1).pick, 3)
assert.equal(within('0', 0, 16, 8), 0)
assert.equal(within('00', 1, 18, 8), 8)
assert.equal(within('1?test', 1, 18, 8), 8)
assert.throws(() => rule(0, 12, 0))
assert.throws(() => rule(19, 10, 2))
assert.throws(() => rule(18, 17, 0))
assert.throws(() => rule(2, 1, 25))
console.log(tests, 'allowance choices and all cell locations verified')
