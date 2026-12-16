import { ico, head, rail, pad, chapters, primary, esc } from './ui.js'
import { refs, state, link, action } from './core.js'
import { bookMargin } from './leaf/margins.js'
export const chapterIntro = [
  [
    'RELATIONS',
    '关系',
    '一张工单，<br>能改变什么？',
    '从条件看企业',
    '如果只看岗位，会遗漏哪一条有价值的联系？'
  ],
  [
    'LIFE LOOP',
    '生命',
    '第二次，<br>它还会犯错吗？',
    '从数据到经验',
    '哪一次失败，值得成为下一轮必须通过的测试？'
  ],
  ['JUDGMENT', '判断', '有些零，<br>不能删。', '管理者的三项权力', '团队必须保留哪一项最终判断权？'],
  [
    'VERIFICATION',
    '闭环',
    '能用以后，<br>怎样证明有用？',
    '一组真实的业务约束',
    '什么结果可以证明一次行动真的值得重复？'
  ],
  [
    'SOVEREIGNTY',
    '主权',
    '谁能看见，<br>谁能决定？',
    '从组织到技术主权',
    '什么可以交给机器，什么必须留在自己手里？'
  ],
  [
    'RECURSION',
    '递归',
    '昨天的资产，<br>还能生出什么？',
    '拆解递归资本方程',
    '哪一种资产在派生新资产？什么让它加速失效？'
  ],
  [
    'VALUATION',
    '估值',
    '一次验证，<br>值多少钱？',
    '从脉冲到指数积分',
    '下一项值得验证的假设是什么？什么证据会推翻它？'
  ],
  [
    'FIELDWORK',
    '行动',
    '下一次，<br>从哪里开始？',
    '设计你的验证路径',
    '九十天后，凭什么继续、缩小范围或停止？'
  ]
]
export function section(label, title, ps, body, kind = '', id = '') {
  return `<section class="essay ${kind}" ${id ? 'id="' + id + '"' : ''}>
 <div class="essay-head"><div class="cap">${label}</div><h2>${title}</h2>${refs(...ps)}</div>
 <div class="essay-body">${body}</div></section>`
}
export const quote = (text, ps = []) =>
  `<blockquote class="wide-quote"><span class="qin">“</span><p>${text}</p>${ps.length ? refs(...ps) : ''}</blockquote>`
export const items = (rows, numbers = true) =>
  `<div class="items ${numbers ? 'numbered' : ''}">${rows.map(([t, b, p], i) => `<div>${numbers ? '<em>' + pad(i + 1) + '</em>' : ''}<h3>${t}</h3><p>${b}${p ? ' ' + refs(...(Array.isArray(p) ? p : [p])) : ''}</p></div>`).join('')}</div>`
export function folds(list, first = 0) {
  return (
    '<div class="folds">' +
    list
      .map(
        ([title, body, ps], i) =>
          `<details ${first === i ? 'open' : ''}><summary><em>${pad(i + 1)}</em><b>${title}</b>${ico('Plus', 20)}</summary><div>${body.startsWith('<') ? body : '<p>' + body + '</p>'}${ps ? refs(...(Array.isArray(ps) ? ps : [ps])) : ''}</div></details>`
      )
      .join('') +
    '</div>'
  )
}
export const label = (a, b = '', i = '') =>
  `<div class="figure-label"><span>${i ? ico(i, 16) : ''}${a}</span><small>${b}</small></div>`
export const result = (a, b, color = '') =>
  `<div class="result ${color}" role="status"><b>${a}</b><p>${b}</p></div>`
export const caption = (label, txt) => `<p class="caption"><b>${label}</b> ${txt}</p>`
export const next = (n) => (n === 8 ? '#home' : '#' + (n + 1))
export const prev = (n) => (n === 1 ? '#home' : '#' + (n - 1))
export const nextTitle = (n) => (n === 8 ? '回到封面' : chapters[n][0])
export const prevTitle = (n) => (n === 1 ? '封面' : chapters[n - 2][0])
export function lead(n) {
  const [en, cn, title] = chapterIntro[n - 1]
  return `<div class="chapter-label"><span class="num">${pad(n)}</span><i></i><b>${cn}</b><span class="roman">${en}</span></div><h1 tabindex="-1">${title}</h1>`
}
export function stage(n, exhibit, essay) {
  const [, cn, , more, question] = chapterIntro[n - 1]
  return `<div class="book ch${n}">
 <div class="book-header">${head()}<div class="chap-nav" role="navigation" aria-label="前后章节"><a href="${prev(n)}" title="上一章 · ${prevTitle(n)}" aria-label="上一章 · ${prevTitle(n)}">${ico('ChevronLeft', 18)}</a><button data-do="menu"><span>${pad(n)} / 08</span> ${cn}</button><a href="${next(n)}" title="下一章 · ${nextTitle(n)}" aria-label="下一章 · ${nextTitle(n)}">${ico('ChevronRight', 18)}</a></div>
 <div class="progress" aria-hidden="true"><i></i></div></div>
 <main id="main">
 <section class="opener"><div id="play" class="play">${exhibit}</div>
 <div class="lip"><button data-do="scroll:essay">${ico('ArrowDown', 19)}<span>继续阅读</span> ${more}</button>
 <a href="${next(n)}">${n === 8 ? '' : '下一章 · '}${nextTitle(n)} ${ico('ArrowRight', 19)}</a></div></section>
 <div class="reading" id="essay">${essay}</div>
 <section class="reflect">
 <div class="essay-head"><div class="cap">NOTE · ${pad(n)}</div><h2>留下一次判断</h2><p>${question}</p></div>
 <div class="reflection">
 <div class="thought"><span>本章记录</span><span data-reflect="${n}">${esc(state.decisions[n] || '你可以在上面的实验里做一次选择。')}</span></div>
 <textarea placeholder="写下自己的答案…" data-note="${n}" rows="3" aria-label="第 ${n} 章手记" maxlength="2400">${esc(state.notes[n])}</textarea>
 <div class="flexwrap"><span class="savehint"></span>${link('查看手记', 'notes', 'NotebookPen')}</div>${bookMargin(n)}</div></section>
 <div class="chapter-end"><a href="${prev(n)}">${ico('ArrowLeft', 20)} ${prevTitle(n)}</a>
 ${n === 8 ? action('导出我的手记', 'export', 'Download') : primary('下一章 · ' + nextTitle(n), next(n))}</div>
 </main>${rail(n)}
 </div>`
}
export function graph(view, alt, content, cls = '') {
  return `<svg class="diagram ${cls}" role="img" aria-label="${esc(alt)}" viewBox="0 0 ${view}" xmlns="http://www.w3.org/2000/svg">${content}</svg>`
}
export const polar = (x, y, r, t) => [x + Math.cos(t) * r, y + Math.sin(t) * r]
export function orbital(cx, cy, r, a, b, n = 22, color = 'var(--ink)', large = 1) {
  let paths = ''
  for (let i = 0; i < n; i++) {
    const u = i / n,
      k = u - 0.5
    const p = Array.from({ length: 155 }, (_, j) => {
      const t = a + ((b - a) * j) / 154,
        f = 2 * Math.PI * 2 * u
      const z =
        large *
        (k * (0.12 + 0.067 * Math.sin(3 * t + 0.2)) +
          0.036 * Math.sin(2 * t + f + 0.4) +
          0.025 * Math.sin(4 * t + f * 0.43 + 0.22))
      return polar(cx, cy, r * (1 + z), t).map((x) => x.toFixed(1))
    })
    paths +=
      '<path d="M' +
      p.join('L') +
      '" stroke-width="' +
      (0.34 + (i % 4) * 0.2) +
      '" opacity="' +
      (0.2 + (i % 3) * 0.12) +
      '"/>'
  }
  return '<g fill="none" stroke="' + color + '">' + paths + '</g>'
}
export const orb = (x, y, r, c = 'var(--ink)', n = 10) => orbital(x, y, r, -Math.PI, Math.PI, n, c, 1.4)
export function beam(p, id, color = 'var(--red)', speed = 3, n = 2) {
  return `<g class="beam"><path id="${id}" fill="none" d="${p}" stroke="${color}" stroke-width="1.7" opacity=".85"/>${Array.from({ length: n }, (_, i) => `<circle r="3.7" fill="${color}" stroke="var(--paper)" stroke-width="1.4"><animateMotion begin="-${(i * speed) / n}s" dur="${speed}s" repeatCount="indefinite" path="${p}"/></circle>`).join('')}</g>`
}
export const dot = (x, y, r, color, style = '') =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" ${style}/>`
export function text(x, y, s, cls = '', anchor = 'middle', rot = 0) {
  return `<text x="${x}" y="${y}" class="${cls}" ${rot ? 'transform="rotate(' + rot + ' ' + x + ' ' + y + ')"' : ''} text-anchor="${anchor}">${s}</text>`
}
export const connector = (x1, y1, x2, y2, stroke = 'var(--line)', w = 1, dash = '') =>
  `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${stroke}" stroke-width="${w}" ${dash ? 'stroke-dasharray="' + dash + '"' : ''}/>`
export function artButton(x, y, label, cmd, active, rest = '', slot = '') {
  return `<button class="artbtn ${rest}" style="left:${x}%;top:${y}%" data-do="${cmd}" aria-pressed="${active}">${label}${slot}</button>`
}
