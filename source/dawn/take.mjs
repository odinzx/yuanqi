// The lamp score must be the same night as on screen. Regenerate, don't type.
import { passes, arrival } from './cue.js'
import { witnesses, rooms, canceled } from '../src/bell/night.js'
import { reading, hotel, rewind } from '../src/time/record.js'
import { mkdirSync, writeFileSync } from 'node:fs'
import { strict as assert } from 'node:assert'
const sequences = passes.map((p) => p.trace)
const counts = [0, 1, 3, 7].map((k) => witnesses(k).total)
const index = reading(hotel, '2026-06-20', false)
const back = rewind(index, 6).order
assert.deepEqual(back, [6, 5])
assert.deepEqual(counts, [15, 7, 3, 1])
const takes = sequences.map((d, n) =>
  d.old.trace.map((r, j) => {
    const m = d.fresh.trace[j],
      kept = !r.stop
    assert.equal(r.room, rooms[j])
    return { time: arrival(passes[n], j), room: r.room, kept, old: r.ring, next: m.ring }
  })
)
assert.deepEqual(
  takes.map((s) => s.filter((r) => r.old !== r.next).map((r) => r.room)),
  [[], canceled]
)
mkdirSync('tmp/dawn', { recursive: true })
writeFileSync('tmp/dawn/claps.json', JSON.stringify({ takes, counts, back }, null, 2))
