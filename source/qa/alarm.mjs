// An independent, literal front-desk queue. No shared branching with night().
import assert from 'node:assert/strict'
import { cast, scene, night, witnesses, conditions, choose, report, canceled } from '../src/bell/night.js'
import { check, infer, canonical, nextReading, simulated, origin, formatVersion } from '../src/leaf/ledger.js'
import { discuss } from '../src/leaf/overprint.js'
const ids = Array.from({ length: 12 }, (_, i) => 501 + i)
assert.deepEqual(canceled, [502, 505, 508, 511])
const options = []
const bools = [false, true]
let cases = 0
for (const hasCancellation of bools)
  for (const desk of bools)
    for (const live of bools)
      for (const synced of bools) {
        const mask = Number(hasCancellation) + Number(desk) * 2 + Number(live) * 4
        const r = night(mask, synced)
        const q = new Set(ids)
        const slips = hasCancellation ? [502, 505, 508, 511] : []
        if (synced) for (const room of slips) q.delete(room)
        const before = q.size
        if (desk) for (const room of slips) q.delete(room)
        assert.equal(r.manual, before - q.size)
        assert.equal(r.revoked, slips.length)
        const rang = live ? [...q] : []
        assert.equal(r.rang, rang.length)
        const wrong = rang.filter((n) => slips.includes(n))
        const missed = ids.filter((n) => !slips.includes(n) && !rang.includes(n))
        assert.equal(r.missed, missed.length)
        assert.equal(r.wrong, wrong.length)
        assert.equal(r.trace.length, ids.length)
        for (const [i, item] of r.trace.entries()) {
          assert.equal(item.room, ids[i])
          assert.equal(item.stop, slips.includes(item.room))
          assert.equal(item.fixed, !synced && desk && slips.includes(item.room))
          assert.equal(item.removed, synced && slips.includes(item.room))
          assert.equal(item.pending, q.has(item.room))
          assert.equal(item.ring, rang.includes(item.room))
          assert.equal(item.failed, [...wrong, ...missed].includes(item.room))
          cases++
        }
        options.push({
          mask,
          synced,
          correct: wrong.length === 0,
          clues: [!missed.length, slips.length === 4, !desk]
        })
      }
assert.equal(options.length, 16)
assert.equal(cases, 192)
assert.deepEqual(
  cast.filter((v) => v.distinct).map((e) => e.m),
  [5]
)
assert.deepEqual(scene(5).heard, [502, 505, 508, 511])
assert.deepEqual(
  conditions.map((x) => x.bit),
  [1, 2, 4]
)
for (let i = 0; i < 8; i++) {
  const mask = i.toString(2).padStart(3, '0').split('').reverse().map(Number)
  const expected = options.filter((o) => o.correct && mask.every((v, j) => !v || o.clues[j]))
  const { left, right, total } = witnesses(i)
  assert.equal(total, expected.length)
  for (const [j, q] of [left, right].entries())
    assert.deepEqual(
      q.map((o) => o.m).sort(),
      expected
        .filter((o) => o.synced === !!j)
        .map((o) => o.mask)
        .sort()
    )
  const { waiting } = choose(i)
  assert.equal(
    waiting.length,
    Math.min(...cast.filter((o) => o.distinct).map((v) => (v.m ^ i).toString(2).split('1').length - 1))
  )
}
for (let a of report)
  for (let b of report)
    for (let c of report)
      if (new Set([a, b, c]).size === 3)
        assert.deepEqual(
          [0, a.bit, a.bit + b.bit, a.bit + b.bit + c.bit].map((v) => witnesses(v).total),
          [15, 7, 3, 1]
        )
const notes = cast.map(({ m }) => ({
  v: formatVersion,
  id: String(m + 1).padStart(24, '0'),
  parent: '',
  from: 50,
  to: 64,
  kind: 'call',
  mask: m,
  when: '2026-12-16'
}))
for (const n of notes) {
  assert.equal(check(n), '')
  assert.deepEqual(JSON.parse(canonical(n)), n)
  assert.equal(infer(n).tone, n.mask === 5 ? 'yes' : 'no')
  assert.deepEqual(infer(infer(n)), infer(n))
  assert.equal(simulated(n) && simulated(infer(n)), true)
  assert.equal(origin({ record: n }), '教学演算')
  assert.equal(nextReading(n).id, n.mask === 5 ? 98 : 42)
  for (const v of notes) {
    const { prompts } = discuss(n, v)
    assert.match(prompts.join(''), n.mask === v.mask ? /完全相同/ : /夜|逐间/)
  }
}
for (const key of [
  { from: 64 },
  { to: 49 },
  { parent: '97'.repeat(12) },
  { command: 'no' },
  ...[undefined, true, 1.3, '4', 8, -2, NaN].map((mask) => ({ mask }))
]) {
  const row = { ...notes[0], ...key }
  assert.ok(check(row))
  assert.throws(() => canonical(row))
}
console.log(
  '16 configurations, 192 room outcomes, 8 sets of clues, 6 reading orders, 64 comparisons. Only 4 cancellations without manual help on a working line separate the two programs.'
)
