// Print room in 1920 x 1080 coordinates. Ink geometry and the clock are
// deliberately separate from the evidence model, shared with the reader.
export const w = 1920,
  h = 1080,
  pi = Math.PI
export const dark = '#0b272a',
  ink = '#14343a',
  black = '#121e21',
  muted = '#40585a',
  silver = '#aec6c2',
  rust = '#b0381d',
  amber = '#f5b273',
  gold = '#eac08a',
  milk = '#fff4da',
  chalk = '#fffcef',
  light = '#efebdf'
export const canvas = document.querySelector('canvas'),
  c = canvas.getContext('2d', { alpha: false, willReadFrequently: false })
canvas.width = w
canvas.height = h
export const sat = (x) => Math.min(1, Math.max(0, x))
export const ease = (t) => ((t = sat(t)), t * t * t * (10 + t * (-15 + 6 * t)))
export const line = (t, a, b) => sat((t - a) / (b - a))
export const beat = (t, a, b) => ease(line(t, a, b))
export const mix = (a, b, t) => a + (b - a) * t
export const remap = (t, a, b, l, r) => mix(l, r, beat(t, a, b))
export const pad = (n) => String(n).padStart(2, '0')
export const layer = (fn) => {
  c.save()
  fn()
  c.restore()
}
export const withInk = (a, fn) => {
  if (a > 0.0005)
    layer(() => {
      c.globalAlpha *= sat(a)
      fn()
    })
}
export function at(x, y, rotation, fn, z = 1) {
  layer(() => {
    c.translate(x, y)
    if (rotation) c.rotate(rotation)
    if (z !== 1) c.scale(z, z)
    fn()
  })
}
export const appear = (t, a, x, y, fn, dur = 0.61, rise = 28) => {
  const k = beat(t, a, a + dur)
  withInk(k, () => at(x, y + (1 - k) * rise, 0, fn))
}
export function place(img, x, y, width, height = (img.height * width) / img.width) {
  c.drawImage(img, x, y, width, height)
}
export function box(x, y, w, h, fill, r = 0, stroke = null, pen = 1) {
  if (!r && !stroke) {
    c.fillStyle = fill
    c.fillRect(x, y, w, h)
    return
  }
  c.beginPath()
  c.roundRect(x, y, w, h, r)
  if (fill) {
    c.fillStyle = fill
    c.fill()
  }
  if (stroke) {
    c.strokeStyle = stroke
    c.lineWidth = pen
    c.stroke()
  }
}
export const grad = (x, y, x1, y1, stops) => {
  const g = c.createLinearGradient(x, y, x1, y1)
  stops.forEach(([p, col]) => g.addColorStop(p, col))
  return g
}
export const path = (x1, y1, x2, y2, col, width = 1, k = 1, dash = []) => {
  if (k <= 0) return
  c.beginPath()
  c.moveTo(x1, y1)
  c.lineTo(mix(x1, x2, k), mix(y1, y2, k))
  c.strokeStyle = col
  c.lineWidth = width
  if (dash.length) c.setLineDash(dash)
  c.stroke()
  if (dash.length) c.setLineDash([])
}
export function disk(x, y, r, col, stroke = null, pen = 1, a = 0, b = pi * 2) {
  c.beginPath()
  c.arc(x, y, r, a, b)
  if (col) {
    c.fillStyle = col
    c.fill()
  }
  if (stroke) {
    c.lineWidth = pen
    c.strokeStyle = stroke
    c.stroke()
  }
}
export function halo(x, y, r, color, a = 1) {
  withInk(a, () => {
    const g = c.createRadialGradient(x, y, 0, x, y, r)
    g.addColorStop(0, color)
    g.addColorStop(1, color.slice(0, 7) + '00')
    box(x - r, y - r, 2 * r, 2 * r, g)
  })
}
export function shadow(dx, dy, r, col) {
  c.shadowOffsetX = dx
  c.shadowOffsetY = dy
  c.shadowBlur = r
  c.shadowColor = col
}
const faces = { song: 'Book', hei: 'Job', num: 'Old', italic: 'Poet', key: 'Plex' }
const numerals = [400, 500, 600]
export const checks = []
export let inspect = false
export const audit = (mode) => {
  inspect = mode
}
export function text(str, x, y, size, fill = ink, opt = {}) {
  const {
    face = 'song',
    weight = face === 'key' ? 400 : 500,
    align = 'left',
    space = 0,
    limit = 0,
    max = 0
  } = opt
  c.font = `${weight} ${size}px ${faces[face]},Book`
  c.textAlign = align
  c.textBaseline = 'alphabetic'
  c.letterSpacing = space + 'px'
  c.fillStyle = fill
  let measure
  if (inspect || limit) measure = c.measureText(str)
  if (inspect) {
    const m = c.getTransform(),
      adjust = limit && measure.width > limit ? limit / measure.width : 1,
      list = [
        x - adjust * measure.actualBoundingBoxLeft,
        y - measure.actualBoundingBoxAscent,
        x + adjust * measure.actualBoundingBoxRight,
        y + measure.actualBoundingBoxDescent
      ]
    const a = new DOMPoint(list[0], list[1]).matrixTransform(m)
    const b = new DOMPoint(list[2], list[3]).matrixTransform(m)
    if (
      c.globalAlpha > 0.5 &&
      (a.x < 4 ||
        a.y < 4 ||
        b.x > canvas.width - 4 ||
        b.y > canvas.height - 4 ||
        adjust < 0.84 ||
        (max && measure.width > max))
    )
      checks.push([
        String(str),
        Math.round(measure.width),
        Math.round(a.x),
        Math.round(b.x),
        Math.round(a.y),
        Math.round(b.y),
        limit,
        max
      ])
  }
  if (limit) c.fillText(str, x, y, limit)
  else c.fillText(str, x, y)
  c.letterSpacing = '0px'
}
export function num(s, x, y, size, col = ink, align = 'left', style = {}) {
  text(String(s), x, y, size, col, { face: 'num', align, ...style })
}
export function label(s, x, y, size, col = muted, align = 'left', space = 2, weight = 470, limit = 0) {
  text(s, x, y, size, col, { face: 'hei', space, weight, align, limit })
}
export function micro(s, x, y, size, col = muted, align = 'left', space = 2) {
  text(s, x, y, size, col, { face: 'key', space, align })
}
export function song(s, x, y, size, col = ink, align = 'left', space = 3, weight = 498, limit = 0) {
  text(s, x, y, size, col, { face: 'song', space, weight, align, limit })
}
export function italic(s, x, y, size, col = ink, align = 'left', space = 1) {
  text(s, x, y, size, col, { face: 'italic', space, align })
}
export const images = {}
const paths = {}
export function title(which, x, y, width, col, step = 1) {
  const q = paths[which]
  at(
    x,
    y,
    0,
    () => {
      c.fillStyle = col
      q.paths.forEach((p, i) => {
        let value = beat(step, i * 0.108, i * 0.108 + 0.632)
        withInk(value, () => at(0, 70 * (1 - value), 0, () => c.fill(p)))
      })
    },
    width / q.w
  )
}
export async function mount(photo, type) {
  for (const [name, s] of Object.entries(type))
    paths[name] = {
      ...s,
      paths: Array.from(s.outline.matchAll(/<path d="([^"]+)"/g), ([_, p]) => new Path2D(p))
    }
  await Promise.all(
    Object.entries(photo).map(async ([key, url]) => {
      const a = new Image()
      a.src = url
      await a.decode()
      images[key] = a
    })
  )
}
const makeVeil = () => {
  const plate = document.createElement('canvas')
  plate.width = w
  plate.height = h
  const g = plate.getContext('2d'),
    im = g.createImageData(w, h)
  let seed = 628348
  function noise() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967295
  }
  for (let j = 0; j < w * h; j++) {
    const v = Math.floor(127 + (noise() + noise() + noise() - 1.5) * 81)
    im.data.set([v, v, v, 255], j * 4)
  }
  g.putImageData(im, 0, 0)
  return plate
}
const veil = makeVeil()
export function fleck(alpha = 0.088) {
  layer(() => {
    c.globalAlpha *= alpha
    c.globalCompositeOperation = 'overlay'
    place(veil, 0, 0, w)
  })
}
export function paper(lum = 0) {
  box(
    0,
    0,
    w,
    h,
    grad(
      90,
      0,
      1630,
      h,
      lum
        ? [
            [0, '#e8dec6'],
            [0.42, '#faf4e5'],
            [1, '#dfd6c1']
          ]
        : [
            [0, '#ede8d8'],
            [0.48, '#f9f6ee'],
            [1, '#ebe7d9']
          ]
    )
  )
}
export function dusk(v = 0) {
  box(
    0,
    0,
    w,
    h,
    grad(
      w,
      h,
      0,
      0,
      !v
        ? [
            [0, '#040d10'],
            [0.58, '#0e282b'],
            [1, '#171d1c']
          ]
        : [
            [0, '#040b10'],
            [0.58, '#08202b'],
            [1, '#081319']
          ]
    )
  )
  halo(50, 246, 1260, !v ? '#79462161' : '#4b563e61')
  halo(1641, 891, 1135, '#16475275')
}
export function imprint(x, y, scale, col, lineWidth = 1.64) {
  at(
    x,
    y,
    0,
    () => {
      c.beginPath()
      for (let i = 0; i <= 160; i++) {
        const a = (i * pi) / 80
        c.lineTo(39 * Math.sin(a), 18 * Math.sin(2 * a))
      }
      c.strokeStyle = col
      c.lineWidth = lineWidth
      c.stroke()
    },
    scale
  )
}
export function slashed(x, y, a, r, col, k = 1) {
  const X = Math.cos(a) * r,
    Y = Math.sin(a) * r
  path(x - X, y - Y, x + X, y + Y, col, 4, k)
}
export function seal(t, word, hint, x, y, r, col = rust, rotate = -0.188) {
  const f = beat(t, 0, 0.191)
  withInk(f, () =>
    at(
      x,
      y,
      rotate,
      () => {
        disk(0, 0, r, null, col, 3.4)
        disk(0, 0, r - 7, null, col, 1.14)
        song(word, 0, 6, r * 0.52, col, 'center', 1.5, 611)
        path(-r * 0.7, r * 0.2, r * 0.7, r * 0.2, col, 1.31)
        micro(hint, 0, r * 0.528, r * 0.204, col, 'center', 0.8)
        imprint(0, -r * 0.547, r / 184, col, 4.52)
      },
      1 + 0.19 * (1 - f)
    )
  )
}
export function ticket(x, y, W, H, angle, body, shade = 0) {
  at(x, y, angle, () => {
    layer(() => {
      shadow(4, 14, 36, '#03171c49')
      box(0, 0, W, H, '#f6f0dc', 1.41)
    })
    layer(() => {
      shadow(1, 3, 4, '#0c160c77')
      box(
        0,
        0,
        W,
        H,
        grad(
          0,
          0,
          W,
          H,
          shade === 1
            ? [
                [0, '#f1edd7'],
                [0.56, '#fcf8e8'],
                [1, '#e0d3b9']
              ]
            : [
                [0, '#fffcf3'],
                [0.682, '#efeadd'],
                [1, '#e5ddca']
              ]
        ),
        1.65
      )
    })
    box(19, 21, W - 38, H - 42, null, 2, '#6e635335', 1.27)
    body(W, H)
  })
}
export const cue = (t, text1, text2 = '', edge = 0) => {
  const y = 1006
  appear(
    t,
    0,
    960,
    y,
    () => {
      song(text1, 0, text2 ? -25 : 0, text2 ? 43 : 46, edge ? ink : milk, 'center', 2, 506, 1690)
      if (text2) label(text2, 0, 46, 26, edge ? muted : silver, 'center', 2, 432, 1630)
    },
    0.57,
    17
  )
}
