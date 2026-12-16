import { pressTicket } from '../src/leaf/ticket.js'
import { answer, audit, runLot, switches } from '../src/leaf/shift-table.js'
import knot from '../assets/atelier/knot0.webp'
const $ = (s) => document.querySelector(s)
const $$ = (s) => [...document.querySelectorAll(s)]
const pad = (i) => String(i).padStart(2, '0')
const permutation = [10, 7, 5, 8, 2, 11, 1, 9, 4, 6, 0, 3]
const titles = 'ABCDEFGHIJKL'
const stripInfo = [
  ['栏目', 'P. 40', '这列数，到底在数什么？', '编号要逐字核对，件数要能相加。谁来写清验收条件？', '#183f43'],
  ['去向', 'P. 62', '下一位还要回来问什么？', '把去向写进旧例，换个人来，看他能不能独立做完。', '#a5361e'],
  [
    '班次',
    'P. 98',
    '上次碰巧，还是每次都要？',
    '要把哪次交付留下来？下一次查它时，哪些条件必须一样？',
    '#735427'
  ]
]
const symbol = (type) => (type === 'sum' ? '数' : '文')
const tile = (r) =>
  r.status === 'missing' ? '空' : r.status === 'conflict' ? '歧' : symbol(r.group.decision)
const cells = (values, tag = 'span') =>
  values.map((x, i) => `<${tag} class="square d-${i}">${x}</${tag}>`).join('')
function register() {
  $$('article').forEach((el, i) => {
    el.insertAdjacentHTML(
      'afterbegin',
      `<header><div class="emblem"><i></i><i></i></div>缘起经济学　/　换班<span>${el.dataset.title}</span><b>${pad(i + 1)} / 04</b></header>`
    )
    el.insertAdjacentHTML(
      'beforeend',
      `<footer><span>据檀林《智启未来 · 心驭 AI》独立改编</span><span>双人纸上实验　·　编者演算</span><em>124</em></footer>`
    )
  })
}
function traces(j) {
  let strokes = ''
  for (let k = 0; k < 36; k++) {
    const frac = k / 35
    const path = []
    for (let i = 0; i <= 160; i++) {
      const t = i / 160
      const x =
        108 +
        Math.sin(t * Math.PI) *
          (26 * Math.sin(Math.PI * t * 5 + j * 0.75 + frac * 2) +
            (frac - 0.5) * 99 * Math.cos(5.6 * t + j) +
            (frac - 0.5) * 28)
      const y = 8 + 924 * t
      path.push((i ? 'L' : 'M') + x.toFixed(2) + ' ' + y.toFixed(2))
    }
    strokes += `<path d="${path.join('')}" stroke-width=".85" stroke-opacity=".78" />`
  }
  return `<svg viewBox="0 0 218 940" stroke="currentColor" fill="none">${strokes}</svg>`
}
function blindfold() {
  $('.mask-blanks').innerHTML = stripInfo
    .map(
      ([name, id, q, why, color], i) => `<div class="visor" style="--t:${color}">
 <div class="mask-front"><b>${name}</b><span>${pad(i + 1)}</span>${traces(i)}<strong>此　栏　遮　住</strong><em>124</em></div>
 <div class="mask-back"><span>${id}</span><strong>${q}</strong><i></i><p>${why}</p><b>换　班</b></div>
 </div>`
    )
    .join('')
  $('.triangles').innerHTML = stripInfo
    .map(([title], i) => `<span style="left:${34 + 23 * i + 11.5}mm" title="${title}"></span>`)
    .join('')
}
function lot(id, head, old) {
  const rows = runLot(!old)
  const sequence = old ? rows : permutation.map((i) => rows[i])
  $(id).innerHTML =
    `<div class="ledger-row top-row">${cells(head)}</div>` +
    sequence
      .map(
        (r, i) =>
          `<div class="ledger-row" data-link="${r.id}">${cells([old ? pad(i + 1) : titles[i], r.original, r.field, r.to, r.who, old ? answer(r) : '', old ? symbol(r.need) : ''])}</div>`
      )
      .join('')
}
const cols = [
  '只看原值',
  '加栏目',
  '加去向',
  '加栏目与去向',
  '加班次',
  '加栏目与班次',
  '加去向与班次',
  '三栏全加'
]
function compare() {
  const line = (items, cls) => `<div class="grade-line ${cls}">${cells(items)}</div>`
  const front = runLot(true)
  let html = line(['原值以外', ...titles, '对', '错', '审'], 'code-row')
  html += line(['应写', ...permutation.map((id) => symbol(front[id].need)), '—', '—', '—'], 'ground')
  html += switches
    .map((m) => {
      const r = audit(m).fresh
      return line(
        [
          cols[m],
          ...permutation.map((id) => {
            const a = r.results[id]
            return a.status === 'wrong' ? `<u>${tile(a)}</u>` : tile(a)
          }),
          r.correct,
          r.wrong,
          r.review
        ],
        'choice-row option-' + m
      )
    })
    .join('')
  $('#marks').innerHTML = html
}
register()
blindfold()
lot('#former', ['原班', '原值', '栏目', '去向', '班次', '原来验收', '简记'], true)
lot('#latter', ['新班', '原值', '栏目', '去向', '班次', '乙填一个字', '对应旧例序号'], false)
compare()
async function labels() {
  const g = new Image()
  g.src = knot
  await Promise.all([
    g.decode(),
    document.fonts.load('560 50px YQSerif', '去向未附件数'),
    document.fonts.load('500 60px Garamond', '007'),
    document.fonts.ready
  ])
  for (const [i, m] of ['.stub-face', '.stub-a', '.stub-b'].entries()) {
    const src = pressTicket(i)
    const c = document.createElement('canvas')
    c.width = 592
    c.height = 959
    const p = c.getContext('2d')
    p.imageSmoothingQuality = 'high'
    p.fillStyle = '#fff'
    p.fillRect(0, 0, c.width, c.height)
    p.scale(c.width / 1000, c.width / 1000)
    p.drawImage(src, 0, 0)
    p.drawImage(g, 150, -1045, 700, 1400)
    const uri = c.toDataURL('image/jpeg', 0.94)
    for (const img of $$(m)) img.src = uri
  }
  await Promise.all([...document.images].map((e) => e.decode()))
  await document.fonts.ready
  document.documentElement.dataset.printed = 'yes'
}
labels()
