import { enableKarmaSeal } from './seal.js'
import './notes.js'
import { mountMailbox } from './leaf/folio.js'
import { latest } from './leaf/binding.js'
import { inLeaf, route as leafRoute } from './leaf/router.js'
import { firstImpression, mountBook } from './atelier/bindery.js'
import './atlas.js'
import './cross.js'
import { replay, mountReplay, replayKeys } from './replay.js'
import { eight } from './field.js'
import { six } from './capital.js'
import { seven } from './value.js'
import { five } from './sovereign.js'
import { three } from './judgment.js'
import { four } from './verify.js'
import { grain, animateCover } from './art.js'
import { $, $$, head, rail, primary, reduce, chapters, pad, iconButton } from './ui.js'
import { handleModalKeys } from './library.js'
import {
  on,
  chapter,
  run,
  overlay,
  close,
  state,
  save,
  persistent,
  chime,
  soundState,
  moveTo,
  updateRange,
  refs,
  clearNotice
} from './core.js'
import { next, prev } from './book.js'
import { one, two } from './first.js'
grain()
mountMailbox()
const app = $('#app')
const front = () => `<div class="cover-view">${head(true)}
<main class="cover" id="main">
<div class="hero-art">
<canvas class="print" aria-hidden="true"></canvas>
<canvas class="flow" aria-hidden="true"></canvas>
${['因', '缘', '果'].map((t, i) => `<button class="knot knot${i}" aria-label="探索${t}" data-do="knot:${i}" aria-pressed="false"><span>${t}</span></button>`).join('')}
</div>
<div class="cover-title">
<p class="eyebrow"><s></s>AI 原生时代的商业创新课</p>
<h1>缘起经济学</h1>
<p class="english" lang="en">Dependent Origination Economics</p>
<div class="home-copy">一张工单关闭了。<br>下一次，企业会比这一次更聪明吗？</div>
<div class="cover-cta">${primary(state.last > 0 && state.visited.length < 8 ? '继续阅读' : '开始阅读', state.last > 0 && state.visited.length < 8 ? '#' + state.last : '#1')}<span class="by">檀林 <small>主讲</small></span></div>
</div>
</main>${rail(0)}</div>`
const knots = [
  ['因', '客服懂业务，产品组能修改程序。这些能力提供了可能。'],
  ['缘', '一次报错被送到研发手里，原本分开的能力相遇了。'],
  ['果', '下一个用户顺利导出。留下的测试，又成为下一轮的因。']
]
let knotOpen = -1
function knot(n) {
  const art = $('.hero-art')
  if (!art) return
  $('.knot-brief')?.remove()
  knotOpen = +n === knotOpen ? -1 : +n
  $$('.knot').forEach((el, i) => el.setAttribute('aria-pressed', String(i === knotOpen)))
  if (knotOpen < 0) return
  const [title, msg] = knots[knotOpen]
  art.insertAdjacentHTML(
    'beforeend',
    `<div class="knot-brief"><strong>${title}</strong><p role="status">${msg}</p>${refs(12)}${iconButton('X', '收起注释', 'knot:-1')}</div>`
  )
  chime(2 * +n)
}
on('knot', knot)
const views = [front, one, two, three, four, five, six, seven, eight]
let destroy = () => {},
  prevChapter = -1,
  animation = 0
let lastRoute = '#home',
  origin = '#home',
  savedTop = 0
export const syncHint = () =>
  $$('.savehint').forEach(
    (el) => (el.textContent = persistent ? '已保存到本机浏览器' : '本次会话有效，请导出留存')
  )
function scrolling() {
  if (!animation)
    animation = requestAnimationFrame(() => {
      animation = 0
      const p = $('.progress i')
      if (p)
        p.style.transform =
          'scaleX(' +
          Math.max(
            0,
            Math.min(1, scrollY / Math.max(1, document.documentElement.scrollHeight - innerHeight))
          ) +
          ')'
    })
}
function render() {
  if (persistent) clearNotice()
  const n = chapter(),
    lab = location.hash === '#replay',
    fromReplay = lastRoute === '#replay'
  if (lab && !fromReplay) {
    origin = lastRoute
    savedTop = scrollY
  }
  close()
  destroy()
  const desk = inLeaf() ? leafRoute() : null
  knotOpen = -1
  document.documentElement.classList.toggle('darkpage', lab || !!desk?.night)

  if (n) {
    if (!state.visited.includes(n)) state.visited.push(n)
    state.last = n
    save()
  }
  app.innerHTML = desk
    ? desk.body
    : lab
      ? replay(origin)
      : n
        ? views[n]()
        : location.hash === '#threads'
          ? front()
          : firstImpression(latest())
  document.title = desk
    ? '第 124 页 · ' + desk.title
    : lab
      ? '平行实验 · 缘起经济学'
      : n
        ? pad(n) + ' ' + chapters[n - 1][0] + ' · 缘起经济学'
        : '缘起经济学 · 第 124 页'
  const curr = document.activeElement
  if (curr && curr !== document.body) curr.blur()
  window.scrollTo({ top: 0, behavior: 'instant' })
  document.documentElement.dataset.chapter = n
  destroy = desk
    ? desk.start()
    : lab
      ? mountReplay()
      : $('.press-cover')
        ? mountBook(latest())
        : $('.hero-art')
          ? animateCover($('.hero-art'), { reduced: reduce() })
          : () => {}
  soundState()
  scrolling()
  syncHint()
  if (prevChapter !== -1) {
    if (!$('.call-view,.fork-view')) chime(n - 1)
    $('h1', app)?.focus({ preventScroll: true })
  }
  prevChapter = n
  let anchor = location.hash.split('/')[1]
  if (fromReplay && location.hash === origin) window.scrollTo({ top: savedTop, behavior: 'instant' })
  else if (anchor && document.getElementById(anchor)) requestAnimationFrame(() => moveTo(anchor, true))
  lastRoute = location.hash || '#home'
}
function handleClick(e) {
  const b = e.target.closest('[data-do]')
  if (b && !b.disabled) {
    run(b.dataset.do, b, e)
    return
  }
  const a = e.target.closest('a[href^="#"]')
  if (a) {
    if (overlay.open) close()
    if (location.hash === a.hash) {
      e.preventDefault()
      const anchor = location.hash.split('/')[1]
      if (anchor) moveTo(anchor)
      else window.scrollTo({ top: 0, behavior: reduce() ? 'instant' : 'smooth' })
    }
  }
  if (overlay.open && e.target === overlay) {
    const r = overlay.getBoundingClientRect()
    if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) close()
  }
}
// WebKit synthesizes taps on the SVG descendants of these two roots.
app.addEventListener('click', handleClick)
overlay.addEventListener('click', handleClick)
overlay.addEventListener('cancel', (e) => {
  e.preventDefault()
  close()
})
document.addEventListener('input', (e) => {
  const t = e.target
  if (t.dataset.range) {
    updateRange(t)
    run('range:' + t.dataset.range, t, e)
  }
  if (t.dataset.note) {
    state.notes[+t.dataset.note] = t.value
    $$('textarea[data-note="' + t.dataset.note + '"]').forEach((a) => {
      if (a !== t) a.value = t.value
    })
    save()
    syncHint()
  }
  if (t.dataset.plan) {
    state.plan[t.dataset.plan] = t.value
    save()
    syncHint()
  }
})
document.addEventListener('keydown', (e) => {
  if (overlay.open) {
    handleModalKeys(e)
    return
  }
  if (
    e.ctrlKey ||
    e.metaKey ||
    e.altKey ||
    e.target.matches('input,textarea,select,[contenteditable]') ||
    e.defaultPrevented
  )
    return
  let n = chapter()
  if (e.key === 'Escape' && knotOpen >= 0) {
    knot(-1)
    return
  }
  if (location.hash === '#replay' && e.key !== '/') {
    replayKeys(e)
    return
  }
  if (e.key === '/') {
    e.preventDefault()
    run('search')
    return
  }
  if (/^#leaf(\/|$)/.test(location.hash)) return
  if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
    e.preventDefault()
    location.hash = n ? (e.key === 'ArrowRight' ? next(n) : prev(n)) : e.key === 'ArrowRight' ? '#1' : '#8'
  }
})
if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
window.addEventListener('hashchange', render)
window.addEventListener('scroll', scrolling, { passive: true })
window.addEventListener('resize', scrolling)
render()

// One delegated listener also covers newly rendered covers.
enableKarmaSeal(document)
