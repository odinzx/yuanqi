import tray from '../../assets/atelier/beads.webp'
import face from '../../assets/atelier/dial.webp'
import { $, pad, reduce } from '../ui.js'
import { clamp } from '../core.js'
import { types } from '../replay-math.js'
const image = (src) => {
  const pic = new Image()
  pic.src = src
  return pic
}
const pi = Math.PI,
  tick = pi / 12
const x = (n, r) => Math.sin(n * tick) * r
const y = (n, r) => -Math.cos(n * tick) * r

function base(width, plate) {
  const el = document.createElement('canvas')
  el.width = el.height = width
  const c = el.getContext('2d')
  c.drawImage(plate, 0, 0, width, width)
  const s = width / 2.18
  c.translate(width / 2, width / 2)
  c.scale(s, s)
  function ring(r, color, d = 0.001) {
    c.beginPath()
    c.arc(0, 0, r, 0, pi * 2)
    c.lineWidth = d
    c.strokeStyle = color
    c.stroke()
  }
  const tint = c.createRadialGradient(0, -0.1, 0, 0.035, 0, 0.4)
  tint.addColorStop(0, '#163235bb')
  tint.addColorStop(1, '#081d22ed')
  c.fillStyle = tint
  c.beginPath()
  c.arc(0, 0, 0.375, 0, pi * 2)
  c.fill()
  c.strokeStyle = '#c7ae6a45'
  c.lineWidth = 0.00084
  for (let k = 0; k < 43; k++) {
    c.beginPath()
    for (let j = 0; j <= 420; j++) {
      const t = (j / 420) * 2 * pi
      const r = 0.33 + 0.013 * Math.cos(32 * t + k * 0.24) + 0.00087 * k
      c.lineTo(r * Math.cos(t), r * Math.sin(t))
    }
    c.stroke()
  }
  for (let r of [0.313, 0.368, 0.372, 0.862]) ring(r, '#d6bc7a41')
  for (let i = 0; i < 24; i++) {
    c.save()
    c.translate(x(i, 0.872), y(i, 0.872))
    c.rotate(tick * (i <= 6 || i >= 18 ? i : i - 12))
    c.scale(0.001, 0.001)
    c.fillStyle = i % 3 ? '#edd9aa' : '#fff0c4'
    c.textAlign = 'center'
    c.textBaseline = 'middle'
    c.font = '500 49px Garamond, Times New Roman,serif'
    c.fillText(pad(i + 1), 0, 2)
    c.restore()
  }
  return el
}
function glyph(s, covered) {
  return s.miss ? 0 : covered ? 2 : s.valid ? 1 : s.useHuman ? 3 : 2
}
function cut(row, s, covered) {
  return (
    (row === 0 ? 0.672 : 0.468) + (covered ? (s.miss ? 0.111 : 0.01) : clamp((s.time - 1) / 17, 0, 1) * 0.116)
  )
}
const lens = (a, b, hidden, focus) => {
  const point = focus >= 0,
    L = point ? a.steps[focus] : a,
    R = point ? b.steps[focus] : b
  const mark = (t) =>
    point ? (hidden ? (t.miss ? '退回' : '通过') : t.time) : hidden ? t.escaped : t.minutes
  const top = point ? `${pad(focus + 1)} · ${L.title}` : hidden ? '退回单数' : '总工时'
  return `<span class="lens-caption">${top}</span><div class="lens-totals ${point && hidden ? 'words' : ''}"><b>${mark(L)}</b><i></i><b>${mark(R)}</b></div>
 <div class="lens-key"><span>外圈</span><span>内圈</span></div>
 <i class="lens-unit">${hidden ? (point ? '客户验收' : '单') : '分钟'}</i>`
}
export function chronos(node, inspect) {
  const once = reduce()
  let gone = false,
    raf = 0,
    ready = false,
    background,
    sample,
    end,
    focus = -1
  const c = node.getContext('2d'),
    baseImage = image(face),
    beads = image(tray)
  const box = $('.tally-lens'),
    sr = $('.tally-equivalent')
  let curves = [],
    before = [],
    start = 0
  function read() {
    const { a, b, blind } = sample
    box.innerHTML = lens(a, b, blind, focus)
    const point = focus >= 0
    const label = (t) =>
      point
        ? blind
          ? t.miss
            ? '退回'
            : '通过'
          : types[t.kind] + '，' + t.time + ' 分钟'
        : blind
          ? t.escaped + ' 单退回'
          : t.minutes + ' 分钟'
    const status =
      (point ? '第 ' + (focus + 1) + ' 单，' + a.steps[focus].title + '。' : '') +
      '外圈' +
      a.label +
      '，' +
      label(point ? a.steps[focus] : a) +
      '。内圈' +
      b.label +
      '，' +
      label(point ? b.steps[focus] : b) +
      '。'
    sr.textContent = status
    node.setAttribute('aria-label', status + ' 左右键选择订单，回车查账。')
  }
  function select(i) {
    if (i === focus) return
    focus = i
    if (sample) read()
    if (ready && sample && !raf) paint(end)
  }
  function paint(t) {
    if (gone || !ready || !sample) return
    const d = node.width / 2.18
    c.setTransform(1, 0, 0, 1, 0, 0)
    c.clearRect(0, 0, node.width, node.width)
    c.drawImage(background, 0, 0)
    c.translate(node.width / 2, node.width / 2)
    c.scale(d, d)
    if (focus !== -1) {
      c.beginPath()
      c.arc(0, 0, 0.925, tick * (focus - 0.5), tick * (focus + 0.5))
      c.arc(0, 0, 0.414, tick * (focus + 0.5), tick * (focus - 0.5), true)
      c.closePath()
      c.fillStyle = '#ffd77b48'
      c.fill()
      c.beginPath()
      c.arc(x(focus, 0.935), y(focus, 0.935), 0.012, 0, 2 * pi)
      c.fillStyle = '#ffedab'
      c.fill()
      c.lineWidth = 0.0038
      c.strokeStyle = '#fed789'
      c.beginPath()
      c.moveTo(x(focus, 0.406), y(focus, 0.406))
      c.lineTo(x(focus, 0.832), y(focus, 0.832))
      c.stroke()
    }
    for (let j = 0; j < 48; j++) {
      const i = j % 24,
        row = j < 24 ? 0 : 1,
        target = curves[j]
      const f = before[j] || target
      const p = t >= end ? 1 : clamp((t - start - i * 13 - row * 50) / 560, 0, 1)
      const k = p === 1 ? 1 : 1 - Math.exp(-6 * p) * Math.cos(7.9 * p)
      const r = f.r + (target.r - f.r) * k
      const size = (i === focus ? 0.139 : 0.11) * (row ? 0.947 : 1)
      const u = x(i, r),
        v = y(i, r)
      c.save()
      c.translate(u, v)
      const shadow = c.createRadialGradient(0.012, 0.018, 0, 0.012, 0.018, size * 0.64)
      shadow.addColorStop(0, '#020303fa')
      shadow.addColorStop(0.44, '#050505b8')
      shadow.addColorStop(1, '#01010100')
      c.fillStyle = shadow
      c.fillRect(-size * 0.7, -size * 0.7, size * 1.55, size * 1.55)
      if (target.color === 0) {
        c.beginPath()
        c.arc(0, 0, 0.05, 0, pi * 2)
        c.strokeStyle = '#ffab6c'
        c.lineWidth = 0.0015
        c.stroke()
      }
      if (f.color !== target.color && p < 0.5) {
        c.drawImage(beads, f.color * 144, row * 144, 144, 144, -size / 2, -size / 2, size, size)
        c.globalAlpha = p * 2
      }
      c.drawImage(beads, target.color * 144, row * 144, 144, 144, -size / 2, -size / 2, size, size)
      c.restore()
    }
    // A fixed strip of reflected light lies over the enamel.
    c.beginPath()
    c.arc(0, 0, 0.914, 0, 2 * pi)
    const reflection = c.createLinearGradient(-0.76, -0.63, 0.82, 0.41)
    ;[
      [0, '#fffac315'],
      [0.18, '#fff9d512'],
      [0.28, '#ffe8b30c'],
      [0.4, '#ffefb400'],
      [0.7, '#ffe8b500'],
      [0.94, '#f9e5bc0e'],
      [1, '#fff6d600']
    ].forEach(([v, g]) => reflection.addColorStop(v, g))
    c.fillStyle = reflection
    c.fill()
  }
  function loop(t) {
    raf = 0
    if (gone) return
    paint(t)
    if (t < end) raf = requestAnimationFrame(loop)
  }
  function update(a, b, blind = false, fast = false) {
    const entry = !sample
    sample = { a, b, blind }
    before = curves
    curves = [a, b].flatMap((series, row) =>
      series.steps.map((s) => ({ r: cut(row, s, blind), color: glyph(s, blind) }))
    )
    if (entry) before = curves.map((item, i) => ({ color: 2, r: i < 24 ? 0.672 : 0.468 }))
    start = performance.now()
    end = fast || once ? start : start + 918
    focus = -1
    read()
    cancelAnimationFrame(raf)
    raf = 0
    if (ready) loop(start)
  }
  function resize() {
    if (gone || !ready) return
    const w = Math.min(
      1840,
      Math.max(620, Math.round(node.getBoundingClientRect().width * Math.max(2, devicePixelRatio)))
    )
    if (node.width === w && background) return
    node.width = node.height = w
    background = base(w, baseImage)
    if (sample) paint(end)
  }
  const obs = new ResizeObserver(resize)
  obs.observe(node)
  Promise.all([baseImage.decode(), beads.decode(), document.fonts.ready])
    .then(() => {
      if (gone) return
      ready = true
      resize()
      if (sample) loop(performance.now())
    })
    .catch(() => {
      node.classList.add('dial-disabled')
    })
  const get = (e) => {
    const rect = node.getBoundingClientRect(),
      x = (e.clientX - rect.left) / rect.width - 0.5,
      y = (e.clientY - rect.top) / rect.height - 0.5,
      r = Math.hypot(x, y)
    return r > 0.177 && r < 0.476 ? (Math.round(Math.atan2(x, -y) / tick) + 24) % 24 : -1
  }
  node.onpointermove = (e) => {
    if (e.pointerType !== 'touch') select(get(e))
  }
  node.onpointerleave = () => {
    if (!node.matches(':focus-visible')) select(-1)
  }
  node.onclick = (e) => {
    const i = get(e)
    if (i >= 0) select(i)
    inspect(i)
  }
  node.onkeydown = (e) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault()
      e.stopPropagation()
      select(focus < 0 ? (e.key === 'ArrowRight' ? 0 : 23) : (focus + (e.key === 'ArrowRight' ? 1 : 23)) % 24)
    } else if (e.key === 'Escape') select(-1)
    else if (e.key === ' ' || e.key === 'Enter') {
      e.preventDefault()
      inspect(focus)
    }
  }
  node.onblur = () => select(-1)
  node.onfocus = () => {
    if (node.matches(':focus-visible') && focus < 0) select(0)
  }
  return {
    update,
    drop() {
      gone = true
      cancelAnimationFrame(raf)
      obs.disconnect()
    }
  }
}
