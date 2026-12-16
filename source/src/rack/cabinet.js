import face from '../../assets/rack/front.webp'
import flips from '../../assets/rack/hinge.webp'
import reverse from '../../assets/rack/rear.webp'
import { $, $$, reduce } from '../ui.js'
import { floor, address } from './math.js'

const pivots = Array.from(floor, (d, i) => [
  5.12 + ((i % 4) - 1.5) * 2.23,
  3.89 + (Math.floor(i / 4) - 1) * 2.088
])
const coords = (i) => '--x:' + (pivots[i][0] / 10.24) * 100 + '%;--y:' + (pivots[i][1] / 7.68) * 100 + '%'
export const board = `<div class="room-cabinet" role="group" aria-label="按选择顺序申请取消叫醒。再按一次可撤回">
  <img src="${face}" draggable="false" alt="">
  <canvas aria-hidden="true"></canvas>
  ${[...floor].map((d, i) => `<button data-tag="${d}" style="${coords(i)}" aria-pressed="false" aria-label="${address(d)} 室"><i></i><span>${address(d)}</span></button>`).join('')}
</div>`

// All moving images are views of the same mesh. First and last positions use
// double resolution. Only the lit cell is redrawn, without touching the rest.
export function cabinet(host) {
  const canvas = $('canvas', host)
  const ctx = canvas.getContext('2d')
  const buttons = $$('[data-tag]', host)
  const back = new Image(),
    spin = new Image()
  const current = new Float32Array(12),
    target = new Float32Array(12),
    rendered = new Int8Array(12)
  let raf = 0,
    dead = false,
    then = 0,
    first = true
  const draw = (i, f) => {
    const pp = canvas.width / 10.24
    const [x, y] = pivots[i]
    const u = (x - 1.08) * pp,
      v = (y - 0.84) * pp,
      w = 2.16 * pp,
      h = 1.68 * pp
    ctx.clearRect(Math.floor(u) - 2, Math.floor(v) - 2, w + 6, h + 6)
    if (f === 18) ctx.drawImage(back, (i % 4) * 432, Math.floor(i / 4) * 336, 432, 336, u, v, w, h)
    else if (f) ctx.drawImage(spin, i * 216, (f - 1) * 168, 216, 168, u, v, w, h)
    rendered[i] = f
  }
  function advance(now) {
    raf = 0
    if (dead || !back.naturalWidth || !ctx) return
    const amount = reduce() || !spin.naturalWidth ? 1 : Math.min(0.24, Math.max(0, now - then) / 435)
    then = now
    let pending = false
    for (let i = 0; i < 12; i++) {
      const a = current[i],
        b = target[i],
        v = a < b ? Math.min(b, a + amount) : Math.max(b, a - amount)
      current[i] = v
      if (v !== b) pending = true
      const f = Math.round(18 * (0.5 - 0.5 * Math.cos(v * Math.PI)))
      if (f !== rendered[i]) draw(i, f)
    }
    if (pending) raf = requestAnimationFrame(advance)
  }
  function drawAll() {
    if (dead || !ctx) return
    const w = Math.max(
      800,
      Math.min(2304, 4 * Math.ceil((host.clientWidth * (window.devicePixelRatio || 1)) / 4))
    )
    if (canvas.width !== w) {
      canvas.width = w
      canvas.height = w * 0.75
      ctx.imageSmoothingQuality = 'high'
      rendered.fill(0)
    }
    if (!raf) advance(performance.now())
  }
  back.onload = drawAll
  back.onerror = () => host.classList.add('simple-tags')
  back.src = reverse
  const preference = matchMedia('(prefers-reduced-motion:reduce)')
  const loadMotion = () => {
    if (!preference.matches && !spin.src) spin.src = flips
    if (preference.matches) drawAll()
  }
  spin.onload = () => {
    if (!dead) host.dataset.motion = 'ready'
  }
  preference.addEventListener('change', loadMotion)
  loadMotion()
  const observer = new ResizeObserver(drawAll)
  observer.observe(host)
  const fail = () => {
    if (!dead) host.classList.add('simple-tags')
  }
  const image = $('img', host)
  if (!ctx || (image.complete && !image.naturalWidth)) fail()
  image.addEventListener('error', fail)
  drawAll()
  return {
    paint(order, passed, missed) {
      for (let i = 0; i < buttons.length; i++) {
        const el = buttons[i],
          d = floor[i],
          n = order.indexOf(d)
        const state = missed.includes(d) ? 'miss' : passed.includes(d) ? 'pass' : ''
        const title =
          address(d) +
          ' 室' +
          (n < 0 ? '，预约叫醒' : '，第 ' + (n + 1) + ' 个申请取消') +
          (state === 'miss' ? '，误响' : state === 'pass' ? '，已验证取消' : '')
        el.setAttribute('aria-pressed', String(n >= 0))
        el.setAttribute('aria-label', title)
        el.title = title
        el.dataset.bulb = state
        target[i] = n >= 0 ? 1 : 0
        if (first || reduce()) current[i] = target[i]
      }
      first = false
      if (!raf) {
        then = performance.now()
        advance(then)
      }
    },
    stop() {
      dead = true
      cancelAnimationFrame(raf)
      observer.disconnect()
      image.removeEventListener('error', fail)
      preference.removeEventListener('change', loadMotion)
      spin.onload = back.onload = back.onerror = null
    }
  }
}
