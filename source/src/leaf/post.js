// The picture remains a normal PNG. Its single uncompressed iTXt block carries
// exactly one reviewed leaf, never a reader's other data, history, or rendered DOM.
// Import parses records as data only and rebuilds the whole face from known fields.
import { canonical, check } from './ledger.js'
export const cardW = 1600,
  cardH = 2240
export const limit = 12 * 1024 * 1024
const sig = [137, 80, 78, 71, 13, 10, 26, 10]
const encoder = new TextEncoder()
const prefix = encoder.encode('Yuanqi-124\0\0\0\0\0')
const table = Uint32Array.from({ length: 256 }, (_, i) => {
  let n = i
  for (let k = 0; k < 8; k++) n = n & 1 ? (n >>> 1) ^ 0xedb88320 : n >>> 1
  return n
})
export function crc32(b) {
  let n = 0xffffffff
  for (let i = 0; i < b.length; i++) n = (n >>> 8) ^ table[(n ^ b[i]) & 255]
  return (n ^ 0xffffffff) >>> 0
}
const matches = (s, p) => p.every((n, i) => s[i] === n)
const fail = (msg) => {
  throw Error(msg)
}
const wrong = '请选择从「第 124 页」带走的原始 PNG 文件。截图和转存的图片没有可读回的续页。'
function chunks(buf, accept) {
  if (!(buf instanceof Uint8Array) || buf.length > limit || buf.length < 58 || !matches(buf, sig)) fail(wrong)
  const v = new DataView(buf.buffer, buf.byteOffset, buf.byteLength)
  let off = 8,
    data = false,
    head = false,
    done = false,
    n = 0
  while (off + 12 <= buf.length && ++n <= 4096) {
    const len = v.getUint32(off),
      stop = off + len + 12
    if (stop > buf.length) fail('图片不完整，请重新选择导出的原件。')
    const tag = String.fromCharCode(...buf.subarray(off + 4, off + 8))
    if (crc32(buf.subarray(off + 4, stop - 4)) !== v.getUint32(stop - 4))
      fail('图片的校验没有通过。请重新取得完整原件。')
    if (tag === 'IHDR') {
      if (
        head ||
        off !== 8 ||
        len !== 13 ||
        v.getUint32(off + 8) !== cardW ||
        v.getUint32(off + 12) !== cardH
      )
        fail(wrong)
      head = true
    }
    if (!head) fail(wrong)
    if (tag === 'IDAT' && len > 0) data = true
    if (tag === 'IEND') {
      if (!data || len || stop !== buf.length) fail(wrong)
      done = true
    }
    accept(tag, buf.subarray(off + 8, stop - 4), off, stop)
    off = stop
  }
  if (!done || off !== buf.length) fail(wrong)
}
export function wrap(bytes, e) {
  const text = encoder.encode(canonical(e)),
    len = prefix.length + text.length
  const packet = new Uint8Array(len + 12),
    v = new DataView(packet.buffer)
  v.setUint32(0, len)
  packet.set(encoder.encode('iTXt'), 4)
  packet.set(prefix, 8)
  packet.set(text, 8 + prefix.length)
  v.setUint32(len + 8, crc32(packet.subarray(4, len + 8)))
  const out = [Uint8Array.from(sig)]
  chunks(bytes, (tag, _, start, end) => {
    // Drop vendor text, dates or profiles from the generated canvas stream.
    if (['IHDR', 'PLTE', 'IDAT', 'IEND', 'sRGB', 'gAMA', 'cHRM', 'tRNS', 'pHYs'].includes(tag))
      out.push(bytes.subarray(start, end))
    if (tag === 'IHDR') out.push(packet)
  })
  const packed = new Uint8Array(out.reduce((acc, b) => acc + b.length, 0))
  let j = 0
  for (let b of out) {
    packed.set(b, j)
    j += b.length
  }
  if (packed.byteLength > limit) fail('图像超出本书可收取的大小。')
  return packed
}
export function unwrap(bytes) {
  let item = null
  chunks(bytes, (tag, raw) => {
    if (tag !== 'iTXt' || !matches(raw, prefix)) return
    if (item || raw.length > 8192) fail('一张续页只能有一条规定格式的记录。')
    let decoded
    try {
      decoded = new TextDecoder('utf-8', { fatal: true }).decode(raw.subarray(prefix.length))
      item = JSON.parse(decoded)
    } catch {
      fail('图片里的一页无法完整读出。')
    }
    const err = check(item)
    if (err) fail(err)
    if (canonical(item) !== decoded) fail('续页记录格式不一致，未收取。')
  })
  if (!item) fail(wrong)
  return item
}
export async function letterFile(canvas, record) {
  const blob = await new Promise((resolve) => canvas.toBlob(resolve, 'image/png'))
  if (!blob) fail('这次没能生成图片。请在浏览器中重试。')
  const raw = wrap(new Uint8Array(await blob.arrayBuffer()), record)
  if (canonical(unwrap(raw)) !== canonical(record)) fail('未通过带出前的读回校验。')
  return new Blob([raw], { type: 'image/png' })
}
