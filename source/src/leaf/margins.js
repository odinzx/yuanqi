import { esc, ico, pad } from '../ui.js'
import { on, state, modal, top, action } from '../core.js'
import { key } from '../edges.js'
import { pages } from '../pages.js'
import { live, infer, origin, nextReading, relation, aims } from './ledger.js'
const rows = () => live(state.leaves || [])
const near = (e, id) => e.from === id || e.to === id
const local = (id) => rows().filter((x) => near(x.record, id))
export function edgeLeaves(a, b) {
  return rows().filter((x) => relation(x.record) === key(a, b))
}
const compact = (s, n = 45) => {
  let a = Array.from(s)
  return a.length <= n ? s : a.slice(0, n - 1).join('') + '…'
}
export function personalLink(matches) {
  const item = matches[0],
    r = infer(item.record)
  return `<button class="leaf-cross-text" data-do="leafRead:${r.id}">${esc(origin(item))}　·　${esc(compact(r.name, 18))}　${r.judgment} ${ico('ArrowUpRight', 14)}</button>`
}
export function graphBar({ from, to }, enabled, route) {
  const all = rows(),
    n = all.length,
    direct = edgeLeaves(from, to)
  const matches = route.slice(1).flatMap((b, i) => edgeLeaves(route[i], b))
  const notice = matches.length ? `${matches.length} 张续页接在这条路上` : '这条路径沿用书中导读'
  const caption = enabled ? notice : '只看 269 条导读'
  const link = direct.length
    ? `<button data-do="relatedPair:${from}:${to}">两端的续页 · ${direct.length} ${ico('ArrowUpRight', 14)}</button>`
    : ''
  return `<div class="joins-bar">
 ${n ? `<button id="compare-layer" data-do="inkPath" aria-pressed="${enabled}"><i></i>续页读法${enabled ? '已开' : '已关'}</button><span>${caption}</span>${link}` : `<span>连线供对读，不表示因果。你可以在两页之间加一张自己的记录。</span>`}
 <button class="stitch-action" data-do="leafNew:${from}:${to}">${ico('PenLine', 16)} 在两页间落笔</button></div>`
}
function list(items) {
  return items
    .map((slot) => {
      const r = infer(slot.record)
      return `<button class="margin-entry" data-do="leafRead:${r.id}"><span>${origin(slot)}　·　P.${r.from} ↔ P.${r.to}</span>
  <b>${esc(r.name)} ${ico('ArrowUpRight', 16)}</b><small>${r.judgment}　·　${esc(compact(r.reason, 40))}</small></button>`
    })
    .join('')
}
on('relatedPair', (a, b) => {
  const items = edgeLeaves(+a, +b)
  modal('leaf-help', top('这两页间的来信', 'P. ' + a + '　/　P. ' + b, 'bridge') + list(items))
})
export function pageMargin(id) {
  const items = local(id)
  if (!items.length) return ''
  const r = infer(items[0].record)
  return `<button class="ink-margin" data-do="margins:${id}">${ico('PenLine', 15)} <span>此页牵着 ${items.length} 张续页</span> <b>${esc(compact(r.name, 19))}</b> ${ico('ArrowUpRight', 14)}</button>`
}
export function marginButton(id) {
  return `<button class="reader-ink" data-do="margins:${id}" title="从这页写起" aria-label="写一页，查看此处的续页或从这里写起">${ico('PenLine', 16)} <span>写一页</span></button>`
}
on('margins', (id) => {
  const n = Number(id),
    b = n === 98 ? 22 : 98
  modal(
    'leaf-help',
    top('这一页的旁证', 'P. ' + pad(id) + '　·　' + pages[n - 1].title, 'page:' + n) +
      `<div class="fold-text"><p>原稿与每位读者的记录分开保管。可以先选另一张原页，把它们一起带进你的观察。</p>${action('从这页写起', 'leafNew:' + id + ':' + b, 'PenLine')}</div>${list(local(n))}`
  )
})
export function bookMargin(n) {
  const items = rows()
  const candidates = items.filter((x) => {
    const e = x.record
    return [e.from, e.to, nextReading(e, items).id].some((k) => pages[k - 1].c === n)
  })
  let content = ''
  if (candidates.length) {
    const e = candidates[0].record,
      tip = nextReading(e, items),
      r = infer(e)
    content = `<div class="chapter-note"><span>${origin(candidates[0])}　/　第 124 页</span>
    <button data-do="leafRead:${e.id}">${esc(r.name)} ${ico('ArrowUpRight', 16)}</button>
    <p>${r.judgment}。${tip.text}</p><button data-do="page:${tip.id}">接着读 P.${pad(tip.id)}　${esc(pages[tip.id - 1].title)}</button></div>`
  }
  const go = n === 8 ? '#leaf/workshop' : '#leaf/chapter/' + n
  return `${content}<div class="leaf-to"><a href="${go}">${ico('PenLine', 16)} ${n === 8 ? '从这份试点写第 124 页' : '把本章的判断写成续页'} ${ico('ArrowUpRight', 14)}</a>${n === 8 || n === 2 || n === 6 ? ' <a href="#leaf/trial">核对 24 单的两本账</a>' : ''}</div>`
}
export function graphInk(pt) {
  const active = rows()
  if (!active.length) return ''
  // Mark the relevant pairs without increasing line density for repeat trials.
  const distinct = new Set()
  let threads = ''
  for (let { record: e } of active) {
    let id = relation(e)
    if (distinct.has(id)) continue
    distinct.add(id)
    const [x, y] = pt(e.from, 272),
      [u, v] = pt(e.to, 272)
    const bend = 0.35,
      midX = 340 + ((x + u) / 2 - 340) * bend,
      midY = 340 + ((y + v) / 2 - 340) * bend
    const q = infer(e)
    threads += `<path d="M${x},${y} Q${midX},${midY} ${u},${v}" fill="none" stroke="#bd4026" stroke-width="2" opacity=".54" ${q.opposed ? 'stroke-dasharray="4 4"' : ''}/><circle cx="${x}" cy="${y}" r="4" fill="#bd4026"/><circle cx="${u}" cy="${v}" r="4" fill="#bd4026"/>`
  }
  return `<g data-ink-count="${distinct.size}" pointer-events="none">${threads}</g>`
}
export function printEntries() {
  const all = rows()
  if (!all.length) return ''
  return all
    .map((slot) => {
      const e = slot.record,
        r = infer(e),
        tip = nextReading(e, all)
      return `<div class="trace-group"><h3>${esc(r.name)}</h3>
    <p class="small">${origin(slot)}　/　${r.when}　/　P.${r.from} → P.${r.to}</p>
    <p>${esc(r.bet)}</p>${r.kind === 'lab' ? ' <p>首轮在只补救和人审加用例之间，猜乙会' + r.firstChoice + '。</p>' : ''}
    <p>${esc(r.proof)}</p>
    <p>${r.kind === 'story' ? '' : r.count + ' 单同批对照。首要判断为「' + aims[r.aim] + '」。工时 ' + r.oldTime + ' → ' + r.newTime + ' 分钟，退回 ' + r.oldFails + ' → ' + r.newFails + ' 单。'}${r.judgment}。${esc(r.doubt)}</p>
    <p class="small">再读 P.${tip.id}　${esc(tip.text)}</p></div>`
    })
    .join('')
}
