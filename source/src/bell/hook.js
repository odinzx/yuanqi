import table from '../../assets/bell/felt.webp'
import { $, reduce, ico } from '../ui.js'
import { clamp } from '../core.js'
import { lift } from './stills.js'
import { peal, lever, silence } from './tone.js'
const first = `<div class="call-overline">夜班　/　第一天　<i>05 : 01</i></div>
<h1 tabindex="-1">客人醒了。</h1>
<p class="call-caption">清晨五点零一分，<br>前台接到一通来自 <b>508</b> 房的电话。</p>`
const second = `<div class="call-overline">来电　/　<i>508</i> 房</div>
<h1 class="on-line" tabindex="-1"><span>「我昨晚就</span><br>取消叫醒了呀。」</h1>
<p class="call-caption">昨晚十一点，前台记下了取消。<br>今早五点，总机还是拨了出去。</p>`
const start = `<button class="brass-go" data-hoist>${ico('Phone', 19)} 接听</button><span class="pull-label">或向上拖起听筒</span>`
const advance = `<a href="#leaf/call/log" class="brass-go">看第二天的日报 ${ico('ArrowRight', 19)}</a><button class="quiet-key" data-hoist>放下听筒</button>`
export const reception = () => `<main id="main" class="bell-entry">
<div class="before-dawn">
 <div class="greeting-text" aria-live="polite" aria-atomic="true">${first}</div>
 <div class="phone-tools">${start}</div>
</div>
<div class="telephone-lot">
 <button type="button" class="receiver" style="--felt:url('${table}')" aria-label="接听 508 房来电" aria-pressed="false">
 <img class="bakelite" src="${lift[0]}" draggable="false" alt="">
 <div class="pull-telltale" aria-hidden="true"></div>
 </button>
</div></main>`

export function cradle() {
  const phone = $('.receiver'),
    img = $('.bakelite'),
    tools = $('.phone-tools'),
    greeting = $('.greeting-text')
  let frame = 0,
    raised = false,
    down,
    raf = 0,
    last = 0,
    aim = 0,
    held = false,
    active = true
  const frames = new Map()
  const request = (k) => {
    if (k < 0 || k > 32) return
    if (frames.has(k)) return frames.get(k)
    const pic = new Image()
    pic.decoding = 'async'
    frames.set(k, pic)
    pic.onload = () => {
      if (active && k === last) img.src = lift[k]
    }
    pic.src = lift[k]
    return pic
  }
  function warm(center = 0, sign = 1) {
    if (reduce()) return
    for (let i = 0; i <= 7; i++) request(center + sign * i)
    for (let [id, p] of frames) {
      if (id !== 32 && id !== 0 && Math.abs(id - center) > 9) {
        p.onload = null
        frames.delete(id)
      }
    }
  }
  const place = (u) => {
    let n = Math.round(clamp(u, 0, 1) * 32)
    const dir = n < last ? -1 : 1
    frame = u
    last = n
    const pic = request(n)
    if (pic?.complete && pic.naturalWidth && img.getAttribute('src') !== lift[n]) img.src = lift[n]
    phone.style.setProperty('--grip', String(u))
    warm(n, dir)
  }
  const move = (goal) => {
    const t0 = performance.now()
    cancelAnimationFrame(raf)
    const a = frame
    raised = !!goal
    aim = goal
    const duration = reduce() ? 0 : Math.abs(goal - a) * (goal ? 930 : 747)
    const f = (now) => {
      const x = duration ? clamp((now - t0) / duration, 0, 1) : 1
      place(a + (goal - a) * x)
      if (x < 1) raf = requestAnimationFrame(f)
      else {
        raf = 0
        phone.classList.remove('in-transit')
      }
    }
    phone.classList.add('in-transit')
    phone.setAttribute('aria-pressed', String(raised))
    phone.setAttribute('aria-label', raised ? '放下听筒' : '接听 508 房来电')
    const change = !!$('.on-line') !== raised
    if (change) {
      silence()
      lever(raised)
      const focus = document.activeElement !== phone
      greeting.innerHTML = raised ? second : first
      tools.innerHTML = raised ? advance : start
      if (focus) $('h1', greeting).focus({ preventScroll: true })
    }
    f(t0)
  }
  tools.addEventListener('click', (e) => {
    if (e.target.closest('[data-hoist]')) move(1 - aim)
  })
  phone.addEventListener('pointerenter', () => warm(last, aim ? -1 : 1))
  phone.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0) return
    cancelAnimationFrame(raf)
    down = { y: e.clientY, u: frame, id: e.pointerId, threshold: Math.max(70, phone.clientHeight * 0.29) }
    held = false
    phone.setPointerCapture(e.pointerId)
    phone.classList.add('is-lifted')
  })
  phone.addEventListener('pointermove', (e) => {
    if (!down || e.pointerId !== down.id) return
    const dy = down.y - e.clientY
    if (Math.abs(dy) > 6) held = true
    if (held) {
      const q = clamp(down.u + dy / down.threshold, 0, 1)
      place(reduce() ? Math.round(q) : q)
    }
  })
  const up = (e) => {
    if (!down || e.pointerId !== down.id) return
    down = null
    phone.classList.remove('is-lifted')
    if (e.type === 'pointerup' && held) move(frame > (aim ? 0.73 : 0.27) ? 1 : 0)
    else if (e.type !== 'pointerup') move(aim)
  }
  for (let type of ['pointerup', 'lostpointercapture', 'pointercancel']) phone.addEventListener(type, up)
  phone.addEventListener('click', (e) => {
    if (e.detail === 0 || !held) move(1 - aim)
    held = false
  })
  function call() {
    if (!raised) peal()
  }
  document.addEventListener('call-unmute', call)
  request(0)
  request(32)
  warm(0)
  call()
  return () => {
    silence()
    active = false
    cancelAnimationFrame(raf)
    document.removeEventListener('call-unmute', call)
    for (const p of frames.values()) p.onload = null
    frames.clear()
  }
}
