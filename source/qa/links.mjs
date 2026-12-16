import assert from 'node:assert/strict'
import { pages } from '../src/pages.js'
import { edgeCount, pathBetween as path, linksText } from '../src/edges.js'
const rows = pages.map((x) => x.id),
  links = rows.map((a) => rows.filter((b) => linksText(a, b)))
let pairs = 0,
  alts = 0,
  max = 0,
  examples = [],
  maxDefault = 0
const distances = (src, omit) => {
  const queue = [src],
    d = Array(124).fill(999)
  d[src] = 0
  for (const u of queue) {
    for (const v of links[u - 1]) {
      if (v === omit || (omit < 0 && u === src && v === -omit) || ([1, 2, 122, 123].includes(u) && u !== src))
        continue
      if (d[v] <= d[u] + 1) continue
      d[v] = d[u] + 1
      queue.push(v)
    }
  }
  return d
}
const run = new Map()
const check = (a, b, c) => {
  const v = path(a, b, c),
    no = c === -1 ? -b : c
  const key = a * 1024 + no
  if (!run.has(key)) run.set(key, distances(a, no))
  const d = run.get(key)
  assert.equal(v.length - 1, d[b], a + ' to ' + b + ' excluding ' + c + ' | ' + v.join('→'))
  assert.equal(v[0], a)
  assert.equal(v.at(-1), b)
  assert.equal(v.length, new Set(v).size)
  assert.ok(!v.includes(c))
  assert.deepEqual([...v].reverse(), path(b, a, c))
  for (let i = 0; i < v.length - 1; i++) assert.ok(linksText(v[i], v[i + 1])?.length > 14)
  max = Math.max(max, v.length)
  return v
}
for (const a of rows)
  for (let b = a + 1; b <= 123; b++) {
    const route = check(a, b, 0)
    pairs++
    if (route.length > maxDefault) {
      maxDefault = route.length
      examples = route
    }
    for (const c of route.length === 2 ? [-1] : route.slice(1, -1)) {
      alts++
      check(a, b, c)
    }
  }
console.log({ edgeCount, pairs, alts, max, maxDefault, examples })
for (const [a, b] of [
  [12, 115],
  [91, 115],
  [1, 123],
  [75, 105],
  [23, 84],
  [64, 107],
  [65, 46],
  [112, 115]
]) {
  let r = path(a, b)
  console.log(r.join('→'), path(a, b, r.length === 2 ? -1 : r[1]).join('→'))
}
