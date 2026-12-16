import { topics, scenario } from '../src/reprise/conditions.js'
import { guides, holes, seal, register, size } from '../src/reprise/register.js'
const TAU = 2 * Math.PI
const channels = [
  {
    solid: '#103d40',
    solid2: '#184b4c',
    line: '#81aa98',
    gold: '#f5c58a',
    text: '#092d32',
    pearl: '#fcf1cc',
    accent: '#b03314',
    spray: '#eef0df'
  },
  {
    solid: '#742f20',
    solid2: '#883322',
    line: '#cc8b68',
    gold: '#ffd697',
    text: '#57221c',
    pearl: '#fff3d3',
    accent: '#11605e',
    spray: '#f9e1c8'
  }
]
function press(c, p) {
  const dot = (x, y, r, fill, line = null, w = 1) => {
    c.beginPath()
    c.arc(x, y, r, 0, TAU)
    if (fill) {
      c.fillStyle = fill
      c.fill()
    }
    if (line) {
      c.strokeStyle = line
      c.lineWidth = w
      c.stroke()
    }
  }
  const box = (x, y, w, h, color) => {
    c.fillStyle = color
    c.fillRect(x, y, w, h)
  }
  const path = (color, l, d) => {
    c.lineWidth = l
    c.strokeStyle = color
    if (typeof d === 'string') c.stroke(new Path2D(d))
    else c.stroke(d)
  }
  const line = (color, l, x, y, u, v) => path(color, l, `M${x} ${y}L${u} ${v}`)
  const text = (t, x, y, font, n, color = p.text, align = 'left', max = 999, spacing = 0, w = 500) => {
    c.save()
    c.fillStyle = color
    c.textAlign = align
    c.font = `${w} ${n}px "${font}",serif`
    c.letterSpacing = spacing + 'px'
    c.fillText(t, x, y, max)
    c.restore()
  }
  const polar = (a, r) => [r * Math.cos(a), r * Math.sin(a)]
  const disc = (x, y, r, n, twist, amount, col) => {
    const path = new Path2D()
    for (let i = 0; i <= 504; i++) {
      const a = (i * TAU) / 504
      const [u, v] = polar(a, r + Math.cos(n * a + twist) * amount)
      path.lineTo(x + u, y + v)
    }
    c.lineWidth = 1.2
    c.strokeStyle = col
    c.stroke(path)
  }
  const loop = (x, y, scale, color, w = 3) => {
    c.save()
    c.translate(x, y)
    c.scale(scale, scale)
    path(color, w, 'M0 0C-45 -58 -75 -15 -64 12C-58 28 -35 40 0 0C35 -40 58 -28 64 -12C75 15 45 58 0 0Z')
    c.restore()
  }
  const optic = (plate, x, y, height, color) => {
    c.save()
    c.translate(x, y)
    c.scale(height / plate.h, height / plate.h)
    c.fillStyle = color
    for (const [, path] of plate.outline.matchAll(/ d="([^"]+)"/g)) c.fill(new Path2D(path))
    c.restore()
  }
  function rose(second) {
    c.save()
    c.translate(725, 241)
    for (let j = 0; j < 21; j++) disc(0, 0, 155 + 0.5 * j, 24, 0.31 * j, 13, p.line + 'ca')
    for (const r of [145, 148, 179, 183]) dot(0, 0, r, null, p.gold, r === 145 ? 2.5 : 1)
    for (let j = 0; j < 120; j++) {
      const a = (TAU * j) / 120
      line(p.pearl + 'bc', j % 5 ? 1 : 1.9, ...polar(a, 141), ...polar(a, j % 5 ? 137 : 132))
    }
    if (second) {
      for (let j = 0; j < 28; j++) disc(0, 0, 90 + j * 1.39, 12, 0.31 * j, 10, p.line)
      c.rotate(-0.09)
      c.fillStyle = p.solid
      c.fillRect(-111, -71, 222, 142)
      path(p.pearl, 3, 'M-111 -71H111V71H-111Z M-111 -71L0 19L111 -71 M-111 71L-21 1M111 71L21 1')
      path(p.gold, 1, 'M-105 -65H105V65H-105Z M-111 -63L0 27L111 -63M-111 63L-26 -3M111 63L26 -3')
      for (let j = 0; j < 17; j++) {
        line(p.gold + '4c', 1, -101, -51 + 6.04 * j, -35 - Math.abs(8 - j) * 7.33, -6 + 0.85 * j)
        line(p.gold + '4c', 1, 101, -51 + 6.04 * j, 35 + Math.abs(8 - j) * 7.33, -6 + 0.85 * j)
      }
      dot(0, 17, 33, p.solid, p.gold, 1.4)
      disc(0, 17, 27, 11, 0.2, 1.7, p.gold)
      dot(0, 17, 22, p.gold)
      loop(0, 17, 0.256, p.solid, 8)
    } else {
      for (let j = 0; j < 10; j++) {
        const a = (TAU * (j + 0.55)) / 11
        const [x, y] = polar(a, 102)
        dot(x, y, 24.1, p.solid, p.gold, 1.7)
        dot(x, y, 20, p.gold)
        text(String((10 - j) % 10), x + 0.5, y + 10, 'Old', 34, p.solid, 'center')
      }
      for (let j = 0; j < 17; j++) disc(0, 0, 60 + 0.5 * j, 18, 0.3 * j, 6, p.line)
      dot(0, 0, 55, p.solid, p.gold, 2)
      text('508', 0, 9, 'Old', 48, p.pearl, 'center')
      loop(0, 31, 0.265, p.gold, 5)
      path(p.pearl, 4.9, 'M89 -44L129 -64L134 -50L94 -42Z')
    }
    c.restore()
  }
  return { box, dot, text, path, line, loop, optic, rose }
}
let grain
function paperGrain() {
  if (grain) return grain
  grain = document.createElement('canvas')
  grain.width = grain.height = 352
  const ctx = grain.getContext('2d')
  const data = ctx.createImageData(352, 352)
  let k = 604124
  const r = () => {
    k = (Math.imul(1664525, k) + 1013904223) >>> 0
    return k / 4294967296
  }
  for (let i = 0; i < data.data.length; i += 4) {
    const a = r()
    data.data[i] = data.data[i + 1] = data.data[i + 2] = a < 0.5 ? 18 : 255
    data.data[i + 3] = r() > 0.79 ? Math.floor(13 * r()) : 0
  }
  ctx.putImageData(data, 0, 0)
  return grain
}
function punch(c) {
  c.save()
  c.globalCompositeOperation = 'destination-out'
  c.fillStyle = '#000'
  for (const y of [0, 1600]) {
    for (let i = 0; i < 32; i++) {
      c.beginPath()
      c.arc(15 + 30 * i, y, 7, 0, TAU)
      c.fill()
    }
  }
  for (const x of [0, 960]) {
    for (const y of [0, 472, 1332, 1600]) {
      c.beginPath()
      c.arc(x, y, y === 472 || y === 1332 ? 23 : 26, 0, TAU)
      c.fill()
    }
  }
  c.restore()
}
export async function typeReady() {
  const fonts = ['515 33px Book', '463 20px Job', '500 44px Old', '500 39px Poet', '400 29px Plex']
  await Promise.all(fonts.map((x) => document.fonts.load(x)))
  await document.fonts.ready
}
export function printTicket(t, masters, canvas, scale = 2) {
  const [w, h] = size,
    second = !!t.film,
    p = channels[t.film]
  canvas.width = scale * w
  canvas.height = scale * h
  const c = canvas.getContext('2d')
  c.scale(scale, scale)
  const { box, dot, text, path, line, loop, optic, rose } = press(c, p)
  const wash = c.createLinearGradient(0, 340, 893, 1160)
  wash.addColorStop(0, p.spray)
  wash.addColorStop(0.5, '#fff2d9')
  wash.addColorStop(1, '#f2e8cf')
  box(0, 0, w, h, wash)
  box(0, 0, w, 472, p.solid)
  box(0, 1332, w, h - 1332, p.solid)
  for (let a = 0; a < 37; a++) {
    let d = new Path2D()
    for (let x = 0; x <= w; x += 4) {
      const y = 285 + a * 4.03 + 42 * Math.cos(x / 160 + a * 0.097) + 60 * Math.sin(x / 187 + a * 0.025)
      d.lineTo(x, y)
    }
    path(p.line + '29', 1.02, d)
  }
  for (const s of [27, 34]) {
    path(p.gold, s === 27 ? 2.1 : 1, `M${s} 452 V${s} H${w - s} V452`)
    path(p.gold, s === 27 ? 2.1 : 1, `M${s} 1352 V${h - s} H${w - s} V1352`)
    for (const x of [s, w - s]) line(p.text + '71', s === 27 ? 2.1 : 1, x, 492, x, 1313)
  }
  loop(110, 99, 0.58, p.gold, 4)
  text('缘起经济学', 173, 113, 'Book', 33, p.pearl, 'left', 213, 5)
  text('124', 385, 114, 'Poet', 43, p.gold)
  const g = masters[second ? 'twice' : 'morning']
  optic(g, 73, 174, 105, p.pearl)
  text(second ? 'Two Letters' : 'Five in the Morning', 73, 344, 'Poet', 49, p.gold)
  text('映 后 票 根', 74, 414, 'Job', 24, p.pearl, 'left', 186, 4.4, 431)
  line(p.gold + 'a7', 1.4, 258, 391, 258, 417)
  text(second ? '02    /    01:36' : '01    /    02:04', 285, 415, 'Old', 37, p.pearl, 'left', 234, 2)
  rose(second)
  c.setLineDash([7, 9])
  line(p.accent + '68', 2, 30, 476, 930, 476)
  line(p.accent + '68', 2, 30, 1328, 930, 1328)
  c.setLineDash([])
  text('场次', 78, 561, 'Job', 27, p.text, 'left', 87, 6, 485)
  text('片中初选', 242, 561, 'Job', 28, p.text, 'left', 283, 6, 485)
  text('换个条件再选', 570, 561, 'Job', 28, p.accent, 'left', 293, 5, 485)
  line(p.text, 2, 75, 594, 885, 594)
  for (let i = 0; i < 4; i++) {
    const { a, b } = scenario(t, i)
    const y = 594 + i * 154
    text('0' + (i + 1), 79, y + 67, 'Poet', 49, p.accent)
    text(topics[t.film][i][1], 78, y + 116, 'Book', 30, p.text, 'left', 105, 5, 526)
    for (const [side, q, x, col] of [
      ['a', a, 242, p.text],
      ['b', b, 570, p.accent]
    ]) {
      text(q.legend, x, y + 59, 'Job', 25, p.text + 'ca', 'left', 310, 0.55, 406)
      const value = q.options[t[side][i]]
      if (value) text(value, x - 1, y + 119, 'Book', 38, col, 'left', 310, 1.2, 550)
      else line(p.text + '67', 2.1, x, y + 107, x + 39, y + 107)
    }
    c.setLineDash(i < 3 ? [3, 5] : [])
    line(i === 3 ? p.text : p.text + '73', i === 3 ? 2 : 1.56, 75, y + 154, 885, y + 154)
    c.setLineDash([])
  }
  line(p.text + '50', 1, 198, 614, 198, 1189)
  line(p.text + '50', 1, 535, 614, 535, 1189)
  text('各栏只印第一次选择。横线代表留白。', 76, 1279, 'Job', 25.5, p.text, 'left', 618, 1.6, 429)
  text(second ? 'P. 22 / 98' : 'P. 64 / 120', 886, 1281, 'Poet', 35, p.accent, 'right', 213, 1)
  const mark = (x, y, bit) => dot(x, y, 9.4, bit ? p.pearl : p.solid, p.gold, 1.54)
  for (let i = 0, s = holes(t); i < s.length; i++) mark(...register(i), +s[i])
  guides.forEach(([x, y, v]) => {
    box(x - 9, y - 9, 18, 18, p.gold)
    box(x - 7.5, y - 7.5, 15, 15, v ? p.pearl : p.solid)
  })
  text('检票孔', 76, 1531, 'Job', 25, p.pearl, 'left', 126, 6, 440)
  text(seal(t), 884, 1534, 'Plex', 34, p.pearl, 'right', 580, 4.4, 400)
  c.imageSmoothingEnabled = false
  c.fillStyle = c.createPattern(paperGrain(), 'repeat')
  c.fillRect(0, 0, w, h)
  punch(c)
  return canvas
}
