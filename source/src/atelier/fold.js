// A bound stack in three dimensions. +x right, +y up, +z towards the eye.
import { Vector3 as V, Euler } from 'three'
const { PI, sin, cos } = Math
const rev = 2 * PI
export const variant = {
  shape: 0,
  w: 1.02,
  h: 0.65,
  a: 0,
  b: 0.22,
  c: 0.22,
  twist: 1,
  bend: 0.46,
  phase: 0,
  split: 0
}
export function binding(options = {}) {
  const { shape, w, h, a, b, c, twist, bend, phase, split } = { ...variant, ...options }
  const e = new Euler(a, b, c, 'ZYX')
  const xyz = (x, y, z) => new V(x, y, z)
  function path(t) {
    let x = cos(t),
      y = sin(t)
    if (shape === 1) return xyz(2.62 * x, 1.45 * y, 1.18 * sin(2 * t))
    if (shape === 2) return xyz(2.58 * x + 0.57 * sin(2 * t), 1.42 * y + 0.75 * cos(2 * t), 1.45 * sin(2 * t))
    if (shape === 3) return xyz(2.36 * x + 0.62 * cos(2 * t), 1.98 * y - 0.78 * sin(2 * t), 1.05 * sin(3 * t))
    if (shape === 4) return xyz(2.83 * x, 1.58 * y - 0.72 * cos(2 * t), 1.6 * sin(2 * t))
    return xyz(2.99 * x, 1.12 * sin(2 * t), 1.65 * y)
  }
  let distance = [0],
    len = 0,
    pt = path(0),
    res = 2450
  for (let i = 1; i <= res; i++) {
    const p = path((rev * i) / res)
    len += p.distanceTo(pt)
    distance.push(len)
    pt = p
  }
  const even = (f) => {
    let u = ((f + 2) % 1) * len,
      lo = 0,
      hi = res
    while (hi - lo > 1) {
      let mid = (lo + hi) >> 1
      if (distance[mid] > u) hi = mid
      else lo = mid
    }
    return (rev * (lo + (u - distance[lo]) / (distance[hi] - distance[lo]))) / res
  }
  function section(f) {
    const t = even(f)
    const pos = path(t),
      tan = path(t + 0.0002)
        .sub(path(t - 0.0002))
        .normalize()
    let first = tan
        .clone()
        .cross(xyz(0, 0, 1))
        .normalize(),
      second = first.clone().cross(tan)
    const q = twist * t + bend * sin(2 * t) + phase
    const right = first.clone().multiplyScalar(cos(q)).addScaledVector(second, sin(q)).applyEuler(e)
    const up = second.clone().multiplyScalar(cos(q)).addScaledVector(first, -sin(q)).applyEuler(e)
    return {
      pos: pos.applyEuler(e),
      tan: tan.applyEuler(e),
      right,
      up,
      t,
      w: w * (1 + 0.047 * cos(2 * t)),
      h,
      z: 0
    }
  }
  function leaf(i, n = 123) {
    const a = section((i + split) / n)
    const { pos, right, up, tan, t } = a
    function at(u, v, z = 0) {
      const x = u * a.w,
        y = v * a.h
      return pos
        .clone()
        .addScaledVector(right, x)
        .addScaledVector(up, y)
        .addScaledVector(
          tan,
          z + (0.06 * sin(t * 3 + 0.5) + 0.018) * u * v + 0.058 * cos(t * 2 - 0.8) * u * u
        )
    }
    return { ...a, at }
  }
  return { section, leaf, len }
}
