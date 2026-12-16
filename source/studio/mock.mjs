import { binding } from '../src/atelier/fold.js'
import { writeFileSync } from 'fs'
const specs = [
  {},
  { twist: 0, bend: 1, phase: 1.1, a: 0.1, b: -0.26, c: 0.28 },
  { twist: 1, bend: 0.45, phase: 1.4, a: -0.25, b: 0.3, c: 0.37 },
  { twist: 2, bend: 0.1, phase: 0.5, a: -0.42, b: 0.0, c: 0.18, h: 0.46 },
  { shape: 1, twist: 0.5, bend: 0.5, a: 0.42, c: 0.25, phase: 1.2 },
  { shape: 2, twist: 1, bend: 0.4, a: -0.31, c: 0.38, phase: 0.4, h: 0.5 },
  { shape: 3, twist: 1, bend: 0.3, c: 0.3, phase: 1.23, h: 0.5 },
  { shape: 4, twist: 0.5, bend: 0.36, a: -0.34, b: 0.12, c: 0.28, phase: 0.37, h: 0.5 }
]
const designs = JSON.parse(process.argv[2] || 'null') || specs
const data = designs.map((d) => {
  const f = binding(d)
  const faces = [],
    verts = [],
    si = [],
    n = 8,
    m = 5
  for (let i = 0; i < 123; i++) {
    let { at } = f.leaf(i)
    const base = verts.length
    for (let y = 0; y <= m; y++) {
      for (let x = 0; x <= n; x++) {
        let X = (2 * x) / n - 1,
          Y = (2 * y) / m - 1
        verts.push(at(X, Y).toArray())
        if (x && y) {
          let j = base + y * (n + 1) + x
          faces.push([j - n - 2, j - n - 1, j, j - 1])
          si.push(
            d.div
              ? i === 0 || i === 1
                ? 2
                : i < d.div
                  ? 1
                  : 0
              : d.dye === 1
                ? i > 82 && i <= 87
                  ? 2
                  : i < 45
                    ? 0
                    : 1
                : d.dye === 2
                  ? 1
                  : i > 82 && i <= 84
                    ? 2
                    : 0
          )
        }
      }
    }
  }
  let wires = [1, 1.04].map((k) =>
    Array.from({ length: 615 }, (_, i) =>
      f
        .leaf(i / 5)
        .at(-1.01 * k, -0.55 + 0.05 * k)
        .toArray()
    )
  )
  return { verts, faces, si, d, wires }
})
writeFileSync('tmp/log/geometry.json', JSON.stringify(data))
