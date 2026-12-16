// For this edition only. Every order has a single contested field. The two teams
// receive exactly the same inputs and version notices in the same order.
export const workloads = ['重复业务', '多为新业务', '中途改版']
export const policies = ['全转数字', '全存文本', '按字段分流']
export const names = { O: '订单号', Q: '商品数量', B: '批次码', C: '渠道码', D: '站点码' }
export const sequences = [
  'OOQCBQ' + 'ODCQOB' + 'CQBDOC' + 'QOBCOQ',
  'OQXXXX' + 'XXXQXX' + 'XXXQXX' + 'XOXXQX',
  'OOQCBQ' + 'ODCQOB' + 'CQBDOC' + 'QOBCOQ'
]
const outside = [
  '库位',
  '地区',
  '路线',
  '分拨',
  '供应商',
  '仓区',
  '托盘',
  '站台',
  '包装',
  '货架',
  '货箱',
  '承运',
  '车队',
  '班次',
  '服务点',
  '分组',
  '门店',
  '码头'
]
export const baseRule = { learn: false, guard: false, policy: 0, build: 8 }
export function manifest(mode) {
  let foreign = 0
  return [...sequences[mode]].map((field, i) => {
    const id = i + 1,
      external = field === 'X',
      key = external ? 'k' + id : field
    const revised = mode === 2 && id >= 13 && 'CB'.includes(field)
    const number = field === 'Q' || revised,
      known = 'OQ'.includes(field)
    const title = external ? outside[foreign++] + '码' : names[field]
    const raw =
      i === 0
        ? '00127'
        : i === 1 && field === 'O'
          ? '00038'
          : field === 'Q'
            ? '007'
            : String(((i * 73 + 217) % 639) + 1).padStart(5, '0')
    return {
      id,
      field: key,
      title,
      raw,
      expected: number ? Number(raw) : raw,
      version: revised ? 2 : 1,
      known,
      notice: mode === 2 && id === 13
    }
  })
}
export function trial(mode, rule, data = manifest(mode)) {
  const memory = new Map(),
    old = new Map(),
    last = new Map()
  const seen = new Set()
  let minutes = 0,
    escaped = 0,
    manual = 0,
    reused = 0,
    learned = 0,
    retired = 0
  return data.map((s) => {
    const { field, id, expected, raw, known, version, notice } = s
    if (notice) {
      for (const k of ['B', 'C'])
        if (memory.has(k)) {
          old.set(k, memory.get(k))
          memory.delete(k)
          retired++
        }
    }
    const memo = memory.get(field),
      blocked = old.has(field)
    const valid = !!memo && memo.version === version
    const useHuman = !valid && (blocked || (!known && rule.guard))
    const asText = rule.policy === 1 || (rule.policy === 2 && field === 'O')
    const first = valid ? (memo.useText ? raw : Number(raw)) : useHuman ? null : asText ? raw : Number(raw)
    const miss = !useHuman && first !== expected
    // A prospective policy may wait for a second exposure to this version.
    // No result or frequency from a later order is visible at admission.
    const token = field + ':' + version
    const allow = !rule.defer || known || seen.has(token)
    seen.add(token)
    const learn = rule.learn && allow && (miss || useHuman)
    const origin = memo?.id || old.get(field)?.id || 0
    const time = 1 + (miss ? 9 : 0) + (useHuman ? 3 : 0) + (learn ? rule.build : 0) + (valid ? 1 : 0)
    if (miss) escaped++
    if (useHuman) manual++
    if (valid) reused++
    if (learn) {
      learned++
      memory.set(field, { id, version, useText: typeof expected === 'string' })
      old.delete(field)
    }
    minutes += time
    const kind = miss ? 'miss' : blocked ? 'renew' : useHuman ? 'review' : valid ? 'reuse' : 'pass'
    const now = {
      ...s,
      first,
      miss,
      valid,
      useHuman,
      learn,
      kind,
      blocked,
      origin,
      from: last.get(field) || 0,
      time,
      minutes,
      escaped,
      manual,
      reused,
      learned,
      retired,
      held: memory.size,
      assets: [...memory.keys()]
    }
    if (valid || learn) last.set(field, id)
    return now
  })
}
export const baseData = sequences.map((_, i) => trial(i, baseRule))
export const comparison = (k, settings) => ({ a: baseData[k], b: trial(k, settings) })
export const types = {
  miss: '客户退回',
  pass: '直接通过',
  reuse: '用例复用',
  review: '先交人审',
  renew: '版本复核'
}
export const reportDiff = (a, b) => {
  const n = a.minutes - b.minutes,
    m = a.escaped - b.escaped
  return (
    (m === 0 ? '退回数相同' : (m > 0 ? '少' : '多') + '退回 ' + Math.abs(m) + ' 单') +
    '，' +
    (n === 0 ? '总用时相同' : (n > 0 ? '节省 ' : '多用 ') + Math.abs(n) + ' 分钟')
  )
}
export const timeCost = (s) =>
  '基础 1' +
  (s.valid ? ' ＋ 回测 1' : '') +
  (s.miss ? ' ＋ 退回补救 9' : '') +
  (s.useHuman ? ' ＋ 人审 3' : '') +
  (s.learn ? ' ＋ 建用例 ' + (s.time - 1 - (s.miss ? 9 : 3)) : '')
export function crossover(mode, settings, count = 24) {
  const a = baseData[mode][count - 1],
    b = trial(mode, { ...settings, build: 0 })[count - 1]
  return b.learned ? (a.minutes - b.minutes) / b.learned : null
}
