import { lastQuarter, interventions } from './fork/strings.js'
import { restore, started, labels, issue } from './time/record.js'
import { esc, fmt, pad, chapters, mark } from './ui.js'
import { state, events, annotatedPages } from './core.js'
import { chapterIntro } from './book.js'
import { flower, draft, full, marked } from './field.js'
import { criteria, counts, kits, fields, phases, evidence, quizzes, quizSummary } from './practice.js'
import { pages } from './pages.js'
import { costs } from './judgment.js'
import { capital, displayM, fieldDefs, runEI, signed } from './math.js'
import css from './print.txt'
import { linksText } from './edges.js'
import { printEntries } from './leaf/margins.js'
import { comparison, workloads, policies, reportDiff } from './replay-math.js'
const safe = (s, ph = '待填写') => (String(s || '').trim() ? esc(s) : '<i>' + ph + '</i>')
const span = (t) => '<span class="caps">' + t + '</span>'
const block = (pre, title, body, cls = '') =>
  `<section class="${cls}"><div class="heading">${span(pre)}<h2>${title}</h2></div>${body}</section>`
const pair = (t, s, pre = '') => `<div class="pair"><dt>${t}${pre}</dt><dd>${safe(s)}</dd></div>`
export const storedKits = () => [
  state.kit,
  ...kits.map((_, i) => i).filter((i) => i !== state.kit && Object.keys(draft(i)).length)
]
export const kitState = (i) =>
  i === 3 ? '自拟' : fields.some(([f]) => Object.hasOwn(draft(i), f)) ? '据示例改写' : '教学示例'
const numbers = (v) =>
  Object.entries(fieldDefs)
    .map(([k, [s]]) => s + ' ' + v[k].toFixed(2))
    .join('　')
const stringOfPages = (ps) => ps.map((p) => 'P.' + pad(p)).join(' / ')
function pilot(k) {
  const d = full(k),
    picked = marked(k)
  const filled = counts.some(([key]) => d[key])
  const cb = criteria
    .map(
      ([s, t, h], i) =>
        `<div class="condition ${picked.includes(i) ? 'yes' : ''}"><b>${picked.includes(i) ? '●' : '○'}</b> ${t}</div>`
    )
    .join('')
  const detail = fields
    .map(([key, t], i) => pair(t, d[key], k < 3 && draft(k)[key] == null ? '<small>示例</small>' : ''))
    .join('')
  return block(
    '试点　/　' + kits[k] + '　·　' + kitState(k),
    '试点行动书',
    `<dl>${detail}</dl>
 <div class="conditions"><h3>八项判别　·　${picked.length} / 8</h3><div class="checks">${cb}</div><p class="small">实心标记为自行确认。第 55 页建议缺项时先缩小范围。此记录不代表业务授权。</p></div>
 <div class="phases"><h3>九十天的验证　·　P.107</h3><dl>${phases.map(([time, n], i) => pair(time + '　' + n, d['log' + i]) + (i === 1 && filled ? `<div class="counts"><p>${counts.map(([key, name]) => name + ' ' + esc(d[key] || '—')).join('　')}</p><p>${evidence(d)[1]}</p></div>` : '')).join('')}</dl></div>`,
    'pilot'
  )
}
function chapterRows() {
  let choices = chapters
    .map(([cn, desc, ps], i) => {
      const d = state.decisions[i + 1],
        v = state.notes[i + 1],
        p = state.plan,
        a = state.visited.includes(i + 1)
      return `<div class="entry">
   <div class="row"><b>${pad(i + 1)}　${cn}</b><span>P.${ps}</span></div>
   <div><h3>${chapterIntro[i][4]}</h3>
   ${d ? '<p class="record">' + esc(d) + '</p>' : ''}
   ${v && v.trim() ? '<p class="words">' + esc(v) + '</p>' : ''}
   ${i === 4 && (p.first || p.final) ? '<dl>' + pair('人类初稿', p.first) + pair('最终判断', p.final) + '</dl>' : ''}
   ${!d && !v?.trim() ? '<p class="placeholder">' + (a ? '留待补记' : '尚未翻阅') + '</p>' : ''}
   </div></div>`
    })
    .join('')
  return block('思考　/　01 — 08', '八次判断', choices, 'reflections')
}
const tab = (header, rows) =>
  `<table><thead><tr>${header.map((k) => '<th>' + k + '</th>').join('')}</tr></thead><tbody>${rows.map((line) => '<tr>' + line.map((v) => '<td>' + v + '</td>').join('') + '</tr>').join('')}</tbody></table>`
function calcRows() {
  const [v, t, h, r, w] = state.token,
    a = costs(state.token),
    p = state.params,
    b = state.base,
    l = runEI(state.seed, state.ei)
  const capTable = tab(
    ['季度', '当前 M', '对照 M'],
    Array.from({ length: 9 }, (_, i) => ['Q' + i, displayM(capital(p, i)), displayM(capital(b, i))])
  )
  const valTable = tab(
    ['月份', '事件', 'EI', '累计', '万元'],
    l.map(({ i, w, sum, value }) => [
      'M' + i,
      i ? events[i - 1][0] : '种子',
      i ? signed(w) : '—',
      sum.toFixed(2),
      fmt(value, 2)
    ])
  )
  return block(
    '推演　/　按导出时的参数计算',
    '三笔账',
    `<div class="keep"><h3>单案成本　·　P.43 / P.46</h3>
 <p>产出 ${v} 元，Token ${t} 元，复核 ${h} 元，返工和失败 ${r} 元，其他工具 ${w} 元。</p>
 <p>Token ROI 为 ${fmt(a.token, 2)} 倍。计入列示成本共 ${a.cost} 元，单案差额为 ${a.net} 元，未计固定费用。</p></div>
 <div class="keep"><h3>资产存量　·　P.91 / P.101 / P.102</h3>
 <p class="eq">dM / dt = λρ C<sup>α</sup> H<sup>β</sup> M<sup>γ</sup> − μM</p>
 <p class="small">当前　${numbers(p)}<br>对照　${numbers(b)}</p>${capTable}
 <p class="small">本版采用自设的无量纲资产指数与恒定参数。发散是方程的数学行为，实际系统另有约束。</p></div>
 <div class="keep"><h3>事件积分　·　P.112 / P.115 / P.118</h3>
 <p class="eq">V₆ = ${fmt(state.seed)} × exp(${l[6].sum.toFixed(2)}) ≈ ${fmt(l[6].value, 2)} 万元</p>
 ${valTable}<p class="small">每月 EI 表示该月的积分贡献。两种模型之间没有预设换算关系。示例数值用于教学，不构成投资建议。</p></div>`,
    'ledger'
  )
}
export function parallelNote() {
  const { model: m, work: k } = state.parallel,
    r = comparison(k, m)
  return workloads[k] + ' · ' + reportDiff(r.a[23], r.b[23]) + '。'
}
function parallelReport() {
  if (!state.parallel) return ''
  const { model: m } = state.parallel
  return block(
    '平行实验　/　24 单',
    '改变一件事的代价',
    `<div class="keep">
 <p>${policies[m.policy]}，${m.learn ? '纠正后写入用例，每条用 ' + m.build + ' 分钟' : '关闭用例入库'}，${m.guard ? '陌生字段先转人' : '陌生字段依默认规则处理'}。</p>
 <p>当前实验　${parallelNote()}</p>
 ${tab(
   ['情境', 'A 退回', 'B 退回', 'A 用时', 'B 用时', 'B 复用'],
   workloads.map((n, i) => {
     const r = comparison(i, m),
       a = r.a[23],
       b = r.b[23]
     return [n, a.escaped, b.escaped, a.minutes, b.minutes, b.reused]
   })
 )}
 <p class="small">固定当前处理方式，换三批虚构输入比较。A 转数字后逐单补救，B 按所选流程。每单基础 1 分钟，退回补救加 9 分钟，事前复核加 3 分钟，已有用例回测加 1 分钟。退回按单、复用按次、工时按分钟。参读 P.20 / P.43 / P.62 / P.98。</p></div>`,
    'comparison'
  )
}
function answers() {
  const v = state.quiz
  return Object.keys(v).length
    ? block(
        '辨析　/　' + quizSummary(v),
        '重看理由',
        quizzes
          .map(([q, a, k, r, p], i) =>
            v[i] == null
              ? ''
              : `<div class="quiz keep"><h3>${pad(i + 1)}　${q}</h3><p>所选　${a[v[i]]}　<b>${v[i] === k ? '答对' : '待复看'}</b></p>${v[i] !== k ? '<p>参考　' + a[k] + '</p>' : ''}<p class="small">${r}　${stringOfPages(p)}</p></div>`
          )
          .join('')
      )
    : ''
}
function lineNotes() {
  if (!state.lines?.length) return ''
  return block(
    '导读　/　' + state.lines.length + ' 条对读路径',
    '两页之间',
    state.lines
      .map(
        ({ from, to, omit, nodes, ink }) => `
 <div class="trace-group"><h3>${pages[from - 1].title}　→　${pages[to - 1].title}</h3>
 <p class="small">P.${nodes.map(pad).join(' → P.')}${omit > 0 ? '　·　绕开第 ' + omit + ' 页' : omit < 0 ? '　·　绕过直接联系' : ''}</p>
 ${nodes
   .slice(1)
   .map((b, index) => {
     const a = nodes[index]
     return `<div class="entry"><div class="row"><b>P.${pad(a)} → P.${pad(b)}</b></div><div><h3>${pages[a - 1].title}　·　${pages[b - 1].title}</h3><p>${ink?.[index + 1] ? '记录路径时，读者在这两页间夹了一张续页。此处只保留当时的阅读顺序。' : linksText(a, b) || '保留的阅读连接。'}</p></div></div>`
   })
   .join('')}</div>`
      )
      .join('') + '<p class="small">这些联系是本版编写的对读建议。连线不表示已证实的因果关系。</p>',
    'trace'
  )
}
function library() {
  return annotatedPages().length
    ? block(
        '索引　/　' + annotatedPages().length + ' 页',
        '收藏与批注',
        annotatedPages()
          .map((n) => {
            const p = pages[n - 1]
            return `<div class="entry"><div class="row"><b>P.${pad(p.id)}</b></div><div><h3>${p.title}</h3><p>${p.note}</p>${state.margins[n] ? '<p class="words">批注　' + esc(state.margins[n]) + '</p>' : ''}</div></div>`
          })
          .join('')
      )
    : ''
}
function archiveReport() {
  const rows = restore(state.dates)
  if (!rows.some(started)) return ''
  return block(
    '我的卷宗　/　P.98 与 P.120',
    '一件事，两行日期',
    rows
      .map((r, i) =>
        !started(r)
          ? ''
          : `<div class="entry"><div class="row"><b>${pad(i + 1)}　${labels[i]}</b></div><div><h3>发生　${safe(r.day)}　／　收到　${safe(r.received)}</h3>
 <p class="words">${safe(r.record)}</p>${r.tie ? `<p class="words">引用上一步　${esc(r.tie)}</p>` : ''}${issue(r) ? `<p class="small">尚未入卷　${issue(r)}</p>` : ''}</div></div>`
      )
      .join('') +
      '<p class="small">以上内容由读者填写，含未齐的凭据。日期顺序和引用关系均不能独立证明因果。</p>',
    'trace'
  )
}
function toneReport() {
  const mono = state.tones?.one,
    dual = state.tones?.two
  if (!mono && !dual) return ''
  const print = (input, split) => {
    if (!input) return ''
    const { d, o, m } = input
    const list = lastQuarter(split, d, m)
    return `<div class="keep"><h3>${split ? '第二问　同样的连接吗？' : '第一问　一条线，几种可能？'}</h3>
    <p>${o ? '第八季末一次调至 ' + (1 + d / 100).toFixed(2) + '。' : '保持原位，尚未翻看后八季。'}${split ? '递归指数 γ 固定为 1。密度 ρ ' + interventions[m] + '。' : 'λ = 0.30，ρ = 1。'}</p>
    ${
      o
        ? tab(
            ['条件', 'λ × ρ', '第 16 季 M'],
            list.map((v, i) => [
              split ? ['甲', '乙'][i] : 'γ = ' + v.gamma.toFixed(2),
              v.a.toFixed(2),
              v.end.toFixed(4)
            ])
          )
        : ''
    }</div>`
  }
  return block(
    '教学试验　/　P.91、101、102',
    '拨动一条直线',
    '<p>起点 M = 1，C = H = 1，μ = 0.30，前八季保持平衡。使用编者设置的条件，不对应实际公司。</p>' +
      print(mono, false) +
      print(dual, true),
    'ledger'
  )
}
export function handout() {
  const date = new Intl.DateTimeFormat('zh-CN', { year: 'numeric', month: 'long', day: 'numeric' }).format(
    new Date()
  )
  const hasPilot = state.visited.includes(8) || storedKits().some((i) => Object.keys(draft(i)).length)
  const mast = `<header><div><div class="imprint">${mark} 缘起经济学</div><h1>我的研习手记</h1><p>檀林　·　北大汇丰创新加速营</p>
 <p class="small">${date}　/　翻阅 ${state.visited.length} 章　/　收藏 ${state.bookmarks.length} 页</p></div>
 <figure>${flower(marked(), true)}<figcaption>${kits[state.kit]}　·　八项判别</figcaption></figure></header>`
  return `<!doctype html><html lang="zh-Hans"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>我的研习手记 · 缘起经济学</title><style>${css}</style></head>
 <body><div class="controls"><span>个人记录　·　仅供研习</span><button type="button" onclick="window.print()">打印 / 存为 PDF</button></div><main>${mast}
 ${hasPilot ? storedKits().map(pilot).join('') : ''}
 ${chapterRows()}${parallelReport()}${calcRows()}${toneReport()}${answers()}${state.leaves.some((x) => x.on) ? block('续页　/　当下的读法', '第 124 页', printEntries(), 'trace') : ''}${lineNotes()}${archiveReport()}${library()}
 <footer><span>缘起经济学　/　交互读本</span><p>据檀林《智启未来 · 心驭 AI》课程重构。页码对应 123 页原稿。手记保留导出时的选择与文字，未调整的模型沿用教学初值。案例演练与离线辨析题由本书另编。</p></footer></main></body></html>`
}
