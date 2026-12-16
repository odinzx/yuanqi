import { printRun } from './overprint.js'
export const choices = ['只人审', '首次就写', '再来才写', '两种写法等时']
const range = (v, l, h) => Number.isInteger(v) && v >= l && v <= h
export const within = (s, lo, hi, otherwise) =>
  s !== undefined && /^\d{1,2}$/.test(s) && range(+s, lo, hi) ? +s : otherwise
// This is a ceiling chosen by the reader, never an estimate of customer harm.
// All 306 cells use only the actual same-batch recomputations from the two letters.
export function rule(k, cost, allow = 0) {
  if (!range(allow, 0, 24) || !range(cost, 0, 16) || !range(k, 1, 18))
    throw RangeError('选取的条件超出了本表。')
  const { only, now, again } = printRun(cost)[k - 1]
  const best = Math.min(now.minutes, again.minutes)
  const extra = best - only.minutes
  const pick = extra > allow ? 0 : now.minutes === again.minutes ? 3 : now.minutes < again.minutes ? 1 : 2
  return {
    k,
    cost,
    allow,
    pick,
    best,
    extra,
    minutes: [only.minutes, now.minutes, again.minutes],
    returns: [only.escaped, now.escaped, again.escaped]
  }
}
export function territory(allow = 0) {
  const totals = [0, 0, 0, 0]
  const cells = []
  for (let cost = 16; cost >= 0; cost--)
    for (let k = 1; k <= 18; k++) {
      const cell = rule(k, cost, allow)
      totals[cell.pick]++
      cells.push(cell)
    }
  return { cells, totals }
}
export const readChoice = ({ pick, extra, best, allow }) => {
  const more = extra < 0 ? '还省 ' + -extra + ' 分钟' : extra === 0 ? '工时持平' : '要多花 ' + extra + ' 分钟'
  if (!pick) return `要少退一单，最快也要 ${best} 分钟，超过你给的上限 ${extra - allow} 分钟。`
  return `少退一单，${more}。${pick === 3 ? '两种写法都用 ' + best + ' 分钟。' : extra > 0 && extra === allow ? '正好用足你的额度。' : ''}`
}
export const textile = (allow = 0) => {
  const { cells, totals } = territory(allow)
  const h = 27,
    w = 32,
    x = (k) => 36 + (k - 1) * w,
    y = (c) => 20 + (16 - c) * h
  const ink = ['#816b38', '#b73c1c', '#124f4c', '#124f4c']
  const stitch = (id) => {
    if (!id) return '<path d="M-6 -6H6V6H-6Z M-3 0H3" fill="none" stroke-width="1.7" />'
    if (id === 1) return '<circle r="8"/><circle r="3" fill="#fcf9ec" stroke-width="0"/>'
    if (id === 2) return '<path d="M0 -9L9 0L0 9L-9 0Z"/>'
    return '<path d="M0 -10L10 0L0 10L-10 0Z" fill="none" stroke-width="2.2"/><circle r="4.6" stroke="#b73c1c" fill="#b73c1c"/>'
  }
  const thread = Array.from(
    { length: 18 },
    (_, i) =>
      `<path d="M${x(i + 1)} 5V465" stroke-width=".8" stroke="#ad9d70" opacity=".24"/><text x="${x(i + 1)}" y="485">${i + 1}</text>`
  ).join('')
  const weft = Array.from(
    { length: 17 },
    (_, i) =>
      `<path d="M21 ${y(i)}H594" stroke-width=".6" stroke="#687e74" opacity=".22" stroke-dasharray="2 3"/><text x="5" y="${y(i) + 5}">${i}</text>`
  ).join('')
  const stitches = cells
    .map(
      ({ k, cost, pick }) =>
        `<g transform="translate(${x(k)},${y(cost)})" stroke="${ink[pick]}" fill="${ink[pick]}">${stitch(pick)}</g>`
    )
    .join('')
  return {
    ink: `<g fill="#43514a" font-family="Plex,monospace" font-size="14.6" text-anchor="middle">${thread}${weft}</g><g class="pattern">${stitches}</g>`,
    totals
  }
}
export function sight(k, cost) {
  const x = 36 + 32 * (k - 1),
    y = 20 + (16 - cost) * 27
  return `<g stroke="#932a13" fill="none" stroke-width="1.3"><path d="M${x} 465V${y + 12} M20 ${y}H${x - 13}" stroke-dasharray="3 3"/><circle cx="${x}" cy="${y}" r="13.1" stroke-width="2.3"/></g>`
}
export function coords(u, v) {
  return [
    Math.min(18, Math.max(1, 1 + Math.round((u * 614 - 44) / 32))),
    Math.min(16, Math.max(0, 16 - Math.round((v * 500 - 20) / 27)))
  ]
}
export const frame = '-8 0 614 500'
