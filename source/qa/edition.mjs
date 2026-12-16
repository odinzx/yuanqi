// Validate editorial metadata, image container headers, field constraints and references.
// Browser-level tests additionally open the actual file, exercise exports and decode the page images.
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'
import { pages } from '../src/pages.js'
import { trails, destinations, invitations } from '../src/trails.js'
import { criteria, examples, fields, kits, phases, quizzes, evidence, quizSummary } from '../src/practice.js'
const read = (name) => readFileSync(new URL('../' + name, import.meta.url))
assert.ok(read('assets/workshop.pdf').toString('ascii', 0, 5) === '%PDF-')
const fullText = JSON.parse(read('src/index-extra.json'))
assert.equal(pages.length, 123)
assert.equal(fullText.length, pages.length)
assert.equal(new Set(pages.map((p) => p.title)).size, pages.length)
assert.equal(
  readdirSync(new URL('../assets/original/', import.meta.url)).filter((x) => x.endsWith('.webp')).length,
  pages.length
)
let last = 0
for (let [i, page] of pages.entries()) {
  assert.equal(page.id, i + 1)
  assert.ok(page.title.trim() && page.note.trim() && fullText[i].trim())
  assert.ok(page.c === last || page.c === last + 1)
  last = page.c
  const file = read('assets/original/' + String(page.id).padStart(3, '0') + '.webp')
  assert.equal(file.toString('ascii', 0, 4), 'RIFF')
  assert.equal(file.readUInt32LE(4) + 8, file.length)
  assert.equal(file.toString('ascii', 8, 12), 'WEBP')
  let width, height
  switch (file.toString('ascii', 12, 16)) {
    case 'VP8 ':
      assert.equal(file.subarray(23, 26).toString('hex'), '9d012a')
      width = file.readUInt16LE(26) & 0x3fff
      height = file.readUInt16LE(28) & 0x3fff
      break
    case 'VP8X':
      width = file.readUIntLE(24, 3) + 1
      height = file.readUIntLE(27, 3) + 1
      break
    case 'VP8L':
      assert.equal(file[20], 0x2f)
      width = (file.readUInt32LE(21) & 0x3fff) + 1
      height = ((file.readUInt32LE(21) >>> 14) & 0x3fff) + 1
      break
    default:
      assert.fail('Unknown WebP format on page ' + page.id)
  }
  assert.ok(width >= 1408 && width * 9 === height * 16, 'Image dimensions on page ' + page.id)
}
assert.equal(last, 8)
assert.equal(read('assets/font/reading.woff2').toString('ascii', 0, 4), 'wOF2')
assert.equal(trails.length, 7)
assert.equal(destinations.length, trails.length)
assert.equal(invitations.length, trails.length)
for (const [i, [title, stops]] of trails.entries()) {
  assert.ok(title && destinations[i].startsWith('#') && invitations[i])
  assert.equal(stops.length, 8)
  assert.equal(new Set(stops.map((stop) => stop[0])).size, 8)
  for (const [id, step, comment] of stops) {
    assert.equal(pages[id - 1]?.id, id)
    assert.ok(step && comment)
  }
}
assert.equal(criteria.length, 8)
assert.equal(examples.length, kits.length)
assert.equal(phases.length, 3)
for (let [i, example] of examples.entries()) {
  assert.equal(example.length, fields.length)
  for (const field of example) assert.equal(Boolean(field.trim()), i !== examples.length - 1)
}
assert.equal(quizzes.length, 8)
for (let [question, choices, good, why, sources] of quizzes) {
  assert.ok(question && choices[good] && why && sources.length)
  assert.ok(sources.every((id) => pages[id - 1]?.id === id))
}
assert.match(quizSummary(quizzes.map((q) => q[2])), /答对 8 题/)
assert.match(quizSummary([]), /已答 0/)
const base = { total: 20, rewrite: 5, keep: 4, discard: 1 }
assert.equal(evidence({})[0], '等待记录')
for (const d of [{ total: 0 }, { rewrite: 21 }, { keep: -1 }, { discard: 3.2 }, { total: '999999999' }]) {
  assert.equal(evidence({ ...base, ...d })[0], '检查输入')
}
assert.equal(evidence(base)[0], '先查改判')
assert.match(evidence(base)[1], /25%.*80%.*20%/)
assert.equal(evidence({ ...base, rewrite: 4 })[0], '核对复用')
assert.match(evidence({ ...base, keep: 0, discard: 0 })[1], /无定义/)
console.log('Edition verified: 123 pages, 56 stops, 8 exercises, 4 worksheets and input checks.')
