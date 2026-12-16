import {
  w,
  h,
  c,
  layer,
  withInk,
  text,
  ink,
  milk,
  rust,
  silver,
  gold,
  beat,
  appear,
  title,
  path,
  num,
  italic,
  imprint,
  label,
  song,
  micro,
  box,
  grad,
  place,
  images,
  fleck
} from './ink.js'
const wheat = '#ebd1a2'
const signature = (x, y, scale = 1) => {
  imprint(x + 42 * scale, y - 13 * scale, 1.01 * scale, wheat, 2.03)
  label('缘起经济学', x + 117 * scale, y, 30 * scale, milk, 'left', 6.39, 494)
  path(x + 328 * scale, y - 12 * scale, x + 382 * scale, y - 12 * scale, wheat, 1.38)
  num('124', x + 407 * scale, y, 45 * scale, gold, 'left', { face: 'italic', space: 2 })
}
const index = (x, y) => {
  label('旅店故事为虚构案例', x, y, 24, silver, 'left', 3.18, 409)
  label('取意于檀林讲义第 64、120 页', x, y + 53, 24, silver, 'left', 2.73, 409)
}
export function poster(second = false) {
  place(second ? images.packet : images.desk, 0, 0, w, h)
  const base = 180
  signature(base, 184)
  title(second ? 'twice' : 'morning', base - 6, 330, second ? 584 : 762, milk)
  italic(second ? 'Two Letters' : 'Five in the Morning', base + 1, 602, 58, wheat, 'left', 1.36)
  song(second ? '同一种做法，为何结论相反？' : '一通电话，能走多远？', base, 762, 52, milk, 'left', 4.8, 468)
  path(base, 907, base + 756, 907, '#f7d09388', 1.5)
  label(
    second ? '檀林讲义　／　第 22、98 页' : '檀林讲义　／　第 64、120 页',
    base,
    969,
    25,
    silver,
    'left',
    2,
    443
  )
  label(second ? '教学演算' : '虚构案例', base + 569, 969, 25, silver, 'right', 3, 434)
  num(second ? '01 : 36' : '02 : 04', base + 753, 969, 44, gold, 'right')
}
export function finalShot(t, im) {
  place(im, 0, 0, w, h)
  if (t < 118.93) {
    const f = beat(t, 113.56, 114.61) * (1 - beat(t, 117.8, 118.76))
    withInk(f, () => {
      box(
        0,
        0,
        w,
        h,
        grad(0, 707, 0, 1080, [
          [0, '#00070900'],
          [1, '#00070cdd']
        ])
      )
      song('那通电话变成了 C17。它拦下过一次发布。', 960, 968, 49, milk, 'center', 3, 508)
    })
  } else {
    const x = 174
    appear(t, 118.94, x, 209, () => signature(0, 0, 0.98), 0.614, 11)
    title('morning', x - 8, 336, 732, milk, (t - 119.02) / 1.11)
    appear(t, 119.55, x, 603, () => italic('Five in the Morning', 0, 0, 53, wheat, 'left', 2), 0.83, 11)
    appear(
      t,
      119.91,
      x,
      754,
      () => song('下一次，它会改变谁的决定？', 0, 0, 51, milk, 'left', 2.9, 471),
      0.68,
      11
    )
    appear(t, 120.19, x, 900, () => index(0, 0), 0.72, 7)
  }
  withInk(beat(t, 123.32, 124.12), () => box(0, 0, w, h, '#050a0e'))
}
