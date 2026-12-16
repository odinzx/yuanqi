import assert from 'node:assert/strict'
import { trial, baseRule } from '../src/replay-math.js'
import { firstReturn, proof, scenarios } from '../src/leaf/counter.js'
import { crc32 } from '../src/leaf/post.js'
import { formatVersion, check, additions, infer, contrast, nextReading } from '../src/leaf/ledger.js'
import { pathBetween, linksText, key } from '../src/edges.js'
import '../src/pages.js'
const id = (i) => i.toString(16).padStart(24, '0')
const d = '2026-12-16'
const make = (i, extra = {}) => ({
  id: id(i),
  v: formatVersion,
  when: d,
  parent: '',
  kind: 'lab',
  from: 22,
  to: 98,
  guess: 0,
  k: 1,
  policy: 3,
  ...extra
})
const page = {
  id: id(5),
  v: formatVersion,
  when: d,
  parent: '',
  kind: 'story',
  from: 64,
  to: 42,
  name: '当我不在场',
  bet: '𠮷，我以为这一步会发生。',
  proof: '从记录中没有观察到这个约定。',
  doubt: '下次呢？',
  first: false,
  since: d,
  event: 'miss'
}
assert.equal(check(page), '')
const slot = (record, on = true) => ({ record, on, received: false })
const q = make(1),
  other = make(2, { k: 18 })
assert.equal(check(q), '')
assert.equal(infer(q).tone, 'trade')
assert.equal(infer(q).learned, 19)
assert.equal(infer(q).reused, 1)
assert.equal(infer(other).tone, 'yes')
assert.equal(nextReading(q, []).id, 43)
assert.equal(nextReading(other, []).id, 105)
assert.equal(nextReading(other, [slot(q)]).id, 52)
assert.equal(nextReading(other, [slot(q, false)]).id, 105)
assert.deepEqual(contrast([], q), { original: [22, 62, 98], without: [22, 62, 98], withLeaf: [22, 98] })
assert.equal(infer(page).tone, 'no')
assert.equal(infer({ ...page, event: 'unknown' }).tone, 'wait')
const pair = {
  ...page,
  kind: 'pair',
  aim: 'time',
  count: 24,
  oldTime: 80.3,
  newTime: 80.2,
  oldFails: 10,
  newFails: 10
}
delete pair.event
assert.equal(check(pair), '')
assert.equal(infer(pair).tone, 'yes')
assert.equal(infer({ ...pair, newFails: 11 }).tone, 'trade')
assert.equal(infer({ ...pair, aim: 'fails' }).tone, 'wait')
assert.equal(infer({ ...pair, aim: 'fails', newTime: 81 }).tone, 'no')
for (let patch of [
  { count: 0 },
  { count: 2 },
  { oldTime: NaN },
  { oldTime: 1.23 },
  { newTime: -1 },
  { oldFails: 0.5 },
  { aim: 'profit' },
  { bet: '' },
  { first: 'yes' },
  { since: '2026-03-32' },
  { when: '2026-02-29' },
  { parent: id(5) },
  { to: 64 },
  { from: 0 },
  { kind: 'constructor' },
  { proof: 'x\0y' },
  { proof: 'a\u202db' },
  { name: 'x'.repeat(33) },
  { to: 124 },
  { data: 'hidden' }
])
  assert.ok(check({ ...pair, ...patch }), JSON.stringify(patch))
assert.equal(crc32(new TextEncoder().encode('123456789')), 0xcbf43926)
for (let patch of [
  { k: 0 },
  { k: 19 },
  { guess: 3 },
  { id: 'abc' },
  { policy: 2 },
  { first: 'x' },
  { parent: id(2) }
])
  assert.ok(check({ ...q, ...patch }))
for (let i = 1; i <= 18; i++) {
  let grouped = scenarios(i),
    applied = proof(i)
  assert.equal(applied.length, 5)
  assert.equal(grouped.length, 24)
  assert.equal(grouped.filter((x) => x.title === '库位码').length, i)
  assert.equal(new Set(grouped.filter((x) => !x.known).map((r) => r.field)).size, 19 - i)
  for (let j = 0; j < 5; j++) {
    const r = applied[j]
    assert.equal(
      r.minutes,
      r.steps.reduce((m, z) => m + z.time, 0)
    )
    assert.equal(r.minutes, 24 + 9 * r.escaped + 8 * r.learned + 3 * r.manual + r.reused)
    for (const s of r.steps) {
      assert.deepEqual(s.expected, grouped[s.id - 1].expected)
      if (s.origin) assert(s.id > s.origin)
      if (s.valid) assert(s.first === s.expected)
      if (j === 4 && s.learn && !s.known) assert(r.steps.slice(0, s.id - 1).some((k) => k.field === s.field))
    }
  }
  assert.deepEqual(
    applied.map((x) => x.minutes),
    [204, 96, 348 - (i - 1) * 16, 240 - (i - 1) * 10, i === 1 ? 96 : 108 - 2 * i]
  )
  assert.deepEqual(
    applied.map((x) => x.escaped),
    [20, 2, 20 - i, 1, 1]
  )
  for (let policy of [3, 4])
    for (let guess of [0, 1, 2]) {
      const r = make(i, { k: i, guess, policy })
      assert.equal(check(r), '')
      const desc = infer(r)
      assert.equal(desc.newTime, applied[policy].minutes)
      assert.equal(desc.learned, applied[policy].learned)
      assert.equal(desc.reused, applied[policy].reused)
      assert(!JSON.stringify(desc).includes('undefined'))
    }
}
assert.equal(firstReturn(3, 0), 5)
assert.equal(firstReturn(3, 1), 16)
assert.equal(firstReturn(4, 1), 7)
assert.deepEqual(proof(1)[3].steps, trial(1, { ...baseRule, guard: true, learn: true }))
for (let n = 1; n <= 3; n++) assert.throws(() => scenarios([null, -1, 99][n - 1]))
const items = [
  slot(q),
  slot(page),
  slot(make(15, { k: 7 })),
  slot({ ...page, id: id(10), from: 12, to: 115 }),
  slot({ ...page, id: id(11), from: 3, to: 17 }, false)
]
const graph = additions(items)
const paths = [],
  links = new Set()
for (const [a, b] of graph) for (const c of b) links.add(key(a, c))
assert.equal(links.size, 3)
let changed = 0,
  alien = 0
for (let a = 1; a <= 123; a++)
  for (let b = a + 1; b <= 123; b++) {
    const original = pathBetween(a, b),
      joined = pathBetween(a, b, 0, graph)
    assert(joined.length >= 2 && joined.length <= original.length)
    assert.deepEqual([...pathBetween(b, a, 0, graph)].reverse(), joined)
    for (let i = 1; i < joined.length; i++)
      assert(linksText(joined[i - 1], joined[i]) || graph.get(joined[i - 1])?.has(joined[i]))
    const diff = joined.join() != original.join()
    if (diff) {
      changed++
      if (!links.has(key(a, b))) alien++
    }
    if (joined.length === 2) {
      const alt = pathBetween(a, b, -1, graph)
      assert(alt.length > 2)
    }
    const r = { ...page, from: a, to: b }
    for (let event of ['miss', 'saw', 'unknown']) {
      const t = nextReading({ ...r, event })
      assert(t.id && t.text && t.id !== a && t.id !== b)
    }
  }
assert(alien > 0)
console.log(
  'Verified 18 × 5 alternatives and 108 portable forecasts. With three extra edges,',
  changed,
  'of 7,503 pairs changed,',
  alien,
  'beyond the three pairs themselves.'
)
