import {
  w,
  h,
  c,
  pi,
  ink,
  dark,
  muted,
  amber,
  silver,
  rust,
  gold,
  milk,
  black,
  chalk,
  light,
  layer,
  withInk,
  at,
  appear,
  grad,
  box,
  path,
  disk,
  halo,
  num,
  label,
  micro,
  text,
  italic,
  song,
  beat,
  mix,
  remap,
  pad,
  images,
  place,
  paper,
  dusk,
  cue,
  ticket,
  seal,
  imprint,
  shadow
} from './ink.js'
import { scene } from '../src/bell/night.js'
import { hotel, bypass, fmtDay, reading, rewind, demoDay } from '../src/time/record.js'

const fine = '#8572508f',
  green = '#1c544b',
  linen = '#f6eccb',
  tone = '#99764b'
const date = (i) => fmtDay(hotel[i].day)
const filing = (i) => fmtDay(hotel[i].received)
const day = (i, read = false) => (read ? filing(i) : date(i)).replace('.', ' / ')
const from = (t) => t * 2 * pi
const sheetName = ['检查', '再用', '修复', '续约', '估值', '到账', '再试']
function soft(x, y, width, col, degree = -0.043) {
  at(x, y, degree, () => {
    for (let i = 0; i < 4; i++) {
      c.beginPath()
      c.moveTo(0, i * 0.9)
      c.quadraticCurveTo(width * 0.518, 2 + i, width, -1.52 + 0.95 * i)
      c.lineWidth = 1.45
      c.strokeStyle = col
      c.stroke()
    }
  })
}
function boxline(x, y, dx, dy, col, k, head = 15) {
  if (k <= 0) return
  const ax = dx * k,
    ay = dy * k
  path(x, y, x + dx, y + dy, col, 2.62, k)
  at(x + ax, y + ay, Math.atan2(dy, dx), () => {
    path(-head, -head * 0.434, 0, 0, col, 2.52)
    path(-head, head * 0.434, 0, 0, col, 2.52)
  })
}
function cardstock(W, H) {
  const sheet = new Path2D()
  sheet.moveTo(47, 0)
  sheet.lineTo(W, 0)
  sheet.lineTo(W, H)
  sheet.lineTo(0, H)
  sheet.lineTo(0, 46)
  sheet.closePath()
  for (let j = 0; j < 39; j++) {
    const x = 64.53 + ((W - 133) * j) / 38
    sheet.roundRect(x, H - 57, 12, 26, 1.54)
    if (j !== 0 && ((7 * j + 13) % 22 < 9 || j === 27)) sheet.roundRect(x, H - 91, 12, 26, 1.54)
  }
  layer(() => {
    shadow(-7, 19, 32, '#060d0edd')
    c.fillStyle = grad(0, 0, W, H, [
      [0, '#e7d7b0'],
      [0.42, '#f6f0d9'],
      [1, '#dbc9a5']
    ])
    c.fill(sheet, 'evenodd')
  })
  path(50, H - 123, W - 50, H - 123, fine, 1.32)
}
function needle(width, phase) {
  const dash = (x, y, span, color, pp) => {
    c.strokeStyle = color
    c.lineWidth = 1.62
    c.beginPath()
    for (let j = 0; j <= 200; j++) {
      const k = j / 200,
        amp = Math.exp(-((k - 0.42) ** 2) / 0.026) + 0.54 * Math.exp(-((k - 0.8) ** 2) / 0.016)
      c.lineTo(x + k * span, y + amp * 26 * Math.sin(from(k * 6 + pp)))
    }
    c.stroke()
  }
  for (let j = 0; j < 11; j++) dash(0, j * 2, width, '#38553f81', 0.029 * j + phase)
}
function indexCard(t) {
  const arrive = beat(t, 55.13, 56.12),
    file = beat(t, 59.32, 60.63)
  const W = 1348,
    H = 630
  at(
    285 + 76 * file,
    250 + 624 * (1 - arrive) + 31 * file,
    -0.11 * (1 - arrive) + 0.021 - 0.022 * file,
    () => {
      {
        cardstock(W, H)
        label('软件发布前检查', 70, 98, 34, green, 'left', 4, 576)
        at(432, 77, 0, () => needle(418, 0.08 * arrive))
        num(day(0), W - 63, 104, 66, ink, 'right')
        path(64, 143, W - 66, 143, green, 2.5)
        num('C17', 61, 343, 169, ink, 'left', { weight: 500 })
        label('来　源　　508 房投诉', 74, 448, 31, muted, 'left', 1.71)
        path(486, 193, 486, 461, fine, 1.55)
        for (let [j, [name, value]] of [
          ['输入', '4 间取消　·　无人复核　·　线路通'],
          ['预期', '4 间安静，8 间响铃'],
          ['要查', '取消有没有传到总机']
        ].entries()) {
          const cy = 239 + j * 98
          label(name, 543, cy, 29, muted, 'left', 5)
          const f = beat(t, 56.19 + j * 0.61, 56.78 + j * 0.61)
          withInk(f, () => song(value, 664, cy + 2, 38, j === 1 ? rust : ink, 'left', 1.32, 530, 603))
          if (j < 2) path(539, cy + 38, W - 66, cy + 38, fine, 1.32)
        }
        seal(t - 58.76, '留样', 'C 17', 385, 268, 75, rust, -0.273)
      }
    },
    1 - 0.099 * file
  )
}
export function release(t) {
  dusk(1)
  if (t < 61) {
    appear(t, 55.03, 960, 152, () => song('把这一夜留下。', 0, 0, 71, milk, 'center', 7, 483))
    indexCard(t)
    cue(t - 57.21, '软件商把能分清两版的条件，写成可重放的检查。')
    return
  }
  const sample = scene(5),
    n = sample.fresh.wanted
  const retest = t >= 66.5
  const start = retest ? 66.5 : 61.05
  const f = beat(t, start + 0.86, start + 1.53)
  const hue = retest ? '#abd4bb' : '#fbb88c'
  const selected = retest ? 2 : 1
  appear(t, 61, 154, 169, () => {
    micro('C17', 0, 0, 38, gold)
    path(114, -13, 212, -13, '#a6825f', 2)
    label('第 42 版　/　模拟客房', 262, 0, 33, milk, 'left', 4)
  })
  num(day(selected), 1765, 169, 69, gold, 'right')
  path(154, 224, 1766, 224, '#a79f7f99', 1.44, beat(t, 61, 61.84))
  appear(t, start + 0.01, 145, 460, () => {
    song(retest ? '修好，再跑一次。' : '一周后，旧错重现。', 0, 0, 90, milk, 'left', 2.84, 471, 900)
  })
  appear(t, start + 0.68, 151, 621, () => {
    label(
      retest ? '四间已取消的客房，全部安静。' : '四间已取消的客房，有一间会响。',
      0,
      0,
      42,
      silver,
      'left',
      3.03,
      426
    )
    if (retest) label('另外八间，全部照响。', 0, 81, 42, silver, 'left', 3.03, 426)
  })
  const x = 1372,
    y = 584
  const delta = retest ? 0 : 1
  const r = 199
  at(x, y, 0, () => {
    disk(0, 0, r + 54, '#061820', '#c5996091', 1.4)
    disk(0, 0, r + 44, null, '#c5996083', 1.23)
    for (let i = 0; i < 72; i++) {
      const a = from(i / 72),
        c = Math.cos(a),
        s = Math.sin(a),
        dia = r - (i % 6 === 0 ? 4 : -13)
      path(
        c * dia,
        s * dia,
        c * (r + 32),
        s * (r + 32),
        i % 6 === 0 ? gold : '#988267c4',
        i % 6 === 0 ? 2.82 : 1.46
      )
    }
    label('取消后误响', 0, -103, 28, milk, 'center', 4.54, 405)
    const g = f * (retest ? 0 : 1)
    withInk(f, () => {
      num(delta, -72, 44, 168, hue, 'center')
      num('/ 4', 57, 47, 85, milk, 'center', { face: 'italic' })
    })
    for (let j = 0; j < 4; j++) {
      const xx = (j - 1.5) * 64
      place(images.off, xx - 25, 89, 50)
      if (!retest && j === 0)
        withInk(f, () => {
          halo(xx, 114, 75, '#ffc27998')
          place(images.on, xx - 25, 89, 50)
        })
    }
    // The count is specified. This slot deliberately has no room number.
  })
  appear(t, start + 1.898, 153, 887, () => {
    path(2, -74, 561, -74, hue, 1.55)
    song(retest ? '复测通过，签字放行。' : 'C17 拦下了这次发布。', 0, 0, 56, hue, 'left', 3, 529)
  })
}
function clip(x, y, r, col) {
  at(x, y, r, () => {
    const p = new Path2D(
      'M -18 60 V 8 C -18 -27 23 -27 23 7 V 93 C 23 126 -8 125 -8 94 V 21 C -8 -3 11 -3 11 17 V 78'
    )
    layer(() => {
      shadow(3, 6, 6, '#291e12b9')
      c.strokeStyle = '#5b3c22'
      c.lineWidth = 7
      c.stroke(p)
    })
    c.strokeStyle = col
    c.lineWidth = 4.1
    c.stroke(p)
    c.strokeStyle = '#fff0ab'
    c.lineWidth = 1.09
    c.stroke(p)
  })
}
function letter(i, t) {
  const income = i === 3
  const g = beat(t, 0, 0.747)
  const k = beat(t, 0.15, 1.1)
  const [x, y, deg] = income ? [178, 239, -0.034] : [1005, 188, 0.037]
  withInk(g, () =>
    ticket(
      x - 45 * (1 - g),
      y + 152 * (1 - g),
      749,
      746,
      deg + 0.061 * (1 - k),
      (W, H) => {
        label(income ? '采购评议' : '出资人备忘录', 67, 112, 35, muted, 'left', 4.4, 507)
        num(day(i), W - 67, 116, 57, income ? ink : rust, 'right')
        clip(355, -2, -0.086, '#c59a48')
        path(64, 159, W - 64, 159, ink, 2.26)
        path(64, 167, W - 64, 167, ink, 1.36)
        song(income ? '续约一年' : '提高估值', 62, 315, 78, ink, 'left', 5.61, 544)
        for (let j = 0; j < 4; j++) path(64, 397 + 72 * j, W - 64, 397 + 72 * j, '#8c806444', 1.24)
        const lines = income
          ? ['提到第 42 版的修复，', '也提到服务响应和价格。']
          : ['列出这次续约的编号，', '也考虑其他旅店和成本变化。']
        for (let j = 0; j < 2; j++)
          appear(
            t,
            0.94 + j * 0.84,
            66,
            454 + j * 72,
            () => song(lines[j], 0, 0, 37, ink, 'left', 2, 466, 626),
            0.59,
            6
          )
        seal(
          t - 2.78,
          income ? '续约' : '估值',
          income ? '04' : '05',
          552,
          307,
          86,
          income ? green : rust,
          0.18
        )
        soft(64, 657, 135, '#957041a1')
        micro('No. 0' + (i + 1), W - 79, H - 77, 24, tone, 'right')
      },
      1
    )
  )
}
export function renew(t) {
  paper(1)
  const x0 = 182
  label('旅店', x0, 131, 32, muted, 'left', 7)
  path(x0 + 112, 120, x0 + 656, 120, '#8d6e55', 1.8, beat(t, 71, 72.6))
  song('04', x0 + 724, 134, 49, green, 'right', 1.1, 584)
  letter(3, t - 71)
  const later = beat(t, 75.65, 76.27)
  withInk(later, () => {
    label('软件商', 1017, 131, 32, muted, 'left', 7)
    path(1160, 120, 1644, 120, '#8d6e55', 1.8, beat(t, 75.7, 77.626))
    song('05', 1749, 134, 49, rust, 'right', 1.1, 584)
  })
  letter(4, t - 75.71)
  withInk(1 - beat(t, 75.39, 75.81), () =>
    appear(t, 71.37, 1370, 407, () => {
      song('客人想睡好。', 0, 0, 67, ink, 'center', 4, 479)
      song('谁在签约？', 0, 119, 85, rust, 'center', 6, 490)
      label('还要看采购部的理由。', 0, 279, 35, muted, 'center', 3.08)
    })
  )
}
function twoLines(t) {
  const f = beat(t, 90.08, 90.79)
  const trial = beat(t, 91.5, 93.2)
  const y = 519
  appear(t, 90, 960, 168, () => song('这笔钱，租了两台异地总机。', 0, 0, 71, ink, 'center', 3.83, 498))
  appear(t, 90.63, 960, 275, () => label('软件商　／　项目支出单　　07', 0, 0, 29, muted, 'center', 4.14))
  const spans = [407, 1513]
  const dy = 36
  for (let j = 0; j < 5; j++) {
    let offset = (j - 2) * dy
    const k = beat(t, 90.43 + 0.12 * j, 91.38 + 0.11 * j)
    c.beginPath()
    for (let i = 0; i <= 160 * k; i++) {
      const q = i / 160
      c.lineTo(
        457 + (1463 - 457) * q,
        y + offset * Math.cos(q * pi) + 0.44 * offset + Math.sin(q * pi * 2) * 43
      )
    }
    c.strokeStyle = j === 2 ? rust : '#927349a3'
    c.lineWidth = j === 2 ? 4 : 1.67
    c.stroke()
  }
  if (trial > 0 && trial < 1) disk(457 + (1463 - 457) * trial, y + Math.sin(trial * pi * 2) * 43, 11, rust)
  for (let i = 0; i < 2; i++) {
    const cx = spans[i]
    const active = i ? trial > 0.98 : t > 91.25 && trial < 0.31
    withInk(f, () =>
      at(
        cx,
        y,
        0,
        () => {
          disk(0, 0, 181, '#eee4c9', '#8b7145', 2.65)
          disk(0, 0, 168, null, '#856e4366', 1.77)
          for (let j = 0; j < 48; j++)
            at(0, 0, from(j / 48), () => path(136, 0, 169, 0, '#9077519c', j % 4 === 0 ? 3 : 1.164))
          layer(() => {
            shadow(0, 8, 15, '#23171070')
            disk(0, 0, 124, ink)
          })
          disk(0, 0, 110, null, gold, 1.35)
          place(active ? images.on : images.off, -64, -64, 128)
          const word = i ? '乙店' : '甲店'
          label(word, 0, 242, 32, ink, 'center', 9)
        },
        0.82 + 0.18 * f
      )
    )
  }
  appear(t, 91.35, 960, 835, () => song('6 月 10 日，完成跨店撤单测试。', 0, 0, 54, ink, 'center', 3.26, 516))
  appear(t, 92.56, 960, 934, () =>
    label('项目组于 6 月 20 日收到租用单和模拟测试日志。', 0, 0, 32, muted, 'center', 2.33, 436)
  )
}
export function receipt(t) {
  if (t >= 90) {
    paper(1)
    twoLines(t)
    return
  }
  dusk(1)
  const second = t >= 85
  const t0 = second ? 85 : 80
  const q = beat(t, 84.91, 85.72)
  const X = 174,
    Y = 291
  label('项目组　／　看得到的记录', X, 156, 32, gold, 'left', 4)
  path(X, 205, 825, 205, '#beaf8682', 1.29, beat(t, 80.06, 80.83))
  appear(t, t0 + 0.014, X, Y + 135, () => {
    num(second ? filing(5) : fmtDay(demoDay), -9, 0, 202, milk)
    song(second ? '回单送来了。' : '钱到了吗？', 0, 155, 85, chalk, 'left', 4, 492)
    label(
      second ? '钱比回单，早到了八天。' : '到这一天，手里还没有回单。',
      0,
      285,
      40,
      silver,
      'left',
      3.24,
      446
    )
  })
  const totals = reading(hotel, second ? hotel[5].received : demoDay, false)
  appear(t, t0 + 0.962, X, 925, () => {
    label('可查', 0, 0, 30, gold)
    num(totals.seen, 116, 1, 84, gold, 'center')
    label('份', 167, 0, 30, gold)
    for (let j = 0; j < 7; j++) box(282 + j * 49, -24, 28, 28, j < totals.seen ? gold : null, 0, gold, 1.68)
  })
  const fx = 1038,
    fy = 143,
    W = 691,
    H = 804
  withInk(1 - q, () =>
    at(fx, fy, 0.019, () => {
      layer(() => {
        c.setLineDash([16, 11])
        box(0, 0, W, H, null, 2, '#e5cb9594', 2.05)
      })
      label('入账回单', 61, 96, 36, silver, 'left', 9)
      num('06', W - 64, 104, 54, silver, 'right')
      path(62, 143, W - 62, 143, '#e4d9b873', 1.54)
      num('?', W / 2, 516, 299, milk, 'center', { face: 'italic' })
      label('未收件', W / 2, 675, 34, gold, 'center', 11.15)
    })
  )
  withInk(q, () =>
    ticket(fx + 174 * (1 - q), fy + 25 * (1 - q), W, H, 0.019 - 0.192 * (1 - q), () => {
      label('入账回单', 61, 96, 36, green, 'left', 9)
      num('06', W - 64, 104, 54, rust, 'right')
      path(62, 143, W - 62, 143, green, 2.53)
      path(62, 152, W - 62, 152, green, 1.23)
      label('款项入账日', 61, 252, 31, muted, 'left', 5)
      appear(t, 85.52, 59, 432, () => num(date(5), 0, 0, 192, ink), 0.64, 17)
      seal(t - 86.31, '入账', '06', 526, 383, 85, rust, -0.283)
      path(62, 531, W - 62, 531, '#86745498', 1.52)
      label('收款方', 63, 609, 30, muted)
      song('总机软件商', W - 68, 609, 40, ink, 'right', 4, 536)
      path(62, 655, W - 62, 655, fine, 1.31)
      label('项目组收件', 63, 730, 30, muted)
      num(day(5, true), W - 68, 729, 59, ink, 'right')
    })
  )
}
function exhibit(t) {
  const roll = t - 96,
    rev = beat(t, 99.58, 101.39),
    counter = beat(t, 102.2, 103.19)
  const r = reading(hotel, hotel[6].received, false)
  const back = rewind(r, 6)
  const keep = back.order
  const center = 534,
    step = 232,
    x = 264
  const opening = beat(t, 96.04, 96.61)
  const side = beat(t, 108.55, 109.48)
  for (let i = 0; i < 7; i++) {
    const q = beat(roll, 0.082 * i, 0.082 * i + 0.337)
    const inked = keep.includes(i)
    const f = inked ? 1 : mix(1, 0.31, rev)
    const cx = x + step * i
    if (i < 6) {
      const line = beat(roll, i * 0.075 + 0.147, 0.288 + i * 0.075)
      withInk(0.76 * (1 - rev), () =>
        path(cx + 94, center, cx + step - 94, center, tone, 1.95, line, [5.7, 4.5])
      )
    }
    withInk(f * q, () =>
      at(cx, center + 97 * (1 - q), 0.02 * Math.sin(i * 5) * (1 - rev), () => {
        layer(() => {
          shadow(4, 9, 19, '#2817043e')
          box(-93, -149, 186, 298, '#fbf5e3')
        })
        box(-84, -140, 168, 280, null, 1, '#9775495e', 1.4)
        const accent = inked && rev > 0.5 ? rust : ink
        num('0' + (i + 1), 0, -64, 63, accent, 'center', { face: 'italic', space: 1.85 })
        path(-57, -34, 57, -34, '#98764a', 1.15)
        song(sheetName[i], 0, 32, 42, accent, 'center', 2.4, 553)
        micro(date(i), 0, 105, 28, muted, 'center', 0.8)
        if (i === 6 || i === 5)
          withInk(beat(t, 99.78 + (6 - i) * 0.93, 100.32 + (6 - i) * 0.93), () =>
            box(-93, -149, 186, 298, null, 1, rust, 3.48)
          )
      })
    )
  }
  const a = x + 6 * step,
    b = a - step
  withInk(rev, () => {
    boxline(a - 103, center, -29, 0, rust, beat(t, 100.36, 100.91), 10.2)
    let j = beat(t, 101.37, 101.933)
    micro('?', b - step * 0.5, center + 11, 51, rust, 'center')
    const mid = b - step * 0.5
    path(mid, center + 32, mid, 735, rust, 2.3, j, [6, 7])
  })
  withInk(side, () => {
    const xx = b - step * 0.5
    disk(xx, 735, 6, rust)
    path(xx, 735, 774, 735, rust, 1.86, beat(t, 108.66, 109.67))
  })
}
export function reverse(t) {
  paper()
  const a = t - 96
  const cut = 1 - beat(t, 99.44, 99.96)
  const other = beat(t, 108.6, 109.2)
  withInk(cut, () => {
    appear(t, 96, 960, 220, () => song('一通电话，换来两台总机？', 0, 0, 91, ink, 'center', 5, 476))
    appear(t, 97.04, 960, 878, () => label('七份记录，按发生日排列。', 0, 0, 39, muted, 'center', 5))
  })
  withInk(1 - cut, () => {
    appear(t, 99.54, 960, 192, () => song('从支出单，倒着查。', 0, 0, 78, ink, 'center', 5, 485))
    label('只沿后一份写明的出处，往前走。', 960, 286, 37, muted, 'center', 4.25)
  })
  exhibit(t)
  if (t >= 99.56 && t < 105) {
    if (t < 102.05)
      withInk(1 - beat(t, 101.68, 102.06), () =>
        appear(t, 99.61, 960, 896, () =>
          song('支出单写着，用的是第六份回单里的钱。', 0, 0, 52, ink, 'center', 3, 518)
        )
      )
    else
      appear(t, 102.04, 960, 893, () =>
        song('回单没写明，双方按哪份估值谈成。', 0, 0, 51, rust, 'center', 3, 521)
      )
  } else if (t >= 105) {
    withInk(1 - other, () =>
      appear(t, 104.96, 960, 850, () => {
        song('七份都在。追到第六份，停了。', 0, 0, 59, rust, 'center', 3.39, 506)
        label('有引用的部分，也只说明查得到出处。', 0, 96, 33, muted, 'center', 3.04)
      })
    )
    withInk(other, () => {
      num(fmtDay(bypass.day), 527, 883, 110, rust, 'center')
      song('钱来之前，两名同事就用自有设备，', 777, 852, 44, ink, 'left', 2.73, 508)
      song('各花一小时，演练过一次。', 777, 938, 44, ink, 'left', 2.73, 508)
    })
  }
}
