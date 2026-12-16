import { ico, fmt, $, $$ } from '../ui.js'
import { on, chime } from '../core.js'
import { caption, section } from '../book.js'
import { variants, receiptBook } from './receipts.js'
const digits = (n) => (n ? String(n).padStart(2, '0') : '—')
const number = (n) => (n ? '04 · ' + String(n).padStart(4, '0') : '待核')
const sigil = () => {
  const lines = Array.from({ length: 15 }, (_, i) => {
    const trace = Array.from({ length: 161 }, (_, a) => {
      const t = (a * Math.PI) / 80,
        r = 42 + Math.sin(t * 10 + i * 0.09) * 6 - i * 0.63
      return [
        (50 + r * Math.cos(t + i * 0.021)).toFixed(2),
        (50 + r * Math.sin(t + i * 0.021)).toFixed(2)
      ].join(',')
    })
    return `<path d="M${trace.join('L')}Z" />`
  }).join('')
  return `<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".49">${lines}<circle cx="50" cy="50" r="22"/></svg>`
}
let printStamp
const note = (
  n,
  who,
  order
) => `<div class="slip-face"><div class="slip-meta"><span>第${n === 5 ? '五' : '六'}张</span><span>回　执</span></div>
 <div class="serial"><span>流水号</span><b>${number(order)}</b></div>
 <div class="serial"><span>客户号</span><b>${digits(who)}</b></div>
 <div class="pressmark" aria-hidden="true">${(printStamp ??= sigil())}<i>${!who ? '?' : '收'}</i></div>
 </div>`
const pair = (n) => {
  const { v } = receiptBook(n)
  return note(5, 5, 315) + note(6, v.who, v.order)
}
function sums(i) {
  const { v, people, n, paid, audit, mark, value, full } = receiptBook(i)
  const list = Array.from(
    { length: 10 },
    (_, i) => `<i class="${people.includes(i + 1) ? 'repeat-customer' : ''}">${digits(i + 1)}</i>`
  ).join('')
  const amount = audit ? fmt(value.value, 2) : '待核'
  return `<div class="cohort" aria-hidden="true">${list}</div>
 <div class="verified-figures"><div><span>已核付款</span><b>${paid} 笔</b></div><div><span>复购人数</span><b>${people.length}${audit ? '' : '–6'} / 10</b></div><div><span>复购率</span><b>${audit ? Math.round(n * 100) : '50–60'}%</b></div></div>
 <p class="audit-notice">${v.note}</p>
 <div class="four-value"><span>M4　${audit ? (mark ? '+0.40' : '0.00') : '待核'}</span><span>第六个月　<b>${amount}</b>${audit ? ' 万元' : ''}</span></div>
 <p class="tiny-math">${audit ? `500 × exp(${value.sum.toFixed(2)}) ≈ ${amount}。${mark ? '与原表相同。' : '比原例少 ' + fmt(full.value - value.value, 2) + ' 万元。'}` : '未查清之前，先不替这一次验证定价。'}</p>`
}
export function receipts() {
  return section(
    '07 / 03　·　编者实验',
    '第六张收据，<br>算谁的？',
    [112, 115],
    `<p>课件给「复购率达 60%」记了 +0.40。假设十位老客户这个月共有六张付款回执，前五张分属五人。试着换掉最后一张，究竟有几个人回来了？</p>
    <figure class="receipt-demo" aria-label="核对第六张回执">
    <div id="pair-slips">${pair(0)}</div>
    <div class="choice-slip" role="group" aria-label="第六张回执的来历">${variants.map((v, i) => `<button data-do="sixSlip:${i}" aria-pressed="${i === 0}">${v.title}</button>`).join('')}</div>
    <div id="receipt-sums" aria-live="polite" aria-atomic="true">${sums(0)}</div>
    </figure>
    ${caption('演算约定', '种子值 500 万元，除 M4 外五项权重沿用原表。复购人数不足六人，本实验暂将该项记 0。这个取值由编者设定。若复购影响了后两个月的证据，那两项也要重新核对。上方自由推演保留你的设置。')}
    <a href="#leaf/chapter/7" class="alink">我手里的哪两份材料，可能在说同一件事？ ${ico('ArrowUpRight', 15)}</a>`,
    '',
    'receipt'
  )
}
on('sixSlip', (x) => {
  const n = +x
  $('#pair-slips .slip-face:last-child').outerHTML = note(6, variants[n].who, variants[n].order)
  $$('[data-do^="sixSlip:"]').forEach((b) =>
    b.setAttribute('aria-pressed', String(b.dataset.do === 'sixSlip:' + n))
  )
  $('#receipt-sums').innerHTML = sums(n)
  chime(n + 1)
})
