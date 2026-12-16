import { proof } from './counter.js'
import { infer, formatVersion, relation } from './ledger.js'
import { baseRule } from '../replay-math.js'

// These two reproducible editorial simulations are the records behind the two
// sample PNG files. Never insert them into a personal copy without confirmation.
export const exemplars = [1, 16].map((k, i) => ({
  v: formatVersion,
  id: ['b03c981d017fa3f41849123a', '1868dd695318e43103996a31'][i],
  parent: '',
  when: '2026-12-16',
  from: 22,
  to: 98,
  kind: 'lab',
  guess: 0,
  k,
  policy: 3
}))
const all = new Map()
export function printRun(price = baseRule.build) {
  if (!Number.isInteger(price) || price < 0 || price > 16) throw Error('写入工时超出本次推演范围。')
  if (all.has(price)) return all.get(price)
  const rows = Array.from({ length: 18 }, (_, i) => {
    const m = proof(i + 1, price)
    const [only, now, again] = [1, 3, 4].map((j) => {
      const { minutes, learned, reused, escaped, manual } = m[j]
      return { minutes, learned, reused, escaped, manual }
    })
    return { k: i + 1, only, now, again }
  })
  all.set(price, rows)
  return rows
}
export function intervals(rows, comparison = 'now') {
  const blocks = []
  for (const { k, only, [comparison]: s } of rows) {
    if (s.minutes >= only.minutes) continue
    const prev = blocks.at(-1)
    if (!prev || k > prev[1] + 1) blocks.push([k, k])
    else prev[1] = k
  }
  return blocks.map(([l, r]) => (l === r ? String(l) : l + '–' + r))
}
export function discuss(a, b) {
  const left = infer(a),
    right = infer(b)
  const prompts = []
  if (relation(a) !== relation(b)) prompts.push('两页借用的原稿不同，先看两件事追问的是否是同一个问题。')
  if (a.kind === 'lab' && b.kind === 'lab') {
    if (a.k !== b.k && a.policy !== b.policy)
      prompts.push('出现次数和写入时机一起变了。先沿着同一条线看，再在同一列换线。')
    else if (a.k === b.k && a.policy === b.policy)
      prompts.push('同一输入、同一做法，演算得出同一个数。重复演算不能当作两次独立验证。')
    else if (a.k === b.k) prompts.push('任务相同。只换一个决定，陌生字段在第一次还是第二次核对后才值得写？')
    else prompts.push('24 单里有 18 单碰上陌生字段。只改库位码出现的次数，工时就跟着变。')
    return { left, right, lab: true, prompts }
  }
  if (a.kind === 'rack' || b.kind === 'rack') {
    prompts.push(
      a.kind === b.kind
        ? a.tests.join('.') === b.tests.join('.')
          ? '房号、次序和轮次都相同。重复运行会得到同一份记录。'
          : '两张试验单都交给了相同的 272 台总机。看哪张能分清更多，若一样多，再数各自用了几次取消。'
        : '交班试验单只检验事先列明的总机规则。另一张记录有没有提醒你漏掉了什么？'
    )
    return { left, right, lab: false, prompts }
  }
  if (a.kind === 'call' || b.kind === 'call') {
    if (a.kind === b.kind) {
      const diffs = ['取消', '人工复核', '线路'].filter((_, i) => (a.mask ^ b.mask) & (1 << i))
      prompts.push(
        !diffs.length
          ? '重放用的条件完全相同。试着撤掉一项，看两版还能不能被听出来。'
          : (diffs.length === 1 ? '只改了' : '一共改了') +
              diffs.join('、') +
              '。逐间听完，别忘了核对前台替谁划掉了几条任务。'
      )
    } else
      prompts.push(
        a.kind === 'shift' || b.kind === 'shift' || a.kind === 'lab' || b.kind === 'lab'
          ? '两篇都是演算。把「交付合格」和「能排除旧做法」分开查一遍。'
          : '一边是模拟客房铃声，另一边是读者记录。现实中谁在替程序补漏？'
      )
    return { left, right, lab: false, prompts }
  }
  if (a.kind === 'shift' && b.kind === 'shift') {
    prompts.push(
      a.mask === b.mask
        ? '两张都按同一张表重放。重复一次不能算作新证据。'
        : '单据没变，台账的早晚班互换。先比较交接时留下了哪几栏，再分别看写错和转交人工的张数。'
    )
    return { left, right, lab: false, prompts }
  }
  if ((a.kind === 'lab' && b.kind === 'shift') || (b.kind === 'lab' && a.kind === 'shift')) {
    prompts.push('一题问值不值得写下用例，一题问按哪些条件查旧例。两个题目里的数字不能合计。')
    return { left, right, lab: false, prompts }
  }
  if (a.kind === 'lab' || b.kind === 'lab' || a.kind === 'shift' || b.kind === 'shift')
    prompts.push('一个结果来自演算，另一个来自读者。先把演算里省略的条件写出来。')
  if ((left.kind === 'story') !== (right.kind === 'story'))
    prompts.push('一页写的是发生了什么，另一页记的是同批数据。先找出它们能共同回答的那一句话。')
  if (a.kind === 'pair' && b.kind === 'pair') {
    if (a.count !== b.count) prompts.push('任务总数不同。总工时与退回单数不宜直接相减。')
    if (a.aim !== b.aim) prompts.push('一页先看工时，另一页先看退回。先约定哪一项可以让步。')
    if (a.aim === b.aim && a.count === b.count)
      prompts.push('任务数与首要目标相同。任务难度、执行人和验收规则是否也相同？')
  }
  if (!left.demo && !right.demo && a.kind !== 'lab' && b.kind !== 'lab' && left.first !== right.first)
    prompts.push('有一页在看见结果前写下了判断，另一页是事后回看。请把这点留在结论里。')
  if (!prompts.length || (a.kind === 'story' && b.kind === 'story')) {
    prompts.push('找出一项能让两边都改变看法的事实。下一次由谁记录，什么时候能查到？')
  }
  return { left, right, lab: false, prompts }
}
