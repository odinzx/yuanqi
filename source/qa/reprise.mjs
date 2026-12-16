import assert from 'node:assert/strict'
import { topics, scenario, makeTicket, imprint } from '../src/reprise/conditions.js'
import { seal, unseal, holes, fromBits } from '../src/reprise/register.js'
const one = (n) => Array.from({ length: n }, (_, j) => j)
for (let f of [0, 1]) {
  const t = makeTicket(f)
  for (let i of one(4)) {
    const [key, , values] = topics[f][i]
    assert(!imprint(t, i, key + 'non', values[0], t))
    assert(!imprint(t, i, key, -3, t))
    assert(imprint(t, i, key, values[0], t))
    assert(!imprint(t, i, key, values[1], t))
    assert.equal(t.a[i], 0)
    const { a, b } = scenario(t, i)
    for (let item of [a, b]) {
      assert.equal(item.options.length, values.length)
      assert(item.options[item.result] && item.route && item.what && item.question && item.why)
      assert(!JSON.stringify(item).match(/NaN|undefined/))
    }
  }
  const expected = f
    ? [
        [0, 1],
        [2, 0],
        [2, 0],
        [1, 0]
      ]
    : [
        [1, 0],
        [0, 1],
        [2, 0],
        [0, 2]
      ]
  for (let i = 0; i < 4; i++) {
    const q = scenario(t, i)
    assert.deepEqual([q.a.result, q.b.result], expected[i])
  }
}
const policy = (k, c) => {
  const first = 90 - 2 * k + (20 - k) * c
  const second = k === 1 ? 88 + c : 92 - 2 * k + 2 * c
  return first < second ? 0 : first > second ? 1 : 2
}
let ties = 0,
  checks = 0
for (const k of one(18).map((i) => i + 1))
  for (const cost of one(17)) {
    const t = { ...makeTicket(1), k, cost }
    const { a, b } = scenario(t, 3)
    const use = (q) => q.route.split('/').slice(-2).map(Number)
    const [r, p] = use(b)
    assert.deepEqual(use(a), [k, cost])
    assert((r !== k) !== (p !== cost))
    assert(a.result === policy(k, cost) && b.result === policy(r, p))
    assert.notEqual(a.result, b.result)
    if (a.result === 2) ties++
    assert.deepEqual(t, unseal(seal(t).toLowerCase().replaceAll(' ', '-')))
    const raw = holes(t)
    for (let bit of one(48)) {
      assert.throws(() => fromBits(raw.slice(0, bit) + (1 - raw[bit]) + raw.slice(bit + 1)))
      checks++
    }
  }
assert.equal(ties, 3)
let roundTrips = 0
for (const f of [0, 1]) {
  for (let b = 0; b < 65536; b++) {
    const values = Array.from({ length: 8 }, (_, j) => ((b >> (2 * j)) & 3) - 1)
    const t = { ...makeTicket(f), a: values.slice(0, 4), b: values.slice(4) }
    if (!f && [values[0], values[4]].includes(2)) assert.throws(() => seal(t))
    else {
      assert.deepEqual(unseal(seal(t)), t)
      roundTrips++
    }
  }
}
for (const c of ['', '<script>', '\u0000', 'D000 0414 B2B3', '000000000000', 'D000 0414 B2B2F'])
  assert.throws(() => unseal(c))
for (const d of [
  { film: 2 },
  { cost: 11 },
  { k: 0 },
  { a: [0] },
  { a: [3, 0, -1, -1] },
  { b: [-1, -1, 1, 12] }
])
  assert.throws(() => seal({ ...makeTicket(0), ...d }))
console.log(
  'Tickets:',
  roundTrips,
  'possible pairs at the reference setting.',
  checks,
  '1-bit faults caught. 306 changed premises, including',
  ties,
  'ties.'
)
