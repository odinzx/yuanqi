import { ico, fmt } from './ui.js'
import {
  presets,
  state,
  decision,
  chime,
  info,
  on,
  action,
  link,
  switcher,
  replace,
  range,
  moveTo,
  notice
} from './core.js'
import { section, items, folds, lead, stage, label, result, caption } from './book.js'
import {
  capital,
  derivative,
  coefficient,
  displayM,
  signed,
  high,
  low,
  fieldDefs,
  singularTime
} from './math.js'
import { plot, stockPath, legend } from './plots.js'
const variants = ['tool', 'normal', 'cycle']
let q = 8,
  advanced = false
const cap = 200
const eq = `<div class="eq" aria-label="d M 除以 d t，等于 λ 乘 ρ 乘 C 的 α 次方乘 H 的 β 次方乘 M 的 γ 次方，减 μ 乘 M"><span class="frac"><span>dM</span><span>dt</span></span> = λρC<sup>α</sup> H<sup>β</sup> <span>M<sup>γ</sup></span> − <span>μM</span></div>`
function control(k) {
  const [symbol, title, min, max, step, hint] = fieldDefs[k]
  return range(
    'var-' + k,
    '<i>' + symbol + '</i> ' + title,
    state.params[k],
    min,
    max,
    step,
    '',
    '',
    title + '，' + hint
  )
}
function warning(p, a) {
  const x = singularTime(p)
  return Number.isFinite(x) && x <= 8
    ? '在 Q' + x.toFixed(2) + ' 附近，方程的解趋向无穷，之后停止绘制。现实中需补入资源上限等约束。'
    : a > cap
      ? '末值超出绘图区，曲线在 M = ' + cap + ' 处截断，读数按公式计算。'
      : ''
}
function explain(p) {
  const d = derivative(p),
    seq = p.gamma
  if (Math.abs(d) < 1e-10) return ['起点平衡', '生成与耗散相等。保持这些参数不变，资产指数维持在起点。']
  if (seq === 0)
    return [
      '无内生派生',
      '新资产的生成不依赖旧资产。' +
        (p.mu ? '外部输入和损耗决定长期存量。' : '输入保持恒定且没有耗散，存量线性增加。')
    ]
  if (seq < 1)
    return [
      '次线性派生',
      p.mu
        ? '已有资产能帮助生成新资产，边际作用递减。当前曲线' +
          (d < 0 ? '下降' : '上升') +
          '，长期趋向正的平衡点。'
        : '耗散为零时，正的生成项不断累积，此处没有有限稳态。'
    ]
  if (seq === 1)
    return [
      '比例增长',
      '生成与耗散都和资产成正比。相对净增长率恒为 ' + signed(coefficient(p) - p.mu) + ' / 季。'
    ]
  if (d < 0) return ['门槛之下', 'γ 已大于 1，但起点的生成仍赶不上耗散。存量越低，生成相对越慢，曲线持续下滑。']
  return ['门槛之上', '生成暂时跑在耗散前。随存量增加，派生作用继续增强。这里只看八季内的走势。']
}
function stockHeadline() {
  const p = state.params,
    m = capital(p, q),
    ref = capital(state.base, q)
  return `<div class="stock-reads">
 <div><small>Q${q} · 当前资产 M</small><b>${displayM(m)}</b></div>
 <div><small>同期对照</small><b>${displayM(ref)}</b></div>
 <div><small>起点净变化率 dM/dt</small><b>${signed(derivative(p))}</b></div></div>`
}
const equality = (a, b) => Object.keys(fieldDefs).every((k) => Math.abs(a[k] - b[k]) < 1e-7)
function stockChart() {
  const p = state.params,
    b = state.base,
    trace = stockPath(p),
    base = stockPath(b)
  const warn =
    warning(p, capital(p, 8)) || (warning(b, capital(b, 8)) ? '对照组 · ' + warning(b, capital(b, 8)) : '')
  return `${label('资产存量指数 M', '教学参数 · 季度 Q0—Q8')}
 ${stockHeadline()}
 ${plot({ traces: [trace, base], selection: q, maxCap: cap, id: 'stock', caption: '八季度模拟。当前及对照方案的第 ' + q + ' 季资产指数为 ' + displayM(capital(p, q)) + ' 与 ' + displayM(capital(b, q)) })}
 <div class="chart-key">${legend('当前方案', '对照方案')}<span>点按曲线或季度查看读数</span></div>
 ${warn ? '<p class="limit">' + warn + '</p>' : ''}
 ${result(...explain(state.params))}
 <div class="chart-tools">${link('设当前为对照', 'pin', 'Copy')}${link('恢复初始', 'stockreset', 'RotateCcw')}</div>`
}
const pinDesc = (p, b) =>
  Object.keys(fieldDefs)
    .filter((k) => Math.abs(p[k] - b[k]) > 1e-6)
    .map((k) => fieldDefs[k][0] + '  ' + b[k].toFixed(2) + ' → ' + p[k].toFixed(2))
    .join('　')
function stockPanel() {
  const p = state.params
  return `<div class="intro">${lead(6)}
 <p>把通过验收的规则和用例记作 <i>M</i>。试着改变派生能力和耗散速度，比较八个季度后的存量。还可以<a class="receipt-inline" href="#leaf/tone">拨动一条直线</a>。</p>
 <div id="regimes">${switcher(
   ['仅执行', '次线性', '强递归'],
   variants.findIndex((k) => equality(p, presets[k])),
   'regime',
   '演示预设'
 )}</div>
 <div class="stock-knobs">${control('gamma')}${control('mu')}</div>
 <button class="alink" aria-expanded="${advanced}" aria-controls="adv" data-do="adv">${ico('SlidersHorizontal', 16)}${advanced ? '收起其他参数' : '调整其余七项参数'}${ico(advanced ? 'ChevronUp' : 'ChevronDown', 15)}</button>
 <div class="advanced" id="adv" ${advanced ? '' : 'hidden'}>${Object.keys(fieldDefs).slice(2).map(control).join('')}</div>
 </div>
 <figure class="stock-figure"><div id="stock-chart">${stockChart()}</div><div id="changes">${changes()}</div></figure>`
}
function changes() {
  const a = pinDesc(state.params, state.base)
  return (
    '<p class="micro">' + (a ? '对照 → 当前　' + a : '两组参数相同，曲线重合。改变一项参数再比较。') + '</p>'
  )
}
function liveData() {
  const p = state.params,
    b = state.base
  return `<div class="model-table">
 <table><thead><tr><th>季度</th><th>当前 M</th><th>对照 M</th><th>当前净变化率</th></tr></thead>
 <tbody>${Array.from({ length: 9 }, (_, i) => {
   const m = capital(p, i),
     d = derivative(p, m)
   return `<tr><td>Q${i}</td><td>${displayM(m)}</td><td>${displayM(capital(b, i))}</td><td>${Number.isFinite(d) ? (Math.abs(d) > 1e5 ? d.toExponential(2) : signed(d, 3)) : '—'}</td></tr>`
 }).join('')}</tbody></table></div>`
}
const notation = (p) =>
  Object.entries(fieldDefs)
    .map(([id, [sym]]) => sym + '=' + p[id].toFixed(2))
    .join('，')
function liveFormula() {
  const p = state.params
  return `<p class="inline-calc">A = ${fmt(coefficient(p), 3)}　　 M₀ = ${p.m.toFixed(2)}<br>起点净变化率 = ${fmt(coefficient(p) * p.m ** p.gamma, 3)} − ${fmt(p.mu * p.m, 3)} = <b>${signed(derivative(p), 3)}</b></p><p class="micro">${notation(p)}</p>`
}
function redraw(all = false) {
  const p = state.params
  if (all) replace('#play', stockPanel())
  else {
    replace('#stock-chart', stockChart())
    replace('#changes', changes())
    replace(
      '#regimes',
      switcher(
        ['仅执行', '次线性', '强递归'],
        variants.findIndex((k) => equality(p, presets[k])),
        'regime',
        '演示预设'
      )
    )
  }
  replace('#data-q', liveData())
  replace('#live-formula', liveFormula())
  decision(
    6,
    '八季度后 M 为 ' +
      displayM(capital(p, 8)) +
      '，对照为 ' +
      displayM(capital(state.base, 8)) +
      '。' +
      explain(p)[1]
  )
}
function at(n) {
  q = +n
  replace('#stock-chart', stockChart())
}
on('stockAt', at)
document.addEventListener('inspect-plot', (e) => {
  if (e.detail.kind === 'stock') at(e.detail.ix)
})
for (const k in fieldDefs) {
  on('range:var-' + k, (el) => {
    state.params[k] = +el.value
    redraw()
  })
}
on('regime', (i) => {
  state.params = { ...presets[variants[i]] }
  q = 8
  redraw(true)
  chime(2 + Number(i))
})
on('adv', () => {
  advanced = !advanced
  replace('#play', stockPanel())
  if (advanced && innerWidth < 801) moveTo('adv')
})
on('pin', () => {
  state.base = { ...state.params }
  redraw()
  notice('已固定对照 · 改变参数看差异')
  chime(5)
})
on('stockreset', () => {
  state.params = { ...presets.cycle }
  state.base = { ...presets.normal }
  q = 8
  redraw(true)
  chime(1)
})
on('counter', () => {
  state.params = { ...high }
  state.base = { ...low }
  advanced = false
  q = 8
  redraw(true)
  moveTo('app')
  chime(4)
})
export function six() {
  q = 8
  advanced = false
  return stage(
    6,
    stockPanel(),
    section(
      '06 / 01　·　存量与派生',
      '同样做完一单，<br>明天还剩什么？',
      [89, 90, 97, 98, 99, 100],
      `
 <p>一份查完错的表格是交付物。经验证的字段字典和回归测试能在下一单里工作。让旧测试帮助生成新反例，再让反例通过人的验收，旧资产才参与了新资产的生成。</p>
 <p>课件在投研业务中作了同样区分。行业扫描、上会材料、知识库问答服务于当次任务。能复用的尽调流程、分析方法和决策规则才进入递归资本池。每一次复用都要检查日期、适用范围和失效条件。</p>
 ${items([
   ['时间盲区', '两次报表之间，可能已经发生关键的成功验证或失败。'],
   ['规模盲区', '多做十份报告，只说明吞吐量变了。需要看其中几次改进让今后的劳动变少。'],
   ['记录盲区', '财务报表未必单列可迁移的流程与测试。这里的资产是经营分析概念，不能直接等同于会计确认的资产。']
 ])}`
    ) +
      section(
        '06 / 02　·　方程',
        '生成与耗散<br>同时发生',
        [91, 101, 102],
        `
 <p>把已经能够复用、还能参与产生新资产的存量记作 M。右边第一项表示生成，第二项表示失效。看差额，就知道此刻是在积累还是消耗。</p>
 <div class="math-strip">${eq}</div>
 <div id="live-formula">${liveFormula()}</div>
 ${folds(
   [
     [
       'λ、ρ · 效率与关系密度',
       '同样的资源，有多少能变成有效样本？样本能否经过真正懂业务的人验收？这里把前者写成生成效率 λ，后者所依赖的连接用 ρ 表示。'
     ],
     [
       'C、α、H、β · 资源与本体',
       'C 是资源，H 是模型或系统自身能力。α 和 β 是对应生成项的弹性。其他量不变时，C 翻倍令生成项乘以 2 的 α 次方。β 的效果同样依赖 H，不能脱离基数解读。'
     ],
     [
       'γ · 旧资产对生成的作用',
       'γ 等于 0 时，生成与已有存量无关。0 到 1 之间为次线性，等于 1 时成比例。大于 1 时有超线性可能，但也可能因起点太低而萎缩。'
     ],
     [
       'μ · 耗散速度',
       '基座更新、市场变化和关键人员离开都可能使既有经验过时。这里 μ 是每季度连续损失系数。只有损耗时，一季后剩下的比例为 exp(−μ)。'
     ],
     [
       '计算口径与逐季数据',
       `<p>令 A = λρC<sup>α</sup>H<sup>β</sup>。八季内系数固定，t 以季度计，M 使用示意指数。γ = 1 时，M(t) = M₀ exp[(A − μ)t]。其余情况令 u = M<sup>1−γ</sup>，可得 u′ = (1 − γ)(A − μu)。图中使用这个线性方程的解析解。净变化率列为各时点的 dM/dt。</p>
 <div id="data-q">${liveData()}</div><p class="micro">第 102 页没有给出完整参数，图中三组预设只改变 γ。曲线上限为 200，有限时间发散时不作后续外推。</p>`
     ]
   ],
   -1
 )}`
      ) +
      section(
        '06 / 03　·　反例',
        '25% 是一道<br>固定的门槛吗？',
        [104, 105, 106, 108],
        `
 <p>课件第 105 页把 μ &gt; 0.25 表述为无法保持强递归的硬约束。经营上值得警惕高损耗。但在第 91 页的方程里，μ 与 γ 是独立参数。只要 M 为正，增长方向由 <b>A M<sup>γ−1</sup> − μ</b> 的符号决定。</p>
 <p>把起点都设为 1，γ 都设成 1.10。第一组 A = 0.40，μ = 0.30，起点净增 0.10。第二组 A = 0.10，μ = 0.18，起点反而净减 0.08。即使耗散更高，第一组的生成仍能覆盖损耗。</p>
 <p>还有一个问题。如果它们一开始都画出一条平线，怎样分辨？<a href="#leaf/tone" class="receipt-inline">拨动第八季的红钮</a>。</p>
 ${action('载入这组反例', 'counter', 'ArrowUp')}
 ${info('这是对方程的核验。两组都使用假设参数，没有把 25% 当成任何企业的通用警戒线。极端条件下，超线性方程可在有限时间发散，这反映模型缺少容量上限。')}`,
        '',
        'contrast'
      ) +
      section(
        '06 / 04　·　案例',
        '从两条路径<br>寻找证据',
        [92, 93, 94, 95, 96, 103],
        `
 <p>课件把智谱和 MiniMax 放在一起讨论。一个问题是交付政企项目后，经验能否沉淀为可持续调用的服务。另一个问题是产品迅速传播后，业务能否抵御外部平台与市场的变化。</p>
 ${folds([
   [
     '智谱 · 定制交付的损耗',
     '课件建议跟踪模型服务占比、续约与私有化收入。下一步追问，基座升级时有多少定制工作必须重做，多少规则和接口能被保留？',
     [92, 94, 96]
   ],
   [
     'MiniMax · 扩张与外生变化',
     '课件建议跟踪付费增长、企业客户进展和海外环境。把一次传播高峰与持续留存拆开，才能判断增长能否被重复。',
     [92, 95, 96]
   ],
   [
     '三种经营位置 · 谁拿得到反馈？',
     '工具供应商、直接交付结果的服务方、自营机构，取得第一手反馈的能力和承担的风险都不同。课件标注 YC 39 家样本，未附逐家数据，不能据此给整类企业指定 γ。',
     103
   ],
   [
     '资源投放的次序',
     '先让结果回流，再排除重复审批与整套重写，接着检验能力短板，最后才考虑追加算力。每一步要拿下一轮的真实收益检验。',
     [104, 106, 107]
   ]
 ])}
 ${caption('案例口径', '原页中的日期、股价及倍数属于课堂材料。这里把它们读成待检验的解释，不作实时市场判断。')}`
      )
  )
}
