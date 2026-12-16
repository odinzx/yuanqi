import { createNoise2D } from 'simplex-noise'
import { Delaunay } from 'd3-delaunay'
const { PI, cos, sin, abs, sqrt, hypot, min, max, exp } = Math,
  tau = PI * 2
export function rng(seed = 17) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}
const noise = createNoise2D(rng(47))
const clip = (x) => min(1, max(0, x))
export function grain() {
  const can = document.createElement('canvas')
  can.width = can.height = 184
  const c = can.getContext('2d'),
    p = c.createImageData(184, 184),
    r = rng()
  for (let i = 0; i < p.data.length; i += 4) {
    let v = (r() + r()) * 0.5 * 255
    p.data[i] = v
    p.data[i + 1] = v
    p.data[i + 2] = v * 0.9
    p.data[i + 3] = 190
  }
  c.putImageData(p, 0, 0)
  document.documentElement.style.setProperty('--grain', 'url(' + can.toDataURL() + ')')
}
// A bundle of independent silk filaments woven around a tilted lemniscate.
// Its three branch points mark cause, meeting and visible outcome.
export function strand(t, u = 0, v = 0, phase = 0) {
  const a = cos(t),
    b = sin(t),
    c = cos(2 * t),
    d = sin(2 * t),
    e = sin(3 * t + 0.5)
  const x = 343 * a + 8 * c + 11 * b,
    y = 163 * d - 97 * a + 14 * b + 9 * e
  const dx = -343 * b - 16 * d + 11 * a,
    dy = 326 * c + 97 * b + 14 * a + 27 * cos(3 * t + 0.5)
  const L = hypot(dx, dy),
    nx = -dy / L,
    ny = dx / L
  const mult = 1.08 - 0.22 * cos(3 * t - 0.9) + 0.18 * sin(2 * t - 0.3)
  const S = 72 + 17 * sin(t * 3 + 0.56) + 9 * cos(5 * t)
  const angle = t * 2 - 1.29 + 0.28 * sin(3 * t) + phase
  let p = (sin(angle) * u + 0.19 * cos(angle) * v) * S * mult
  const q = (cos(angle) * u + 0.26 * sin(angle) * v) * mult
  const salt = noise(1.55 * a + u * 0.62, 1.55 * b + v * 0.32)
  p += 2.3 * salt + 1.2 * noise(3.6 * a + u, 3.6 * b + v * 0.15)
  return [x + nx * p + q * 15 + 3 * salt, y + ny * p - q * 27 + 3 * salt]
}
function disk(c, x, y, r, col, alpha = 1) {
  c.globalAlpha = alpha
  c.fillStyle = col
  c.beginPath()
  c.arc(x, y, max(0.01, r), 0, tau)
  c.fill()
}
function ell(c, x, y, a, b, angle, col, alpha = 1, lw = 0.65, start = 0, end = tau) {
  c.strokeStyle = col
  c.lineWidth = lw
  c.globalAlpha = alpha
  c.beginPath()
  c.ellipse(x, y, a, b, angle, start, end)
  c.stroke()
}
function stroke(c, col, alpha, lw, p) {
  c.globalAlpha = alpha
  c.strokeStyle = col
  c.lineWidth = lw
  c.beginPath()
  for (let i = 0; i < p.length; i++) {
    if (i) c.lineTo(...p[i])
    else c.moveTo(...p[i])
  }
  c.stroke()
}
const ink = '#142f37',
  red = '#c34125',
  slate = '#577476',
  gold = '#9f7851',
  paper = '#f7f5ee'
export function render(c, layout) {
  const r = rng(153)
  const normal = () => sqrt(-2 * Math.log(max(0.0001, r()))) * cos(tau * r())
  const { s, w, x: X } = layout
  // Cartographer’s pencil lines and the horizon of the engraving.
  c.save()
  ell(c, 26, -8, 432, 225, -0.34, ink, 0.28, 0.6)
  ell(c, 22, 8, 397, 200, 0.16, ink, 0.24, 0.5)
  c.setLineDash([1, 5])
  ell(c, 0, -12, 470, 222, -0.48, ink, 0.45, 0.85)
  ell(c, 211, -110, 210, 210, 0, ink, 0.4, 0.66)
  ell(c, -208, 109, 212, 212, 0, ink, 0.33, 0.65)
  c.setLineDash([])
  ell(c, 211, -110, 186, 186, 0, gold, 0.4, 0.65)
  ell(c, -208, 109, 176, 176, 0, gold, 0.34, 0.65)
  ell(c, 30, 0, 530, 156, -0.57, red, 0.42, 0.58, 0.3, 3.44)
  c.restore()
  for (const [x, y] of [
    [-371, -128],
    [28, -286],
    [211, 131],
    [-178, 316],
    [437, 28],
    [-112, -145]
  ]) {
    stroke(c, ink, 0.43, 0.65, [
      [x - 5, y],
      [x + 5, y]
    ])
    stroke(c, ink, 0.43, 0.65, [
      [x, y - 5],
      [x, y + 5]
    ])
  }
  // Faint contours wrap into the thread from the edge of the page.
  const minX = -X / s - 60,
    maxX = (w - X) / s + 60
  for (let j = 0; j < 86; j++) {
    const u = j / 86,
      pts = []
    for (let i = 0; i <= 250; i++) {
      const t = i / 250,
        x = minX + (maxX - minX) * t
      let y =
        280 -
        80 * Math.cos((x + 80) / 212) -
        0.042 * x +
        44 * sin(x / 163 + 0.2 + u * 1.13) -
        62 * sin((x + 200) / 248) +
        u * 65
      y += 35 * noise(x / 325, 2 + u * 0.51) + 3 * noise(x / 85, u * 0.5)
      const b = 310 + 64 * u + 24 * sin(x / 154)
      pts.push([x, b - 15 * Math.log1p(Math.exp((b - y) / 15))])
    }
    stroke(
      c,
      j === 76 ? red : slate,
      j === 76 ? 0.3 : 0.07 + r() * 0.09,
      j === 76 ? 0.76 : 0.38 + r() * 0.32,
      pts
    )
  }
  // The sun is described by fine pores, the shading by a field of dots.
  const sx = 180,
    sy = -116,
    rad = 82
  const g = c.createLinearGradient(sx, sy - rad, sx + rad * 0.5, sy + rad)
  g.addColorStop(0, '#bd3521')
  g.addColorStop(0.52, '#db4c2b')
  g.addColorStop(1, '#ed7444')
  disk(c, sx, sy, rad, g)
  for (let i = 0; i < 6800; i++) {
    const t = tau * r(),
      d = sqrt(r()) * rad
    disk(c, sx + cos(t) * d, sy + sin(t) * d, 0.14 + r() * 0.85, r() > 0.4 ? '#842a14' : '#ffeaca', r() * 0.22)
  }
  // A constellation of dependencies. Only near neighbours are joined.
  const pts = []
  for (let j = 0; j < 205; j++) {
    const t = r() * tau,
      [x, y] = strand(t, normal() * 0.9, normal())
    pts.push([x + 67 * normal(), y + 58 * normal()])
  }
  let tri = Delaunay.from(pts)
  for (let i = 0; i < pts.length; i++) {
    let p = pts[i]
    const a = hypot(p[0] - sx, p[1] - sy) < rad
    for (let j of tri.neighbors(i))
      if (j > i) {
        let q = pts[j],
          len = hypot(q[0] - p[0], q[1] - p[1])
        if (len < 105) stroke(c, a ? paper : ink, 0.23 * (1 - len / 125), 0.52, [p, q])
      }
    disk(c, ...p, 0.4 + r() ** 4 * 2.1, a ? paper : ink, 0.22 + r() * 0.46)
  }
  // Droplets separate from the filaments.
  for (let i = 0; i < 6400; i++) {
    const t = tau * r(),
      u = normal() * 0.96,
      [x, y] = strand(t, u, normal(), 0.12)
    const d = 15 + r() ** 4 * 70
    disk(
      c,
      x + normal() * d,
      y + normal() * d,
      0.12 + r() ** 3 * 0.9 + (r() > 0.989 ? r() * 2.3 : 0),
      r() > 0.946 ? red : ink,
      0.1 + r() * 0.65
    )
  }
  const curve = (from, to, u, v, phase, jitter = 0) => {
    const n = Math.ceil((to - from) * 94),
      p = [],
      j = r() * 45
    for (let i = 0; i <= n; i++) {
      const t = from + ((to - from) * i) / n,
        a = strand(t, u, v, phase)
      if (jitter) {
        a[0] += noise(j + cos(t) * 6, sin(t) * 6) * jitter
        a[1] += noise(cos(t) * 7, j + sin(t) * 7) * jitter
      }
      p.push(a)
    }
    return p
  }
  const inkGradient = c.createLinearGradient(-340, 180, 280, -185)
  inkGradient.addColorStop(0, '#0a2834')
  inkGradient.addColorStop(0.25, '#142f35')
  inkGradient.addColorStop(0.44, '#326064')
  inkGradient.addColorStop(0.64, '#102a35')
  inkGradient.addColorStop(1, '#14353a')
  for (let i = 0; i < 42; i++) {
    let u = (r() > 0.5 ? 1 : -1) * (1.02 + r() * 0.7)
    const t = r() * tau
    stroke(
      c,
      i % 9 === 0 ? red : ink,
      0.14 + r() * 0.42,
      i % 9 === 0 ? 0.95 : 0.3 + r() * 0.42,
      curve(t, t + 1 + r() * 3.9, u, normal() * 0.53, 0.06, 3.8)
    )
  }
  // Draw the far strand first, then the nearer one at the overpass.
  for (let n = 0; n < 1; n++) {
    let start = 0.17,
      end = tau + 0.17
    for (let j = 0; j < 285; j++) {
      const u = -1 + (2 * j) / 285,
        v = 0.49 * sin(9 * u) + normal() * 0.32
      const f = 1 - abs(u)
      let col = j % 22 === 0 ? gold : inkGradient
      if (j > 155 && j < 168) col = slate
      let alpha = 0.19 + r() * 0.5 + f * 0.22
      if (u < -0.38) alpha *= 0.54
      if (j % 23 === 0) alpha *= 0.2
      stroke(c, col, alpha, 0.31 + r() * 0.6 + f * 0.28, curve(start, end, u, v, 0, 0.47))
    }
    for (let j = 0; j < 160; j++) {
      const u = 0.06 + 0.12 * normal(),
        t = start + r() * (end - start)
      stroke(
        c,
        r() > 0.86 ? paper : ink,
        0.17 + r() * 0.64,
        0.25 + r() * 0.76,
        curve(t, min(end, t + r() * 1.62 + 0.2), u, normal() * 0.37, 0.16, 1.6)
      )
    }
    for (let j = 0; j < 139; j++) {
      const t = start + r() * (end - start),
        u = normal() * 0.74
      stroke(
        c,
        j % 12 === 0 ? gold : paper,
        0.33 + r() * 0.58,
        0.25 + r() * 0.62,
        curve(t, min(end, t + 0.06 + r() ** 2 * 1.23), u, 0, 0.02, 1.55)
      )
    }
  }
  for (let j = 0; j < 6; j++)
    stroke(c, red, 0.89 - j * 0.09, j === 0 ? 1.94 : 0.48, curve(0, tau, 0.6 + j * 0.027, 1.23, -0.64, 0.4))
  for (let j = 0; j < 1200; j++) {
    const t = r() * tau,
      [x, y] = strand(t, normal() * 0.66, normal() * 0.7)
    disk(c, x, y, 0.2 + r() ** 2 * 1.15, r() > 0.23 ? paper : '#d2a06c', 0.19 + r() * 0.68)
  }
  // Technical registration marks.
  for (const [a, b] of [
    [-372, 86],
    [283, 63],
    [73, -201],
    [-126, 280],
    [-270, -87],
    [118, 183]
  ]) {
    disk(c, a, b, 2.2, red)
    ell(c, a, b, 5, 5, 0, red, 0.67, 0.52)
  }
  c.globalAlpha = 1
}
export const knotPoints = [
  [-293, -42],
  [21, 28],
  [351, -144]
]
export function animateCover(el, { onTouch = () => {}, reduced = false } = {}) {
  const base = el.querySelector('.print'),
    live = el.querySelector('.flow'),
    nodes = [...el.querySelectorAll('.knot')]
  const ctx = base.getContext('2d'),
    pen = live.getContext('2d')
  const r = rng(9),
    dust = Array.from({ length: 260 }, (_, j) => ({
      t: r() * tau,
      u: (r() - 0.5) * 2,
      v: r() * 2 - 1,
      vx: 0.035 + r() * 0.065,
      size: 0.4 + r() ** 2 * 1.8,
      red: j % 7 === 2,
      alpha: 0.22 + r() * 0.75
    }))
  let L = {},
    frame,
    tid,
    last = 0,
    origin = performance.now(),
    pause = false,
    point = null,
    burst = -1,
    pointerGoal
  function size() {
    let w = el.clientWidth,
      h = el.clientHeight
    if (!w || !h) return
    let mobile = matchMedia('(max-width: 800px)').matches
    if (w === L.w && h === L.h && mobile === L.mobile) return
    const x = w * (mobile ? 0.496 : 0.704),
      y = h * (mobile ? 0.497 : 0.552),
      s = mobile ? min(w / 894, h / 723) : min(w / 1610, (h - 28) / 758)
    L = { w, h, x, y, s, mobile }
    for (const c of [ctx, pen]) {
      const d = min(c === ctx ? 2.5 : 1.65, max(c === ctx ? 1.6 : 1, devicePixelRatio), 4096 / w)
      c.canvas.width = Math.round(w * d)
      c.canvas.height = Math.round(h * d)
      c.setTransform(d * s, 0, 0, d * s, d * x, d * y)
    }
    render(ctx, L)
    nodes.forEach((a, i) => {
      const [u, v] = knotPoints[i]
      a.style.left = x + u * s + 'px'
      a.style.top = y + v * s + 'px'
    })
    tick(performance.now(), true)
  }
  const clear = () => {
    pen.save()
    pen.setTransform(1, 0, 0, 1, 0, 0)
    pen.clearRect(0, 0, live.width, live.height)
    pen.restore()
  }
  function tick(now, once = false) {
    if (!once) frame = requestAnimationFrame(tick)
    if (!once && (pause || now - last < 31 || !L.s)) return
    last = now
    clear()
    const t = (now - origin) * 0.001
    if (pointerGoal) {
      if (!point) point = [...pointerGoal]
      point = point.map((x, i) => x + (pointerGoal[i] - x) * 0.1)
    }
    for (let j = 0; j < dust.length; j++) {
      const it = dust[j],
        a = it.t + t * it.vx
      let [x, y] = strand(a, it.u, it.v)
      let d = point ? hypot(x - point[0], y - point[1]) : 1e3
      let g = exp((-d * d) / 13000)
      if (point) {
        x += 0.37 * g * (point[0] - x)
        y += 0.37 * g * (point[1] - y)
      }
      disk(pen, x, y, it.size + 1.13 * g, it.red ? red : paper, it.alpha * (0.75 + 0.25 * cos(a * 4 + t * 1.4)))
    }
    for (let j = 0; j < 3; j++) {
      let a = t * 0.105 + 1.53 + (j * tau) / 3
      let pos = strand(a, 0.6, 1.23, -0.64)
      for (let k = 0; k < 36; k++) {
        const q = strand(a - 0.005 * k, 0.6, 1.23, -0.64)
        disk(pen, ...q, 1.2, red, (1 - k / 36) * 0.8)
      }
      disk(pen, ...pos, 5.5, paper)
      disk(pen, ...pos, 3.7, red)
    }
    if (burst >= 0 && now - burst < 2100) {
      const q = (now - burst) / 2100
      for (let j = 0; j < 4; j++) {
        let p = clip(q * 1.38 - 0.1 * j),
          a = tau * p + 1.98
        let coords = strand(a, 0.6, 1.23, -0.64)
        disk(pen, ...coords, 13 - j * 2, red, 0.2)
        disk(pen, ...coords, 6 - j, red, 0.93)
      }
    }
    pen.globalAlpha = 1
  }
  const observer = new ResizeObserver(() => {
    clearTimeout(tid)
    tid = setTimeout(size, 95)
  })
  const move = (e) => {
    const b = el.getBoundingClientRect()
    pointerGoal = [(e.clientX - b.left - L.x) / L.s, (e.clientY - b.top - L.y) / L.s]
  }
  const leave = () => {
    pointerGoal = null
    point = null
  }
  const click = (e) => {
    burst = performance.now()
    onTouch(e)
  }
  let visibility = new IntersectionObserver((es) => (pause = !es[0].isIntersecting))
  size()
  observer.observe(el)
  visibility.observe(el)
  el.addEventListener('pointermove', move)
  el.addEventListener('pointerleave', leave)
  el.addEventListener('click', click)
  if (!reduced) frame = requestAnimationFrame(tick)
  return () => {
    observer.disconnect()
    visibility.disconnect()
    clearTimeout(tid)
    cancelAnimationFrame(frame)
    el.removeEventListener('pointermove', move)
    el.removeEventListener('pointerleave', leave)
    el.removeEventListener('click', click)
  }
}
