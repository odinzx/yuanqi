import { address } from '../rack/math.js'
import { infer, aims, simulated } from './ledger.js'
import { cardW, cardH } from './post.js'
import { proofMark } from './engrave.js'
import { rng } from '../art.js'
import lettering from '../atelier/letters.json'
import { pages } from '../pages.js'
import { pad } from '../ui.js'
const serif = '"YQSerif","Songti SC","Noto Serif CJK SC",serif',
  sans = '"PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif'
const roman = '"Garamond","Times New Roman",serif'
const ox = '#113336',
  teal = '#385d59',
  gold = '#947438',
  hot = '#ac341b'
let paper
function tonedPaper() {
  if (paper) return paper
  paper = document.createElement('canvas')
  paper.width = 256
  paper.height = 256
  const c = paper.getContext('2d')
  const noise = rng(402)
  const b = c.createImageData(256, 256)
  for (let i = 0; i < b.data.length; i += 4) {
    let d = Math.round((noise() + noise() - 0.8) * 2.9)
    b.data[i] = 247 - d
    b.data[i + 1] = 243 - d
    b.data[i + 2] = 231 - d
    b.data[i + 3] = 255
  }
  c.putImageData(b, 0, 0)
  return paper
}
function segments(s) {
  return typeof Intl.Segmenter === 'function'
    ? Array.from(new Intl.Segmenter('zh-Hans', { granularity: 'grapheme' }).segment(s), (d) => d.segment)
    : Array.from(s)
}
function compose(c, s, w) {
  let out = [],
    line = ''
  const stop = /^[，。、；：！？」）》』】.,!?]/u
  const start = /[「（《『【]$/u
  const tokens = s.match(
    /(?:[0-9]+(?:[.,:/-][0-9]+)*)(?: ?(?:元|单|次|分钟|小时|页|人|笔|个|条|%|％))?|[A-Za-z]+|[^A-Za-z0-9]+?(?=[A-Za-z0-9]|$)/gu
  ) || [s]
  const words = tokens.flatMap((t) =>
    /^[0-9A-Za-z]/.test(t) && c.measureText(t).width < w ? [t] : segments(t)
  )
  for (let word of words) {
    if (!line && word === ' ') continue
    if (line && c.measureText(line + word).width > w) {
      if (word === ' ') {
        out.push(line)
        line = ''
        continue
      }
      if (stop.test(word) && c.measureText(line + word).width <= w + 12) {
        out.push(line + word)
        line = ''
        continue
      }
      let next = ''
      if (stop.test(word) || start.test(line)) {
        const head = segments(line)
        next = head.pop() || ''
        line = head.join('')
        const tail = line.match(/(?:[0-9]+[.,:]?)+ ?(?:分|个|笔)?$/u)
        if (tail) {
          next = tail[0] + next
          line = line.slice(0, -tail[0].length)
        }
      }
      out.push(line)
      line = next + word
    } else line += word
  }
  if (line) out.push(line)
  return out
}
export function textBlocks(e) {
  const q = infer(e)
  const seq =
    q.kind === 'lab'
      ? [
          [
            '首轮预判',
            '我猜乙会' +
              q.firstChoice +
              '。甲只补救，退回 20 单，用了 204 分钟。乙先人审再写用例，退回 1 单，用了 240 分钟。'
          ],
          ['换个对照', q.bet + q.proof]
        ]
      : [
          [
            q.demo === 'rack'
              ? '验收目标'
              : q.demo === 'shift'
                ? '查表规则'
                : q.demo === 'call'
                  ? '检验假设'
                  : '原先的判断',
            q.bet
          ],
          [
            q.demo === 'rack'
              ? '试验单重放'
              : q.demo === 'shift'
                ? '换班重放'
                : q.demo === 'call'
                  ? '清晨重放'
                  : '看到的证据',
            q.proof
          ]
        ]
  const mark =
    q.demo === 'rack'
      ? '交班试验单　·　收进读本可按原顺序重放'
      : q.demo === 'call'
        ? '只按客房响铃分辨新旧总机'
        : q.demo === 'shift'
          ? '交接目标　·　换班后十二张全部自动写对'
          : q.kind === 'story'
            ? '对照这句话'
            : q.count + ' 单同批对照　·　' + aims[q.aim]
  return { seq, mark, question: q.doubt }
}
export async function printCard(canvas, e, variant = 0) {
  if (document.fonts) {
    await Promise.allSettled(
      [
        '485 48px YQSerif',
        '550 66px YQSerif',
        '500 60px Garamond',
        'italic 500 42px Garamond',
        '26px Plex'
      ].map((font) => document.fonts.load(font, '缘起经济学124'))
    )
  }
  drawCard(canvas, e, variant)
}
export function drawCard(canvas, e, variant = 0) {
  const r = infer(e),
    { seq, mark, question } = textBlocks(e)
  const W = cardW,
    H = cardH
  canvas.width = W
  canvas.height = H
  const c = canvas.getContext('2d', { alpha: false })
  const left = 110,
    right = W - left,
    width = right - left
  c.fillStyle = c.createPattern(tonedPaper(), 'repeat')
  c.fillRect(0, 0, W, H)
  c.textBaseline = 'alphabetic'
  const txt = (str, x, y, size, font = serif, weight = '480', ink = ox, align = 'left', cap = null) => {
    c.font = weight + ' ' + size + 'px ' + font
    c.textAlign = align
    c.fillStyle = ink
    if (cap !== null) c.fillText(str, x, y, cap)
    else c.fillText(str, x, y)
  }
  const line = (y, strength = 1, x = left, end = right, color = '#7f9186') => {
    c.beginPath()
    c.moveTo(x, y)
    c.lineTo(end, y)
    c.strokeStyle = color
    c.lineWidth = strength
    c.stroke()
  }
  const word = (s, x, y, size) => txt(s, x, y, size, sans, '400', teal)
  const sign = (str, x, y, sz) => txt(str, x, y, sz, sans, '500', hot)
  // Optical title, from the same outlines as the cover.
  c.save()
  c.translate(left, 111)
  c.scale(0.051, 0.051)
  c.fillStyle = ox
  for (let match of lettering.title.outline.matchAll(/d="([^"]+)"/g)) c.fill(new Path2D(match[1]))
  c.restore()
  txt('A Field Letter', left + 294, 156, 43, roman, 'italic 500', teal)
  txt(simulated(e) ? '教学演算' : '读者续页', right - 202, 156, 35, serif, '500', teal, 'right')
  txt('124', right, 166, 114, roman, '500', hot, 'right')
  line(206, 2)
  if (e.kind === 'rack') {
    // Keep the full schedule visible even if a print or a chat service
    // discards the PNG text record. The number at the top is the position,
    // not a room, so that the order remains legible in monochrome.
    const total = e.tests.length,
      head = total > 4 ? 348 : total > 2 ? 373 : 391
    const pitch = Math.min(123, (724 - head) / total),
      size = Math.min(42, pitch * 0.55)
    word('五楼　/　逐间取消叫醒', left, 277, 34)
    txt('每行一轮　·　从左至右', right, 277, 30, sans, '400', teal, 'right')
    const point = (i) => left + 163 + 96 * i
    const mono = 'Plex,monospace'
    txt('顺位', left, head - 18, 26, sans, '500', hot)
    for (let i = 0; i < 13; i++) txt(pad(i + 1), point(i), head - 18, 26, mono, '400', hot, 'center')
    line(head, 1.85)
    e.tests.forEach((s, n) => {
      const y = head + (n + 0.5) * pitch
      txt('轮 ' + pad(n + 1), left, y + 10, 29, sans, '500', teal)
      for (let i = 0; i < 13; i++) {
        const x = point(i)
        if (s[i]) {
          const h = Math.min(pitch * 0.8, 73),
            w = 85
          c.beginPath()
          c.roundRect(x - w / 2, y - h / 2, w, h, Math.min(19, h * 0.28))
          c.fillStyle = s[i] === 'D' ? hot : '#154745'
          c.fill()
          txt(String(address(s[i])), x, y + size * 0.35, size, mono, '400', '#fff3db', 'center', w - 10)
        } else line(y, 1.6, x - 10, x + 10)
      }
      line(head + (n + 1) * pitch, 1.4)
    })
    if (total <= 2) word('513 为借来的模拟房。每轮重新预约，误响按房号记。', left, 720, 28)
  } else proofMark(c, 100, 242, 1400, 500, e.from, e.to, r.tone, variant)
  const link = (id) => 'P. ' + pad(id) + '　' + pages[id - 1].title
  txt(link(r.from), left, 802, 32, sans, '400', teal, 'left', width * 0.445)
  txt(link(r.to), right, 802, 32, sans, '400', teal, 'right', width * 0.445)
  txt('↔', W / 2, 804, 38, serif, '500', hot, 'center')
  line(850, 1.5)
  const tag = simulated(e)
    ? '模拟数据　·　独立于讲义'
    : e.first
      ? '事前写下　·　' + e.since
      : '事后回看　·　' + e.since
  word(tag, left, 915, 31)
  txt(e.when.replaceAll('-', ' . '), right, 915, 29, 'Plex,monospace', '400', teal, 'right')
  let layout = null
  for (let k = 0; k < 16; k++) {
    let h1 = 74 - k * 1.85,
      body = 41 - k * 0.94
    c.font = '545 ' + h1 + 'px ' + serif
    const title = compose(c, r.name, width - 8)
    c.font = '455 ' + body + 'px ' + serif
    let content = seq.map(([label, s]) => [label, compose(c, s, width - 230)])
    if (question) content.push(['尚待追问', compose(c, question, width - 230)])
    const count = content.reduce((acc, [label, lines]) => acc + lines.length, 0)
    let height =
      title.length * h1 * 1.29 +
      count * body * 1.56 +
      content.length * 43 +
      (r.kind === 'story' ? 188 : 242) +
      92
    layout = { h1, body, title, content, height }
    if (height < 1080) break
  }
  const { h1, body, title, content, height } = layout
  const air = Math.max(0, Math.min(56, (1080 - height) / (content.length + 3)))
  let y = 942 + air * 0.66
  title.forEach((t) => {
    y += h1 * 1.29
    txt(t, left, y, h1, serif, '545', ox, 'left', width)
  })
  y += 35 + air
  for (let [i, [label, lines]] of content.entries()) {
    if (i === 2) break
    sign(label, left, y + body * 1.29, body * 0.91)
    for (let l of lines) {
      y += body * 1.49
      txt(l, left + 230, y, body, serif, '455', ox, 'left', width - 230)
    }
    y += 42 + air
  }
  y += 10
  line(y, 1.6)
  word(mark, left, y + 61, 31)
  txt(r.judgment, right, y + 63, 36, serif, '560', hot, 'right')
  const pair = r.kind !== 'story'
  if (pair) {
    txt('工时', left, y + 151, 33, sans, '400', teal)
    txt(r.oldTime + ' → ' + r.newTime + ' 分钟', left + 117, y + 155, 42, serif, '570', ox, 'left', 590)
    txt('退回', left + 770, y + 151, 33, sans, '400', teal)
    txt(r.oldFails + ' → ' + r.newFails + ' 单', left + 890, y + 155, 42, serif, '570', ox, 'left', 480)
  } else txt(r.reason, left, y + 150, 46, serif, '520', ox)
  y += 206
  line(y, 1.6)
  if (question) {
    y += 31 + air
    sign(content[2][0], left, y + body * 1.34, body * 0.91)
    for (let l of content[2][1]) {
      y += body * 1.5
      txt(l, left + 230, y, body, serif, '455', ox, 'left', width - 230)
    }
    y += 12
  }
  line(2076, 1.8)
  txt('№ ' + r.id, left, 2133, 25, 'Plex,monospace', '400', teal)
  if (r.parent) txt('↳ ' + r.parent, left + 458, 2133, 25, 'Plex,monospace', '400', teal)
  txt('原图可在「收一页」中读回', right, 2133, 28, sans, '400', teal, 'right')
  canvas.dataset.inkEnd = Math.round(y)
  return y
}
