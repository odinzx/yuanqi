// Independent simulation in decimal room numbers. It deliberately never uses
// the reader's bitmap or helpers for encoding the outcome of a cancellation.
import assert from 'node:assert/strict'
import * as f from '../src/rack/math.js'
import { check, canonical, simulated, infer, formatVersion } from '../src/leaf/ledger.js'
const keys = '123456789ABCD'
const decode = (s) => Array.from(s, (c) => keys.indexOf(c) + 501)
const base = [501, 503, 504, 506, 507, 509, 510, 512]
const machines = Array.from({ length: 256 }, (_, n) => {
  const flags = n.toString(2).padStart(8, '0').split('').reverse()
  const fixed = base.filter((x, i) => flags[i] === '1')
  return (room, pos) => fixed.includes(room)
})
for (let bottom = 4; bottom <= 11; bottom++) machines.push((room, pos) => pos > bottom)
for (let spot = 5; spot <= 12; spot++) machines.push((room, pos) => pos === spot)
function run(id, code) {
  return decode(code).filter((r, i) => machines[id](r, i + 1))
}
function qualify(series) {
  const groups = new Set()
  let caught = 0
  for (let j = 0; j < machines.length; j++) {
    const rows = series.map((s) => run(j, s))
    groups.add(JSON.stringify(rows))
    if (rows.some((arr) => arr.length)) caught++
  }
  return { caught, size: groups.size }
}
assert.equal(f.c17, '258B')
assert.equal(f.free, '134679AC')
assert.equal(f.extended, keys)
assert.equal(f.accepted, 495)
assert.equal(new Set(f.fours()).size, 495)
let permutations = 0
function prefix(s, n) {
  if (!n) {
    assert.equal(f.fail(256, s), '')
    permutations++
    return
  }
  for (let d of keys.slice(0, 12)) if (!s.includes(d)) prefix(s + d, n - 1)
}
prefix('', 4)
assert.equal(permutations, 11880)
for (let group of f.fours()) {
  for (const q of [group, [...group].reverse().join('')]) {
    for (let d of keys.slice(0, 12))
      if (!q.includes(d)) {
        assert.equal(f.fail(256, q + d), d)
        assert.equal(f.fail(256, f.orderShift(q + d)), q[0])
      }
  }
}
const ascending = keys.slice(0, 12)
const dozen = Array.from({ length: 12 }, (_, i) => ascending.slice(i) + ascending.slice(0, i))
const whole = Array.from({ length: 13 }, (_, i) => keys.slice(i) + keys.slice(0, i))
for (let id = 0; id < 272; id++) assert.equal(f.fail(id, '258B'), '')
let compared = 0
const schedules = [
  ...new Set([
    ...f.fours(),
    ...f.compact,
    ...[...dozen, ...whole].flatMap((x) => Array.from(x, (_, i) => x.slice(0, i + 1)))
  ])
]
for (const s of schedules) {
  for (let j = 0; j < machines.length; j++) {
    assert.deepEqual(decode(f.fail(j, s)), run(j, s))
    compared++
  }
  if (s.length <= 12) assert.deepEqual(run(263, s), run(271, s))
}
let attempts = 0
for (let id = 0; id < 272; id++) {
  let list = [ascending]
  while (list.length <= 6) {
    const { matches } = f.trace(id, list)
    assert(matches.includes(id))
    if (matches.length === 1) break
    let s = f.suggest(matches, false) || f.suggest(matches, true)
    assert(f.legal(s))
    assert(f.trace(id, list.concat(s)).matches.length < matches.length)
    list.push(s)
  }
  assert.deepEqual(f.trace(id, list).matches, [id])
  attempts = Math.max(attempts, list.length)
}
for (let m = 0; m < 256; m++) {
  const jobs = f.c17 + f.bad(m)
  assert.equal(
    f.roomCount(jobs),
    Array.from({ length: 256 }, (_, id) => run(id, jobs)).filter((x) => !x.length).length
  )
}
for (const s of [
  [],
  [f.c17],
  ...dozen.map((s) => [s]),
  [ascending, ascending],
  dozen,
  [keys],
  ...whole.map((s) => [s]),
  f.compact,
  [ascending, 'C', keys],
  [ascending, 'D6'],
  [f.compact[0], '79'],
  [f.compact[0], '9A']
]) {
  const { caught, size } = qualify(s)
  const r = f.grade(s)
  assert.equal(r.caught, caught)
  assert.equal(r.groups, size)
  assert.equal(r.clear, size === 272)
}
assert.equal(f.grade([ascending]).caught, 271)
assert.equal(f.grade(dozen).groups, 271)
assert.deepEqual(f.trace(263, [ascending]).matches, [128, 263, 271])
assert.deepEqual(f.trace(263, [ascending, 'C']).matches, [263, 271])
assert.equal(f.suggest([263, 271], false), '')
assert.equal(f.suggest([263, 271], true), keys)
assert.equal(f.grade(f.compact).calls, 16)
assert.equal(f.grade(f.compact).groups, 272)
// In any 13-job first run, placing eight variable addresses among 13 slots
// must leave at least three at positions 5–12. Each creates a pair of
// identical observations with the one-position miss. No shorter run reaches
// position 5. With ≤2 further cancellations at least one pair must remain.
let min = 13,
  arrangements = 0
for (let bit = 0; bit < 8192; bit++) {
  const list = Array.from({ length: 13 }, (_, i) => i + 1).filter((i) => bit & (1 << (i - 1)))
  if (list.length !== 8) continue
  min = Math.min(min, list.filter((i) => i >= 5 && i <= 12).length)
  arrangements++
}
assert.equal(arrangements, 1287)
assert.equal(min, 3)
const e = {
  id: '7'.repeat(24),
  parent: '',
  v: formatVersion,
  when: '2026-12-16',
  from: 50,
  to: 75,
  kind: 'rack',
  tests: f.compact.slice()
}
assert.equal(check(e), '')
assert(simulated(e) && simulated(infer(e)))
assert.deepEqual(JSON.parse(canonical(e)), e)
assert.equal(infer(e).tone, 'yes')
assert.equal(infer({ ...e, tests: [ascending] }).tone, 'no')
for (let tests of [
  null,
  '123',
  [],
  [''],
  ['DD'],
  ['ABCE'],
  ['1a'],
  ['1\n'],
  ['1 '],
  [101],
  [['1']],
  Array(2),
  Array(7).fill('1'),
  ['D123456789ABCD'],
  { length: 0 }
]) {
  assert(check({ ...e, tests }), JSON.stringify(tests))
}
for (const x of [
  { from: 51 },
  { to: 50 },
  { parent: '3'.repeat(24) },
  { id: '<bad>' },
  { script: 1 },
  { mask: 7 }
])
  assert(check({ ...e, ...x }))
console.log({
  permutations,
  compared,
  arrangements,
  min,
  blindMachines: 272,
  maxAttempts: attempts,
  minimum: 16
})
