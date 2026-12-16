// Questions on the two sides of a cinema ticket. One stated premise changes
// on each return. The second set has no effect on the original incident file.
import { scene, witnesses } from '../bell/night.js'
import { reading, hotel, demoDay, rewind } from '../time/record.js'
import { proof } from '../leaf/counter.js'

export const topics = [
  [
    ['sig', '签字', [1, 0]],
    ['m', '复核', [5, 6, 3]],
    ['day', '周报', [0, 1, 2]],
    ['until', '倒查', [5, 4, 0]]
  ],
  [
    ['remove', '拆开', [1, 2, 0]],
    ['threshold', '再来', [5, 7, 16]],
    ['costguess', '工时', [0, 1, 2]],
    ['wait', '时机', [3, 4, 5]]
  ]
]
export const makeTicket = (film) => ({ film, k: 16, cost: 10, a: Array(4).fill(-1), b: Array(4).fill(-1) })
export function imprint(ticket, idx, key, value, state) {
  const [name, , codes] = topics[ticket.film][idx]
  const place = codes.indexOf(value)
  if (name !== key || ticket.a[idx] !== -1 || place < 0) return false
  ticket.a[idx] = place
  if (ticket.film === 1 && idx === 3) {
    ticket.k = state.k
    ticket.cost = state.cost
  }
  return true
}
const side = (what, question, options, result, why, route, legend = '') => ({
  what,
  question,
  options,
  result,
  why,
  route,
  legend
})
const pair = (page, delta, a, b) => ({ page, delta, a, b })
const telephone = () => {
  const a = witnesses(0),
    b = witnesses(7)
  const opts = ['能签字确认', '还不能签']
  const q = '能确认新版已经接手吗？'
  return pair(
    [50, 64],
    '补齐日报的三处空白。',
    side(
      '十二间房，日报只写了取消后误响零次。',
      q,
      opts,
      a.left.length ? 1 : 0,
      '十六种夜班里，有 ' + a.total + ' 种能交出这个零。旧版靠人手撤单也办得到。',
      'leaf/call/check/0',
      '误响零次'
    ),
    side(
      '误响零次。三栏补齐了，漏响零次、四间取消、无人复核。只考虑片中两套总机和八种夜班。',
      q,
      opts,
      b.left.length ? 1 : 0,
      '漏响为零排除了断线。确有取消，又没有前台补漏。十六种组合只剩 ' +
        b.total +
        ' 种符合，新版自动撤掉了四单。',
      'leaf/call/check/7',
      '补齐三栏'
    )
  )
}
const listen = (m) => {
  const d = scene(m)
  const changes = [2, 1, 4]
  const wins = changes.map((bit) => scene(m ^ bit)).findIndex((x) => x.distinct)
  const s = scene(m ^ changes[wins])
  return side(
    m === 7 ? '四间取消，前台逐间复核，线路接通。' : '那一夜没有人取消，前台不介入，线路接通。',
    '只动一处，怎样听出两版的区别？',
    m === 7 ? ['前台不介入', '无人取消', '断开线路'] : ['让前台复核', '加入四间取消', '断开线路'],
    wins,
    (m === 7 ? '人撤掉了旧版多留的四单。' : '测试里没有取消，撤单功能根本用不上。') +
      '原先两版各响 ' +
      d.old.rang +
      ' 间。改完后，旧版响 ' +
      s.old.rang +
      ' 间，新版响 ' +
      s.fresh.rang +
      ' 间。',
    'leaf/call/test/' + m,
    m === 7 ? '四间取消，有复核' : '无人取消，无复核'
  )
}
const report = (early) => {
  const data = hotel.map((r, i) => (early && i === 5 ? { ...r, received: '2026-05-29' } : r))
  const now = reading(data, demoDay, false)
  return side(
    early
      ? '今天仍是 5 月 30 日。项目组昨天已收到银行回单，上面印着 5 月 27 日。'
      : '5 月 30 日，你拿到了前五份材料。估值提高了，还没看见银行回单。',
    '周报里能写哪一句？',
    ['融资款到账了', '钱还没到', '还缺到账凭据'],
    now.rows[5] ? 0 : 2,
    (early
      ? '钱在 27 日到账，回单在 29 日到手。'
      : '6 月 4 日才收到回单。后来知道钱在 5 月 27 日就已到账。') +
      '同一笔入账，5 月 30 日可引用的材料有 ' +
      now.seen +
      ' 份。',
    'leaf/time',
    early ? '5 月 29 日收件' : '5 月 30 日缺回单'
  )
}
const trace = (added) => {
  const data = hotel.map((r, i) => (added && i === 5 ? { ...r, tie: '本次入账依据 05 号估值备忘录。' } : r))
  const back = rewind(reading(data, hotel[6].received, false), 6)
  const sequence = back.order.map((n) => '0' + (n + 1)).join(' ← ')
  return side(
    '七份原件都在。07 支出单引用 06 入账回单。' +
      (added ? '回单补上了 05 号估值备忘录的编号。' : '回单没提采用哪份估值。') +
      '05 到 01 逐份相引。',
    '从支出单沿引用倒查，最早到哪份？',
    ['06 入账', '05 估值', '01 检查'],
    [5, 4, 0].indexOf(back.at),
    sequence +
      '。' +
      (added
        ? '找得到七份纸了。即使文件彼此引用，价格和服务也可能影响采购决定。'
        : '日期排得上，出处却在这里断了。不能替两份文件补上这个理由。'),
    'leaf/time/trace/7',
    added ? '回单注明估值' : '回单未注明估值'
  )
}
const isolate = (guard) => {
  const p = proof(1, 8),
    a = p[guard ? 2 : 1],
    b = p[3],
    dm = b.minutes - a.minutes
  return side(
    '同一批 24 单，库位码出现一次。现在同时加上了人审和用例。',
    guard ? '要看人审的作用，与哪一组比？' : '要看用例的作用，与哪一组比？',
    ['只加人审', '只写用例', '两样都不加'],
    guard ? 1 : 0,
    (guard ? '两组都写用例。加上人审' : '两组都有人工复核。写下用例') +
      '，退回从 ' +
      a.escaped +
      ' 单降到 ' +
      b.escaped +
      ' 单，' +
      (dm > 0 ? '多花 ' : '省下 ') +
      Math.abs(dm) +
      ' 分钟。',
    'leaf/trial',
    guard ? '只看人审的贡献' : '只看用例的贡献'
  )
}
const faster = (cost) => {
  const totals = Array.from({ length: 18 }, (_, j) => proof(j + 1, cost)[3].minutes)
  const k = totals.findIndex((m) => m < 96) + 1
  return side(
    '24 单中有 18 单涉及陌生字段。除库位码外各出现一次。每条用例写 ' + cost + ' 分钟。',
    '首次核对就写。库位码来几次，才开始比只人审快？',
    ['5 次', '7 次', '16 次'],
    [5, 7, 16].indexOf(k),
    '只人审是 96 分钟。出现 ' +
      (k - 1) +
      ' 次时，首次就写用 ' +
      totals[k - 2] +
      ' 分钟。到 ' +
      k +
      ' 次，降到 ' +
      totals[k - 1] +
      ' 分钟。',
    'leaf/map/' + k + '/' + cost,
    '每条 ' + cost + ' 分钟'
  )
}
const costCase = (k) => {
  const p = proof(k, 10),
    b = p[3],
    gap = b.minutes - p[1].minutes
  return side(
    '24 单。库位码出现 ' + k + ' 次，其余陌生字段各来一次。每条用例从 8 分钟调到 10 分钟。',
    '首次核对就写。比起只人审，工时怎样？',
    ['更省时', '一样久', '更费时'],
    Math.sign(gap) + 1,
    '写了 ' +
      b.learned +
      ' 条，复用 ' +
      b.reused +
      ' 次。首次就写用 ' +
      b.minutes +
      ' 分钟，只人审用 96 分钟。这批仍然少退回一单。',
    'leaf/duet/play/' + k + '/10',
    '出现 ' + k + ' 次'
  )
}
export function nearer(k, cost) {
  // There is always a one-coordinate change whose answer differs, even at a tie.
  if (k === 18) return [cost ? 2 : 1, cost]
  const { result } = whenToWrite(k, cost)
  return [k, result === 0 || result === 2 ? 8 : 0]
}
const whenToWrite = (k, cost) => {
  const p = proof(k, cost),
    first = p[3],
    other = p[4],
    diff = first.minutes - other.minutes
  return side(
    '库位码来 ' + k + ' 次，每条写 ' + cost + ' 分钟。已知字段出错就记，只改变陌生字段的写入时机。',
    '哪种写法更省时？',
    ['第一次就写', '第二次再写', '两种一样久'],
    diff < 0 ? 0 : diff > 0 ? 1 : 2,
    '首次就写用 ' +
      first.minutes +
      ' 分钟，写了 ' +
      first.learned +
      ' 条。再来才写用 ' +
      other.minutes +
      ' 分钟，写了 ' +
      other.learned +
      ' 条。两边各退回 ' +
      other.escaped +
      ' 单。',
    'leaf/map/' + k + '/' + cost,
    k + ' 次，每条 ' + cost + ' 分钟'
  )
}
export function scenario({ film, k, cost }, idx) {
  if (film === 0) {
    if (idx === 0) return telephone()
    if (idx === 1) return pair([50, 64], '换一个起点，仍只许动一处。', listen(7), listen(4))
    if (idx === 2) return pair([112, 120], '把收件日提前，到账日不动。', report(false), report(true))
    return pair([98, 120], '只给回单补上一处引用。', trace(false), trace(true))
  }
  if (idx === 0) return pair([22, 43], '换一件想单独检验的事。', isolate(false), isolate(true))
  if (idx === 1) return pair([22, 98], '写一条用例，从八分钟降到一分钟。', faster(8), faster(1))
  if (idx === 2) return pair([43, 52], '让同一种库位码再来一次。', costCase(16), costCase(17))
  const [m, p] = nearer(k, cost)
  return pair(
    [22, 98],
    m === k ? '只改写一条用例的工时。' : '只改库位码出现的次数。',
    whenToWrite(k, cost),
    whenToWrite(m, p)
  )
}
