import { $, $$, ico, fmt } from './ui.js'
import { state, decision, chime, info, on, link, switcher, replace } from './core.js'
import { section, folds, lead, stage, label, result, caption, graph, beam, dot, connector } from './book.js'
const layers = [
  [
    'MVP',
    '最小可行产品',
    '用什么交付？',
    '一个能把订单写成表格的导出工具。它能生成文件，仍不保证对账时能找到正确的订单。'
  ],
  [
    'MVL',
    '最小可验证闭环',
    '怎样证明有用？',
    '发现丢零、修复格式、再次导出、对照核验。对账返工真的减少，而且节省超过了新增成本，才值得重复。'
  ],
  [
    'MAAU',
    '最小自主智能体单元',
    '谁让它重复运转？',
    '一个有目标、有边界、能独立核算的单元持续监测导出，调用工具，疑难交给人。验收后的规则回到下一轮。'
  ]
]
const tau = Math.PI * 2
function cube() {
  let a = `<path d="M158 367L248 325L338 367V465L248 507L158 465Z" fill="url(#cubeg)" stroke="#162f36"/>
 <path d="M158 367L248 410L338 367L248 325Z" fill="#aabbb2" stroke="#173637" stroke-width="1.2"/>
 <path d="M158 367L248 410V507L158 464Z" fill="#365155"/>`
  for (let i = 0; i <= 18; i++) {
    const t = i / 18
    a += `<path d="M158 ${367 + 97 * t}l90 43 90 -43 M${158 + 90 * t} ${464 + 43 * t}v-97l90 -42 M${338 - 90 * t} ${464 + 43 * t}v-97l-90 -42" stroke="${i % 3 === 0 ? '#e6e5cf' : '#0b282f'}" stroke-width="${i % 3 === 0 ? 0.91 : 0.5}" opacity="${i % 3 === 0 ? 0.8 : 0.46}" fill="none"/>`
  }
  return a
}
function torus() {
  const R = 134,
    r = 28,
    k = 0.36,
    co = Math.sqrt(1 - k * k)
  const pos = (a, b) => [
    248 + (R + r * Math.cos(b)) * Math.cos(a),
    228 + (R + r * Math.cos(b)) * k * Math.sin(a) - r * co * Math.sin(b)
  ]
  const parts = []
  const N = 116,
    B = 32,
    da = tau / N,
    db = tau / B
  for (let j = 0; j < N; j++)
    for (let i = 0; i < B; i++) {
      const a = da * (j + 0.5),
        b = db * (i + 0.5),
        cb = Math.cos(b),
        sb = Math.sin(b)
      const nx = cb * Math.cos(a),
        ny = cb * Math.sin(a),
        nz = sb,
        d = co * ny + k * nz
      if (d < -0.14) continue
      const z = co * (R + r * cb) * Math.sin(a) + k * r * sb
      const light = -nx * 0.4 + 0.19 * ny + 0.86 * nz,
        gloss = Math.pow(Math.max(0, -0.34 * nx + 0.62 * ny + 0.68 * nz), 13)
      const l = Math.min(86, 32 + 25 * light + 8 * d + 23 * gloss)
      const fill = 'hsl(' + (12 + light * 7).toFixed(1) + ',67%,' + l.toFixed(1) + '%)'
      const p = [
        [j, i],
        [j + 1, i],
        [j + 1, i + 1],
        [j, i + 1]
      ].map(([u, v]) =>
        pos(u * da, v * db)
          .map((q) => q.toFixed(2))
          .join(',')
      )
      const e =
        '<path d="M' +
        p.join('L') +
        'Z" stroke="' +
        fill +
        '" stroke-width="1.2" stroke-linejoin="round" fill="' +
        fill +
        '"/>'
      const edge =
        '<path d="M' +
        p[1] +
        'L' +
        p[0] +
        'L' +
        p[3] +
        '" fill="none" stroke="' +
        (i % 4 ? '#542114' : '#ffdcba') +
        '" opacity=".55" stroke-width=".55"/>'
      parts.push({ z, stroke: e + edge })
    }
  return parts
    .sort((a, b) => a.z - b.z)
    .map((p) => p.stroke)
    .join('')
}
function sphere() {
  let s = dot(248, 89, 68, 'url(#sphereg)')
  for (let i = 1; i < 21; i++) {
    let a = (Math.PI * i) / 21,
      d = Math.cos(a),
      r = 68 * Math.sin(a)
    s += `<ellipse cx="248" cy="${89 + 66 * d}" rx="${r}" ry="${r * 0.235}" stroke="#294943" stroke-width=".65" fill="none" opacity=".64"/>
   <ellipse cx="248" cy="89" rx="${Math.abs(d) * 68}" ry="68" stroke="#1b4042" stroke-width=".63" opacity=".56" fill="none" transform="rotate(-18 248 89)"/>`
  }
  return s + dot(248, 89, 68, 'none', 'stroke="#18373b" stroke-width="1.2"') + dot(255, 85, 6, 'var(--red)')
}
let diagramParts
function stack(n) {
  diagramParts ||= [cube(), torus(), sphere()]
  let x = 248
  let ink = `<defs>
 <linearGradient id="cubeg" x1="0%" x2="100%" y1="0%" y2="90%"><stop stop-color="#244647"/><stop offset="1" stop-color="#153135"/></linearGradient>
 <linearGradient id="ringg" x1="32%" x2="65%" y1="0%" y2="100%"><stop stop-color="#ffe4bc"/><stop offset=".42" stop-color="#eb7043"/><stop offset=".83" stop-color="#ba4122"/><stop offset="1" stop-color="#682919"/></linearGradient>
 <radialGradient id="sphereg" cx="34%" cy="24%" r="75%"><stop stop-color="#fffdf5"/><stop offset=".42" stop-color="#c0d2be"/><stop offset=".83" stop-color="#81a199"/><stop offset="1" stop-color="#39595d"/></radialGradient>
 </defs>`
  for (let i = 0; i < 3; i++) {
    const y = [416, 228, 89][i]
    ink += `<ellipse cx="${x}" cy="${y}" rx="196" ry="73" stroke="#8b9892" stroke-dasharray="2 5" fill="none" stroke-width=".85"/>`
    ink += connector(248, y, 477, y, '#778784', 0.8, '3 2')
  }
  for (let j = 0; j < 7; j++) ink += connector(97 + 50 * j, 28, 97 + 50 * j, 490, '#80938a60', 0.75, '1 5')
  ink += `<path d="M149 416V91M347 91V416M248 12V507" stroke="#627670a0" fill="none" stroke-dasharray="4 5" stroke-width=".9"/>`
  const loop = 'M213 412C12 354 80 88 240 88C479 88 454 400 213 412'
  ink += beam(loop, 'intc', n === 2 ? '#c45636' : '#8b9690', 7, 4)
  for (let i = 0; i < 3; i++) {
    const y = [416, 228, 89][i],
      sel = n === i
    ink += `<g class="layer layer${i} ${sel ? 'lit' : ''}" style="transform-origin:${x}px ${y}px" data-do="layer:${i}">${diagramParts[i]}</g>`
    ink += dot(457, y, 4, 'var(--ink)') + connector(446, y - 10, 446, y + 10)
  }
  return `${label('物 · 环 · 主体', '点选剖面，分辨三种问题')}
 <div class="artbox layer-view">
 ${graph('620 530', '上层为自治主体，中层为验证闭环，下层为产品工具', ink)}
 ${layers.map(([key, t], i) => `<button class="layer-label" style="top:${([416, 228, 89][i] / 530) * 100}%" data-do="layer:${i}" aria-pressed="${n === i}"><b>${key}</b><small>${['产品载体', '价值闭环', '自治主体'][i]}</small></button>`).join('')}</div>`
}
function layerIntro(n) {
  return `${lead(4)}
 <p>做出导出按钮，证明工具能用。要判断这笔投入值不值得，得跟着文件走到客户完成对账的那一刻。</p>
 ${switcher(
   layers.map((x) => x[0]),
   n,
   'layer',
   '三层业务单元'
 )}
 <div class="layer-note" role="status"><div class="subcap">${layers[n][1]}</div><h2>${layers[n][2]}</h2><p>${layers[n][3]}</p></div>
 ${link('试一笔三单核查', 'scroll:sandbox', 'ArrowDown')}`
}
function fourPanel() {
  const n = state.layer
  return `<div class="intro">${layerIntro(n)}</div>
 <figure id="stack">${stack(n)}</figure>`
}
on('layer', (v) => {
  const n = (state.layer = +v)
  decision(4, '观察 ' + layers[n][0] + '。' + layers[n][2] + layers[n][3])
  const el = $('.ch4 .intro')
  replace(el, layerIntro(n))
  $$('.layer').forEach((e, j) => e.classList.toggle('lit', j === n))
  $$('.layer-label').forEach((e, j) => e.setAttribute('aria-pressed', n === j))
  chime(1 + n * 2)
})
const gates = [
  ['感知', '没有把原始编号和导出值对照，无法确定何时应该行动。'],
  ['行动', '知道哪里错了，却没有可执行、有预算的修复动作。'],
  ['产出', '改了设置，但没有取回新文件，无法观察编号是否恢复。'],
  ['验证', '新文件看上去不错。没有同口径对照，就无法确认节省了多少返工。']
]
let mvl = [true, true, true, true]
function breakLoop() {
  let missing = mvl.findIndex((a) => !a)
  return `<div class="mvl-strip">${gates.map(([s], i) => `<button aria-pressed="${mvl[i]}" data-do="gate:${i}"><span>${mvl[i] ? ico('Check', 17) : ico('X', 17)}</span>${s}</button>`).join('')}</div>
 ${missing === -1 ? result('净省 80 分钟', '同一批 100 份样本，原流程补救 24 次，每次 5 分钟。新流程补救 4 次，另用 20 分钟跑测试。120 − 40 = 80。', 'good') : result('缺少' + gates[missing][0], gates[missing][1])}
 <div class="flexwrap">${link('接回四环', 'connect', 'RotateCcw')}</div>`
}
on('gate', (v) => {
  mvl[+v] = !mvl[+v]
  chime(+v)
  replace('#mvl', breakLoop())
})
on('connect', () => {
  mvl.fill(true)
  replace('#mvl', breakLoop())
  chime(5)
})
const conditions = [
  ['身份', '只读服务身份'],
  ['数据', '仅限本组三单'],
  ['工具', '只准比对和留痕'],
  ['预算', '每案不超过 2 元'],
  ['时间', '60 秒超时停止'],
  ['日志', '保留版本和依据']
]
const cases = [
  [
    '普通单',
    12000,
    12000,
    12000,
    '核查通过',
    '三份单据的金额与项目码一致。释放核查报告，不执行付款。',
    '本次匹配记录进入回归样本。'
  ],
  [
    '有差额',
    12000,
    12800,
    12000,
    '退回复核',
    '发票金额高出合同和验收单 800 元。附三处取值，交给经办人核对差额。',
    '等待人工改判，再决定是否增加异常规则。'
  ],
  [
    '重大金额',
    180000,
    180000,
    180000,
    '转交负责人',
    '三份单据一致，但超过演示授权上限。金额一致不代表机器拥有批准权。',
    '留下升级记录，不把人审例外改成默认放行。'
  ],
  [
    '缺少单据',
    12000,
    12000,
    null,
    '停止核查',
    '缺少验收单。无法核对实际履行情况，保留已读单据的证据，等待补件。',
    '可以记录缺件状态，不能生成“已验收”的结论。'
  ]
]
function triage() {
  const p = state.perm.findIndex((a) => !a),
    s = cases[state.invoice]
  return p >= 0
    ? [
        '暂停运行',
        '「' + conditions[p][0] + '」边界未确认。恢复限定条件或缩小任务范围后再试。',
        '本轮没有执行核查。'
      ]
    : s.slice(4)
}
function sandbox() {
  const v = state.invoice,
    s = cases[v],
    a = triage()
  return `${label('只读演练', '虚构单据 · 授权上限 10 万元')}
 ${switcher(
   cases.map((x) => x[0]),
   v,
   'invoice',
   '选择单据'
 )}
 <div class="case-papers">${['合同', '发票', '验收单'].map((n, i) => `<div class="doc ${!s[i + 1] ? 'missing' : ''}"><span>${ico('FileText', 18)} ${n}</span><b>${s[i + 1] ? '¥ ' + fmt(s[i + 1]) : '未提供'}</b><em>${s[i + 1] ? 'NO. 00127' : '—'}</em></div>`).join('')}</div>
 <p class="micro">点选下方条件，模拟撤走一项授权边界。</p>
 <div class="boundaries">${conditions.map(([b, t], i) => `<button data-do="bound:${i}" aria-pressed="${state.perm[i]}"><span>${ico(state.perm[i] ? 'CircleCheck' : 'X', 15)}${b}</span><small>${t}</small></button>`).join('')}</div>
 ${result(a[0], a[1], a[0] === '核查通过' ? 'good' : '')}
 <p class="micro">${a[2]}</p>
 <div class="flexwrap">${link('恢复边界', 'boundAll', 'RotateCcw')}</div>`
}
function recompute() {
  replace('#triage', sandbox())
  const [what, why] = triage()
  decision(4, '三单核查 · ' + cases[state.invoice][0] + '，' + what + '。' + why)
  chime(what === '核查通过' ? 6 : 1)
}
on('bound', (i) => {
  state.perm[i] = !state.perm[i]
  recompute()
})
on('boundAll', () => {
  state.perm.fill(true)
  recompute()
})
on('invoice', (i) => {
  state.invoice = +i
  recompute()
})
export function four() {
  return stage(
    4,
    fourPanel(),
    section(
      '04 / 01　·　MVL',
      '拿掉一环，<br>还剩什么证据？',
      [47, 48, 49, 50, 51],
      `
 <p>先用人工把一批有标准答案的订单重跑两遍，分别走旧流程和新流程。输入相同，核对标准相同。把回测和返工的时间一起算进去，再决定要不要做成产品。</p>
 <p>下方是为说明方法而设的时间账。关掉任何一环，观察我们失去了什么。</p>
 <div class="mvl" id="mvl">${breakLoop()}</div>
 ${info('这里仅比较人工作业时间，假定两次处理的准确性与其他条件相同。正式试验还要控制样本顺序、熟练度与业务波动，并核对全部成本。')}`
    ) +
      section(
        '04 / 02　·　七步构建',
        '先手工，<br>再决定自动化',
        [52, 53],
        `
 <p>不知道客户真正卡在哪里，先定义问题。已经有解决假设，就用对照验证。孤立流程有效，跨团队却失灵，应该去补连接。三种未知需要三种处理。</p>
 ${folds([
   ['写一个能被推翻的假设', '如果保留编号的前导零，财务补救工时应下降，错配不能增加。预先写下不能接受的后果。'],
   ['列出感知信号', '导出前后编号不一致、字段未登记、客户报错，都能触发检查。限定本轮只处理一种格式。'],
   ['把动作缩到最小', '只在一份副本上修改字段类型。写下谁执行、用时多少、要承担的最大成本。'],
   ['确定度量与对照', '同批样本分别运行新旧流程，比较错配数、返工分钟与全部额外费用。'],
   ['约定观察期与终止线', '事前确定样本量、观察期和停止条件。只要发生错配，暂停试验并由业务负责人复核。'],
   ['跑完第一轮', '同时保存成功和失败样本。记录人的改判理由，避免只挑表现好的那几单。'],
   ['决定下一条路', '收益可复现，考虑开发 MVP 或封装 MAAU。若例外仍占主导，就保留人工或重新定义任务。']
 ])}`
      ) +
      section(
        '04 / 03　·　MAAU',
        '一份三单核查，<br>只授权到哪一步？',
        [54, 55, 56, 57, 58],
        `
 <p>回到课件的微型试点。一个单元只比对合同、发票和验收单，交付异常清单、证据和建议。重大金额或规则冲突由人处理。即使全部匹配，这个单元也不负责付款。</p>
 <div id="triage" class="triage">${sandbox()}</div>
 ${caption('模拟边界', '金额、预算与时限是本书为试演设置的数值。输入仅含项目码和金额，非真实审计系统。')}
 <p>真正自治还要求单元能独立核算，知道如何停止，保留专家改判，随后用它修正下一次检查。如果每次都要人重新写提示词，它依然只是单次调用。</p>
 <a href="#8/checklist" class="alink">到第八章做八项判别 ${ico('ArrowUpRight', 17)}</a>`,
        '',
        'sandbox'
      )
  )
}
