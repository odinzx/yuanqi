import { runEI, standard } from '../math.js'

// Ten customers have each made an initial payment before this observation window.
// The six slips represent all possible repeat payments during it, not the first orders.
const base = Array.from({ length: 5 }, (_, i) => ({ who: i + 1, order: 311 + i }))
export const variants = [
  {
    title: '待核对',
    who: null,
    order: null,
    note: '只差最后一张。先看它的流水号，再拿客户号和前五张逐一核对。'
  },
  { title: '重复打印', who: 5, order: 315, note: '和第五张一模一样。第六张是重印件，仍然只有五笔付款。' },
  {
    title: '同一人加购',
    who: 5,
    order: 316,
    note: '有了第六笔付款。客户 05 又买了一次，他在复购人数里已经算过了。'
  },
  {
    title: '另一人复购',
    who: 6,
    order: 316,
    note: '流水号与客户号都换了。客户 06 在观察期内第一次回来，复购人数才从五人变成六人。'
  }
]
export function receiptBook(index) {
  const v = variants[index]
  if (!v) throw Error('没有这一张回执')
  const audit = v.order !== null
  const rows = audit ? [...base, v] : base
  const transactions = new Map(rows.map((r) => [r.order, r.who]))
  const people = [...new Set(transactions.values())]
  const next = people.length,
    n = next / 10
  const mark = audit ? (n >= 0.6 ? standard[3] : 0) : null
  const weights = standard.map((x, k) => (k === 3 ? mark : x))
  const value = audit ? runEI(500, weights).at(-1) : null
  const full = runEI(500, standard).at(-1)
  return { audit, v, people, n, paid: transactions.size, mark, value, full }
}
