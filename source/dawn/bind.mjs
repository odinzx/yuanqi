// The same finite-thickness paper, crease, folio order and thread as the reader.
import { geometry, sheet } from '../src/atelier/press.js'
import { mkdirSync, writeFileSync } from 'node:fs'
const { xyz, tints, tex, id, faces } = geometry()
const stitch = Array.from({ length: 124 * 4 }, (_, i) =>
  sheet(i / 4)
    .at(-1.011, -0.61)
    .toArray()
)
const uv = id.map((j, i) => [
  ((j % 12) + 0.5 + (tex[4 * i] - 0.5) * 0.96) / 12,
  1 - (Math.floor(j / 12) + 0.5 + (0.5 - tex[4 * i + 1]) * 0.96) / 11
])
mkdirSync('tmp/dawn', { recursive: true })
writeFileSync('tmp/dawn/folio.json', JSON.stringify({ xyz, tints, uv, id, faces, stitch }))
console.log('Bound', id.length, 'vertices and', faces.length, 'quads')
if (process.env.PLOT)
  for (let i = 0; i < 124; i += 3) console.log(i, stitch[4 * i].map((x) => x.toFixed(2)).join(' '))
