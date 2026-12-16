import { $, pad, ico } from './ui.js'
import { state, decision, chime, info, on, action, choices, replace } from './core.js'
import {
  section,
  items,
  folds,
  quote,
  lead,
  stage,
  label,
  result,
  caption,
  graph,
  orb,
  orbital,
  beam,
  text,
  dot,
  connector,
  artButton,
  polar
} from './book.js'
import { line, curveMonotoneX } from 'd3-shape'
import { rng } from './art.js'
const ink = 'var(--ink)',
  red = 'var(--red)',
  gray = '#9caaa2',
  paper = 'var(--paper)'
const paths = [
  ['只回复客户', '告诉他怎样手工补回前面的零。'],
  ['转给产品组', '修复这一次导出时的格式。'],
  ['再加一道测试', '把这张工单变成每版必测的样本。']
]
const endNet = [
  ['工单已关', '这位客户改好了表格。产品组没有收到信号，另一个人明天还会遇到同样的问题。'],
  ['当下已修复', '产品组把订单号设为文本。客户今天能正确导出，但下次更换导出组件，没人会再拿这张工单核验。'],
  [
    '经验开始回流',
    '把原始编号、错误输出和正确结果存成用例。下次发布前，用它检验新版本。今天的结果成了明天的条件。'
  ]
]
function network() {
  let v = state.net
  const points = [
    [74, 210],
    [228, 185],
    [418, 85],
    [561, 231],
    [350, 343]
  ]
  const titles = ['客户', '客服', '产品', '测试库', '下一版']
  const edges = [
    'M74 210 Q144 145 228 185',
    'M228 185 Q306 64 418 85',
    'M418 85 Q566 79 561 231',
    'M561 231 Q504 366 350 343',
    'M350 343 Q297 301 228 185'
  ]
  let inked = '',
    contour = ''
  const r = rng(137)
  const levels = [1, 2, 5]
  for (const [i, curve] of edges.entries()) {
    let active = i < levels[v],
      color = i === 0 ? ink : red
    const [x, y] = points[i]
    const [bx, by] = points[i == 4 ? 1 : i + 1]
    for (let j = 0; j < 24; j++) {
      let c = curve.replace(
        /Q(\d+) (\d+)/,
        (_, a, b) => 'Q' + (+a + (r() - 0.5) * 51).toFixed(1) + ' ' + (+b + (r() - 0.5) * 76).toFixed(1)
      )
      inked += `<path fill="none" stroke="${active ? color : gray}" opacity="${active ? 0.09 + r() * 0.21 : 0.078}" stroke-width="${(0.29 + r() * 0.58).toFixed(2)}" d="${c}"/>`
      if (j % 4 === 1)
        inked += dot(
          x + (bx - x) * 0.55 + (r() - 0.5) * 50,
          y + (by - y) * 0.55 + (r() - 0.5) * 50,
          r() * 1.7,
          active ? color : gray,
          'opacity=".34"'
        )
    }
    inked += active
      ? beam(curve, 'route' + i, color, 3.6, 2)
      : `<path fill="none" stroke="${gray}" stroke-width="1" stroke-dasharray="4 5" d="${curve}"/>`
  }
  for (let i = 0; i < points.length; i++) {
    const [x, y] = points[i],
      on = i <= levels[v],
      c = on ? (i > 0 ? red : ink) : gray
    contour += orb(x, y, i === 1 ? 70 : 56, c, on ? 14 : 7)
    contour += `<circle cx="${x}" cy="${y}" r="${i === 1 ? 86 : 68}" stroke="${c}" stroke-width=".65" stroke-dasharray="1 5" fill="none"/>`
    for (let j = 0; j < 18; j++) {
      const [a, b] = polar(x, y, 51 + 28 * r(), r() * 6.28)
      contour += dot(a, b, r() * 1.55, c, 'opacity=".62"')
    }
  }
  let guides = `<g opacity=".47" fill="none" stroke="${gray}" stroke-width=".65">
 <ellipse cx="360" cy="211" rx="273" ry="147" transform="rotate(-16 360 211)"/><ellipse cx="360" cy="211" rx="208" ry="190" stroke-dasharray="2 5"/>
 <path d="M30 336H610 M418 16V376 M222 6V382 M30 85H604" stroke-dasharray="1 4"/></g>`
  return `${label('工单  #00127', '演示情境  /  点击节点改写路径', 'CircleDot')}
 <div class="artbox netbox">
 ${graph('640 426', '从客户到客服、产品、测试库及下一版的可选路径', guides + contour + inked + text(75, 312, '00127 → 127', 'mono verm') + text(420, 221, v === 2 ? '反馈回到流程' : v === 1 ? '修正一次' : '止于答复', 'serif-text ' + (v == 2 ? 'verm' : 'faint')) + text(420, 246, ['01 / 05', '02 / 05', '05 / 05'][v] + '  LINKS', 'mono faint'))}
 ${points.map(([x, y], i) => artButton((x / 640) * 100, (y / 426) * 100, titles[i], 'net:' + [0, 0, 1, 2, 2][i], i === levels[v] || (v === 2 && i === 4), (i <= levels[v] ? 'path-active' : 'path-idle') + (i === 0 ? ' client' : ''))).join('')}
 </div>${result(...endNet[v], v === 2 ? 'good' : '')}`
}
function firstPanel() {
  return `<div class="intro">${lead(1)}
 <p>客户写道，「我导出的订单号是 <b class="code">00127</b>，打开表格却成了 <b class="code">127</b>。」公司的人和软件都不变，你来决定这条消息能走多远。</p>
 ${choices(paths, state.net, 'net')}
 <small>试着改变一条连接，观察下一版会收到什么。</small></div>
 <figure class="net-figure">${network()}</figure>`
}
on('net', (n) => {
  state.net = +n
  if (!state.decisions[2]) state.life = state.net === 2 ? 2 : state.net === 1 ? 1 : 0
  decision(1, paths[n][0] + '。' + endNet[n][1])
  replace('#play', firstPanel())
  chime(2 + Number(n))
})
const four = [
  [
    '本体空',
    '同一个模型看见「00127」，可以把它读成一百二十七，也可以把它当作不可改写的标识符。目标和上下文决定哪一种能力有用。'
  ],
  [
    '资源空',
    '库存里有十万条工单，未必就有一套测试。只有当这些记录带着正确答案、允许复用，还能被工作流读取时，库存才成了资源。'
  ],
  [
    '形态空',
    '在客服席位，能力可以是答复建议。在每次发布前，它可以作为自动测试运行。客户流程、权限和使用场合决定产品形态。'
  ],
  ['意义空', '少两个零，在数量栏常常无妨，在订单号里可能指向另一笔交易。专业规范和人的目标赋予符号以意义。']
]
const mp = [
  ['M', '资产', '以前留下了什么？先数仍可运行、仍有效的用例。'],
  ['D', '流速', '从客户指出错误，到用例进入下一轮测试，隔了多久？'],
  ['P', '位置', '这条流程是否碰得到客户反馈、专家判断和真实结果？'],
  ['r', '递归', '上一轮的改进有多少被保留？同类任务的边际成本会下降吗？']
]
function mdp() {
  return `<div class="math-strip" aria-label="V 等于 M 乘 D 乘 P 的幂，指数为一加 r 的 t 次方">V = (M × D × P)<sup>(1 + r)<sup>t</sup></sup></div>
 <div class="mdp-list">${mp.map(([n, t, s]) => `<div><b>${n}</b><h3>${t}</h3><p>${s}</p></div>`).join('')}</div>`
}
export function one() {
  return stage(
    1,
    firstPanel(),
    section(
      '01 / 01　·　因缘果',
      '价值出现在<br>哪条连接上？',
      [3, 4, 5, 6, 7, 8, 12, 64],
      `
 <p>客服接到一通报错电话。按组织图，他在最末端。按信息流，他是全公司最早知道产品哪里出了问题的人。只要有一条路通向研发和测试，这个位置就有机会改变下一版产品。</p>
 <p>这是檀林借「缘起」提出的分析方法。把公司暂时拆开，逐段追问一个结果依赖什么。头衔、人手和财报能描述已有的东西，未必告诉你下一次会发生什么。</p>
 ${items([
   ['因', '已有的条件。比如熟悉业务的客服、订单系统、可以修改的导出程序。'],
   ['缘', '让条件相遇的机会与规则。比如有人愿意报错，客服能把样本交给有权修复的人。'],
   ['果', '能观察到的改变。比如另一位用户明天导出的编号仍然完整。把这次验证留下，它又可以成为下一次的因。']
 ])}`
    ) +
      quote('少问“谁单独创造了价值”，多问“哪些关键连接让结果发生”。', [12]) +
      section(
        '01 / 02　·　四层空性',
        '把条件拿走，<br>能力还在吗？',
        [9, 10, 11],
        `
 <p>讲义用「无自性」说明，价值不能脱离条件而固定不变。用一个反事实来读它。保留模型和订单表，只拿掉「这是编号」这句业务说明，结果还可靠吗？</p>
 ${folds(four)}
 ${info('这里的「空」指依条件而显现。课件把这一哲学视角引入商业讨论。稀缺、均衡与成本仍可解释许多现实约束，不能据此宣布传统经济学整体失效。')}`
      ) +
      section(
        '01 / 03　·　关系与生成',
        '四个观察角度',
        [13, 15, 16, 17],
        items([
          ['关系本体', '同一位客服，如果能进入产品评审，他带来的信息就有了不同的用途。网络位置改变了作用。'],
          ['递归生成', '这一轮交付留下的规则，参与产生下一轮的新规则。系统的已有能力进入自身的增长过程。'],
          ['加速折旧', '导出组件换代，昨天有效的修复可能立刻失灵。旧知识的价值要靠复测来确认。'],
          [
            '非线性涌现',
            '给客服再添一个看板，效果可能很小。把一个有答案的真实样本接进发布测试，可能保护此后许多订单。'
          ]
        ])
      ) +
      section(
        '01 / 04　·　第一种表达',
        '给回路做一次<br>定性体检',
        [14],
        `<p>课件第 14 页用四个符号描述学习回路。它提醒我们同时看资产、速度、位置和时间。</p>
 ${mdp()}
 ${info('t 表示时间。原页未给出变量的量纲、标定与适用范围。这一表达用来提出问题，不用来计算公司价格。第六章与第七章会分别讨论资产变化和验证事件。')}`
      )
  )
}
const steps = [
  ['感知', '智能体', '读取原始编号与导出值，捕捉不一致。'],
  ['行动', '工作流', '帮客户找回完整编号，修复这份文件。'],
  ['记忆', '知识体系', '保存输入、失败结果和人的改判依据。'],
  ['学习', '语言模型', '提炼假设，订单号要按文本写入，再拿反例核验。'],
  ['演化', '演化系统', '把通过复核的样本加入发布测试，改变下次默认动作。']
]
const trials = [
  ['只做答复', '今天的问题解决了。今天的做法没留下来。'],
  ['存入档案', '有了可追查的记录，但发布流程不会自动读取它。'],
  ['接入回测', '下一版发布时，旧样本会先跑一遍。']
]
let phase = 0,
  attempted = false
function lifeWheel() {
  const c = state.life,
    k = [2, 3, 5][c],
    start = -Math.PI / 2,
    phaseAngle = (i) => start + (i * 2 * Math.PI) / 5
  const x = 320,
    y = 206,
    r = 157
  let strokes = '',
    btns = ''
  for (let i = 0; i < 5; i++) {
    let a = phaseAngle(i),
      b = phaseAngle(i + 1),
      [dx, dy] = polar(x, y, r, a),
      q = polar(x, y, r, b)
    strokes += orbital(x, y, r, a, b, 18, i < k - 1 || k === 5 ? ink : '#adbaaf', 2.25)
    if (i < k - 1 || k === 5)
      strokes += beam(
        'M' + dx + ' ' + dy + ' A' + r + ' ' + r + ' 0 0 1 ' + q.join(' '),
        'life' + i,
        red,
        2.8,
        1
      )
    strokes += connector(dx, dy, x, y, '#56767250', 0.7, '1 4')
    btns += artButton(
      (100 * dx) / 640,
      (100 * dy) / 420,
      steps[i][0],
      'phase:' + i,
      i === phase,
      i >= k ? 'muted' : ''
    )
  }
  let bg = orb(x, y, 106, gray, 7) + dot(x, y, 95, paper)
  const s = steps[phase]
  return `${label('企业生命环', '点按五个环节，查看职责')}
 <div class="artbox life-box">
 ${graph('640 420', '感知、行动、记忆、学习与演化', strokes + bg + text(x, y - 29, pad(phase + 1) + ' / 05', 'mono verm') + text(x, y + 8, s[1], 'serif-text') + text(x, y + 37, phase < k ? '已接入' : '这一步未接入', phase < k ? '' : 'faint'))}
 ${btns}</div>
 <p class="wheel-explain"><b>${s[0]}</b>${s[2]}</p>
 <div class="retrial">
 <div class="sample"><small>下一笔订单</small><b>00038</b></div>
 ${ico('MoveRight', 24)}
 <div class="sample"><small>${attempted ? (c === 2 ? '已拦截并修正' : '导出结果') : '新版本导出'}</small><b class="${attempted && c < 2 ? 'bad' : ''}">${!attempted ? '···' : c === 2 ? '00038' : '38'}</b></div>
 ${action(attempted ? '再测一次' : '运行下一单', 'rerun', 'Play')}</div>
 <p class="micro test-result" role="status">${attempted ? (c === 2 ? '旧样本 00127 先触发失败。修复后再测，00038 完整保留。' : c === 1 ? '有存档，但它没有进入发布测试。相同的错误再次到达客户。' : '没有样本可用来拦截这次格式变化。客户需要再找一次客服。') : '模拟更新导出组件，它会再次把长得像数字的文本转成数值。'}</p>`
}
function lifePanel() {
  return `<div class="intro">${lead(2)}
 <p>上次丢的是 <b class="code">00127</b> 开头的零。这周，系统换了导出组件。现在轮到另一位客户，他的订单号是 <b class="code">00038</b>。</p>
 ${choices(trials, state.life, 'life')}
 <small>${state.decisions[1] ? '上一章的选择是「' + paths[state.net][0] + '」。这里可以试另一条路。' : '先选一条处理路径，再运行下一单。'}</small></div>
 <figure id="lifefigure">${lifeWheel()}</figure>`
}
function changePhase(n) {
  phase = +n
  replace('#lifefigure', lifeWheel())
  chime(phase + 1)
}
on('phase', changePhase)
on('life', (n) => {
  state.life = +n
  phase = [1, 2, 4][n]
  attempted = false
  decision(2, trials[n][0] + '。' + trials[n][1])
  replace('#play', lifePanel())
  chime(phase)
})
on('rerun', () => {
  attempted = true
  phase = [1, 2, 4][state.life]
  replace('#lifefigure', lifeWheel())
  decision(
    2,
    trials[state.life][0] +
      '。新版本导出订单号 00038，' +
      (state.life === 2 ? '旧样本拦截了错误，复测通过。' : '结果变成 38。')
  )
  chime(state.life === 2 ? 7 : 0)
  const el = $('.sample:nth-of-type(2) b')
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
    el.animate(
      [
        { opacity: 0.05, transform: 'translateY(5px)' },
        { opacity: 1, transform: 'none' }
      ],
      { duration: 460 }
    )
})
function mercor() {
  const curve = line()
    .x((d) => d[0])
    .y((d) => d[1])
    .curve(curveMonotoneX)
  return graph(
    '650 246',
    '课件对 Mercor 同一专家网络长出不同业务的示意',
    connector(35, 200, 625, 200) +
      connector(35, 12, 35, 200) +
      [0, 1, 2]
        .map((j) => {
          const data = Array.from({ length: 56 }, (_, i) => [
            45 + j * 172 + i * 4.1,
            193 - j * 55 - (63 + 4 * j) / (1 + Math.exp(-(i - 26) / 5))
          ])
          return `<path d="${curve(data)}" fill="none" stroke="${[ink, '#416e67', red][j]}" stroke-width="2.3"/>${dot(...data[26], 5, [ink, '#416e67', red][j])}${text(141 + 173 * j, 117 - j * 55 + 7, ['数据标注', 'AI 招聘', '专家即服务'][j], 'serif-text')}`
        })
        .join('') +
      text(624, 226, '时间 →', 'tiny', 'end')
  )
}
export function two() {
  attempted = !!state.decisions[2]?.includes('00038')
  phase = [1, 2, 4][state.life]
  return stage(
    2,
    lifePanel(),
    section(
      '02 / 01　·　生命环',
      '什么时候，<br>企业才算学会？',
      [18, 19, 20, 21, 22],
      `
 <p>把工单封存在库里，过去有了记录。把它放在下一次发布之前，未来才有机会改变。课件用「企业生命环」描述这种差别。机器重在重复，网络重在连接，生命的比喻多问了一层，系统会不会根据经验调整自己？</p>
 <p>感知与行动让系统办成事。记忆保留当时的条件。学习把一次改判变成可以接受反例的假设。演化则把验证过的改进写回默认流程，让另一个人也能受益。</p>
 ${info('第 21 页借用了 David Silver 与 Richard Sutton 对经验学习的讨论。本例更新的是流程和测试库，没有声称模型会因一次对话自动更新权重。')}
 <a class="open-replay" href="#replay"><span>${ico('FlipHorizontal2', 19)} 平行实验</span><b>同一批订单，跑两遍。</b><small>这一单少花的时间，能抵回建用例的成本吗？</small>${ico('ArrowUpRight', 23)}</a>`
    ) +
      section(
        '02 / 02　·　专家网络',
        '同一张网，<br>能长出几种业务？',
        [23, 24, 25],
        `
 <p>假设你已经找到了能识别专业错误的专家。第一次，请他们判断一份输出是否合格。下一次，识别专家的标准可以帮助匹配人才。再下一次，持续评估专业工作的能力本身也可以被提供给客户。</p>
 ${mercor()}${caption('Mercor', '课件对业务复用的解释性示意。曲线不表示真实营收和时间。')}
 <p>Mercor 在 2025 年 10 月的<a class="external" href="https://www.mercor.com/blog/series-c/" target="_blank" rel="noreferrer noopener">融资公告 ↗</a>中描述了专家网络与 AI 实验室的合作。课件用嵌套的 S 曲线解读复用机会。要验证这种解释，需要追踪一个领域积累的评价标准，在另一个项目里究竟节省了多少筛选和复核。</p>`
      ) +
      section(
        '02 / 03　·　五条命题',
        '用五个问题<br>重新看公司',
        [29, 30],
        folds([
          [
            '人才 · 谁碰得到真实反馈？',
            '同样的履历，放在能看到客户结果、能推动规则更新的位置，和只能单向接单的位置，贡献可能不同。'
          ],
          [
            '流程 · 做错之后哪里会改变？',
            '核对一次失败有没有改变下一轮输入、测试或授权。只有复盘会议，没有流程变化，错误仍会回来。'
          ],
          [
            '位置 · 哪些关键连接能够延续？',
            '能持续触达需求方、交付结果和验收人的位置，比一次性拿到各自的名单更有意义。'
          ],
          [
            '智能体 · 能否主动发起下一次核验？',
            '智能体可以监测信号、调用工具、请求判断，再把验收结果接回流程。运行的边界仍由人来确定。'
          ],
          [
            '竞争 · 协作质量怎样被检验？',
            '比较两支团队从发现同一错误到下一版不再犯错所需的时间、总成本和覆盖范围。连接多并不自动带来好结果。'
          ]
        ])
      ) +
      section(
        '02 / 04　·　早期下注',
        '产品尚未出现，<br>还能问什么？',
        [26, 27, 28],
        `
 <p>课件并列 Discovery Loop、Pragmatik Labs 与 Recursive，分别引出科研验证、跨数字与物理场景的智能体、递归自我改进。早期叙事可以激发假设。要检验假设，先拿到一次完整的实验记录。</p>
 ${items([
   ['输入', '这次调用了哪些专家判断、算力与工具？'],
   ['反馈', '哪条外部证据能指出结果好坏？'],
   ['继承', '下一次实验从这次带走了什么？能否与独立重做作比较？']
 ])}
 ${caption('读图边界', '这三页是课堂引用的案例与提问。人物动态与估值标题未作为已核验的市场事实。')}`
      )
  )
}
