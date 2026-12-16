import { $, $$, ico } from '../ui.js'
import { lever } from './tone.js'
import { cast, witnesses, report, evaluate } from './night.js'
const keys = (m) =>
  `<span><span class="visually-silent">。取消，</span>${m & 1 ? '4 间' : '没有'}</span><span><span class="visually-silent">。复核，</span>${m & 2 ? '有' : '无'}</span><span><span class="visually-silent">。线路，</span>${m & 4 ? '通' : '断'}</span>`
const entry = (m, index) => `<a class="booking" href="#leaf/call/test/${m}" data-night="${m}">
<em>${String(index + 1).padStart(2, '0')}</em>${keys(m)}<span class="stamp"></span><span class="stamp"></span>${ico('ArrowUpRight', 13)}<span class="visually-silent">。在总机上重放。</span></a>`
const page = () => `<section class="bell-ledger" aria-label="旧版与新版能否写出这份日报">
<div class="cut-top"></div>
<div class="receipt-brand"><b>晨间值班簿</b><i>Wake-up calls</i></div>
<div class="after-date">第五层 <small>05 : 00</small> <span>叫醒预约　12 间</span></div>
<div class="overnight"><span>取消后误响</span><b>0</b><small>次</small></div>
<div class="ledger-face">
 <div class="booking label"><i>№</i><span>取消</span><span>复核</span><span>线路</span><span>旧版</span><span>新版</span></div>
 ${cast.map((s, i) => entry(s.m, i)).join('')}
</div>
<div class="overnight-key">
<span><i>○</i> 相符　<b>×</b> 排除</span><span>点行重放两版 ${ico('ArrowUpRight', 13)}</span></div>
</section>`
const write = () => `<div class="log-blank">
<div class="call-overline">值班簿　/　第二天</div>
<h1 tabindex="-1">这个零，<br>够签字吗？</h1>
<p>旧版收不到取消，新版能自动撤单。昨晚的版本号没记下来。只凭「误响 0 次」，能确认新版已经接手了吗？</p>
<div class="claim-pair"><button data-sign="1">可以确认 ${ico('ArrowUpRight', 15)}</button><button data-sign="0">还得再查 ${ico('ArrowUpRight', 15)}</button></div></div>`
const slip = `<section class="dawn-slip" aria-label="第二天叫醒服务日报">
<div class="statement">
<div class="receipt-brand"><b>晨间值班簿</b><i>Wake-up calls</i></div>
<div class="after-date">第五层 <small>05 : 00</small> <span>叫醒预约　12 间</span></div>
<div class="sole-mark"><span>取消后误响</span><strong>0</strong><small>次</small></div>
<div class="missing-mark"><span>漏响</span><i>未填</i></div>
<div class="missing-mark"><span>取消</span><i>未填</i></div>
<div class="missing-mark"><span>人工复核</span><i>未填</i></div>
<div class="signature">值班经理 <i></i></div>
</div>
</section>`
const inquiries = (guess) => `<div class="docket-left">
<div class="call-overline">${guess ? '先看旧版那一列' : '从这份日报往回查'}</div>
<h1 tabindex="-1">还有 <b>15</b> 种可能。</h1>
<div class="witness-count" aria-live="polite" aria-atomic="true"></div>
<div class="further" role="group" aria-label="补查或收回三项记录">
 ${report.map((q, i) => `<button aria-pressed="false" data-check="${q.bit}"><i>0${i + 1}</i><span>${q.label}</span><b><u>${q.entry}</u><em>补查</em>${ico('Plus', 17)}</b></button>`).join('')}
</div>
<div class="docket-join"><a class="brass-go" href="#leaf/call/test/7">去总机前试一次 ${ico('ArrowRight', 17)}</a><button class="quiet-key" data-do="callRules">这 16 种怎么来？</button></div>
</div>`
export const logPage = (open = false) =>
  `<main id="main" class="bell-report ${open ? 'opened' : 'latched'}">${open ? inquiries(false) + page() : write() + slip}</main>`
export let lastInquiry = 0
export function lodge(initial = null) {
  const host = $('.bell-report')
  let seen = initial ?? 0
  const update = () => {
    lastInquiry = seen
    try {
      history.replaceState(null, '', '#leaf/call/check/' + seen)
    } catch {}
    const { left, right, total } = witnesses(seen)
    $('.docket-left h1').innerHTML = `${total === 1 ? '只剩' : '还有'} <b>${total}</b> 种可能。`
    $('.witness-count').innerHTML =
      `<span>与记录相符的有 <b>旧版 ${left.length} 种</b>，<b>新版 ${right.length} 种</b>。</span><p>${total === 1 ? '三条补记把旧版排除了。还要把这次的条件留住，让下一个版本也过这一关。' : seen ? '两版都还说得通。再查一项，也可以撤回一项，看哪种解释又回来了。' : '取消、人工复核、整层线路各有两种情况。两版共十六种。每个圆都能交出这个零。'}</p>`
    for (const q of $$('.further button')) {
      const bit = +q.dataset.check,
        has = !!(seen & bit)
      q.setAttribute('aria-pressed', String(has))
      const tool = $('b svg', q)
      tool.outerHTML = ico(has ? 'Minus' : 'Plus', 17)
    }
    for (const [i, row] of $$('.booking[data-night]').entries()) {
      const s = cast[i],
        n = [s.old, s.fresh].map((r) => evaluate(seen, r))
      row.dataset.shut = String(!n.some(Boolean))
      for (const [j, slot] of $$('.stamp', row).entries()) {
        if (slot.dataset.hit !== String(n[j])) {
          slot.dataset.hit = String(n[j])
          slot.innerHTML = `<i aria-hidden="true">${n[j] ? '○' : '×'}</i><span class="visually-silent">。${j ? '新版' : '旧版'}${n[j] ? '相符' : '排除'}</span>`
        }
      }
    }
    const direct = $('.docket-join a')
    const m = left.length ? left[left.length - 1].m : 5
    direct.href = '#leaf/call/test/' + m
    direct.innerHTML = (total === 1 ? '重放这一种' : '去总机前试一次') + ' ' + ico('ArrowRight', 17)
  }
  if (initial !== null) update()
  host.addEventListener('click', (e) => {
    const b = e.target.closest('button')
    if (!b) return
    if (b.dataset.sign) {
      host.className = 'bell-report opened'
      host.innerHTML = inquiries(+b.dataset.sign) + page()
      lever(true)
      update()
      window.scrollTo({ top: 0, behavior: 'instant' })
      $('h1', host).focus({ preventScroll: true })
    }
    if (b.dataset.check) {
      const bit = +b.dataset.check
      seen ^= bit
      lever(seen & bit)
      update()
    }
  })
  return () => {}
}
