import {
  w,
  h,
  c,
  ink,
  black,
  muted,
  dark,
  rust,
  amber,
  gold,
  silver,
  milk,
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
  italic,
  label,
  micro,
  text,
  num,
  song,
  beat,
  line,
  mix,
  remap,
  sat,
  pad,
  images,
  place,
  title,
  paper,
  dusk,
  cue,
  ticket,
  seal,
  imprint,
  slashed,
  shadow,
  pi
} from './ink.js'
import { passes, firing } from './cue.js'
import { cast, report, evaluate, witnesses, canceled } from '../src/bell/night.js'
export function phone(t, im) {
  place(im, 0, 0, w, h)
  if (t < 4.25) {
    box(
      0,
      0,
      w,
      h,
      grad(0, 606, 0, 1080, [
        [0, '#01090e00'],
        [1, '#020c12b9']
      ])
    )
    appear(
      t,
      0.38,
      124,
      931,
      () => {
        num('05', 0, 0, 96, milk)
        num('00', 109, 0, 96, milk)
        disk(96, -6, 3.51, gold)
        disk(96, -36, 3.51, gold)
        path(0, 27, 207, 27, gold, 1.61, beat(t, 0.56, 1.48))
        label('第五层　508 房', 2, 82, 28, milk)
      },
      0.88,
      12
    )
    const f = beat(t, 1.94, 2.68)
    withInk(f, () => song('叫醒电话响了。', 1798, 994, 44, milk, 'right', 5, 498))
    box(
      0,
      0,
      w,
      h,
      grad(0, 758, 0, 1080, [
        [0, '#02070c00'],
        [1, '#03121a1c']
      ])
    )
    withInk(1 - beat(t, 0, 0.64), () => box(0, 0, w, h, '#031011'))
    return
  }
  const x = 1109
  box(
    0,
    0,
    w,
    h,
    grad(955, 0, 1920, 0, [
      [0, '#06101300'],
      [1, '#0008064c']
    ])
  )
  appear(
    t,
    4.26,
    x,
    330,
    () => {
      label('前台接听', 0, 0, 30, gold, 'left', 6)
      path(183, -11, 254, -11, '#c29e6f', 2)
      num('05 : 01', 282, 0, 48, gold)
    },
    0.415,
    7
  )
  const a = beat(t, 5.5, 6.34),
    b = beat(t, 6.19, 7.03)
  withInk(a, () => song('「我昨晚就', x - 89, 488 + 13 * (1 - a), 91, chalk, 'left', 5, 443))
  withInk(b, () => song('取消叫醒了呀。', x, 633 + 17 * (1 - b), 89, chalk, 'left', 5, 443))
  withInk(b, () => song('」', x + 604, 633 + 17 * (1 - b), 89, chalk, 'left', 0, 443))
  appear(t, 7.65, x, 794, () => {
    path(0, -10, 73, -10, gold, 1.83)
    label('508 房的客人', 104, 0, 29, milk, 'left', 3.9, 429)
  })
}
export function transfer(t) {
  const a = t - 10
  paper(1)
  const s = beat(a, 0.3, 3.77)
  const x = 493,
    y = 525
  at(0, 0, 0, () => {
    for (let i = 0; i <= 144; i++) {
      const h = i % 12 === 0 ? 52 : i % 3 === 0 ? 26 : 14,
        x0 = 158 + (1604 * i) / 144
      path(x0, y, x0, y + h, i < 144 * s ? '#ac432d' : '#97937f99', i % 12 === 0 ? 2 : 1)
      if (i % 24 === 0)
        micro(pad((23 + i / 24) % 24), x0, y + 84, 22, i < 144 * s + 1 ? rust : muted, 'center', 2)
    }
    path(158, y, 1762, y, '#978b77', 1.42)
    path(158, y, 1762, y, rust, 3.2, s)
    disk(158 + s * 1604, y, 7.2, rust)
  })
  appear(
    a,
    0,
    158,
    182,
    () => {
      imprint(41, -14, 0.909, ink, 2.33)
      label('叫 醒 服 务', 114, 0, 29, ink)
      label('第一天', 1604, 0, 29, muted, 'right', 6)
    },
    0.54,
    10
  )
  appear(
    a,
    0.1,
    x,
    425,
    () => {
      num('23', -33, 0, 208, ink, 'right')
      disk(0, -19, 6, rust)
      disk(0, -86, 6, rust)
      num('00', 25, 0, 208, ink)
      label('昨晚　／　前台', 0, 292, 31, muted, 'center', 4.54)
      song('记下取消', 0, 415, 85, ink, 'center', 6)
    },
    0.616,
    17
  )
  appear(
    a,
    1.88,
    1428,
    425,
    () => {
      num('05', -31, 0, 208, rust, 'right')
      disk(0, -19, 6, rust)
      disk(0, -86, 6, rust)
      num('00', 25, 0, 208, rust)
      label('今早　／　总机', 0, 292, 31, muted, 'center', 4.54)
      song('照常拨号', 0, 415, 85, rust, 'center', 6)
    },
    0.762,
    17
  )
  path(960, 677, 960, 860, '#8d86637c', 1.44, beat(a, 1.8, 2.5))
}
function form(t) {
  const fly = beat(t, 14.9, 15.94)
  const g = beat(t, 19.6, 20.53)
  ticket(
    1125 + 99 * (1 - fly) - 43 * g,
    108 + 1008 * (1 - fly) - 4 * g,
    636,
    850,
    -0.068 + 0.102 * g + (1 - fly) * 0.083,
    (W, H) => {
      const R = W - 66
      song('晨间值班簿', 68, 115, 55, ink, 'left', 5, 583)
      num('02', R, 115, 63, rust, 'right', { face: 'italic' })
      path(65, 151, R, 151, ink, 3)
      path(65, 160, R, 160, ink, 1.33)
      label('第二天　　预约 12 间', 66, 214, 25, muted)
      micro('05:00', R, 214, 24, ink, 'right', 1.56)
      path(65, 249, R, 249, '#b8ae91', 1.25)
      label('取消后误响', 65, 367, 34, ink)
      withInk(beat(t, 20, 20.44), () => {
        num('0', R - 105, 377, 184, rust, 'center')
        label('次', R, 369, 26, muted, 'right', 2)
      })
      for (let i = 0; i < 4; i++) {
        const y = 419 + i * 76
        path(65, y, R, y, '#b2a991', 1.34)
        label(['漏响', '取消', '人工复核', '使用版本'][i], 65, y + 52, 27, muted, 'left', 3.42)
        label('未填', R, y + 52, 24, i === 3 ? rust : '#746958', 'right', 2.5)
      }
      path(65, 737, R, 737, ink, 1.42)
      label('值班经理', 65, 798, 25, muted)
      path(263, 801, R, 801, '#958367', 1.3)
      withInk(beat(t, 24, 24.6), () => path(263, 801, R, 801, rust, 3.6, beat(t, 24, 24.7)))
    },
    1
  )
}
export function signature(t) {
  dusk(1)
  form(t)
  const a = beat(t, 19.61, 19.99)
  withInk(1 - a, () => {
    appear(t, 15.06, 187, 259, () => {
      label('第二天　/　值班交接', 0, 0, 32, gold, 'left', 5)
    })
    const left = 187
    for (const [j, title, words] of [
      [0, '旧版', '等前台逐间撤单'],
      [1, '新版', '收到取消，自动撤单']
    ]) {
      const y = 455 + j * 236
      appear(t, 15.25 + 1.66 * j, left, y, () => {
        num('0' + (j + 1), 0, -30, 47, gold, 'left', { face: 'italic' })
        song(title, 98, -28, 56, milk, 'left', 6)
        song(words, 103, 67, 65, chalk, 'left', 4.74, 467, 714)
        if (!j) path(0, 129, 711, 129, '#c3b38473', 1.38, beat(t, 15.45, 16.69))
      })
    }
  })
  appear(t, 20.07, 185, 278, () => {
    label('值班经理　/　签字以前', 0, 0, 30, gold, 'left', 5)
    song('误响', -2, 204, 100, chalk)
    num('0', 280, 201, 208, gold, 'center')
    song('次。', 360, 204, 100, chalk)
  })
  appear(t, 21.83, 185, 671, () => song('新版接手了？', -3, 0, 107, chalk, 'left', 6, 469))
  appear(t, 22.9, 185, 817, () => label('日报漏填了版本。你会签字吗？', 0, 0, 35, milk, 'left', 3))
}
const enameled = (t, Y = 0) => {
  const e = t - 25.5
  const pass = passes[t >= 34.2 ? 1 : 0],
    s = pass.trace
  const power = 1 - beat(t, 33.61, 33.93) + beat(t, 34.16, 34.4)
  const x = 131,
    W = 1658,
    R = 290,
    H = 551
  at(x, R + Y, 0, () => {
    layer(() => {
      shadow(-1, 30, 45, '#00000099')
      box(0, 0, W, H, '#030b0d', 44)
    })
    box(
      0,
      0,
      W,
      H,
      grad(0, 0, 60, H, [
        [0, '#bab193'],
        [0.008, '#947340'],
        [0.014, '#535752'],
        [0.035, '#243439'],
        [0.912, '#050d0d'],
        [0.968, '#a47135'],
        [0.98, '#684927'],
        [1, '#120905']
      ]),
      42
    )
    box(
      8,
      9,
      W - 16,
      H - 32,
      grad(0, 0, W, H, [
        [0, '#153c3d'],
        [0.4, '#1b3130'],
        [0.8, '#0a2026'],
        [1, '#041417']
      ]),
      36,
      '#2e2f28',
      3
    )
    box(31, 34, W - 62, H - 80, null, 18, '#b8935b', 2.16)
    box(39, 42, W - 78, H - 96, null, 13, '#b37e597c', 1.06)
    for (let i = 0; i < 4; i++) {
      const a = i % 2 ? W - 36 : 36,
        b = i < 2 ? 36 : H - 48
      disk(a, b, 20, '#080e0e', '#795633', 1.32)
      at(a, b, -0.48 + i * 0.81, () => place(images.screw, -16.5, -16.5, 33))
    }
    label('房号', 152, 139, 30, gold, 'center', 4, 479)
    path(96, 188, W - 96, 188, '#c1995d8f', 1.37)
    path(238, 81, 238, 461, '#c1995d61', 1.37)
    for (const [i, r] of [s.old, s.fresh].entries()) {
      const cy = 274 + 148 * i
      song(i ? '新版' : '旧版', 153, cy + 16, 41, milk, 'center', 5)
      for (const [j, room] of r.trace.entries()) {
        const cx = 329 + j * 109.32
        const on = room.ring ? power * beat(t, firing(pass, j), firing(pass, j) + 0.162) : 0
        if (i === 0) {
          micro(room.room, cx, 141, 32, room.stop ? '#ffbf93' : '#e1d8be', 'center', 2.08)
          if (room.stop) {
            const reveal = beat(e, 0.67 + 0.04 * j, 1.03 + 0.04 * j)
            slashed(cx, 129, -0.52, 45, '#ff7243', reveal)
            withInk(reveal, () => {
              path(cx - 25, 162, cx + 25, 162, '#fa8c58', 2.49)
            })
          }
        }
        layer(() => {
          shadow(-2, 6, 9, '#0000009d')
          disk(cx, cy, 40, '#020a09', '#050e08', 5)
        })
        place(images.off, cx - 43, cy - 43, 86)
        withInk(on, () => {
          halo(cx, cy, 89, '#ffb56388')
          place(images.on, cx - 43, cy - 43, 86)
          halo(cx, cy, 40, '#fff5d7ac')
        })
        if (room.failed) {
          withInk(beat(t, firing(pass, j) + 0.194, firing(pass, j) + 0.478), () => {
            disk(cx, cy, 50.1, null, '#ff754d', 4.28)
            disk(cx, cy, 54, null, '#ff9e6384', 1.52)
          })
        }
      }
    }
  })
}
export function switchboard(t) {
  const a = t - 25.5
  dusk()
  enameled(t, 90 * (1 - beat(a, 0, 0.6)))
  appear(a, 0.07, 139, 144, () => {
    song('同一夜，重放两遍。', 0, 0, 65, milk, 'left', 3.9, 478)
    label('预约 12 间　／　划线的 4 间已取消　／　线路接通', 0, 82, 29, silver, 'left', 2.82, 437)
  })
  appear(a, 0.69, 1736, 150, () => {
    const first = 1 - beat(t, 33.71, 34.22)
    withInk(first, () => song('有人复核', 0, 0, 58, gold, 'right', 5))
    withInk(1 - first, () => song('无人复核', 0, 0, 58, gold, 'right', 5))
    label('灯亮，电话响', 0, 76, 28, milk, 'right', 4.25)
  })
  if (t < 28.61) {
    withInk(1 - beat(t, 28.12, 28.6), () => cue(a - 0.15, '先试有人逐间复核的夜班。'))
  } else if (t < 33.03) {
    withInk(1 - beat(t, 32.66, 33.03), () => cue(t - 28.6, '两版都没误响。旧版得靠前台手动撤掉四单。'))
  } else if (t < 36) {
    withInk(1 - beat(t, 35.67, 36), () => cue(t - 33, '只改一件事。这一回，前台不补漏。'))
  } else cue(t - 35.96, '旧版误响四间，新版零间。该响的八间，两边都响了。')
}
export function inquiry(t) {
  paper(1)
  const a = t - 40
  let mask = 0
  for (const [i, v] of [44.5, 48, 51.08].entries()) if (t >= v + 0.014) mask |= 1 << i
  const z = witnesses(mask)
  const stamp = mask ? [44.5, 48, 51.08][mask === 1 ? 0 : mask === 3 ? 1 : 2] : 40
  const prior = mask === 7 ? 3 : mask === 3 ? 1 : 0
  const before = witnesses(prior)
  const step = beat(t, stamp, stamp + 0.441)
  const count = (n, fade, dy) =>
    withInk(fade, () => num(n, 140, 444 + dy, 207, rust, 'left', { weight: 500 }))
  appear(a, 0, 141, 178, () => {
    label('值班簿　／　逐项补查', 0, 0, 33, muted, 'left', 4.47)
  })
  appear(a, 0.13, 142, 286, () => song('误响为零，符合的有', 0, 0, 53, ink, 'left', 2, 510))
  const x = 141,
    y = 520
  count(before.total, 1 - step, -25 * step)
  count(z.total, step, 24 * (1 - step))
  num('/ 16', 346, 445, 91, ink, 'left', { face: 'italic' })
  song('种', 524, 436, 46, ink)
  const y0 = 608
  path(x, 523, 782, 523, '#78684d96', 1.52, beat(a, 0.26, 0.88))
  for (let [i, q] of report.entries()) {
    const n = !!(mask & q.bit),
      t0 = [44.5, 48, 51.08][i],
      cy = y0 + 99 * i,
      inked = beat(t, t0, t0 + 0.48)
    appear(a, 0.85 + i * 0.113, x, cy, () => {
      num('0' + (i + 1), 0, 0, 38, muted, 'left', { face: 'italic' })
      label(q.label, 92, 0, 35, ink, 'left', 3.33)
      if (inked < 1) withInk(1 - inked, () => path(500, -12, 642, -12, '#797b6a92', 1.39, 1, [6, 6]))
      withInk(inked, () => song(q.entry, 642, 0, 40, rust, 'right', 2, 588))
      path(0, 41, 642, 41, '#928b7463', 1.02)
    })
  }
  const lineNow =
    mask === 7 ? '在这些设定下，只剩新版。' : mask === 0 ? '两种版本，三项条件各有两种。' : '两版都还说得通。'
  appear(a, 0.508, x, 950, () => label(lineNow, 0, 0, 30, mask === 7 ? rust : muted, 'left', 2.57, 535))
  ticket(
    967 + 315 * (1 - beat(a, -0.05, 0.587)),
    92 + 118 * (1 - beat(a, 0, 0.86)),
    788,
    878,
    0.0098 + 0.039 * (1 - beat(a, 0, 1.06)),
    () => {
      label('可能的夜班', 63, 94, 37, ink, 'left', 4.2, 587)
      label('相符　○　　排除　×', 729, 95, 25, muted, 'right', 1.07)
      path(58, 128, 730, 128, ink, 2.8)
      const cols = [131, 270, 414, 554, 684]
      for (const [i, title] of ['取消', '复核', '线路', '旧版', '新版'].entries())
        label(title, cols[i], 194, 28, ink, 'center', 2.8, 534)
      path(58, 222, 730, 222, '#645f4a', 1.64)
      for (const [j, s] of cast.entries()) {
        const cy = 270 + 75.9 * j
        const ok = [s.old, s.fresh].map((r) => evaluate(mask, r))
        const was = [s.old, s.fresh].map((r) => evaluate(prior, r))
        if (z.total === 1 && ok.some(Boolean)) withInk(step, () => box(52, cy - 42, 678, 72, '#b94a1f1a', 3))
        for (const [i, v] of [
          s.m & 1 ? '4 间' : '没有',
          s.m & 2 ? '有' : '无',
          s.m & 4 ? '通' : '断'
        ].entries())
          label(
            v,
            cols[i],
            cy + 6,
            28,
            ok.some(Boolean) ? ink : '#756e5d',
            'center',
            1,
            ok.some(Boolean) ? 510 : 421
          )
        for (let i = 0; i < 2; i++) {
          const cx = cols[3 + i],
            stay = ok[i],
            flip = stay !== was[i] ? step : 1
          if (stay || flip < 1)
            withInk(stay ? 1 : 1 - flip, () =>
              disk(cx, cy - 5, 16.77, null, mask === 7 ? rust : ink, mask === 7 ? 5.43 : 3.87)
            )
          if (!stay)
            withInk(flip, () => {
              path(cx - 12.4, cy - 17.5, cx + 12.4, cy + 7.5, rust, 3.15)
              path(cx - 12.4, cy + 7.5, cx + 12.4, cy - 17.5, rust, 3.15)
            })
        }
        if (j < 7) path(58, cy + 31.8, 730, cy + 31.8, '#876c4e70', 1.21)
      }
      path(482, 150, 482, 845, '#84634783', 1.33)
    }
  )
}
