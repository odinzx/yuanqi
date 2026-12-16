import { formatVersion, check, canonical, infer, nextReading } from '../src/leaf/ledger.js'
import assert from 'node:assert/strict'
import { runLot, audit, handoverText, catalog } from '../src/leaf/shift-table.js'
const old = runLot(),
  now = runLot(true)
assert.equal(old.length, 12)
assert.equal(now.length, 12)
assert.equal(old.filter((t, i) => t.who !== now[i].who).length, 6)
for (let j = 0; j < 12; j++) {
  const { who, ...a } = old[j],
    { who: other, ...b } = now[j]
  assert.deepEqual(a, b)
  assert.equal(who === other, a.to === '吊牌')
  assert.equal(a.need === 'sum', a.field === '件数' && a.to === '台账')
}
const exact = [
  // minimum forced errors on old, safe auto on old, then frozen hits, misses, not found, divergent keys
  [3, 0, 0, 0, 0, 12],
  [3, 6, 6, 0, 0, 6],
  [3, 6, 6, 0, 0, 6],
  [0, 12, 12, 0, 0, 0],
  [0, 12, 6, 6, 0, 0],
  [0, 12, 6, 3, 3, 0],
  [0, 12, 6, 6, 0, 0],
  [0, 12, 6, 0, 6, 0]
]
let checked = 0
for (const [mask, expected] of exact.entries()) {
  const { before, practice, fresh, refit } = audit(mask)
  const { correct, wrong, missing, conflict } = fresh
  assert.deepEqual([before.floor, before.ready, correct, wrong, missing, conflict], expected)
  assert.equal(correct + wrong + missing + conflict, 12)
  assert.equal(practice.wrong, 0)
  assert.equal(fresh.review + fresh.correct + fresh.wrong, 12)
  assert.equal(handoverText(mask).event === 'saw', mask === 3)
  for (const [matrix, rows] of [
    [before, old],
    [refit, now]
  ]) {
    // All deterministic binary assignments, exhaustively, even the tied cases.
    const numbers = rows.map((a) =>
      [a.original, ...[a.field, a.to, a.who].filter((e, i) => mask & (1 << i))].join('/')
    )
    const list = Array.from(new Set(numbers))
    let min = 12
    for (let m = 0; m < 2 ** list.length; m++) {
      const bad = rows.filter(
        (r, i) => Boolean(m & (1 << list.indexOf(numbers[i]))) !== (r.need === 'sum')
      ).length
      if (bad < min) min = bad
      checked++
    }
    assert.equal(matrix.floor, min)
    assert.equal(matrix.result.size, list.length)
    assert.equal(
      matrix.ready,
      rows.filter((r, i) => !rows.some((x, j) => r.need !== x.need && numbers[i] === numbers[j])).length
    )
  }
  for (const { row, status, group } of fresh.results) {
    const matches = old.filter(
      (x) =>
        x.original === row.original &&
        (!(mask & 1) || x.field === row.field) &&
        (!(mask & 2) || x.to === row.to) &&
        (!(mask & 4) || x.who === row.who)
    )
    assert.deepEqual(matches, group?.sources || [])
    assert.equal(
      status,
      !matches.length
        ? 'missing'
        : matches.some((x) => x.need !== matches[0].need)
          ? 'conflict'
          : row.need === matches[0].need
            ? 'correct'
            : 'wrong'
    )
  }
}
for (const i of [-1, 1.2, 8, '1', {}, null]) assert.throws(() => catalog(i))
console.log(
  'Two shifts, all 8 sets of columns, 192 row decisions and ' + checked + ' complete binary rules checked.'
)

const sample = (m) => ({
  id: m.toString(16).padStart(24, '0'),
  v: formatVersion,
  when: '2026-12-16',
  parent: '',
  kind: 'shift',
  from: 40,
  to: 62,
  mask: m
})
for (let m = 0; m < 8; m++) {
  const r = sample(m)
  assert.equal(check(r), '')
  assert.deepEqual(JSON.parse(canonical(r)), r)
  assert.equal(infer(r).tone, m === 3 ? 'yes' : 'no')
  assert.equal(infer(r).demo, 'shift')
  for (let wrong of [
    { parent: sample(m + 1).id },
    { from: 62 },
    { to: 99 },
    { mask: 8 },
    { mask: -1 },
    { mask: 3.1 },
    { mask: '4' },
    { guess: 0 },
    { extra: 'bad' }
  ])
    assert.throws(() => canonical({ ...r, ...wrong }))
}
assert.equal(nextReading(sample(4), [{ record: sample(3), on: true }]).contrary, sample(3).id)
console.log('Portable shift letters and graph links verified.')
