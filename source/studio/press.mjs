import { geometry, printSize } from '../src/atelier/press.js'
import { writeFileSync, mkdirSync } from 'fs'
mkdirSync('tmp/log', { recursive: true })
const { xyz, norm, tex, faces, tints } = geometry()
writeFileSync(
  'tmp/log/stack.json',
  JSON.stringify({ xyz, norm, tex, faces, tints, printSize }, (k, v) =>
    typeof v === 'number' ? Math.round(v * 1e6) / 1e6 : v
  )
)
console.log(xyz.length / 3, 'vertices', faces.length, 'quads')
