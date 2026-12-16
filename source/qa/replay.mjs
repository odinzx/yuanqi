import assert from 'node:assert/strict'
import { trial, baseRule, baseData, sequences, workloads, policies, crossover } from '../src/replay-math.js'
let n = 0
for (let i = 0; i < 3; i++) {
  assert.equal(sequences[i].length, 24)
  for (let learn of [true, false])
    for (let guard of [true, false])
      for (let policy = 0; policy < 3; policy++)
        for (let build = 0; build <= 20; build++) {
          const s = { learn, guard, policy, build }
          const b = trial(i, s)
          let m = 0
          for (const t of b) {
            n++
            assert.ok(t.title)
            assert.ok(t.origin < t.id)
            assert.equal(
              t.time,
              1 + Number(t.miss) * 9 + Number(t.valid) + Number(t.learn) * s.build + Number(t.useHuman) * 3
            )
            assert.equal(t.minutes, (m += t.time))
            assert.equal(t.learned - t.retired, t.held)
            if (t.valid) {
              assert.equal(t.first, t.expected)
              assert.equal(b[t.origin - 1].field, t.field)
              assert.ok(b[t.origin - 1].learn)
            }
            if (t.origin) assert.ok(learn)
            if (t.miss) assert.notEqual(t.first, t.expected)
            if (!t.miss && !t.useHuman) assert.equal(t.first, t.expected)
          }
          let x = crossover(i, s)
          if (x !== null) assert.equal(Math.sign(x - s.build), Math.sign(baseData[i].at(-1).minutes - m))
          if (!learn && !guard && !policy) assert.deepEqual(b, baseData[i])
        }
  const s = { ...baseRule, guard: true, learn: true }
  const z = trial(i, s).at(-1)
  console.log(
    workloads[i],
    baseData[i].at(-1).minutes,
    z.minutes,
    z.escaped,
    z.held,
    z.reused,
    z.retired,
    crossover(i, s)
  )
}
console.log('Checked', n, 'single-order transitions.')
