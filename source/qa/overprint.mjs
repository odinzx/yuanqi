import assert from 'node:assert/strict'
import { printRun, intervals, discuss, exemplars } from '../src/leaf/overprint.js'
import { check } from '../src/leaf/ledger.js'
for (let price = 0; price <= 16; price++) {
  const rows = printRun(price)
  const read = (key) =>
    intervals(rows, key).flatMap((a) => {
      const [l, r = l] = a.split('–').map(Number)
      return Array.from({ length: r - l + 1 }, (_, i) => l + i)
    })
  const wins = (key) => rows.filter((r) => r[key].minutes < 96).map((r) => r.k)
  assert.deepEqual(read('now'), wins('now'))
  assert.deepEqual(read('again'), wins('again'))
  for (const { k, only, now, again } of rows) {
    assert.equal(only.minutes, 96)
    assert.equal(now.minutes, 90 - 2 * k + (20 - k) * price)
    assert.equal(now.learned, 20 - k)
    assert.equal(again.minutes, k === 1 ? 88 + price : 92 - 2 * k + price * 2)
    assert.equal(again.learned, k === 1 ? 1 : 2)
    assert.deepEqual([only.escaped, now.escaped, again.escaped], [2, 1, 1])
  }
}
assert.deepEqual(intervals(printRun(8)), ['16–18'])
assert.deepEqual(intervals(printRun(8), 'again'), ['7–18'])
assert.deepEqual(intervals(printRun(7), 'again'), ['1', '6–18'])
assert.equal(printRun(10)[15].now.minutes, 98)
assert.equal(printRun(8)[15].now.minutes, 90)
for (const e of exemplars) assert.equal(check(e), '')
const d = discuss(...exemplars)
assert.equal(d.left.time, 144)
assert.equal(d.right.time, -6)
assert.equal(d.lab, true)
console.log(
  '306 combinations of recurrence and write cost checked against independent formulas. Disjoint intervals retained.'
)
