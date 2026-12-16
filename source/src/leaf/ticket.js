import knotA from '../../assets/atelier/knot0.webp'
import knotB from '../../assets/atelier/knot1.webp'
import { rng } from '../art.js'
import { $$, reduce } from '../ui.js'

// A ticket is 100 × 162 mm. The eyelet center is 18 mm from its top.
const paper = (ctx) => {
  ctx.beginPath()
  ctx.moveTo(187, 1)
  ctx.lineTo(813, 1)
  ctx.lineTo(999, 187)
  ctx.lineTo(999, 1280)
  ctx.arc(1000, 1300, 20, -Math.PI / 2, Math.PI / 2, true)
  ctx.lineTo(999, 1619)
  for (let i = 1; i < 50; i++) ctx.lineTo(1000 - 20 * i, 1619 - (i % 2) * 4)
  ctx.lineTo(1, 1619)
  ctx.lineTo(1, 1320)
  ctx.arc(0, 1300, 20, Math.PI / 2, -Math.PI / 2, true)
  ctx.lineTo(1, 187)
  ctx.closePath()
}
const faces = new Map()
export function pressTicket(kind = 0) {
  if (faces.has(kind)) return faces.get(kind)
  const dark = kind !== 0,
    ink = dark ? '#fcf5dd' : '#123b43'
  const red = dark ? '#f2c186' : '#aa351e'
  const trim = dark ? '#ecd8a0' : '#866839'
  const c = document.createElement('canvas')
  c.width = 1000
  c.height = 1620
  const d = c.getContext('2d')
  const rand = rng(207)
  const line = (points, color = trim, weight = 2, alpha = 1) => {
    d.save()
    d.globalAlpha = alpha
    d.beginPath()
    d.lineWidth = weight
    d.strokeStyle = color
    points.forEach(([x, y], i) => (i ? d.lineTo(x, y) : d.moveTo(x, y)))
    d.stroke()
    d.restore()
  }
  const rule = (y, l = 78, r = 922, w = 2) =>
    line(
      [
        [l, y],
        [r, y]
      ],
      trim,
      w
    )
  const font = {
    serif: 'YQSerif,Songti SC,serif',
    number: 'Garamond,Times New Roman,serif',
    mono: 'Plex,monospace'
  }
  function lettering(s, x, y, w, h, style = 'serif', weight = 530, color = ink) {
    d.save()
    d.font = weight + ' 200px ' + font[style]
    d.fillStyle = color
    const b = d.measureText(s)
    const L = b.actualBoundingBoxLeft,
      R = b.actualBoundingBoxRight,
      T = b.actualBoundingBoxAscent,
      B = b.actualBoundingBoxDescent
    const f = Math.min(w / (L + R), h / (T + B))
    d.translate(x, y)
    d.scale(f, f)
    d.fillText(s, (L - R) / 2, (T - B) / 2)
    d.restore()
  }
  const fill = d.createLinearGradient(50, 0, 890, 1540)
  const tone = [
    ['#e4d6b7', '#fff9e9', '#f7f2dd', '#eee5d3'],
    ['#173c45', '#23545a', '#133637', '#0d282e'],
    ['#8e2919', '#b34128', '#a5321b', '#812012']
  ][kind]
  tone.forEach((v, i) => fill.addColorStop([0, 0.27, 0.6, 1][i], v))
  paper(d)
  d.fillStyle = fill
  d.fill()
  d.save()
  d.clip()
  // The grain is printed only on the stock, leaving the corner cuts transparent.
  const noise = document.createElement('canvas')
  noise.width = noise.height = 200
  const cn = noise.getContext('2d'),
    pixels = cn.createImageData(200, 200)
  for (let i = 0; i < pixels.data.length; i += 4) {
    const n = rand() > 0.56 ? 255 : 10
    pixels.data[i] = pixels.data[i + 1] = pixels.data[i + 2] = n
    pixels.data[i + 3] = Math.floor(rand() * 22)
  }
  cn.putImageData(pixels, 0, 0)
  d.fillStyle = d.createPattern(noise, 'repeat')
  d.fillRect(0, 0, 1000, 1620)
  for (let i = 0; i < 520; i++) {
    const x = rand() * 1000,
      y = rand() * 1620,
      a = rand() * Math.PI,
      l = rand() * 13
    line(
      [
        [x, y],
        [x + Math.cos(a) * l, y + Math.sin(a) * l]
      ],
      trim,
      0.82,
      0.18
    )
  }
  for (let inset of [38, 50]) {
    const top = 187 + 0.4142 * inset
    line(
      [
        [inset, 1264],
        [inset, top],
        [top, inset],
        [1000 - top, inset],
        [1000 - inset, top],
        [1000 - inset, 1264],
        [inset, 1264]
      ],
      trim,
      inset === 38 ? 3 : 1.4,
      0.83
    )
  }
  const wave = (start, n, range, up) => {
    for (let i = 0; i < n; i++) {
      const pts = []
      for (let j = 0; j <= 300; j++) {
        const x = 77 + (846 * j) / 300,
          r = j / 300,
          t = i / (n - 1)
        const y =
          start +
          up *
            range *
            (0.54 * t + 0.46 * (1 - Math.cos((2 + t * 0.52) * Math.PI * r * 2 - t * 2.42)) * 0.5) *
            Math.sin(r * Math.PI) ** 0.65
        pts.push([x, y])
      }
      line(pts, dark ? '#ffdd8e' : '#177771', 1.48, dark ? 0.51 : 0.65)
    }
  }
  // Rose and lathe lines. The two sides share their point of registration.
  for (let i = 0; i < 32; i++) {
    const points = []
    for (let j = 0; j <= 800; j++) {
      const a = (2 * Math.PI * j) / 800
      const r = 361 + 23 * Math.cos(14 * a + i * 0.222) + i * 1.58
      points.push([500 + r * Math.cos(a), 773 + r * 0.729 * Math.sin(a)])
    }
    line(points, dark ? '#f6e3b2' : '#658558', 1.49, dark ? 0.23 : 0.4)
  }
  for (let i = 0; i < 17; i++) {
    const pts = []
    for (let j = 0; j <= 380; j++) {
      const a = (Math.PI * 2 * j) / 380,
        r = 122 + 17 * Math.sin(a * 22 + i * 0.35)
      pts.push([500 + r * Math.cos(a), 180 + r * Math.sin(a)])
    }
    line(pts, trim, 1.32, 0.63)
  }
  for (const side of [-1, 1]) {
    const x = 500 + side * 288
    for (let i = 0; i < 9; i++) {
      const pts = []
      for (let j = 0; j <= 250; j++) {
        let t = (j * Math.PI * 2) / 250,
          r = 22 + i * 1.2 + 18 * Math.cos(8 * t + 0.5 * i)
        pts.push([x + 1.4 * r * Math.cos(t), 225 + r * Math.sin(t)])
      }
      line(pts, red, 1.7, 0.88)
    }
  }
  rule(333, 78, 922, 1.5)
  rule(346)
  const headline = kind === 0 ? '原始字样' : kind === 1 ? '交付吊牌' : '记入台账'
  Array.from(headline).forEach((ch, i) => lettering(ch, 500 + (i - 1.5) * 145, 424, 80, 74, 'serif', 580))
  for (let s of [-1, 1]) {
    const x = 500 + s * 355
    line(
      [
        [x - 34, 424],
        [x + 34, 424]
      ],
      red,
      3
    )
    d.fillStyle = red
    d.beginPath()
    d.arc(x, 424, 8, 0, Math.PI * 2)
    d.fill()
  }
  lettering(kind === 2 ? '7' : '007', 500, 763, 697, 373, 'number', 500)
  const note = kind === 0 ? '三 个 字 符' : kind === 1 ? '文 本  ·  三 位 印 字' : '数 字  ·  可 以 求 和'
  lettering(note, 500, 1151, 586, 60, 'serif', 550, red)
  rule(1227, 80, 920, 1.4)
  d.save()
  d.setLineDash([12, 11])
  line(
    [
      [20, 1300],
      [980, 1300]
    ],
    trim,
    2.8
  )
  d.restore()
  wave(1583, 35, 144, -1)
  line(
    [
      [77, 1584],
      [923, 1584]
    ],
    trim,
    2.5
  )
  const footer = kind === 0 ? '去 向 未 附' : '栏 目　 /　 件 数'
  lettering(footer, 500, 1386, 488, 52, 'serif', 545)
  for (const x of [61, 939]) {
    line(
      [
        [x, 1345],
        [x, 1584]
      ],
      trim,
      2
    )
    line(
      [
        [x + 8, 1345],
        [x + 8, 1584]
      ],
      trim,
      1.4
    )
  }
  const shine = d.createLinearGradient(-100, 900, 1040, 630)
  ;[
    [0, '#55342224'],
    [0.28, '#e0cc8208'],
    [0.56, '#fff9dd0e'],
    [0.72, '#a690590a'],
    [0.91, '#fffce20f'],
    [1, '#584a3428']
  ].forEach(([t, v]) => shine.addColorStop(t, v))
  d.fillStyle = shine
  d.fillRect(0, 0, 1000, 1620)
  d.restore()
  paper(d)
  d.lineWidth = 2.5
  d.strokeStyle = '#88774660'
  d.stroke()
  faces.set(kind, c)
  return c
}

export const pendants = () =>
  `<div class="tagstage" aria-hidden="true">${[knotA, knotB]
    .map(
      (k, i) => `<div class="pinned pinned-${i}">
<div class="ticket-swivel"><div class="ticket-edge"></div><canvas data-paper="0" width="1000" height="1620"></canvas><canvas data-paper="${i + 1}" width="1000" height="1620"></canvas></div>
<img class="knot-pressed" src="${k}" alt="" draggable="false">
</div>`
    )
    .join('')}</div>`

export async function printLabels(root) {
  await Promise.allSettled([
    document.fonts.load('560 50px YQSerif', '记入台账件数007'),
    document.fonts.load('500 60px Garamond', '007')
  ])
  if (!root.isConnected) return
  for (const face of $$('canvas[data-paper]', root)) {
    face.getContext('2d').drawImage(pressTicket(+face.dataset.paper), 0, 0)
  }
  root.classList.add('impression')
}
export function turnTags(root, see, now = false) {
  const still = now || reduce()
  root.classList.toggle('revealed', see)
  const tags = $$('.pinned', root)
  tags.forEach((node, i) => {
    const axis = node.querySelector('.ticket-swivel')
    const sign = i ? 1 : -1
    node.getAnimations().forEach((a) => a.cancel())
    axis.getAnimations().forEach((a) => a.cancel())
    if (still) return
    const duration = 1080 - i * 65,
      delay = i * 144
    const sequence = Array.from({ length: 49 }, (_, j) => {
      const t = j / 48
      const rest = 1 - (1 + 6.2 * t) * Math.exp(-7.6 * t) * Math.cos(6.35 * t)
      const portion = j === 48 ? 1 : rest
      const yaw = (see ? portion : 1 - portion) * 180 * sign

      return { transform: 'rotateY(' + yaw + 'deg)' }
    })
    // An opacity or filter on the parent would flatten the back of the paper in WebKit.
    const motion = sequence.map(({ transform }) => ({ transform }))
    axis.animate(motion, { duration, delay, fill: 'backwards' })
    const tilt = i ? -6 : 7
    node.animate(
      Array.from({ length: 52 }, (_, j) => {
        const t = j / 51
        const angle = (j === 51 ? 0 : Math.sin(t * 9.6) * Math.exp(-t * 3.72) * 9.5) * sign
        return { transform: 'rotate(' + (tilt + angle) + 'deg)' }
      }),
      { duration: duration + 220, delay }
    )
  })
}
