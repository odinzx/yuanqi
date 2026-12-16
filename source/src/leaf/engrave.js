// An impression is a drawing of a *reading*, not an estimate of its reliability.
// 123 ruled lines are ordered by page number along the horizontal register.
// At each selected page a red impression and a small red pin meet that register.
import { rng } from '../art.js'
const { PI, sin, cos, abs, pow, max, min } = Math
const TAU = 2 * PI
export function proofMark(c, x, y, w, h, from, to, tone, mode = 0) {
  c.save()
  c.translate(x, y)
  c.scale(w / 1400, h / 542)
  const seed = rng(from * 311 + to * 389)
  const red = '#bb3a21',
    green = '#11383a'
  const f = (from - 1) / 122,
    t = (to - 1) / 122
  const slip = { wait: 0.14, no: -0.17, yes: 0.37, trade: -0.33 }[tone] || 0
  const wave = f * 1.4 - t * 0.3
  const skew = t * 1.2 + 0.8
  const pt = (u, v, offset = 0) => {
    const angle = u * TAU
    let a = PI * 2 * v + wave
    let z = sin(a + 2 * u * PI + 0.5 * wave)
    const b = Math.pow(Math.abs(sin(u * Math.PI)), 0.65)
    const cx = 78 + 1244 * u + 14 * b * sin(2 * angle + wave)
    const cy = 258 + 87 * sin(angle + wave) * b - 95 * sin(1.6 * angle + 0.8) * b + slip * 56 * b
    const radius = (18 + 86 * b) * (1 + 0.54 * sin(angle * 2 + wave))
    const theta = angle * (1.36 + 0.22 * t) + 0.44 + f * 0.9
    const X = radius * 1.15 * cos(a + 0.8 * sin(2 * angle))
    const Y = radius * (0.68 + 0.25 * cos(angle * 3)) * sin(a + sin(angle))
    return [
      cx + X * cos(theta) - Y * sin(theta) + b * offset * X,
      cy + 0.94 * (X * sin(theta) + Y * cos(theta)) + b * offset * Y,
      z
    ]
  }
  const line = (pts, color, weight = 1, fade = 1, loop = false) => {
    c.beginPath()
    for (let [u, v] of pts) c.lineTo(u, v)
    if (loop) c.closePath()
    c.globalAlpha = fade
    c.lineWidth = weight
    c.strokeStyle = color
    c.stroke()
  }
  const disk = (u, v, r, color, fade = 1) => {
    c.beginPath()
    c.arc(u, v, r, 0, TAU)
    c.fillStyle = color
    c.globalAlpha = fade
    c.fill()
  }
  // An axial copperplate print. Fine circular rays at each fold reveal the spacing.
  c.lineJoin = 'round'
  c.lineCap = 'round'
  const sec = (i) => 78 + (1244 * (i - 1)) / 122
  line(
    [
      [28, 258],
      [1372, 258]
    ],
    green,
    1,
    0.22
  )
  for (let id = 1; id <= 123; id++) {
    const sx = sec(id)
    const long = id === from || id === to ? 15 : id % 10 === 0 ? 8 : 3
    line(
      [
        [sx, 258 - long],
        [sx, 258 + long]
      ],
      green,
      1.1,
      0.37
    )
  }
  for (let a of [0, 1]) {
    const [px, py] = pt(0.27 + a * 0.49, 0.63)
    const r = sheetClamp(43 + abs(from - to) * 0.27, 43, 86)
    c.beginPath()
    c.arc(px, py, r, 0, TAU)
    c.globalAlpha = 0.22
    c.lineWidth = 1.2
    c.setLineDash([7, 5])
    c.strokeStyle = green
    c.stroke()
    c.setLineDash([])
  }
  const X = (u) => 71 + 1258 * u
  function hank(v, spine = false) {
    const pts = []
    for (let i = 0; i <= 290; i++) {
      const u = i / 290
      const theta = u * TAU
      const c = 2 * PI * v
      let x = 0,
        y = 0
      if (mode === 1) {
        ;[x, y] = pt(u, v, 0)
        y = 264 + (y - 263) * 0.82
      } else {
        const q = u * 2 - 1
        const fat = 0.87 + 0.12 * sin(2.6 * theta + t * 8)
        const base = Math.pow(Math.max(0, sin(PI * u)), 0.44)
        const p = theta * (1.0 + 0.13 * f) + slip
        const a = c + 0.54 * sin(theta * 1.8 - 0.4) + wave
        const w = sin(p + 1.11 * a) * 21 + 40 * cos(p * 0.5 + 1.3 * a)
        x = X(u) + (95 * sin(2 * p + wave - 0.5 * a) + 72 * cos(1.5 * p + a)) * base
        y = 256 + base * (123 * sin(p + 0.06 + (v - 0.5) * skew) + 98 * cos(p * 1.91 - a + wave) + w) * fat
        if (mode === 2) {
          x = X(u) + base * 109 * cos(c + p * 1.2)
          y = 260 + base * (123 * sin(p + sin(c - 0.05) * 0.64) + 89 * cos(p * 2.17 + wave + c) + w * 0.65)
        }
        if (mode === 3) {
          x = X(u) + base * (89 * sin(c + 2 * theta) + 70 * cos(c - theta))
          y = 263 + base * (127 * sin(p + 0.72 * sin(c)) + 85 * sin(c + p * 2 + wave)) + (v - 0.5) * 54
        }
      }
      pts.push([x, Math.max(52, Math.min(469, 260 + (y - 260) * 0.872))])
    }
    return pts
  }
  for (let j = 0; j < 20; j++) {
    const n = seed()
    const path = hank(n)
    const k = 0.82 + seed() * 0.34
    line(
      path.map(([x, y]) => [x, (y - 260) * k + 271]),
      green,
      0.78,
      0.144
    )
  }
  for (let j = 0; j < 123; j++) {
    const v = j / 122,
      s = hank(v)
    const hot = Math.abs(v - f) < 0.03 || Math.abs(v - t) < 0.024
    const size = hot ? 2 : 1.07 + 1.08 * pow(sin(v * TAU + 0.4), 4)
    line(s, hot ? red : green, size, hot ? 0.7 : 0.52 - 0.13 * sin(v * TAU + 2.75))
  }
  for (let i of [from, to]) line(hank((i - 1) / 122), red, 2.3, 0.97)
  for (let i = 0; i < 460; i++) {
    const x = seed() * 1344 + 32,
      h = seed() - 0.5
    let u = (x - 20) / 1380
    const y = 262 + 110 * sin(u * TAU) + h * 283
    disk(x, y, seed() * 1.75, i % 13 === 0 ? red : green, seed() * 0.41)
  }
  for (let [i, hi] of [
    [from, false],
    [to, true]
  ]) {
    const sx = sec(i)
    const y0 = hi ? 33 : 495
    c.setLineDash([5, 5])
    line(
      [
        [sx, y0],
        [sx, 258]
      ],
      red,
      1.15,
      0.75
    )
    c.setLineDash([])
    const dir = sx > 1200 ? -1 : 1
    c.fillStyle = '#f6f2e6'
    c.globalAlpha = 0.94
    c.fillRect(dir === 1 ? sx + 11 : sx - 119, y0 - 16, 110, 32)
    disk(sx, 258, 13, '#fcf8e9')
    disk(sx, 258, 9, red)
    disk(sx, y0, 6.4, red)
    c.fillStyle = red
    c.globalAlpha = 1
    c.font = '27px Plex,monospace'
    c.textBaseline = 'middle'
    c.textAlign = dir === 1 ? 'left' : 'right'
    c.fillText('P. ' + String(i).padStart(2, '0'), sx + dir * 18, y0)
  }
  c.restore()
}
const sheetClamp = (v, a, b) => Math.min(b, Math.max(a, v))
