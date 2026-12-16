import { Vector3 as V, CatmullRomCurve3 } from 'three'
import { binding } from './fold.js'
export const printSize = { col: 12, row: 21, gap: 4, width: 144, height: 81 }
export const edition = {
  w: 0.774,
  h: 0.436,
  b: -0.082,
  c: 0.453,
  a: 0.142,
  twist: 1,
  phase: 0.48,
  bend: 0.721,
  split: 30.4
}
const space = binding(edition)
export const count = 124
export const sheet = (i) => space.leaf(i, count)
const cuts = [1, 3, 18, 31, 47, 59, 89, 109, 121, 124]
const { sin, cos, PI } = Math
const P = (x, y, z) => new V(x, y, z)
export const gutter = [
  [-1.011, -0.61, 0.0126, 4],
  [-1.028, -0.54, 0.0051, 3]
]
// Pigments 0 paper, 1 blue black, 2 red, 3 edge foil, 4 binding, 5 dry edge,
// 6 dark cut, 7 gilt stitches, 8 silk. The leaves are unfolded into 248 light charts.
export function stack(mesh, nu = 10, nv = 6) {
  const { col, row, gap, width, height } = printSize
  for (let i = 0; i < count; i++) {
    const { at } = sheet(i)
    const front = i === 123 ? 2 : i < 58 ? 1 : 0
    const thickness = i === 123 ? 0.023 : cuts.includes(i + 1) ? 0.017 : 0.0116
    const cut = i === 123 ? 3 : i < 58 ? 3 : cuts.includes(i + 1) ? 3 : 5
    for (let side = 0; side < 2; side++) {
      let chart = i * 2 + side,
        dx = chart % col,
        dy = Math.floor(chart / col)
      const origin = mesh.length()
      for (let y = 0; y <= nv; y++) {
        for (let x = 0; x <= nu; x++) {
          const U = x / nu,
            B = y / nv,
            u = U * 2 - 1,
            v = B * 2 - 1
          const z = (side - 0.5) * thickness
          const pos = at(u, v, z)
          const normal = at(u + 0.002, v)
            .sub(at(u - 0.002, v))
            .cross(at(u, v + 0.002).sub(at(u, v - 0.002)))
            .normalize()
            .multiplyScalar(side ? -1 : 1)
          mesh.vertex(
            pos,
            normal,
            U,
            B,
            (dx + (gap + U * (width - 2 * gap)) / width) / col,
            1 - (dy + (gap + B * (height - 2 * gap)) / height) / row,
            front,
            i
          )
          if (x && y) {
            let j = origin + y * (nu + 1) + x
            mesh.quad(j - nu - 2, j - nu - 1, j, j - 1, front, side)
          }
        }
      }
    }
    for (let k = 0; k < 4; k++) {
      const n = k % 2 ? nv : nu
      for (let j = 0; j <= n; j++) {
        const f = (2 * j) / n - 1
        const spot = (t, z) =>
          k === 0 ? at(t, -1, z) : k === 1 ? at(1, t, z) : k === 2 ? at(-t, 1, z) : at(-1, -t, z)
        const nrm = spot(f + 0.001, 0)
          .sub(spot(f - 0.001, 0))
          .cross(spot(f, -0.1).sub(spot(f, 0.1)))
          .normalize()
        let a = mesh.length()
        for (let l = 0; l < 2; l++)
          mesh.vertex(spot(f, (l - 0.5) * thickness), nrm, (f + 1) / 2, l, 0.5, 0.5, cut, i)
        if (j) mesh.quad(a - 2, a - 1, a + 1, a, cut)
      }
    }
  }
}
export function wire(mesh, point, r, material = 3, n = 400, nr = 8, closed = false) {
  const PI2 = 2 * PI
  let first = mesh.length(),
    last,
    normal
  for (let j = 0; j <= n; j++) {
    let t = j / n,
      pos = point(t)
    let tangent = point(closed ? t + 0.00001 : Math.min(t + 0.0001, 1))
      .sub(point(closed ? t - 0.00001 : Math.max(t - 0.0001, 0)))
      .normalize()
    if (!last)
      normal = tangent
        .clone()
        .cross(Math.abs(tangent.z) > 0.95 ? P(0, 1, 0) : P(0, 0, 1))
        .normalize()
    let second = tangent.clone().cross(normal).normalize()
    normal = second.clone().cross(tangent).normalize()
    last = tangent
    for (let a = 0; a < nr; a++) {
      let v = normal
        .clone()
        .multiplyScalar(cos((a * PI2) / nr))
        .addScaledVector(second, sin((a * PI2) / nr))
      mesh.vertex(pos.clone().addScaledVector(v, r), v, t, a / nr, 0.5, 0.5, material, 124)
      if (j) {
        const b = first + j * nr + a,
          c = first + j * nr + ((a + 1) % nr)
        mesh.quad(b - nr, c - nr, c, b, material)
      }
    }
  }
}
export function ties(mesh) {
  for (let [u, v, r, m] of gutter) wire(mesh, (t) => sheet(t * count).at(u, v), r, m, count * 4, 7, true)
  // Brass bosses in the spine, one for each chapter opening.
  for (let i of cuts) {
    const { at, right, up } = sheet(i - 1)
    const q = at(-1.017, -0.61)
    wire(
      mesh,
      (t) =>
        q
          .clone()
          .addScaledVector(right, cos(t * PI * 2) * 0.038)
          .addScaledVector(up, sin(t * PI * 2) * 0.038),
      0.009,
      7,
      18,
      6,
      true
    )
  }
}
const tip = sheet(123)
const train = [
  tip.at(0.3, 0),
  tip.at(0.82, 0),
  tip.at(1.1, 0),
  P(0.705, -0.66, 2.73),
  P(1.02, -1.02, 2.9),
  P(1.52, -1.2, 2.55),
  P(2.0, -1.13, 2.38),
  P(2.46, -1.17, 2.12),
  P(2.78, -1.47, 2.2),
  P(2.89, -2.08, 2.37)
]
export function ribbon(mesh) {
  const curve = new CatmullRomCurve3(train)
  const a = mesh.length(),
    nu = 128,
    nv = 8
  const sample = (u, v) => {
    const t = u - (1 - Math.abs(v)) * 0.022 * Math.pow(u, 8)
    const p = curve.getPoint(t),
      r = curve.getTangent(t)
    const x = tip.up
      .clone()
      .lerp(
        r
          .clone()
          .cross(P(0, 0, 1))
          .normalize()
          .negate(),
        Math.min(t * 3, 1)
      )
      .normalize()
    x.applyAxisAngle(r, -0.45 * sin(t * 8) + 0.39 * sin(t * 13.4) + 0.34 * sin(t * 21.6))
    return p.addScaledVector(x, v * 0.105).addScaledVector(r.clone().cross(x), v * v * 0.005)
  }
  for (let y = 0; y <= nv; y++)
    for (let x = 0; x <= nu; x++) {
      const u = x / nu,
        v = (2 * y) / nv - 1,
        j = a + y * (nu + 1) + x
      const n = sample(Math.min(1, u + 0.0001), v)
        .sub(sample(Math.max(0, u - 0.0001), v))
        .cross(sample(u, v + 0.001).sub(sample(u, v - 0.001)))
        .normalize()
      mesh.vertex(sample(u, v), n, u, y / nv, 0.5, 0.5, 8, 123)
      if (x && y) mesh.quad(j - nu - 2, j - nu - 1, j, j - 1, 8)
    }
}
export function geometry({ needTies = true, rack = true, withSilk = true } = {}) {
  const xyz = [],
    norm = [],
    tex = [],
    idx = [],
    tints = [],
    mat = [],
    id = [],
    faces = []
  const mesh = {
    length: () => id.length,
    vertex(p, n, u, v, s, t, color, i) {
      xyz.push(p.x, p.y, p.z)
      norm.push(n.x, n.y, n.z)
      tex.push(u, v, s, t)
      mat.push(color)
      id.push(i)
    },
    quad(a, b, c, d, color, r = false) {
      const q = r ? [d, c, b, a] : [a, b, c, d]
      faces.push(q)
      idx.push(q[0], q[1], q[2], q[0], q[2], q[3])
      tints.push(color)
    }
  }
  if (rack) stack(mesh)
  if (needTies) ties(mesh)
  if (withSilk) ribbon(mesh)
  return { xyz, norm, tex, idx, tints, mat, id, faces }
}
