// A two-date file. In the fiction "received" is when the project team first
// obtained this primary record. Missing primary evidence is never a negative event.
import { scene } from '../bell/night.js'
const sample = scene(5)
export const points = [
  ['留样', '留下能重放的检查了吗？', '检查编号与输入、预期输出', '留下一条可重放的用例', '检查记录'],
  ['再用', '下一次真用上了吗？', '下次运行的日志', '运行过程中调用了上次的检查', '运行日志'],
  ['改动', '因此改了哪一步？', '发布决定或操作单', '复用的结果改变了一次决定', '变更记录'],
  ['续约', '客户为什么留下？', '客户给出的依据', '客户用行动作出选择', '业务记录'],
  ['估值', '谁改了判断？', '新的判断及理由', '有人调整了对价值的判断', '估值记录'],
  ['到账', '钱到了吗？', '来自这笔融资的到账凭据', '一笔外部资金已到账', '到账记录'],
  ['再试', '钱用到哪儿了？', '支出与实做的记录', '用资源完成下一轮验证', '使用记录']
]
export const labels = ['留样', '再用', '改动', '客户', '估值', '到账', '再试']
const file = (day, received, record, tie) => ({
  day: '2026-' + day,
  received: '2026-' + received,
  record,
  tie
})
export const hotel = [
  file(
    '04-04',
    '04-04',
    `总机软件商把 508 房的投诉制成检查 C17。重放四间取消、无人补漏、线路通。旧版误响 ${sample.old.wrong} 次，新版 ${sample.fresh.wrong} 次。`,
    ''
  ),
  file(
    '04-11',
    '04-18',
    '第 42 版试运行。四位已取消的客人中，又有一间会响。测试机拦下了这次发布。',
    '运行日志列出了 C17 的编号、输入和失败结果。'
  ),
  file(
    '04-12',
    '04-12',
    '修复后，发布负责人签字放行。四间取消的全静，八间要叫醒的全响。',
    '放行单附有第 42 版复测结果，注明了上次失败的运行编号。'
  ),
  file(
    '05-02',
    '05-08',
    '旅店续约一年。住客在意能否安心睡觉，签约的采购部还看服务响应和价格。',
    '采购评议提到了第 42 版的修复与放行单，也列了价格和响应速度。'
  ),
  file(
    '05-19',
    '05-19',
    '一位出资人提高了对软件商的估值。信中还考虑了其他旅店的续约和成本变化。',
    '出资人的备忘录引用了这家旅店的续约编号。'
  ),
  file('05-27', '06-04', '这笔融资已记入软件商账户。项目组拿到回单，才看清真正到账的日子。', ''),
  file(
    '06-10',
    '06-20',
    '软件商用这笔钱租了两台异地总机，完成跨店撤单测试。客房仍在模拟环境里。',
    '项目支出单追溯到这笔入账，附租用单和跨店测试日志。'
  )
]
export const bypass = file('05-21', '05-21', '两名同事各用一小时，在自有设备上先演练过一次跨店撤单。', '')
export const blank = () => points.map(() => ({ day: '', received: '', record: '', tie: '' }))
export const demoDay = '2026-05-30'
export const fmtDay = (d) => d.slice(5).replace('-', '.')
export const shortDay = (d) => +d.slice(5, 7) + ' 月 ' + +d.slice(8) + ' 日'
export const validDay = (d) =>
  typeof d === 'string' &&
  /^[1-9]\d{3}-\d\d-\d\d$/.test(d) &&
  Number.isFinite(Date.parse(d)) &&
  new Date(d).toISOString().slice(0, 10) === d
export const dayInt = (d) => Math.floor(Date.parse(d) / 86400000)
export const dayOf = (n) => new Date(n * 86400000).toISOString().slice(0, 10)
export const trimFile = (r) =>
  Object.fromEntries(
    Object.entries({ day: 10, received: 10, record: 120, tie: 90 }).map(([k, n]) => [
      k,
      typeof r?.[k] === 'string' ? r[k].trim().slice(0, n) : ''
    ])
  )
export const restore = (data) => points.map((p, i) => trimFile(data?.[i]))
export const started = (row) => !!(row.day || row.received || row.record || row.tie)
export function issue(row) {
  if (!validDay(row.day)) return '先补一处有效的发生日。'
  if (!validDay(row.received)) return '尚无收件日，先留空缺。'
  if (row.received < row.day) return '收件日早于发生日。请核对两栏。'
  if (!row.record.trim()) return '记下这件事的凭据。'
  return ''
}
export const isClosed = (row) => !issue(row)
export const ticks = (list, mine, today) => {
  const dates = list.filter(isClosed).flatMap((r) => [r.day, r.received])
  if (mine) dates.push(today)
  else dates.push(demoDay, bypass.day)
  const steps = Array.from(new Set(dates)).sort()
  const start = Math.max(dayInt('1000-01-01'), dayInt(steps[0]) - 1)
  return { start, end: dayInt(steps.at(-1)), stops: Array.from(new Set([dayOf(start), ...steps])) }
}
export const reasons = {
  open: '缺原件',
  backwards: '次序相反',
  same: '同日待核',
  loose: '未见引用',
  traced: '有引用'
}
export const trace = (a, b) =>
  !a || !b
    ? 'open'
    : b.day < a.day
      ? 'backwards'
      : b.day === a.day
        ? 'same'
        : b.tie.trim()
          ? 'traced'
          : 'loose'
export function reading(list, day, later) {
  if (!validDay(day)) throw Error('卷宗截止日无效')
  const then = list.map((r) => isClosed(r) && r.received <= day)
  const after = list.map((r) => isClosed(r) && r.day <= day)
  const focus = later ? after : then
  const rows = list.map((r, i) => (focus[i] ? r : null))
  const chain = rows.slice(1).map((r, i) => trace(rows[i], r))
  const sum = (flags) => flags.filter(Boolean).length
  return {
    then: sum(then),
    after: sum(after),
    seen: sum(focus),
    received: then,
    rows,
    chain,
    links: sum(chain.map((c) => c === 'traced'))
  }
}
export function clarify(why, i, mine) {
  if (why === 'traced') return '后一份凭据明确引用前一件事。引用能帮你追查，仍然可能有别的原因。'
  if (why === 'open') return '两份凭据还没齐。能单独看见的那一份，照样留在书里。'
  if (why === 'backwards')
    return i === 5
      ? '用钱早于这笔入账。先查那次验证用了哪笔资源。'
      : '后一步的发生日更早。请核对这两件事是否属于同一轮。'
  if (why === 'same') return '发生在同一天。只有日期，分不清谁先谁后。请再查时刻。'
  if (!mine && i === 4) return '回单只记了钱从谁那里来。还少一份材料，能交代这笔投资按哪份估值谈成。'
  return '时间排得上，后一份材料里还没有可追查到前一步的出处。'
}

// Walk backward through explicit adjacent references only. The full file
// stays intact, and any visible receipt can serve as the point of departure.
export function rewind(data, id) {
  const order = []
  let i = id
  if (!Number.isInteger(i) || i < 0 || i > 6 || !data.rows[i])
    return { order, reason: 'open', at: null, rows: Array(7).fill(null) }
  order.push(i)
  while (i > 0 && data.chain[i - 1] === 'traced') order.push(--i)
  const rows = data.rows.map((r, n) => (order.includes(n) ? r : null))
  return { order, reason: i === 0 ? 'end' : data.chain[i - 1], at: i, rows }
}
