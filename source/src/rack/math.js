// Extension of C17. A code is one permutation of a subset of simulated rooms.
// One ID denotes a *rule*. A test reveals the full set of misfiring rooms.
import { rooms, canceled } from '../bell/night.js'
export const floor = '123456789ABC'
export const extended = floor + 'D'
export const c17 = canceled.map((n) => floor[rooms.indexOf(n)]).join('')
export const free = [...floor].filter((d) => !c17.includes(d)).join('')
export const address = (d) => 500 + parseInt(d, 16)
export const read = (s, join = '、') => [...s].map(address).join(join) || '无'
export const models = Array.from({ length: 272 }, (_, i) => i)
export const maxTests = 6
export const legal = (s) =>
  typeof s === 'string' && /^[1-9A-D]{1,13}$/.test(s) && new Set(s).size === s.length
export const validSuite = (list) =>
  Array.isArray(list) && list.length >= 1 && list.length <= maxTests && Array.from(list).every(legal)
export const orderShift = (s) => s.slice(1) + s.slice(0, 1)
// A set of defective addresses (incl. the empty set), a cap on removals,
// or one missed position. Each trial starts with an empty queue.
export function bad(id) {
  return [...free].filter((d, i) => id & (1 << i)).join('')
}
export function describe(id) {
  if (id === 0) return '所有取消都生效'
  if (id < 256) return read(bad(id)) + ' 室取消无效'
  if (id < 264) return '只受理前 ' + (id - 252) + ' 次取消'
  return '只漏掉第 ' + (id - 259) + ' 次取消'
}
export const kind = (id) => (id === 0 ? 0 : id < 256 ? 1 : id < 264 ? 2 : 3)
const marks = Object.fromEntries([...extended].map((d, i) => [d, 1 << i]))
export const bitmap = (s) => [...s].reduce((r, d) => r | marks[d], 0)
const permanent = models.slice(0, 256).map((id) => bitmap(bad(id)))
export function fail(id, s) {
  if (id < 256) return [...s].filter((d) => permanent[id] & marks[d]).join('')
  if (id < 264) return s.slice(id - 252)
  return s[id - 260] || ''
}
export function roomCount(passed) {
  return 2 ** [...free].filter((d) => !passed.includes(d)).length
}
export function signature(id, list) {
  return list.map((s) => bitmap(fail(id, s))).join('.')
}
export function trace(id, list) {
  const matches = models.filter((other) => signature(id, list) === signature(other, list))
  const kinds = [0, 0, 0, 0]
  for (const x of matches) kinds[kind(x)]++
  return { matches, kinds }
}
export function grade(list) {
  const each = new Map()
  for (let id of models) {
    const sig = signature(id, list)
    if (!each.has(sig)) each.set(sig, [])
    each.get(sig).push(id)
  }
  const buckets = [...each.values()]
  const shared = buckets.filter((x) => x.length > 1)
  return {
    caught: models.length - buckets[0].length,
    groups: each.size,
    calls: list.reduce((n, s) => n + s.length, 0),
    shared,
    single: each.size - shared.length,
    clear: each.size === models.length
  }
}
export const compact = ['1346258B79ADC', '79A']
// With 12 rooms, queue cap 11 and missed position 12 are observationally
// identical. A full 13 plus the three room checks below resolves every rule.
export function suggest(matches, withAnnex) {
  if (matches.length < 2) return ''
  const series = withAnnex ? extended : floor
  let result = '',
    weight = matches.length
  // Try simple sets first at equal discriminating power. Inputs depend only on
  // prior observations, never on the hidden index.
  const orders = [...free, series, ...(withAnnex ? compact : [compact[0].replace('D', ''), compact[1]])]
  let reverse = [...series].reverse().join('')
  for (let i = 0; i < series.length; i++) {
    orders.push(reverse, series.slice(0, i + 1))
    reverse = orderShift(reverse)
  }
  for (const s of new Set(orders)) {
    const table = new Map()
    for (const id of matches) {
      let m = bitmap(fail(id, s))
      table.set(m, (table.get(m) || 0) + 1)
    }
    let worst = Math.max(...table.values())
    if (worst < weight || (worst === weight && result && s.length < result.length)) {
      result = s
      weight = worst
    }
  }
  return result
}
export function fours(s = floor) {
  const list = []
  for (let a = 0; a < s.length; a++)
    for (let b = a + 1; b < s.length; b++)
      for (let c = b + 1; c < s.length; c++)
        for (let d = c + 1; d < s.length; d++) list.push(s[a] + s[b] + s[c] + s[d])
  return list
}
export const accepted = fours().filter((s) => !fail(256, s)).length
export function slip(list) {
  const { calls, caught, clear, groups } = grade(list)
  const outcome = clear ? '都能分清。' : caught === 271 ? '还分不清。' : '还会漏检。'
  return {
    demo: 'rack',
    kind: 'story',
    first: false,
    event: clear ? 'saw' : 'miss',
    name: '第五间 · ' + calls + ' 次取消',
    bet: '在约定的 272 种总机里，只凭这张试验单上每轮的误响房号，能认出任意一台。',
    proof: list.length + ' 轮，' + calls + ' 次取消。检出 ' + caught + ' 种故障，分出 ' + groups + ' 组。',
    doubt: clear
      ? '换成晚到的取消，或同一间连续取消两次，这张单还管用吗？'
      : '能不能让两台原先听起来一样的总机，下一次听起来不同？',
    outcome,
    summary: groups + ' 组响铃记录，' + (clear ? '每组只有一台。' : '有些总机的记录完全相同。')
  }
}
