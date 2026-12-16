// Re-derive every preset number and carry link without calling the renderer.
import { strict as assert } from 'node:assert'
import { readFileSync } from 'node:fs'
import { blank, pauses, carry } from '../album/prompts.js'
const section = (i) => (j, data) => {
  const r = pauses[i][j].run(data)
  assert(!r.body.match(/undefined|NaN|null|\[object Object\]/))
  return {
    ...r,
    txt: r.body
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
  }
}
for (const [id, dir] of ['dawn/reel', 'film/sequence'].entries()) {
  const film = JSON.parse(readFileSync(dir + '.json', 'utf-8'))
  assert.equal(pauses[id].length, 4)
  const seen = new Set()
  for (const [j, q] of pauses[id].entries()) {
    const k = film.subs.findIndex(([a, b]) => a <= q.when && b >= q.when)
    assert(k >= 0 && k < film.subs.length - 1 && !seen.has(k))
    assert(q.when - film.subs[k][0] > 1)
    assert(film.subs[k][1] - q.when > 0.2)
    assert(q.name && q.heading && q.brief && section(id)(j, blank(id)).body)
    seen.add(k)
  }
  assert(film.parts.every(([t], i, a) => (i === 0 ? t === 0 : t > a[i - 1][0]) && t < film.length))
  assert(film.subs.every(([a, b], i, s) => (!i || a >= s[i - 1][1]) && a < b && b <= film.length))
}
const early = section(0),
  late = section(1)
for (const sig of [0, 1])
  for (const [night, rang] of [
    [7, 8],
    [4, 12],
    [1, 0]
  ]) {
    const { url, txt } = early(0, { sig, night })
    assert.equal(url, 'leaf/call/test/' + night)
    assert(txt.includes('误响 0 间') && txt.includes('实际响 ' + rang + ' 间'), txt)
  }
for (const [m, old, fresh] of [
  [-1, 8, 8],
  [3, 0, 0],
  [5, 12, 8],
  [6, 12, 12]
]) {
  const { url, body } = early(1, { m })
  assert.equal(url, 'leaf/call/test/' + (m < 0 ? 7 : m))
  assert.equal((body.match(/class="fl/g) || []).length, 24)
  assert.equal((body.match(/fl on/g) || []).length, old + fresh)
  assert.equal((body.match(/class="fl[^"]* miss/g) || []).length, m === 3 ? 16 : m === 5 ? 4 : 0)
  assert(body.includes('旧版响 ' + old + ' 间，新版响 ' + fresh + ' 间'))
}
for (const day of [0, 1, 2]) {
  const { txt } = early(2, { day })
  assert(txt.includes('当时可见 5 份') && txt.includes('事后补看 6 份'), txt)
}
for (const [trace, path] of [
  [6, [7, 6]],
  [4, [5, 4, 3, 2, 1]],
  [2, [3, 2, 1]]
]) {
  const { body } = early(3, { ...blank(0), until: 0, trace })
  const seen = Array.from(body.matchAll(/<i>0(\d)<\/i>/g), (m) => +m[1])
  assert.deepEqual(seen, path)
}
for (let remove = 0; remove < 3; remove++) {
  const { body } = late(0, { remove })
  assert.deepEqual(
    Array.from(body.matchAll(/<b>(\d+)<\/b>/g), (m) => +m[1]),
    [[204, 96, 348][remove], 240]
  )
}
const rows = (r) => Array.from(r.body.matchAll(/<b>(\d+)<\/b> 分钟　退回 (\d+) 单/g), (m) => [+m[1], +m[2]])
for (let k = 1; k <= 18; k++)
  for (let cost = 0; cost <= 16; cost++) {
    const s = { ...blank(1), k, cost, costguess: 1, threshold: 7 }
    const a = late(1, s),
      b = late(2, s)
    assert.deepEqual(rows(a), [
      [96, 2],
      [250 - 10 * k, 1]
    ])
    assert.deepEqual(rows(b), [
      [96, 2],
      [58 + 4 * cost, 1]
    ])
    assert.equal(a.url, 'leaf/map/' + k + '/8')
    assert.equal(b.url, 'leaf/duet/play/16/' + cost)
    for (const wait of [-1, 3, 4, 5]) {
      const c = late(3, { ...s, wait })
      if (wait < 0) {
        assert(!c.url)
        continue
      }
      const now = 90 - 2 * k + (20 - k) * cost
      const again = k === 1 ? 88 + cost : 92 - 2 * k + 2 * cost
      assert.deepEqual(rows(c), [
        [96, 2],
        [now, 1],
        [again, 1]
      ])
      assert.equal(c.url, 'leaf/map/' + k + '/' + cost)
      assert.equal(carry(1, s)[0], c.url)
      if (wait === 3 || wait === 4) {
        const diff = (wait === 4 ? again : now) - 96
        const text = diff ? (diff < 0 ? '少' : '多') + ' ' + Math.abs(diff) + ' 分钟' : '一样多'
        assert(c.txt.includes('比只人审' + text), c.txt)
      }
    }
  }
console.log('Film cuts checked against all 49 cues. Hotel, cases and 306 settings × 3 decisions OK.')
