// A 48-hole register. This is intentionally visible, small and reversible.
// Four marker bits, reel number, eight two-bit choices, k, cost, reserved,
// and a CRC-16/CCITT-FALSE check. Never a timestamp, name or free text.
import { topics } from './conditions.js'
const validate = ({ film, a, b, k, cost }) => {
  const index = topics[film]
  if (
    !Number.isInteger(film) ||
    !index ||
    ![a, b].every(
      (side) =>
        Array.isArray(side) &&
        side.length === 4 &&
        Array.from(side).every((v, i) => Number.isInteger(v) && v >= -1 && v < index[i][2].length)
    ) ||
    !Number.isInteger(k) ||
    k < 1 ||
    k > 18 ||
    !Number.isInteger(cost) ||
    cost < 0 ||
    cost > 16 ||
    (!film && (k !== 16 || cost !== 10))
  )
    throw Error('票根中的选项或演算条件无效。')
}
const crc = (bytes) => {
  let c = 0xffff
  for (let x of bytes) {
    c ^= x << 8
    for (let i = 0; i < 8; i++) c = ((c << 1) ^ (c & 0x8000 ? 0x1021 : 0)) & 65535
  }
  return c
}
const binary = (v, n) => v.toString(2).padStart(n, '0')
const pack = (bits) => bits.match(/.{8}/g).map((v) => parseInt(v, 2))
export function holes(t) {
  validate(t)
  let binaryString =
    '1101' +
    t.film +
    [...t.a, ...t.b].map((q) => binary(q + 1, 2)).join('') +
    binary(t.k, 5) +
    binary(t.cost, 5) +
    '0'
  return binaryString + binary(crc(pack(binaryString)), 16)
}
export function seal(t) {
  return pack(holes(t))
    .map((x) => x.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase()
    .match(/.{4}/g)
    .join(' ')
}
const error = '检票孔没有对上。请选完整票根，或核对底部的十二位票号。'
export function fromBits(bits) {
  if (!/^1101[01]{27}0[01]{16}$/.test(bits) || crc(pack(bits.slice(0, 32))) !== parseInt(bits.slice(32), 2))
    throw Error(error)
  const q = bits
    .slice(5, 21)
    .match(/../g)
    .map((s) => parseInt(s, 2) - 1)
  const ticket = {
    film: +bits[4],
    k: parseInt(bits.slice(21, 26), 2),
    cost: parseInt(bits.slice(26, 31), 2),
    a: q.slice(0, 4),
    b: q.slice(4)
  }
  validate(ticket)
  return ticket
}
export function unseal(str) {
  const text = String(str).normalize('NFKC').replace(/[\s-]/g, '')
  if (!/^[0-9a-fA-F]{12}$/.test(text)) throw Error(error)
  return fromBits(Array.from(text, (h) => binary(parseInt(h, 16), 4)).join(''))
}
export const size = [960, 1600]
export const register = (i) => [112 + 32 * (i % 24), 1412 + 40 * Math.floor(i / 24)]
export const guides = [
  [70, 1412, 1],
  [70, 1452, 0],
  [890, 1412, 0],
  [890, 1452, 1]
]
export function fromPixels(rgba) {
  if (rgba.length !== size[0] * size[1] * 4) throw Error(error)
  const sample = (x, y) => {
    let a = 0
    for (let r = -3; r <= 3; r++)
      for (let j = -3; j <= 3; j++) {
        const n = 4 * (size[0] * (y + r) + x + j)
        a += ((rgba[n] * 0.2126 + rgba[n + 1] * 0.7152 + rgba[n + 2] * 0.0722) * rgba[n + 3]) / 255
      }
    return a / 49
  }
  const [a, b, c, d] = guides.map(([x, y]) => sample(x, y))
  const hi = Math.min(a, d),
    lo = Math.max(b, c)
  if (hi - lo < 63) throw Error(error)
  const bits = Array.from({ length: 48 }, (_, i) => {
    const ratio = (sample(...register(i)) - lo) / (hi - lo)
    if (Math.abs(ratio - 0.5) < 0.14) throw Error(error)
    return +(ratio > 0.5)
  }).join('')
  return fromBits(bits)
}
export async function readPicture(file) {
  if (!file || file.size < 50 || file.size > 16 * 1024 * 1024)
    throw Error('请选择一张不超过 16 MB 的完整票根。')
  const sig = new Uint8Array(await file.slice(0, 12).arrayBuffer())
  const is = (off, ...b) => b.every((v, i) => sig[i + off] === v)
  if (
    !is(0, 137, 80, 78, 71, 13, 10, 26, 10) &&
    !is(0, 255, 216, 255) &&
    !(is(0, 82, 73, 70, 70) && is(8, 87, 69, 66, 80))
  )
    throw Error('请使用票根图片，支持 PNG、JPEG 和 WebP。')
  const src = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = src
    try {
      await img.decode()
    } catch {
      throw Error(error)
    }
    if (
      img.naturalWidth < 240 ||
      img.naturalWidth * img.naturalHeight > 25e6 ||
      Math.abs(img.naturalHeight / img.naturalWidth - size[1] / size[0]) > 0.012
    )
      throw Error('没有认出票根的边缘。请保留整张票，或输入底部的票号。')
    const canvas = document.createElement('canvas')
    ;[canvas.width, canvas.height] = size
    const ctx = canvas.getContext('2d', { willReadFrequently: true })
    ctx.drawImage(img, 0, 0, ...size)
    return fromPixels(ctx.getImageData(0, 0, ...size).data)
  } finally {
    URL.revokeObjectURL(src)
  }
}
