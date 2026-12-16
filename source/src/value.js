import { receipts } from './leaf/receipt-print.js'
import { $, ico, fmt } from './ui.js'
import { state, save, decision, chime, info, on, link, switcher, replace, range, events } from './core.js'
import {
  section,
  items,
  folds,
  lead,
  stage,
  label,
  result,
  caption,
  graph,
  beam,
  text,
  artButton
} from './book.js'
import { runEI, standard, stopped, failed, signed } from './math.js'
import { plot, legend } from './plots.js'
const buttons = ['六次验证', '止于首单', '复购失败']
const scenarios = [standard, stopped, failed]
const compare = () => scenarios.findIndex((a) => a.every((x, i) => Math.abs(x - state.ei[i]) < 1e-6))
const scenarioButtons = () => switcher(buttons, compare(), 'scenario', '情境切换')
const eq = `<div class="eq value-equation" aria-label="V 从零到一等于种子估值乘以 e 的、从零到 t 的事件积分次幂">V<sub>0→1</sub>(t) = V<sub>seed</sub> · e<sup>∫₀ᵗ EI(s) ds</sup></div>`
const incStatus = (v) => (v > 0 ? '正向验证' : v < 0 ? '假设受损' : '没有新证据')
function logs() {
  return runEI(state.seed, state.ei)
}
function eventTable() {
  const l = logs()
  return `<div class="model-table event-table"><table><thead><tr><th>月份</th><th>EI</th><th>累计</th><th>倍数</th><th>万元</th></tr></thead>
 <tbody>${l.map((v, i) => `<tr ${i === state.event + 1 ? 'class="picked"' : ''}><td>M${i}</td><td>${i ? signed(v.w) : '—'}</td><td>${fmt(v.sum, 2)}</td><td>${fmt(v.factor, 3)}</td><td>${fmt(v.value, 0)}</td></tr>`).join('')}</tbody></table></div>
 <p class="micro">${fmt(state.seed)} × exp(${l[6].sum.toFixed(2)}) ≈ ${fmt(l[6].value, 2)} 万元。始终按未舍入的数值计算。</p>`
}
function eventList() {
  return `<div class="event-list" role="group" aria-label="选择要改变的事件">${events
    .map(
      ([name, desc, v], i) => `<button data-do="valueAt:${i + 1}" aria-pressed="${i === state.event}">
 <span class="code">M${i + 1}</span><span>${name}</span><span class="code">${signed(state.ei[i])}</span>${ico('ChevronRight', 15)}</button>`
    )
    .join('')}</div>`
}
function valueRead() {
  const l = logs(),
    k = state.event + 1,
    v = l[k],
    end = l[6],
    st = runEI(state.seed, stopped)
  const trace = (L) => L.map((p) => ({ x: p.i, y: p.value })),
    g = trace(l),
    b = trace(st)
  const defaulted = compare() === 0 && state.seed === 500
  return `${label('六个月估值推演', '课堂算例 · 单位为万元')}
 <div class="stock-reads valuation-read"><div><small>第六个月估值</small><b>${fmt(end.value)}</b></div><div><small>累计贡献 Σ</small><b>${fmt(end.sum, 2)}</b></div>
 <div><small>相对种子值</small><b>${fmt(end.factor, 2)}<i>×</i></b></div></div>
 ${plot({ traces: [g, b], limit: 6, prefix: 'M', selection: k, id: 'valuation', cols: 'value', pulse: state.ei, caption: '六个月的估值和每月事件贡献。第 ' + k + ' 个月约 ' + fmt(v.value) + ' 万元，第六个月约 ' + fmt(end.value) + ' 万元' })}
 <div class="chart-key">${legend('当前路径', '前三次按原例，此后停止')}<span>比值 ${fmt(end.value / st[6].value, 2)}×</span></div>
 <div class="ei-mini" aria-live="polite"><strong>M${k}</strong><span>${k === 0 ? '种子起点' : incStatus(v.w)}，此时约 <b>${fmt(v.value)}</b> 万元。${compare() === 1 ? '两条路径完全重合。' : defaulted ? '六项贡献沿用原表。' : '当前为自设情境。'}</span></div>`
}
function editEvent() {
  const i = state.event,
    v = state.ei[i]
  return `<div class="edit-event">
 ${
   i < 0
     ? range('seedTop', 'M0 　种子估值', state.seed, 100, 2000, 50, '', ' 万元', '种子估值', 0)
     : range(
         'eventChange',
         'M' + (i + 1) + '　' + events[i][0],
         v,
         -0.5,
         0.6,
         0.05,
         '',
         '',
         '第 ' + (i + 1) + ' 月的事件积分增量'
       )
 }
 <div class="event-actions"><small>${i < 0 ? '第 115 页以 500 万元起算。' : '原例 · ' + events[i][1]}</small>
 <div>${i < 0 ? link('恢复 500 万', 'eventDefault', 'RotateCcw') : link('归零', 'zeroEI', 'Minus') + link('还原', 'eventDefault', 'RotateCcw')}</div>
 </div></div>`
}
function valuePanel() {
  return `<div class="intro">${lead(7)}
 <p>种子估值 <button class="seed-change" data-do="valueAt:0" title="调整种子值"><b id="seed-head">${fmt(state.seed)}</b> 万元 ${ico('PenLine', 14)}</button>。从需求访谈到口碑传播，试着改写其中一个月的结果。也可<a href="#7/receipt" class="receipt-inline">核对第六张收据</a>。</p>
 <div id="scene-menu">${scenarioButtons()}</div>
 <div id="event-list">${eventList()}</div>
 </div>
 <figure class="value-figure"><div id="valuation-chart">${valueRead()}</div><div id="edit-ei">${editEvent()}</div></figure>`
}
function refresh(replaceInputs = false, record = true) {
  replace('#valuation-chart', valueRead())
  replace('#event-list', eventList())
  replace('#scene-menu', scenarioButtons())
  replace('#event-log', eventTable())
  if (replaceInputs) replace('#edit-ei', editEvent())
  $('#seed-head').textContent = fmt(state.seed)
  const l = logs()[6]
  if (record)
    decision(
      7,
      '种子值 ' +
        fmt(state.seed) +
        ' 万元，六次事件贡献合计 ' +
        l.sum.toFixed(2) +
        '，模型结果约 ' +
        fmt(l.value) +
        ' 万元。'
    )
  else save()
}
function selectEvent(i) {
  state.event = +i - 1
  refresh(true, false)
  if (i > 0) chime(+i)
}
on('valueAt', selectEvent)
document.addEventListener('inspect-plot', (e) => {
  if (e.detail.kind === 'value') selectEvent(e.detail.ix)
})
on('scenario', (n) => {
  state.ei = [...scenarios[n]]
  state.event = 3
  refresh(true)
  chime(4 - Number(n))
})
on('courseExample', () => {
  state.seed = 500
  state.ei = [...standard]
  state.event = 3
  refresh(true)
  chime(5)
})
on('zeroEI', () => {
  state.ei[state.event] = 0
  refresh(true)
  chime(0)
})
on('eventDefault', () => {
  if (state.event < 0) state.seed = 500
  else state.ei[state.event] = standard[state.event]
  refresh(true)
  chime(5)
})
on('range:eventChange', (el) => {
  state.ei[state.event] = +el.value
  refresh()
})
on('range:seedTop', (el) => {
  state.seed = +el.value
  refresh()
})
// Two interacting loops in the last plate. Each stop is an independent question.
const stations = [
  ['运行', '微观单元完成一次真实任务。能把本次交付与仍可复用的部分分开吗？'],
  ['沉淀', '知识 K、信任 T、金融条件 F 各有证据。测试通过能增加知识，能否得到客户信任还要另验。'],
  ['验证', '把经验带回市场。复购、客户续约、采用和失败，哪些值得写进事件记录？'],
  ['资源', '验证可能改善获得资金和资源 C 的条件。只有资源实际回到下一轮工作，回路才闭合。']
]
let station = 0
function braid() {
  const point = (t, k) => [
    337 + (236 + k * 4) * Math.sin(t),
    143 + (83 + 24 * k) * Math.sin(2 * t) + 15 * k * Math.cos(t)
  ]
  const curve = (k) =>
    'M' +
    Array.from({ length: 237 }, (_, i) =>
      point((i / 236) * Math.PI * 2, k)
        .map((x) => x.toFixed(2))
        .join(',')
    ).join('L') +
    'Z'
  let lines = ''
  for (let i = -16; i <= 16; i++)
    lines += `<path d="${curve(i / 16)}" stroke="${i < 4 ? '#245456' : '#bf442b'}" fill="none" opacity="${0.18 + ((i + 16) % 3) * 0.12}" stroke-width="${i % 2 ? 0.75 : 1.35}"/>`
  const pts = [
    [101, 143],
    [337, 53],
    [573, 143],
    [337, 238]
  ]
  return `<div class="braid"><div class="artbox">
 ${graph('674 289', '运行、沉淀、验证、资源四个位置连接为一个双环', lines + beam(curve(0.34), 'dbl', '#c64b2f', 10, 4) + text(213, 149, 'dM / dt', 'serif-text') + text(467, 149, '∫ EI', 'serif-text'))}
 ${pts.map(([x, y], i) => artButton((x / 674) * 100, (y / 289) * 100, stations[i][0], 'braid:' + i, station === i)).join('')}</div>
 ${result(stations[station][0], stations[station][1])}</div>`
}
on('braid', (n) => {
  station = +n
  replace('#unified', braid())
  chime(+n + 3)
})
export function seven() {
  return stage(
    7,
    valuePanel(),
    section(
      '07 / 01　·　事件积分',
      '财报之间，<br>发生了什么？',
      [109, 110, 111, 112, 113],
      `
 <p>创业第三个月，第一位客户付了钱。昨天还悬而未决的问题有了一个答案。接下来要问，这位客户还会不会再来？把这两个瞬间均匀摊在半年里，就看不见验证本身。</p>
 <p>课件从连续复利 V₀ e<sup>rt</sup> 出发，把固定的相对增长率 r 换成随时间变化的 EI(s)。把这些贡献在时间上积分，再取指数，就得到相对于起点的倍数。</p>
 <div class="math-strip">${eq}</div>
 ${items([
   ['正值', '需求被确认、首次付费、复购等证据提高了信心。'],
   ['零值', '暂时没有新证据。在这个简化模型里，时间过去本身不改变估值。'],
   ['负值', '关键渠道失败，或复购假设被推翻。过去的乐观预期需要打折。']
 ])}
 ${info('第 112 页写作 Event Index，第 116 页写作 Exponential Increment。交互书用 EI(s) 指连续增长率，用每月 EI 指该月的积分贡献。图中折线连接月末读数，底部脉冲标记增量方向与大小。')}`
    ) +
      section(
        '07 / 02　·　逐月复算',
        '为什么是<br>2,877 万？',
        [114, 115, 116, 117, 118],
        `
 <p>原例设定的六项增量依次为 0.10、0.15、0.35、0.40、0.30、0.45。第三个月累计 0.60，500 × exp(0.60) ≈ 911.06 万元。六个月累计 1.75，500 × exp(1.75) ≈ 2,877.30 万元。</p>
 <p>后三次验证的增量之和为 1.15。它们共同带来的乘数为 exp(1.15) ≈ 3.16，课件取一位小数为 3.2。改变上方参数，下面的账本会跟着重算。</p>
 <div class="data-title"><b>当前路径</b>${link('载入课件原例', 'courseExample', 'RotateCcw')}</div>
 <div id="event-log">${eventTable()}</div>
 ${folds(
   [
     [
       '为什么不能直接把贡献相加当作增长率？',
       '这里相加的是对数增量。增加 0.40 等于乘以 exp(0.40)，约为 1.492 倍。若直接加 40%，得到的是另一种模型。'
     ],
     [
       '把同样的事件换个次序，终值会变吗？',
       '在其他条件不变、累计贡献相同的前提下，终值不变，中间路径会变。现实中先后次序还会影响现金、下一个实验能否发生、后续证据的大小。'
     ],
     [
       '为什么一次失败值得写进账本？',
       '缺少证据与负面证据不同。分别试试「止于首单」和「复购失败」。以 500 万元起算，后者把 M4 设为 −0.40，后两月为零，读数会掉到约 611 万元。'
     ],
     [
       '这些权重能直接用于自己的公司吗？',
       '课件没有给出从复购率或 NPS 到 EI 的统计校准。一个客户也可能同时影响多个指标。使用前应说明证据、避免重复计量，并保留反证。'
     ]
   ],
   -1
 )}
 ${caption('使用边界', '这是课件的教学模型，不能代替现金流、风险、可比交易与专业评估。')}`
      ) +
      receipts() +
      section(
        '07 / 04　·　双环',
        '两个模型<br>在何处相遇？',
        [91, 112, 119, 120],
        `
 <p>再看封面那条线。左环追踪每次工作留下的可复用资产，右环追踪哪些商业证据改变了价值判断。点开四个节点，看看各自需要什么证据。</p>
 <div id="unified">${braid()}</div>
 <p>回到最初的工单。测试留下来，是左环的一次进展。客户因此减少返工、愿意续约，才可能形成右环的证据。这两步之间隔着一次真实的业务验证。<a class="receipt-inline" href="#leaf/time">试着拼齐七份凭据</a>。</p>
 ${info('课件以双环表示两类机制的联系，没有给出 M 到 EI 的换算函数。这里保留这个空白。估值抬高也不保证融资，融资到手更不保证经验被利用。')}
 <a href="#replay" class="alink">用 24 单验证复用成本 ${ico('ArrowUpRight', 17)}</a>`,
        '',
        'double-loop'
      )
  )
}
