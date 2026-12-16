import { $, $$, ico, pad, esc, chapters } from './ui.js'
import {
  state,
  save,
  decision,
  chime,
  refs,
  on,
  action,
  link,
  switcher,
  replace,
  moveTo,
  persistent
} from './core.js'
import {
  section,
  folds,
  lead,
  stage,
  label,
  result,
  caption,
  graph,
  dot,
  connector,
  artButton,
  polar
} from './book.js'
import { criteria, counts, kits, fields, examples, phases, evidence, quizzes, quizSummary } from './practice.js'
let phase = 0
let ask = Math.max(
  0,
  quizzes.findIndex((_, n) => state.quiz[n] == null)
)
let recent = -1
export function draft(k = state.kit) {
  return state.drafts?.[k] || {}
}
export function full(k = state.kit) {
  const d = draft(k)
  return { ...Object.fromEntries(fields.map(([key], i) => [key, examples[k][i]])), ...d }
}
export const marked = (k = state.kit) => draft(k).checked || []
const track = () =>
  (state.decisions[8] =
    kits[state.kit] +
    ' · 已确认 ' +
    marked().length +
    ' / 8 项。' +
    (marked().length === 8
      ? '下一步在隔离环境中核对证据。'
      : '尚需核对' +
        criteria
          .filter((c, i) => !marked().includes(i))
          .map((c) => c[0])
          .join('、') +
        '。'))
const remember = () => decision(8, track())
function put(k, v) {
  state.drafts ??= {}
  state.drafts[state.kit] ??= {}
  state.drafts[state.kit][k] = v
}
const petalCoords = (i, r = 242) => polar(307, 285, r, (i * Math.PI) / 4 - Math.PI / 2)
const polarForm = (r, a) =>
  polar(0, 0, r, a - Math.PI * 0.5)
    .map((c) => c.toFixed(1))
    .join(' ')
// Eight families of intertwined cubic curves. Each family is keyed to a condition, not a score.
function lobe(j, flag) {
  const u = j / 31,
    f = flag ? 1.06 : 1
  const start = polarForm(46, -0.52 + 0.78 * u)
  const tip = polarForm((216 - 42 * u + 7 * Math.sin(2 * Math.PI * u)) * f, 0.21 - 0.47 * u)
  const a = polarForm(142 + u * 82, -1.09 + 0.89 * u)
  const b = polarForm((264 - 101 * u) * f, 0.26 - 0.69 * u)
  const c = polarForm((259 - 30 * u) * f, 0.7 - 0.37 * u)
  const d = polarForm(108 + 121 * u, -0.44 + 1.44 * u)
  return `<path d="M${start} C${a} ${b} ${tip} C${c} ${d} ${start}Z" stroke-width="${j % 9 === 0 ? 1.68 : j % 4 === 2 ? 1.06 : 0.69}" opacity="${(0.31 + 0.14 * Math.cos(7.5 * u) + (flag ? 0.09 : 0)).toFixed(2)}"/>`
}
const weave = [false, true].map((b) => Array.from({ length: 32 }, (_, i) => lobe(i, b)).join(''))
function petals(checked) {
  let mesh = '',
    halo = '',
    pips = ''
  for (let j = 0; j < 144; j++) {
    const a = (j * Math.PI) / 72,
      t = j % 3 === 0
    halo += connector(
      ...polar(307, 285, 223, a),
      ...polar(307, 285, t ? 231 : 226, a),
      '#5d817b',
      t ? 1.2 : 0.7
    )
  }
  for (let i = 0; i < 8; i++) {
    const live = checked.includes(i),
      color = live ? '#c74a28' : '#204b4d'
    const p = petalCoords(i),
      q = petalCoords(i, 209)
    mesh += `<g transform="translate(307 285) rotate(${i * 45})" fill="none" stroke="${color}"><g data-petal="${i}" class="petal ${live ? 'inked' : ''}">${weave[+live]}
  <path d="M-36 -48 Q-92 -152 0 -220 Q95 -156 32 -42Z" fill="transparent" stroke="none"/></g></g>`
    pips +=
      connector(...q, ...p, color, 1) +
      dot(...p, live ? 9 : 4.2, color) +
      dot(...petalCoords(i, 80), 6, color, 'stroke="#f8f6ef" stroke-width="2"')
  }
  const g = `<g fill="none" stroke="#40615e" opacity=".74"><circle cx="307" cy="285" r="241" stroke-dasharray="1 5"/><circle cx="307" cy="285" r="187" opacity=".26"/><circle cx="307" cy="285" r="147" stroke-dasharray="1 3"/></g>
 <g opacity=".62">${halo}</g>${mesh}<circle cx="307" cy="285" r="80" stroke="#4b6e68" fill="none" stroke-width=".8"/>${pips}
 ${dot(307, 285, 69, '#f8f6ef', 'stroke="#eeeae0" stroke-width="2"')}
 <circle cx="307" cy="285" r="64" stroke="#b74a32" fill="none" stroke-width="1"/>
 <text x="307" y="293" class="flower-count" text-anchor="middle">${checked.length} <tspan>/ 8</tspan></text><text x="307" y="319" text-anchor="middle" class="flower-name">已确认</text>`
  return g
}
export function flower(checked = marked(), decorate = false) {
  const alt =
    '八项判别，已确认 ' +
    checked.length +
    ' 项' +
    (checked.length ? '，包括' + checked.map((i) => criteria[i][0]).join('、') : '')
  let out = graph('614 570', alt, petals(checked), 'blossom')
  if (decorate) return out
  return `<div class="artbox flower">${out}${criteria
    .map(([k, t, h], i) => {
      const [x, y] = petalCoords(i)
      return artButton(x / 6.14, y / 5.7, k, 'petal:' + i, checked.includes(i), 'flower-button').replace(
        '<button ',
        `<button title="${t} · ${h}" aria-label="${t}，${h}" `
      )
    })
    .join('')}</div>`
}
function tip() {
  const i =
    recent >= 0
      ? recent
      : Math.max(
          0,
          criteria.findIndex((_, j) => !marked().includes(j))
        )
  return `<div class="flower-tip" aria-live="polite"><b>${criteria[i][1]}</b><span>${criteria[i][2]}</span></div>`
}
const flowerView = () => flower() + tip()
const switchKits = () => switcher(kits, state.kit, 'kit', '选择试点')
function fieldPanel() {
  return `<div class="intro">${lead(8)}
 <p>选一件下周还会发生的事。点亮你已经能做到的条件，再给最不确定的一项设计一次试验。</p>
 <div class="kit-picker">${switchKits()}</div>
 <div class="flexwrap field-links">${action('编写试点', 'scroll:draft', 'PenLine')}${link('逐项检查', 'scroll:checklist', 'ArrowDown')}</div>
 <small>三份可改写的示例，一份空白页。每份单独保存。</small></div>
 <figure class="field-figure">${label('最小自主智能体单元', '八项判别　/　点选花瓣确认')}<div id="flower">${flowerView()}</div></figure>`
}
function chooseKit(v) {
  state.kit = +v
  recent = -1
  remember()
  $$('.kit-picker').forEach((b) => replace(b, switchKits()))
  replace('#flower', flowerView())
  replace('#trial', trial())
  replace('#eightparts', checklist())
  replace('#ninety', ninety())
  chime(3 + Number(v))
}
on('kit', chooseKit)
function trial() {
  const d = full()
  return `<div class="trial">
 ${fields.map(([key, title, hint], i) => `<label class="field"><span>${title}</span>${i < 2 ? `<input data-draft="${key}" maxlength="90" type="text" placeholder="${esc(hint)}" value="${esc(d[key])}">` : `<textarea data-draft="${key}" maxlength="700" rows="3" placeholder="${esc(hint)}">${esc(d[key])}</textarea>`}</label>`).join('')}
 </div><div class="flexwrap draft-foot"><span class="savehint">${persistent ? '已保存到本机浏览器' : '仅本次会话有效，请导出留存'}</span>${link('检查八项条件', 'scroll:checklist', 'ArrowDown')}</div>`
}
function checklist() {
  const a = marked(),
    j = criteria.findIndex((_, i) => !a.includes(i))
  return `<div class="check-head"><b>${kits[state.kit]}</b><span>已确认　${a.length} / 8</span></div>
 <div class="checklist">${criteria.map(([k, t, h], i) => `<button data-do="check:${i}" aria-pressed="${a.includes(i)}"><i>${a.includes(i) ? ico('Check', 16) : pad(i + 1)}</i><span><b>${t}</b><small>${h}</small></span></button>`).join('')}</div>
 ${j < 0 ? result('已逐项确认', '带着证据请相应负责人复核。勾选只是一份自查记录，上线和扩大范围都需要再次授权。', 'good') : result('先看「' + criteria[j][0] + '」', criteria[j][2] + ' 还没有把握时，先缩小试点范围。')}
 <div class="flexwrap">${link('回到图上', 'scroll:play', 'ArrowUp')}${link('填写试跑记录', 'scroll:timeline', 'ArrowDown')}</div>`
}
function check(id) {
  const i = +id,
    a = marked()
  put('checked', a.includes(i) ? a.filter((x) => x !== i) : [...a, i].sort((x, y) => x - y))
  recent = i
  remember()
  replace('#flower', flowerView())
  replace('#eightparts', checklist())
  chime(marked().includes(i) ? i : 0)
}
on('petal', check)
on('check', check)
document.addEventListener('click', (e) => {
  const v = e.target.closest('#flower [data-petal]')
  if (v) check(v.dataset.petal)
})
function feedback() {
  const [a, b] = evidence(draft())
  return result(a, b, a === '核对复用' ? 'good' : '')
}
function ninety() {
  const [, name, desc, caption, ph] = phases[phase],
    f = draft(),
    k = 'log' + phase
  return `<div class="trial-timeline">
 ${switcher(
   phases.map((x) => x[0]),
   phase,
   'period',
   '试点阶段'
 )}
 <div class="check-head"><b>${name}</b><span>${kits[state.kit]}</span></div><p>${desc}</p>
 ${
   phase === 1
     ? `<div class="trial-counts">${counts.map(([key, title]) => `<label class="field"><span>${title}</span><input data-draft="${key}" type="text" inputmode="numeric" maxlength="8" placeholder="—" value="${esc(f[key])}"></label>`).join('')}</div>
 <div id="trial-stats">${feedback()}</div>
 <p class="micro">大修率按大修单数除以试跑单数计算，课件的参考目标是低于 25%。这里假设候选资产都已判定入库或废弃，两者之和为留存比例的分母。两种比例都不能直接当作资产耗散系数 μ。</p>`
     : ''
 }
 ${
   phase === 2
     ? `<div class="trial-paths">${folds(
         [
           [
             '有持续的派生证据',
             '课件把 γ ≥ 1 且耗散受控列为加码候选。先检验实际净增长、责任边界和最坏损失。放大以后，继续保留随时叫停的能力。'
           ],
           [
             '能复用，派生仍然有限',
             '0 < γ < 1 时，可以查接口、反馈延迟和人的改判成本。稳定的小回路也可能有经营价值。'
           ],
           [
             '经验没有改变后续行动',
             '只见产量上涨，旧规则没有被调用，反复依赖人工重写。缩小范围或暂停，先核对回流是否真实发生。'
           ]
         ],
         -1
       )}</div>`
     : ''
 }
 <label class="field"><span>${caption}</span><textarea data-draft="${k}" rows="3" maxlength="700" placeholder="${ph}">${esc(f[k])}</textarea></label>
 <div class="flexwrap draft-foot"><span class="savehint">${persistent ? '已保存到本机浏览器' : '本次会话有效，请导出留存'}</span>${phase < 2 ? link('下一阶段', 'period:' + (phase + 1), 'ArrowRight') : link('导出试点与手记', 'export', 'Download')}</div>
 </div>`
}
on('period', (n) => {
  phase = +n
  replace('#ninety', ninety())
  chime(+n + 2)
  if ($('#ninety').getBoundingClientRect().top < 70) moveTo('ninety', true)
})
document.addEventListener('input', (e) => {
  const t = e.target,
    k = t.dataset.draft
  if (k) {
    put(k, t.value)
    remember()
    if (counts.some(([name]) => name === k)) replace('#trial-stats', feedback())
    $$('.savehint').forEach(
      (n) => (n.textContent = persistent ? '已保存到本机浏览器' : '本次会话有效，请导出留存')
    )
  }
})
function quizPanel() {
  const [question, list, key, why, ps] = quizzes[ask],
    given = state.quiz[ask]
  const answered = given != null
  return `<div class="question-nav" role="group" aria-label="选择题目">${quizzes.map((q, j) => `<button data-do="ask:${j}" title="${chapters[j][0]}" aria-label="${pad(j + 1)} 题，${chapters[j][0]}" class="${state.quiz[j] == null ? '' : state.quiz[j] === q[2] ? 'correct' : 'incorrect'}" aria-pressed="${ask === j}">${pad(j + 1)}</button>`).join('')}</div>
 <div class="question-body"><span class="cap">${chapters[ask][0]}　/　${pad(ask + 1)}</span><h3>${question}</h3>
 <div class="choices">${list.map((s, i) => `<button data-do="answer:${i}" aria-pressed="${i === given}"><span class="radio"></span><span><b>${s}</b></span>${i === given ? ico(i === key ? 'Check' : 'X', 17) : ''}</button>`).join('')}</div>
 ${answered ? result(given === key ? '答对了' : '再想一步', why + ' ' + refs(...ps), key === given ? 'good' : '') : ''}
 </div><div class="flexwrap draft-foot"><span class="micro" role="status">${quizSummary(state.quiz)}</span>
 ${ask < 7 ? link('下一题', 'ask:' + (ask + 1), 'ArrowRight') : Object.keys(state.quiz).length < 8 ? link('回到未答题', 'ask:' + quizzes.findIndex((_, i) => state.quiz[i] == null), 'ArrowRight') : link('查看手记', 'notes', 'NotebookPen')}</div>`
}
on('ask', (i) => {
  ask = +i
  replace('#quiz', quizPanel())
  if ($('#quiz').getBoundingClientRect().top < 65) moveTo('quiz', true)
})
on('answer', (i) => {
  state.quiz[ask] = +i
  save()
  replace('#quiz', quizPanel())
  chime(+i === quizzes[ask][2] ? 6 : 0)
})
export function eight() {
  return stage(
    8,
    fieldPanel(),
    section(
      '08 / 01　·　试点草案',
      '一页纸，<br>一件反复发生的事',
      [50, 53, 55, 56],
      `
 <p>明天，如果有另一张工单进来，哪一条规则会先醒来？试着把过去要靠人记住的那个瞬间，写成能触发、能验收、能停下的动作。</p>
 <div class="kit-picker">${switchKits()}</div>
 <p class="micro">前三份为本书拟写的示例，限额为演练假设。内容保留在当前浏览器，导出时请注意保护业务信息。</p>
 <div id="trial">${trial()}</div>`,
      '',
      'draft'
    ) +
      section(
        '08 / 02　·　成立条件',
        '这件事，<br>能独立运行吗？',
        [54, 55, 56],
        `
 <p>用证据逐项自查。第 55 页提出，缺一项就先缩小范围。这里的每一项都可以单独撤回。</p>
 <div id="eightparts">${checklist()}</div>`,
        '',
        'checklist'
      ) +
      section(
        '08 / 03　·　九十天',
        '把检验放到<br>真实时间里',
        [101, 105, 107, 108],
        `
 <p>每个阶段都只记录已经观察到的事情。没有实测数据时，先留下要取得的证据和日期。</p>
 <div id="ninety">${ninety()}</div>`,
        '',
        'timeline'
      ) +
      section(
        '08 / 04　·　共创工作坊',
        '谁跟着问题，<br>走到现场？',
        [41, 121],
        `
 <p>课件最后一张工作图给出另一种节奏。前沿部署工程师（FDE）和业务负责人一起进入现场，直到第一轮反馈真的回来了。以下六步可以和前面的九十天试点对读。</p>
 ${folds([
   [
     '诊断现状，约定目标',
     '先跟一单业务走完全程。记录最慢、最难判断、最容易丢失反馈的地方，选定要验证的业务结果。'
   ],
   ['定义最小自主单元', '把目标写成一个窄任务，确认交付物、核算、资产和停止条件。'],
   ['检验 MVL 与 Harness', '手工验证价值，再检查工具、上下文、记忆、权限和评测环境是否支持这条流程。'],
   ['验证内部系统连接', '对照数据来源、字段含义和接口责任。列出只读、必须转人、绝不写回的操作。'],
   ['在真实节奏中并行测量', '让试验流程在旁路生成建议，原审批流照常运作。留下两者的差异和人工改判依据。'],
   ['纠正目标漂移，再决定扩大范围', '若处理变快却增加了客户返工，回到最初目标。只复制已经有证据支持的部分。']
 ])}
 ${caption('课件安排', '第 1 周用 2 天推演讨论、3 天共创设计。第 2 周用 2 天开发与校验原型。第 2 至 6 月由三类 FDE 角色持续支持，每月现场 3 天，其余时间远程协作。')}`
      ) +
      section(
        '08 / 05　·　离线自测',
        '八个判断，<br>再走一圈',
        [122],
        `
 <p>这组题为本书另编，可以反复选择。每次作答后，沿着页码回到原稿核对理由。</p>
 <div id="quiz">${quizPanel()}</div>`,
        '',
        'review'
      ) +
      `<div class="wide-quote ending"><span class="qin">∞</span><p>今天留下的哪一个结果，<br>会成为明天的条件？</p>${refs(12, 120, 123)}</div>`
  )
}
