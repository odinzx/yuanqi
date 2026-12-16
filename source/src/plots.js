import { area, line, curveMonotoneX, curveLinear } from 'd3-shape'
import { fmt } from './ui.js'
import { graph, text, dot, connector } from './book.js'
import { clamp } from './core.js'
import { capital } from './math.js'
const red = '#bd4026',
  ink = '#315959',
  paper = '#f8f6ef'
function axisTop(max) {
  const p = Math.pow(10, Math.floor(Math.log10(Math.max(0.1, max))))
  return [1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10].map((x) => x * p).find((x) => x >= max - 1e-8) || 10 * p
}
function yLabel(d) {
  if (d >= 10000) return fmt(d / 1e4, 1) + '万'
  return fmt(d, d % 1 ? (Math.abs(Math.round(d * 10) / 10 - d) < 1e-5 ? 1 : 2) : 0)
}
export function stockPath(p, cap = 200) {
  let path = []
  for (let i = 0; i <= 128; i++) {
    let x = i / 16,
      y = capital(p, x)
    if (!Number.isFinite(y) || y > cap) {
      let lo = x - 1 / 16,
        hi = x
      for (let j = 0; j < 35; j++) {
        let m = (lo + hi) / 2
        if (capital(p, m) > cap) hi = m
        else lo = m
      }
      path.push({ x: lo, y: cap, limit: true })
      break
    }
    path.push({ x, y })
  }
  return path
}
export function plot({
  traces,
  limit = 8,
  prefix = 'Q',
  suffix = '',
  selection,
  unit = '',
  caption = '',
  maxCap = Infinity,
  cols = 'stock',
  id = 'value',
  pulse = null
}) {
  const small = matchMedia('(max-width: 580px)').matches
  const W = small ? 450 : 700,
    H = small ? 270 : 328,
    l = small ? 54 : 72,
    r = small ? 18 : 27,
    t = small ? 23 : 26,
    b = small ? 42 : 45
  const base = H - b
  let top = Math.min(axisTop(Math.max(...traces.flatMap((series) => series.map((d) => d.y))) * 1.02), maxCap)
  const x = (h) => l + ((W - l - r) * h) / limit,
    y = (m) => base - ((H - t - b) * m) / top
  const v = (f, p = 2) => +f.toFixed(p)
  let content = `<defs>
 <linearGradient id="${id}-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${red}" stop-opacity=".23"/><stop offset="96%" stop-color="${red}" stop-opacity=".01"/></linearGradient>
 <pattern id="${id}-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(33)"><line x1="0" x2="0" y1="0" y2="6" stroke="${red}" stroke-width="1.1" opacity=".35"/></pattern>
 </defs>`
  for (let i = 0; i <= 4; i++) {
    const value = (i * top) / 4,
      sy = y(value)
    content +=
      connector(l, sy, W - r, sy, i === 0 ? '#7c8b82' : '#b8c0b7', i === 0 ? 1 : 0.8, i ? '3 4' : '') +
      text(l - 13, sy + 5, yLabel(value), 'axis', 'end')
  }
  for (let i = 0; i <= limit; i++) {
    const sx = x(i),
      c = selection === i
    content += connector(sx, base, sx, c ? t : base + 6, c ? red : '#7e8f87', c ? 0.87 : 0.8, c ? '3 4' : '')
    content += text(sx, base + 27, prefix + i, 'axis ' + (c ? 'verm' : ''))
  }
  const curve = cols === 'stock' ? curveMonotoneX : curveLinear
  const lineFn = line()
    .x((d) => x(d.x))
    .y((d) => y(d.y))
    .curve(curve)
  const areaFn = area()
    .x((d) => x(d.x))
    .y0(base)
    .y1((d) => y(d.y))
    .curve(curve)
  const fillpath = areaFn(traces[0])
  content += `<path d="${fillpath}" fill="url(#${id}-fill)"/><path d="${fillpath}" fill="url(#${id}-hatch)"/>`
  for (let j = traces.length - 1; j >= 0; j--) {
    const arr = traces[j],
      col = j ? ink : red,
      ref = !!j
    content += `<path d="${lineFn(arr)}" fill="none" stroke="${col}" stroke-linejoin="round" stroke-width="${ref ? 2.15 : 2.85}" ${ref ? 'stroke-dasharray="7 5"' : ''}/>`
    for (let d of arr) {
      const px = v(x(d.x)),
        py = v(y(d.y)),
        sel = d.x === selection
      if (d.limit) {
        content += `<path fill="${col}" d="M${px} ${py - 11}l6 10h-12Z"/>`
        continue
      }
      if (!Number.isInteger(d.x)) continue
      if (sel)
        content +=
          dot(px, py, 12, col, 'opacity=".13"') + dot(px, py, 9, 'none', 'stroke="' + col + '" opacity=".53"')
      content += dot(
        px,
        py,
        sel ? 5.7 : ref ? 3.5 : 4.3,
        ref ? paper : col,
        'stroke="' + (ref ? col : paper) + '" stroke-width="1.6"'
      )
    }
  }
  if (pulse) {
    let acc = ''
    for (let i = 1; i <= limit; i++) {
      let px = x(i),
        w = pulse[i - 1],
        sy = H + 26,
        up = sy - w * 53
      acc += `<path d="M${x(i - 1)} ${sy}H${px - 19}L${px - 12} ${sy + 5 * w}L${px - 5} ${up}L${px + 1} ${sy + 14 * w}L${px + 6} ${sy}" stroke="${w >= 0 ? red : ink}" stroke-width="1.65" fill="none" stroke-linejoin="round"/>`
    }
    content += text(l - 14, H + 30, 'EI', 'axis', 'end') + acc
  }
  const vh = H + (pulse ? 53 : 0)
  return `<div class="graph-wrap" data-select="${cols}" data-left="${l / W}" data-right="${r / W}" data-max="${limit}">
 ${graph(W + ' ' + vh, caption, content, 'curve-plot')}
 <div class="x-keys" style="left:${(l / W) * 100}%;right:${(r / W) * 100}%;top:${((base + 16) / vh) * 100}%">
 ${Array.from({ length: limit + 1 }, (_, i) => `<button data-do="${cols}At:${i}" style="left:${(100 * i) / limit}%" title="${prefix + i}" aria-label="查看${prefix + i}数值" aria-pressed="${selection === i}"></button>`).join('')}</div></div>`
}
export const legend = (a, b) => `<div class="legend"><span><i></i>${a}</span><span><i></i>${b}</span></div>`
let drag
document.addEventListener('pointerdown', (e) => {
  const g = e.target.closest('.graph-wrap')
  if (!g || e.target.closest('button') || e.button !== 0) return
  const b = g.getBoundingClientRect(),
    left = +g.dataset.left * b.width,
    right = +g.dataset.right * b.width
  drag = {
    x: b.x + left,
    w: b.width - left - right,
    kind: g.dataset.select,
    max: +g.dataset.max,
    last: -1,
    id: e.pointerId,
    y: e.clientY
  }
  if (e.pointerType !== 'touch') move(e)
})
function move(e) {
  if (!drag || e.pointerId !== drag.id) return
  if (e.pointerType === 'touch' && Math.abs(e.clientY - drag.y) > 30) {
    drag = null
    return
  }
  const ix = clamp(Math.round(((e.clientX - drag.x) / drag.w) * drag.max), 0, drag.max)
  if (ix === drag.last) return
  drag.last = ix
  document.dispatchEvent(new CustomEvent('inspect-plot', { detail: { kind: drag.kind, ix } }))
}
document.addEventListener('pointermove', move)
document.addEventListener('pointerup', (e) => {
  if (drag) move(e)
  drag = null
})
document.addEventListener('pointercancel', () => (drag = null))
