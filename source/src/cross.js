import { $, ico, pad, chapters, reduce, iconButton } from './ui.js'
import { state, save, on, modal, overlay, shut, clamp, chime, replace } from './core.js'
import { pages } from './pages.js'
import { openPage, slideUrl } from './library.js'
import { rng } from './art.js'
import { pathBetween, linksText, edgeCount, key } from './edges.js'
import { additions } from './leaf/ledger.js'
import { graphBar, edgeLeaves, personalLink } from './leaf/margins.js'

// Short names for the inter-page score. The page viewers keep the full titles.
const mini = [
  '封面 讲者 缘起经济学 头衔 工作变化 三把尺子 参与 条件 假设 商业改写 四层空性 因缘果 四个概念 学习回路 工业假设 观察立场 认知重构',
  '组织形态 生命判据 生命环 经验学习 经验复利 专家网络 业务曲线 结果交付 科研反馈 跨场景 自我改进 关系命题 经营连接',
  '自治单元 经验定价 岗位变化 人的责任 初级工作 任务拆分 意图 意图架构师 组织液化 三项权力 客户现场 管理指标 三本账 组织与个体 自主价值 调用效率',
  '业务单元 可用性 物环主体 价值闭环 验证与产品 三种未知 七步构建 自治主体 八项判别 行动边界 三层嵌套 验证价值',
  '组织回路 跨岗位 战略反馈 一次示范 人的位置 一线客服 技能折旧 智能体群 个体案例 组织重组 管弦乐团 个人闭环 最终判断 能所反转 编排环境 发散收敛 认知主权 技术主权 开放权重 自有条件 模型蒸馏 自托管 四项要求 常驻会诊 应用场景 个人家庭 企业内网 边缘现场 基础设施 混合架构',
  '递归资本 度量误区 存量方程 商业路径 市场叙事 内生耗散 外生耗散 观察表 财务盲区 资产回流 五个要素 投研资产 递归指数 八季模拟 商业形态 失效原因 耗散冲击 投放次序 九十天 管理检查',
  '创业单元 验证时点 复利与积分 估值方程 事件正负 创业案例 六项增量 逐步复算 乘法链 敏感性 估值对象 双环',
  '共创工作坊 互动讨论 尾声'
].flatMap((row) => row.split(' '))
if (mini.length !== pages.length) throw Error('Reading score labels')
const page = (id) => pages[id - 1]
const pitch = (id) => mini[id - 1]
const example = [
  [
    12,
    115,
    '客户报了一次错，和一家公司的估值有什么关系？先找出哪次交付能被验证，再看价值判断在什么时候改变。'
  ],
  [91, 115, '可复用资产增加，就能推出估值上升吗？两道算式之间，还隔着现实中的交付和验证。'],
  [64, 107, '客服接到一通电话。九十天后，怎样证明另一个人已经能独立解决同样的问题？'],
  [23, 84, '专家网络和个人助理，怎样复用一个人的判断？换了任务以后，什么证据仍然有效？'],
  [75, 105, '人的否决权与知识过期有什么关系？找出一条旧规则失效时，有权宣布停用它的人。'],
  [65, 46, '一位熟手省下来的判断时间，是否出现在模型调用的成本里？找找那笔看不见的投入。'],
  [6, 112, '在两张报表之间，有多少证据改变了我们对一家公司的判断？沿线检查这些变化怎样被记下来。'],
  [49, 99, '鱼竿、捕鱼方法和渔夫，怎样走进一座真实的智能体系统？用两种拆解方法互相检查。']
]
const initial = { from: 12, to: 115, omit: 0, i: 0 }
let view = { ...initial, ...state.cross },
  route = [],
  base = [],
  saved = () => state.lines || []
const current = () => (route.length === 2 ? 1 : view.i)
const pair = () => (current() ? [route[current() - 1], route[current()]] : [view.from, view.to])
let include = state.crossWithLetters !== false
let needle
const hasLinks = () => !!needle?.size
const hasCurrent = (a, b) => hasLinks() && needle.get(a)?.has(b)
const joined = () => hasLinks() && route.some((p, j) => j && hasCurrent(route[j - 1], p))
const have = (item) =>
  !!item.woven === !!joined() && item.from === view.from && item.to === view.to && item.omit === view.omit
const getExample = () => example.find(([a, b]) => key(a, b) === key(view.from, view.to))?.[2]
function sync() {
  const { from: a, to: b, omit } = view
  needle = include ? additions(state.leaves || []) : null
  base = pathBetween(a, b, 0, needle)
  if (!((omit === -1 && base.length === 2) || base.slice(1, -1).includes(omit))) view.omit = 0
  route = view.omit ? pathBetween(a, b, view.omit, needle) : base
  view.i = clamp(view.i, 0, route.length - 1)
  if (route.length === 2) view.i = 0
  state.crossWithLetters = include
  state.cross = { ...view }
  save()
}
function endpoint(which, label) {
  const v = view[which]
  const sections = ['导言', ...chapters.map((c) => c[0])]
  const opts = sections
    .map(
      (title, c) =>
        `<optgroup label="${c ? pad(c) + ' · ' : ''}${title}">${pages
          .filter((p) => p.c === c)
          .map(
            (p) => `<option value="${p.id}" ${v === p.id ? 'selected' : ''}>${pad(p.id)}　${p.title}</option>`
          )
          .join('')}</optgroup>`
    )
    .join('')
  return `<label class="cross-end"><small>${label}</small><span><em>P.${pad(v)}</em><b>${page(v).title}</b>${ico('ChevronDown', 18)}</span>
 <select aria-label="${label} P.${pad(v)} ${page(v).title}，选择原页" id="pick-${which}">${opts}</select></label>`
}
function ends() {
  return (
    endpoint('from', '起点') +
    iconButton('FlipHorizontal2', '交换起点和终点', 'exchange') +
    endpoint('to', '终点')
  )
}
const fix = (x) => Number(x.toFixed(1))
// Intertwined cubic curves. Knots share endpoints, so each strand is continuous.
// A new constellation is seeded by the selected pages, not by any personal text.
function ribbons() {
  const len = route.length,
    n = len - 1,
    focus = current()
  const w = 1200,
    h = 134,
    margin = 60,
    dx = (w - 2 * margin) / n
  const knobs = route.map((id, j) => [
    margin + j * dx,
    54 + Math.sin(((j / (len - 1)) * 2.4 + 1.13) * Math.PI) * 11 + Math.sin((j * Math.PI) / 2) * 6
  ])
  let thin = '',
    art = '',
    dust = '',
    buttons = '',
    events = ''
  const a = pair()
  for (let i = 0; i <= n; i++) {
    const id = route[i],
      sel = a.includes(id),
      [u, v] = knobs[i]
    const hot = focus ? i === focus : i === n
    const label = '原稿第 ' + id + ' 页，' + page(id).title
    buttons += `<button data-do="joinAt:${i}" title="${label}" aria-label="${pad(id)} ${pitch(id)}，第 ${i + 1} 站，${label}" aria-pressed="${sel}" class="cross-dot ${hot ? 'lit' : ''} ${i === 0 || i === n ? 'terminal' : ''}" style="left:${fix((u / w) * 100)}%;top:${fix((v / h) * 100)}%"><span>${pad(id)}</span><b>${pitch(id)}</b></button>`
    thin += `<path d="M${fix(u)} 4v${h - 8}" stroke="#93b0a4" opacity=".3" stroke-width=".8" stroke-dasharray="2 6"/>`
    if (i === n) continue
    const [x, y] = knobs[i + 1],
      seed = rng(id * 7127 + route[i + 1] * 167)
    const active = !focus || i === focus - 1
    const path = (a, b, t = 0, m = 0.38, p = 0.65) =>
      `M${fix(u)} ${fix(v + t)}C${fix(u + dx * m)} ${fix(v + a)} ${fix(u + dx * p)} ${fix(y + b)} ${fix(x)} ${fix(y - t)}`
    const sign = i % 2 === 0 ? 1 : -1
    const turn = 35 + seed() * 20,
      high = turn * sign
    const custom = hasCurrent(route[i], route[i + 1])
    const warm = custom ? '#ffcd7e' : '#ff9268',
      cool = '#95d6c6'
    art += `<g fill="none" opacity="${active ? 1 : 0.38}">`
    for (let k = 0; k < 56; k++) {
      const d = (k - 28) / 28,
        wave = high * Math.sin(d * Math.PI * 1.76)
      let up = wave + seed() * 14 - 7,
        down = -wave * 0.88 + seed() * 11 - 5
      if (k % 9 === 1) up = down = (d < 0 ? -1 : 1) * turn * 0.93 + seed() * 24 - 12
      const c = k % 8 === 0 ? '#fff6d8' : d < 0 ? cool : '#78b1aa'
      art += `<path d="${path(up + 10 * d, down + 7 * d, d * (seed() * 6 + 3), 0.18 + seed() * 0.25, 0.59 + seed() * 0.29)}" stroke="${c}" stroke-width="${k % 9 === 1 ? 0.73 : 1.15}" opacity="${k % 9 === 1 ? 0.33 : 0.14}"/>`
    }
    const main = path(high, -high * 0.94)
    art += `<path d="${main}" stroke="${active ? warm : cool}" stroke-width="${active ? 2.15 : 1.2}" opacity=".9"/>`
    if (active)
      art += `<path d="${path(high + 6, -high * 0.76, 1)}" stroke="${warm}" stroke-width="1" opacity=".76"/>`
    if (custom)
      art += `<path d="${main}" stroke="#ffca65" stroke-dasharray="3 10" stroke-width="5" stroke-linecap="round"/><circle cx="${(x + u) / 2}" cy="${(v + y) / 2}" r="8" fill="#b93e23" stroke="#ffe8bd" stroke-width="2"/>`
    art += '</g>'
    if (active && !reduce()) {
      for (let j = 0; j < (n > 4 ? 1 : 2); j++) {
        const speed = 2.05 + dx / 620,
          begin = -(i * 1.74 + j * 0.53) * speed
        events += `<g><circle r="5" fill="${warm}" opacity=".4"/><circle r="2.5" fill="#fff5cc"/><animateMotion path="${main}" begin="${begin}s" dur="${speed}s" repeatCount="indefinite"/></g>`
      }
    }
    for (let j = 0; j < dx * 0.64; j++) {
      const f = seed(),
        d = (seed() + seed() - 1) * Math.sin(f * Math.PI)
      dust += `<circle cx="${fix(u + f * dx)}" cy="${fix(v + f * (y - v) + d * 51)}" r="${fix(seed() * 0.91 + 0.41)}" fill="${seed() < 0.28 ? '#fbc395' : '#bee0d6'}" opacity="${active ? 0.58 : 0.33}"/>`
    }
  }
  return `<div class="cross-tape" style="--points:${len}" data-labels="${len <= 5 ? 'few' : len <= 7 ? 'some' : 'many'}"><svg viewBox="0 0 ${w} ${h}" preserveAspectRatio="none" aria-hidden="true">${thin + art + dust + events}</svg>${buttons}</div>`
}
function spreads() {
  return pair()
    .map(
      (n) =>
        `<button class="cross-page" data-do="crossRead:${n}" aria-label="P.${pad(n)} ${page(n).title}，放大原页"><span class="phead"><em>P.${pad(n)}</em> <b>${page(n).title}</b> ${ico('Expand', 15)}</span><img src="${slideUrl(n)}" draggable="false" alt="${page(n).note}"></button>`
    )
    .join('')
}
function reading() {
  const [a, b] = pair(),
    count = route.length - 1,
    i = current(),
    two = count === 1
  const extra = hasCurrent(a, b) ? edgeLeaves(a, b) : []
  const fact = extra.length ? personalLink(extra) : linksText(a, b)
  const topic = i
    ? fact
    : (!view.omit && getExample()) ||
      (view.omit
        ? '换了一条读法。逐段比较前后两条路径，哪些问题消失了，哪些条件刚刚出现？'
        : '先对读两端，再看中间的 ' + (count - 1) + ' 页。试着找出哪一次转折改变了最初的问题。')
  return `<button id="cross-prev" class="cross-back" data-do="joinStep:-1" ${!i || two ? 'disabled' : ''} aria-label="${i === 1 ? '看两端' : '上一段'}">${ico('ChevronLeft', 18)} <span>${i === 1 ? '看两端' : '上一段'}</span></button>
 <div class="cross-explain" role="status"><small>${extra.length && i ? '续页　' + pad(i) + ' / ' + pad(count) : i ? '导读　' + pad(i) + ' / ' + pad(count) : '对读　·　' + count + ' 段'}</small><p>${topic}</p></div>
 <button id="cross-next" class="cross-go" data-do="${two ? 'reroute' : i === count ? 'joinStart' : 'joinStep:1'}"><span>${two ? '换条路' : !i ? '沿线读' : i === count ? '看两端' : '下一段'}</span>${ico(i === count || two ? 'RotateCcw' : 'ArrowRight', 17)}</button>`
}
function saveButton() {
  const is = saved().some(have)
  return `<button data-do="keepLine" aria-pressed="${is}" title="${is ? '从我的手记移除这条路径' : '把这条路径放进我的手记'}">${ico(is ? 'CircleCheck' : 'NotebookPen', 17)}<span role="status">${is ? '已存手记' : '存入手记'}</span></button>`
}
function detour() {
  const middle = base.slice(1, -1)
  if (!middle.length)
    return `<button data-do="reroute">${ico('Shuffle', 16)} ${view.omit ? '恢复直接联系' : '绕过直接联系'}</button>`
  return `<label class="bridge-omit">${ico('Shuffle', 16)}<b>${view.omit ? '已绕开 P.' + pad(view.omit) : '试着绕开一页'}</b>${ico('ChevronDown', 15)}<select aria-label="绕开常规路径中的一页" id="skip-via"><option value="0">${view.omit ? '恢复原路线' : '选择中间页'}</option>${middle.map((id) => `<option value="${id}" ${id === view.omit ? 'selected' : ''}>跳过 P.${pad(id)} · ${page(id).title}</option>`).join('')}</select></label>${view.omit ? `<button data-do="joinReset" class="join-reset">还原</button>` : ''}`
}
function foot() {
  return `<button class="cross-summary" data-do="joinStart" ${!view.i ? 'disabled' : ''}>${ico('BookOpen', 17)} 看两端</button>
 <div>${detour()}</div><span>${joined() ? '金色虚线来自续页，表达读者的联想。' : '导读由本书编写。优先选步数少的路径，连线不表示因果。'}</span>`
}
function show() {
  sync()
  modal(
    'bridge',
    `<header class="cross-head"><div><h2>两页之间</h2><span>123 PAGES　／　${edgeCount} LINKS</span></div>
 <nav aria-label="对读工具"><button data-do="freshLine" aria-label="换一对原页">${ico('Shuffle', 17)} <span>换一对</span></button>
 <div id="keep-path">${saveButton()}</div>
 <button class="cross-map" data-do="atlas" aria-label="全书脉络">${ico('Network', 18)}<span>全书脉络</span></button>${shut()}</nav></header>
 <main class="cross-body">
 <div id="cross-ink">${graphBar(view, include, route)}</div><div id="cross-ends">${ends()}</div>
 <div id="cross-plot">${ribbons()}</div>
 <div id="cross-spread">${spreads()}</div>
 <div id="cross-reading">${reading()}</div>
 <div id="cross-foot">${foot()}</div></main>`,
    false
  )
  $('.cross-head [data-do="close"]').focus({ preventScroll: true })
}
function update(rebuild = true) {
  sync()
  if (rebuild) {
    replace('#cross-ends', ends())
    replace('#keep-path', saveButton())
  }
  replace('#cross-plot', ribbons())
  replace('#cross-spread', spreads())
  replace('#cross-reading', reading())
  replace('#cross-foot', foot())
  replace('#cross-ink', graphBar(view, include, route))
  chime((view.i || route.length) % 8)
  if (overlay.scrollTop > overlay.clientHeight * 0.6) overlay.scrollTop = 0
}
function change(a, b, omit = 0, i = 0) {
  view = { from: a, to: b, omit, i }
  update()
}
function flip() {
  const n = view.i ? route.length - view.i : 0
  change(view.to, view.from, view.omit, n)
}
on('bridge', show)
on('inkPath', () => {
  include = !include
  change(view.from, view.to)
  $('#compare-layer')?.focus({ preventScroll: true })
})
on('leafCompare', (id) => {
  const slot = state.leaves.find((x) => x.record.id === id)
  if (!slot) return
  const { from, to } = slot.record
  view = { from, to, i: 0, omit: 0 }
  include = true
  show()
})
on('pairFrom', (n) => {
  const id = +n,
    target = view.to !== id ? view.to : view.from
  if (view.from !== id) view = { ...initial, from: id, to: target }
  show()
})
on('crossRead', (n) => openPage(+n, 'bridge'))
on('freshLine', () => {
  let a, b
  const at = example.findIndex(([x, y]) => x === view.from && y === view.to)
  if (at >= 0 && at < example.length - 1) [a, b] = example[at + 1]
  else {
    do {
      a = 3 + Math.floor(Math.random() * 119)
      b = 3 + Math.floor(Math.random() * 119)
    } while (a === b || Math.abs(a - b) < 13)
  }
  change(a, b)
})
on('keepLine', () => {
  const lines = (state.lines ??= [])
  const found = lines.findIndex(have)
  if (found === -1)
    lines.push({
      ...view,
      nodes: [...route],
      woven: !!joined(),
      ink: route.map((p, i) => !!i && !!hasCurrent(route[i - 1], p))
    })
  else lines.splice(found, 1)
  save()
  replace('#keep-path', saveButton())
  chime(found === -1 ? 6 : 1)
})
on('memoLine', (n) => {
  const row = saved()[+n]
  if (!row) return
  include = !!row.woven
  const { from, to, omit, i } = row
  view = { from, to, omit, i }
  show()
})
on('exchange', flip)
on('joinAt', (n) => {
  if (route.length === 2) {
    openPage(route[+n], 'bridge')
    return
  }
  view.i = +n || 1
  update(false)
})
on('joinStep', (delta) => {
  if (route.length > 2) {
    view.i = clamp(view.i + Number(delta), 0, route.length - 1)
    update(false)
  }
})
on('joinStart', () => {
  view.i = 0
  update(false)
})
on('joinReset', () => change(view.from, view.to))
on('reroute', () => change(view.from, view.to, view.omit ? 0 : -1))
overlay.addEventListener('change', (e) => {
  const id = e.target.id,
    value = Number(e.target.value)
  if (!['pick-from', 'pick-to', 'skip-via'].includes(id)) return
  if (id === 'skip-via') {
    change(view.from, view.to, value)
    return
  }
  const left = id === 'pick-from'
  if (value === (left ? view.to : view.from)) flip()
  else change(left ? value : view.from, left ? view.to : value)
})
