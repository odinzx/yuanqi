import { ico, fmt } from './ui.js'
import { state, save, decision, chime, info, on, link, choices, replace, range } from './core.js'
import { section, items, folds, lead, stage, result, caption } from './book.js'
const rules = [
  ['全转为数字', '所有数字串都按数值导出。'],
  ['全保留为文本', '所有字段都保持输入时的样子。'],
  ['按字段分流', '编号保留原文，数量按数字，未知字段转人工。']
]
const evals = [
  [
    '编号被改写',
    '订单号 00127 和 127 可能是两个不同的标识。去掉前导零后，原来的关系无法恢复。未知字段也被擅自解释了。'
  ],
  [
    '看起来都对',
    '数量 007 被保留为文字，无法通过这套系统的数值校验。尚未定义的字段仍被自动处理，超出了本次授权。'
  ],
  [
    '通过，保留例外',
    '订单号逐字保留，数量可以求和。「渠道码」先转人工，等业务负责人确认含义后，才新增规则和测试。'
  ]
]
export const samples = [
  ['订单号', '00127', 'string'],
  ['商品数量', '007', 'number'],
  ['渠道码', '0031', 'review']
]
export function runTests(i) {
  return samples.map(([name, src, type]) => {
    let target = i === 0 ? 'number' : i === 1 ? 'string' : i === 2 ? type : null
    const val =
      target === 'review' ? '转人工' : target === 'number' ? Number(src) : target === 'string' ? src : '—'
    return { name, src, type, target, val, pass: type === target }
  })
}
function ledger() {
  const j = state.rule,
    a = runTests(j),
    passed = a.filter((x) => x.pass).length
  return `<div class="proof">
 <div class="proof-head"><span class="code">№ 00127 / B</span><span>导出前验收</span><span class="seal ${j === 2 ? 'good' : ''}">${j < 0 ? '待  判' : j === 2 ? '通  过' : '退  回'}</span></div>
 <div class="test-grid">
 <div class="test-head"><span>字段</span><span>原值</span><span>实际写入</span><span>检查</span></div>
 ${a.map((x) => `<div><span>${x.name}</span><span class="code">${x.src}</span><span><b class="code">${x.val}</b><small>${!x.target ? '待选择' : { number: '数字', string: '文本', review: '暂不写入' }[x.target]}</small></span><span class="${j < 0 ? 'waiting' : x.pass ? 'ok' : 'bad'}">${j < 0 ? '—' : x.pass ? ico('Check', 21) : ico('X', 21)}<i>${j < 0 ? '' : x.pass ? '通过' : '失败'}</i></span></div>`).join('')}
 </div>
 <div class="proof-count"><span>${j < 0 ? '请先给出你的判断' : '验收测试通过'}</span><strong>${j < 0 ? '—' : passed} <i>/ 3</i></strong></div></div>
 ${result(...(evals[j] || ['验收约定', '编号必须完全一致，数量必须能直接求和，未知字段不可擅自写入。你会授权哪一条规则？']), j === 2 ? 'good' : '')}`
}
function thirdPanel() {
  return `<div class="intro">${lead(3)}
 <p>订单号里的零不能少，数量里的零可以省。如果把上一单的经验推广到所有数字串，会发生什么？</p>
 ${choices(rules, state.rule, 'rule')}
 <small>选择一条规则，立刻在三个字段上试运行。</small>
 <a class="shift-link" href="#leaf/shift">两个 007，写法一样吗？　翻纸签 ${ico('ArrowUpRight', 15)}</a></div>
 <figure>${ledger()}</figure>`
}
on('rule', (n) => {
  state.rule = +n
  decision(3, rules[n][0] + '。' + evals[n][1])
  replace('#play', thirdPanel())
  chime(+n === 2 ? 6 : 1)
})
export function costs(values) {
  const [v, t, h, r, w] = values,
    total = t + h + r + w
  return { cost: total, token: v / t, net: v - total, multiple: v / total }
}
const cNames = [
  ['单次验收产出', 1000, 10],
  ['Token 成本', 400, 5],
  ['人工复核', 600, 0],
  ['返工与失败损失', 450, 0],
  ['其他工具成本', 300, 0]
]
function tokenValues() {
  const a = costs(state.token),
    [v, t, h, r, w] = state.token
  let max = Math.max(v, a.cost)
  let parts = [t, h, r, w],
    names = ['Token', '复核', '返工', '工具']
  return `<div class="numbers"><span><small>Token ROI</small><b>${fmt(a.token, 2)}<i>×</i></b></span>
 <span><small>单次总成本</small><b>${fmt(a.cost)} <i>元</i></b></span>
 <span><small>产出扣除成本</small><b class="${a.net < 0 ? 'loss' : 'positive'}">${a.net > 0 ? '+' : ''}${fmt(a.net)} <i>元</i></b></span></div>
 <div class="ruler"><span>产出</span><div><i style="width:${(v * 100) / max}%;background:var(--accent)"></i></div></div>
 <div class="ruler"><span>成本</span><div>${parts.map((p, i) => `<i style="width:${(p * 100) / max}%" title="${names[i]} ${p} 元"></i>`).join('')}</div></div>
 <div class="cost-key">${names.map((x, i) => `<span><i></i>${x} ${parts[i]}</span>`).join('')}</div>
 <p class="micro">每花 1 元 Token 费用，对应 ${fmt(a.token, 2)} 元产出。把其余成本算上，每 1 元总投入对应 ${fmt(a.multiple, 2)} 元产出。${a.net < 0 ? '这个任务尚未覆盖全部成本。' : ''}</p>`
}
function tokenCalc() {
  return `<div class="token-calc"><div id="cost-output" aria-live="polite">${tokenValues()}</div>
 <div class="cost-ranges">${cNames.map(([name, hi, lo], i) => range('cost' + i, name, state.token[i], lo, hi, 5, '', ' 元', '', 0)).join('')}
 <div class="flexwrap">${link('恢复示例', 'resetCost', 'RotateCcw')}</div></div>`
}
for (let i = 0; i < cNames.length; i++)
  on('range:cost' + i, (el) => {
    state.token[i] = Number(el.value)
    replace('#cost-output', tokenValues())
    save()
  })
on('resetCost', () => {
  state.token = [500, 80, 180, 55, 20]
  save()
  replace('#token', tokenCalc())
})
export function three() {
  return stage(
    3,
    thirdPanel(),
    section(
      '03 / 01　·　工作重构',
      '把岗位拆到<br>可以验收的大小',
      [31, 32, 33, 34, 35, 36, 37],
      `
 <p>「导出数据」听上去是一件事。细看至少有三件。先识别字段的含义，再执行格式转换，最后核对用户能否继续对账。重复转换容易交给机器，字段含义发生争议时仍需要业务判断。</p>
 <p>课件引用招聘结构和代码提交量的变化，提出一个问题。初级同事过去在重复任务里学会判断，如果把这些任务全部自动化，新的同事到哪里练习？</p>
 <p>可以让新人先独立审一批边界案例，再对照专家如何改判。工单既是服务记录，也可以成为下一位同事的训练材料。</p>
 ${caption('延伸辨析', '岗位占比、代码量与员工能力是不同指标。图上的相关变化无法单独证明谁会被替代。')}`
    ) +
      section(
        '03 / 02　·　意图与授权',
        '把「做好它」<br>说得更清楚',
        [38, 39, 40, 41],
        `
 <p>传统流程从人点开软件开始。改为由智能体调度工具，入口就变成一段意图。管理者要把目标、约束、完成标准和责任人一起说清楚。</p>
 ${items([
   ['任务定义权', '把含糊的「优化导出」写成可检验的承诺。所有编号原样保留，数量能直接参与计算。'],
   ['行动授权权', '允许读取已脱敏的测试样本并运行导出。禁止修改真实订单，未登记字段必须停下来。'],
   ['结果验收权', '由业务负责人确认标准，测试记录随版本保存。争议和高风险例外交给人裁决。']
 ])}
 <p>课件的 Agent OS 把任务、状态、权限和审计放在一起。驻场工程师（FDE）需要跟着一条真实反馈走完全程，才能找到接口和判断断开的位置。</p>
 ${folds(
   [
     [
       '董事会要重看哪三张表？',
       '客户表记录谁理解意图、偏好和反馈。价格表区分席位、调用和可验收的结果。产品表列出谁能发现并调用哪些能力。',
       37
     ],
     [
       '一个人如何协调多个智能体？',
       '先把任务拆小，让多个候选并行，安排独立检查者寻找反例。人裁决高风险分歧，最后把改判写成以后可用的测试。',
       43
     ],
     [
       '如何判断「组织液化」？',
       '观察团队能否围绕具体项目快速组合，项目结束后能否保留经验、责任与授权记录。课件的倒 T 形与好莱坞模式是组织设想。',
       [39, 44]
     ]
   ],
   -1
 )}`
      ) +
      section(
        '03 / 03　·　单案核算',
        '便宜的是哪一步？',
        [42, 43, 45, 46],
        `
 <p>你正在审核一项智能体服务。先把人工复核费用调高，再看 Token ROI 有没有改变。以下输入均为演示数值，产出按每件已验收结果计价。</p>
 <div id="token">${tokenCalc()}</div>
 ${info('课件第 46 页定义 Token ROI = 业务价值产出 ÷ Token 消耗成本。这里另算复核、工具和失败损失，几项成本互不重复。产出扣除这些成本得到单案差额，未计固定费用。')}
 <p>另一个概念式把自主程度、决策质量、协调效率相乘，再除以人工监督成本。它强调监督代价，但没有规定三个分数的量表。实际经营时，可以先记下面三本账。</p>
 ${items([
   ['成果账', '记录交付周期、验收通过率、返工与例外占比。'],
   ['成本账', '记录每次有效投入的模型、上下文、工具、人工复核以及失败损失。'],
   ['资产账', '记录专家在哪些地方改判，新增了哪些规则和测试，后来真正复用了几次。']
 ])}`
      )
  )
}
