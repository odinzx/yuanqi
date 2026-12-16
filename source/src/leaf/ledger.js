import { slip, validSuite } from '../rack/math.js'
import { validTest, listening } from '../bell/night.js'
import { maskValid, handoverText } from './shift-table.js'
import { trialRecord } from './counter.js'
import { key, pathBetween } from '../edges.js'
import { pages } from '../pages.js'
export const formatVersion = 'YQ-leaf-1'
const oneOf = (v, vs) => vs.includes(v)
const int = (n, min, max) => Number.isInteger(n) && n >= min && n <= max
export const sheetId = (v) => typeof v === 'string' && /^[0-9a-f]{24}$/.test(v)
export function today(d = new Date()) {
  return [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-')
}
export function newId() {
  return Array.from(crypto.getRandomValues(new Uint8Array(12)), (n) => n.toString(16).padStart(2, '0')).join(
    ''
  )
}
const date = (s) =>
  typeof s === 'string' &&
  /^\d{4}-\d\d-\d\d$/.test(s) &&
  !isNaN(Date.parse(s)) &&
  new Date(s).toISOString().slice(0, 10) === s
const amount = (v) => typeof v === 'number' && v >= 0 && v <= 999999 && Math.round(v * 10) / 10 === v
const control = /[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u
const text = (s, n, required = true) =>
  typeof s === 'string' && s.trim() === s && (!required || s.length > 0) && s.length <= n && !control.test(s)
export function clean(s) {
  return String(s || '')
    .replace(/\s+/gu, ' ')
    .trim()
}
const baseKeys = 'v id parent when from to kind'.split(' ')
const shared = 'name bet first since proof doubt'.split(' ')
const keys = {
  rack: [...baseKeys, 'tests'],
  call: [...baseKeys, 'mask'],
  shift: [...baseKeys, 'mask'],
  lab: [...baseKeys, 'guess', 'k', 'policy'],
  pair: [...baseKeys, ...shared, 'aim', 'count', 'oldTime', 'newTime', 'oldFails', 'newFails'],
  story: [...baseKeys, ...shared, 'event']
}
export const fields = { name: 32, bet: 76, proof: 106, doubt: 60 }
export function check(e) {
  if (
    !e ||
    typeof e !== 'object' ||
    Array.isArray(e) ||
    e.v !== formatVersion ||
    !oneOf(e.kind, ['lab', 'pair', 'story', 'shift', 'call', 'rack'])
  )
    return '这页的格式或版本无法识别。'
  const expected = keys[e.kind]
  if (Object.keys(e).length !== expected.length || expected.some((k) => !Object.hasOwn(e, k)))
    return '文件里的字段不完整或混入了别的内容。'
  if (!sheetId(e.id) || (e.parent !== '' && !sheetId(e.parent)) || e.id === e.parent || !date(e.when))
    return '页号、日期或回信关系无效。'
  if (!int(e.from, 1, 123) || !int(e.to, 1, 123) || e.from === e.to) return '请关联两张不同的讲义原页。'
  if (e.kind === 'rack') {
    return e.from === 50 && e.to === 75 && validSuite(e.tests) && !e.parent
      ? ''
      : '房号、次序或试验轮数不符合本版题设。'
  }
  if (e.kind === 'call') {
    return e.from === 50 && e.to === 64 && validTest(e.mask) && !e.parent ? '' : '来电的题设或值班条件有误。'
  }
  if (e.kind === 'shift') {
    return e.from === 40 && e.to === 62 && maskValid(e.mask) && !e.parent ? '' : '换班的题设或交接栏有误。'
  }
  if (e.kind === 'lab') {
    if (
      e.from !== 22 ||
      e.to !== 98 ||
      !int(e.guess, 0, 2) ||
      !int(e.k, 1, 18) ||
      !oneOf(e.policy, [3, 4]) ||
      e.parent
    )
      return '试算条件超出了本版演算范围。'
    return ''
  }
  if (!text(e.name, fields.name) || !text(e.bet, fields.bet))
    return '写下题目和一个能核验的判断，去掉多余空格或控制字符。'
  if (!text(e.proof, fields.proof) || !text(e.doubt, fields.doubt, false))
    return '请写下自己能核对的事实，并检查字数和特殊字符。'
  if (typeof e.first !== 'boolean' || !date(e.since) || e.since > e.when) return '落笔时间或记录顺序无效。'
  if (e.kind === 'pair') {
    if (!oneOf(e.aim, ['time', 'fails'])) return '请选定首要目标。'
    if (!int(e.count, 1, 99999)) return '两次请用同一批任务，单量填 1 到 99999 的整数。'
    if (!amount(e.oldTime) || !amount(e.newTime)) return '总工时填 0 到 999999 的分钟数，至多一位小数。'
    if (!int(e.oldFails, 0, e.count) || !int(e.newFails, 0, e.count))
      return '退回单数填整数，不能多于这批任务的总数。'
  } else if (!oneOf(e.event, ['saw', 'miss', 'unknown'])) return '请标明预期中的事是否发生。'
  return ''
}
// Do not accept any opaque or executable payload alongside a reader's record.
export const canonical = (e) => {
  const err = check(e)
  if (err) throw new Error(err)
  return JSON.stringify(Object.fromEntries(keys[e.kind].map((k) => [k, e[k]])))
}
export const marks = { yes: '符合预期', no: '出现反例', trade: '有代价', wait: '尚难判断' }
export const aims = { time: '总工时下降，退回不增加', fails: '退回减少，总工时不增加' }
export const events = { saw: '如预期发生', miss: '和预期相反', unknown: '现有证据还不够' }
export const simulated = (e) =>
  ['lab', 'shift', 'call', 'rack'].includes(e.kind) || ['call', 'shift', 'rack'].includes(e.demo)
export const origin = ({ record: e, received }) =>
  simulated(e)
    ? received
      ? '收到的演算'
      : '教学演算'
    : received
      ? '来信 · 未核实'
      : e.first
        ? '事前写下'
        : '事后回看'
const delta = (a, b) => Math.round((b - a) * 10) / 10
export const change = (d, unit) => (d === 0 ? '持平' : (d > 0 ? '多 ' : '少 ') + Math.abs(d) + ' ' + unit)
export const relation = (e) => key(e.from, e.to)
export function infer(e) {
  const r =
    e.kind === 'lab'
      ? { ...e, ...trialRecord(e) }
      : e.kind === 'shift'
        ? { ...e, ...handoverText(e.mask) }
        : e.kind === 'call'
          ? { ...e, ...listening(e.mask) }
          : e.kind === 'rack'
            ? { ...e, ...slip(e.tests) }
            : e
  let tone, reason
  if (r.kind === 'story') {
    tone = { saw: 'yes', miss: 'no', unknown: 'wait' }[r.event]
    reason = r.summary || events[r.event]
  } else {
    const t = delta(r.oldTime, r.newTime),
      q = r.newFails - r.oldFails
    const [major, side] = r.aim === 'time' ? [t, q] : [q, t]
    tone = t * q < 0 ? 'trade' : major < 0 && side <= 0 ? 'yes' : major > 0 || side > 0 ? 'no' : 'wait'
    reason = '工时' + change(t, '分钟') + '，退回' + change(q, '单')
  }
  return { ...r, tone, reason, judgment: marks[tone], opposed: tone === 'no' || tone === 'trade' }
}
export function live(items) {
  return items.filter((x) => x.on && x.record && !check(x.record))
}
export function same(items, e) {
  return live(items).filter((x) => relation(x.record) === relation(e))
}
export function additions(items) {
  const graph = new Map()
  for (let {
    record: { from, to }
  } of live(items)) {
    for (let [a, b] of [
      [from, to],
      [to, from]
    ]) {
      if (!graph.has(a)) graph.set(a, new Set())
      graph.get(a).add(b)
    }
  }
  return graph
}
export function routeWith(items, from, to, omit = 0) {
  return pathBetween(from, to, omit, additions(items))
}
export function contrast(items, e) {
  const original = pathBetween(e.from, e.to)
  const without = routeWith(
    items.filter((x) => x.record.id !== e.id),
    e.from,
    e.to
  )
  const withLeaf = routeWith([{ on: true, record: e }, ...items], e.from, e.to)
  return { original, without, withLeaf }
}
const tests = [
  ['结果里有谁的贡献', 64, 42, '把一个重复来电转给能改产品的人，会发生什么？'],
  ['经验能否复用', 22, 98, '把上次的错误编成用例，下次会更省时吗？'],
  ['人的判断值多少', 74, 43, '一位专家多审一轮，能减少返工吗？'],
  ['旧规则还有效吗', 62, 105, '上月教给同事的判断，在这次改版后还成立吗？'],
  ['运行与估值', 98, 115, '内部流程提速以后，客户出现了新的付费行为吗？']
]
export const invitations = tests.map(([label, from, to, question]) => ({ label, from, to, question }))
const detail = {
  12: '列出没变的能力、真正改变的条件和可核对的结果。试着只撤掉一个条件。',
  20: '沿着感知、行动、记忆、学习、演化回看，在哪一处停了下来？',
  22: '找一项此前确实出现过的错误。下一次它还会到达客户吗？',
  40: '找出谁定义任务，谁能放行，谁能拒收。三种责任都落到了人身上吗？',
  42: '分别记通过、改判和复用。谁改了哪一步，不能只从最后的通过率倒推。',
  43: '把交付、工时和留下的资产分开记。少一次退回，最多愿意多付多少工夫？',
  50: '把模糊的好转写成一个能被验收人拒绝的结果，再用相同口径重做。',
  52: '把不知道的部分写出来。这次缺的是需求、实现条件，还是验证证据？',
  55: '边界、代价、记录、停止条件，哪一项在现场还找不到责任人？',
  62: '请另一位同事只凭记录独立做一遍。在哪一步又需要你出现？',
  64: '让这条消息抵达有权修改流程的人。谁能决定下次的做法？',
  71: '藏起建议，先让人独立判断一次。看到建议后，他在哪一步改了主意？',
  74: '把机器给的多个方向摆出来，请验收人指出拒绝其他方向的具体理由。',
  75: '你会在哪种情况下拒绝放行？先写下自己的理由，再看其他人的判断。',
  81: '换一个模型或运行环境，核对资料、记忆、权限和停止权能否带走。',
  90: '一次交付产生了哪些可继续用的东西？哪些工时只服务了这一次？',
  98: '下一批人能调用这次留下的东西吗？指定一个复用位置，去看调用记录。',
  104: '把输入质量、组织摩擦和规则过期逐个分开，下一次只动一项。',
  105: '假设下周换人、换模型或换版本。谁会发现旧做法失效，谁负责退役？',
  113: '在下一个事件发生前，写下什么算负面证据。没发生的付款不要算作验证。',
  114: '沿着时间表找一次付费或复购，核对谁做出了能被旁人观察的承诺。',
  119: '回到被验证的对象。内部提速、客户愿意使用、愿意再付一次钱，分别有什么证据？',
  120: '运行记录和外部验证能相互影响。两者之间，能找到一项可追溯的事件吗？',
  121: '把下一轮缩到一次小范围并行试跑，找一个不用先说服你也能叫停它的人。'
}
export function nextReading(e, items = []) {
  const r = infer(e)
  const nearby = same(items, e).filter((q) => q.record.id !== e.id)
  const contrary = nearby.find((q) => {
    const t = infer(q.record)
    return t.tone !== 'wait' && r.tone !== 'wait' && t.tone !== r.tone
  })
  const section = Math.max(pages[e.from - 1].c, pages[e.to - 1].c)
  const pool = contrary
    ? [52, 104, 50]
    : e.kind === 'call'
      ? r.tone === 'yes'
        ? [98, 120]
        : [42, 52]
      : r.tone === 'wait'
        ? [50, 42, 52]
        : r.tone === 'trade'
          ? [43, 42, 40]
          : r.tone === 'no'
            ? [
                [12, 50],
                [12, 64],
                [20, 62],
                [40, 42],
                [55, 50],
                [71, 81],
                [104, 90],
                [119, 113],
                [121, 50]
              ][section]
            : [
                [50, 12],
                [64, 20],
                [62, 98],
                [74, 71],
                [55, 40],
                [81, 105],
                [105, 62],
                [113, 120],
                [121, 104]
              ][section]
  const id = [...pool, 105, 50, 42, 20].find((p) => p !== e.from && p !== e.to)
  return {
    id,
    text: detail[id],
    contrary: contrary?.record.id || '',
    why: contrary ? '同一对原页下有不同判读。先核对任务和条件能否相比。' : r.judgment
  }
}
