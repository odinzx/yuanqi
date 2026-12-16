import assert from 'node:assert/strict'
import {
  reading,
  hotel,
  dayOf,
  dayInt,
  validDay,
  issue,
  trace,
  rewind,
  ticks,
  restore,
  blank,
  isClosed,
  bypass,
  demoDay,
  points
} from '../src/time/record.js'
assert.equal(points.length, 7)
for (let d of ['2026-06-04', '2024-02-29', '2000-02-29', '2100-03-01', '1000-01-01', '9999-12-31']) {
  assert(validDay(d))
  assert.equal(dayOf(dayInt(d)), d)
}
for (let d of [
  '0000-00-00',
  '10000-01-01',
  '2026-02-29',
  '1900-02-29',
  '2025-04-31',
  '2024-2-09',
  '2000-00-01',
  '2020-01-01Z',
  '',
  'z',
  null,
  {},
  123
]) {
  assert(!validDay(d), JSON.stringify(d))
}
const days = ticks(hotel, false, '2026-12-01')
assert.equal(dayOf(days.start), '2026-04-03')
assert.equal(dayOf(days.end), '2026-06-20')
assert.equal(days.stops.length, 14)
let states = 0
for (let n = 0; n <= 78; n++) {
  for (let later of [false, true]) {
    const first = [1, 8, 9, 29, 46, 54, 68]
    const delay = [0, 7, 0, 6, 0, 8, 10]
    const before = first.map((d, i) => d + delay[i] <= n)
    const after = first.map((d) => d <= n)
    const a = later ? after : before
    const total = (v) => v.filter(Boolean).length
    const when = dayOf(days.start + n)
    const result = reading(hotel, when, later)
    assert.equal(result.then, total(before), when)
    assert.equal(result.after, total(after))
    assert.equal(result.seen, total(a))
    assert.deepEqual(result.rows.map(Boolean), a)
    assert.deepEqual(result.received, before)
    assert.deepEqual(
      result.chain,
      a.slice(1).map((ok, i) => (!ok || !a[i] ? 'open' : i === 4 ? 'loose' : 'traced'))
    )
    assert(result.after >= result.then)
    states++
  }
}
assert.equal(dayInt(hotel[5].received) - dayInt(hotel[5].day), 8)
assert.equal(reading(hotel, demoDay, false).seen, 5)
assert.equal(reading(hotel, demoDay, true).seen, 6)
const end = reading(hotel, '2026-06-20', false)
assert.equal(end.links, 5)
assert.deepEqual(rewind(end, 6).order, [6, 5])
assert.deepEqual(rewind(end, 4).order, [4, 3, 2, 1, 0])
assert.equal(trace(hotel[5], bypass), 'backwards')
assert.equal(trace(hotel[5], { ...bypass, day: hotel[5].day }), 'same')
assert.equal(trace(null, bypass), 'open')
const open = reading(hotel, '2026-04-12', false)
assert.deepEqual(open.rows.map(Boolean), [true, false, true, false, false, false, false])
assert.equal(open.links, 0)
assert.deepEqual(rewind(open, 2).order, [2])
assert.deepEqual(rewind(open, 1).order, [])
assert.deepEqual(rewind(open, -1).order, [])
assert.throws(() => reading(hotel, '2026-150-05', true))
assert(!isClosed({ ...hotel[0], record: ' ' }))
assert(!isClosed({ ...hotel[0], day: '2027-05-22' }))
assert(!isClosed({ ...hotel[0], received: '2026-04-03' }))
assert(issue(blank()[0]))
assert.deepEqual(restore({}), blank())
assert.deepEqual(restore(null), blank())
assert.deepEqual(restore([...hotel, { air: 10 }]), hotel)
assert.equal(ticks(blank(), true, demoDay).stops.length, 2)
assert.equal(ticks(blank(), true, '1000-01-01').start, dayInt('1000-01-01'))
let paths = 0
const nbits = (n) => n.toString(2).replaceAll('0', '').length
for (let mask = 0; mask < 128; mask++) {
  for (let links = 0; links < 64; links++) {
    const list = hotel.map((r, i) =>
      mask & (1 << i) ? { ...r, tie: i && links & (1 << (i - 1)) ? 'called' : '' } : blank()[0]
    )
    const res = reading(list, '2026-12-01', false)
    const adjacent = mask & (mask >> 1) & links
    assert.equal(res.seen, nbits(mask))
    assert.equal(res.links, nbits(adjacent))
    for (let i = 0; i < 7; i++) {
      const replay = rewind(res, i)
      const expected = []
      if (mask & (1 << i))
        for (let j = i; j >= 0; j--) {
          expected.push(j)
          if (!(adjacent & (1 << (j - 1)))) break
        }
      assert.deepEqual(replay.order, expected)
      assert.deepEqual(
        replay.rows.map(Boolean),
        hotel.map((_, j) => expected.includes(j))
      )
      paths++
    }
  }
}
console.log(
  'Calendar OK ·',
  states,
  'day / clock states,',
  paths,
  'reverse walks over every subset of 7 receipts × 6 references'
)
