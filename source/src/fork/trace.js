import { $, reduce } from '../ui.js'
import { clamp } from '../core.js'
import { roll, sampleTrace } from './strings.js'
import broad from '../../assets/atelier/broad.webp'
import small from '../../assets/atelier/pocket.webp'
import key from '../../assets/atelier/bridge.webp'
const profiles = [
  { w: 1400, x: 516, type: 22, mid: 375, min: 2.3 },
  { w: 920, x: 292, type: 28.5, mid: 375, min: 3.4 }
]
const inks = ['#075956', '#202024', '#a3331b']
const marks = ['circle', 'square', 'kite']
const xy = (m, split) => (split ? 304 + (1 - m) * 338 : 375 + (1 - m) * 420)
const yLabel = (m) => m.toFixed(1)
const tiny = (n) => n.toFixed(2)
const node = (x, y, k, width) => {
  const r = width * (k === 2 ? 2.7 : 2.22)
  const shape =
    k === 0
      ? `<circle r="${r}"/>`
      : `<rect x="-${r * 0.83}" y="-${r * 0.83}" height="${r * 1.66}" width="${r * 1.66}"${k === 2 ? ' transform="rotate(45)"' : ''}/>`
  return `<g data-track="${marks[k]}" transform="translate(${x} ${y})" fill="${inks[k]}" stroke="#faf6dc" stroke-width="${width * 0.4}">${shape}</g>`
}
export const cabinet = () => `<div class="oscillator">
 <picture><source srcset="${small}" media="(max-width:610px)"><img src="${broad}" alt="" draggable="false" class="soundboard"></picture>
 <svg class="tracks" aria-hidden="true"><g class="ruled"></g><g class="traces"></g></svg>
 <div class="fork-channel">
 <div class="fork-handle" role="slider" tabindex="0" aria-orientation="vertical" aria-valuemin="-20" aria-valuemax="20" aria-valuenow="0" aria-label="第八季末，一次调整存量的百分数"><img alt="" draggable="false" src="${key}"></div>
 </div>
 </div>`
function scale(p, split) {
  const { w, x, type } = p
  const cx = w / 2
  const grid = (n) => cx + (x * n) / 8
  const shade = '#294746'
  const lines = []
  const ypoints = split ? [1.4, 1.2, 1, 0.8, 0.6, 0.4, 0.2] : [1.5, 1.4, 1.2, 1, 0.8, 0.6, 0.5]
  const limits = split ? [1.4, 0.2] : [1.5, 0.5]
  const yTop = xy(limits[0], split),
    yEnd = xy(limits[1], split)
  const factor = type / 22
  const pos = (n, y, id) => `<text x="${n}" y="${y}" fill="${shade}" text-anchor="middle">${id}</text>`
  for (let i = -32; i <= 32; i++) {
    const x0 = grid(i / 4)
    const tick = i % 4 === 0
    const major = i % 16 === 0
    const d = major ? 1.75 : tick ? 1.2 : 0.91
    lines.push(
      `<path d="M${x0} ${yTop - 10}V${yEnd + (major ? 18 : tick ? 10 : 0)}" stroke="${shade}" stroke-width="${d * factor}" opacity="${major ? 0.45 : tick ? 0.26 : 0.125}"/>`
    )
    if (i !== 0 && major) lines.push(pos(x0, yEnd + 20 + type, 'Q' + (8 + i / 4)))
  }
  const upper = Math.round(limits[0] * 20),
    lower = Math.round(limits[1] * 20)
  for (let v = lower; v <= upper; v++) {
    const y = xy(v / 20, split),
      strong = v % 4 === 0,
      zero = v === 20
    lines.push(
      `<path d="M${cx - x - 4} ${y}H${cx + x + 6}" stroke="${zero ? '#884d2b' : shade}" stroke-width="${(zero ? 1.45 : strong ? 1.2 : 0.86) * factor}" opacity="${zero ? 0.75 : strong ? 0.33 : 0.156}" ${zero ? 'stroke-dasharray="4 6"' : ''}/>`
    )
  }
  for (let m of ypoints) {
    const y = xy(m, split) + type * 0.34
    lines.push(pos(cx - x - type * 1.34, y, yLabel(m)))
  }
  lines.push(pos(cx - x - type * 1.34, yTop - 15, 'M'))
  lines.push(pos(cx + type * 1.34, yEnd + type + 20, 'Q8'))
  lines.push(
    `<path d="M${cx - x - 5} ${yTop}v${yEnd - yTop}" stroke="${shade}" opacity=".65" stroke-width="${factor}"/>`
  )
  return `<g style="font:${type}px var(--mono)">${lines.join('')}</g>`
}
export function instrument(root, split, change, release) {
  const small = matchMedia('(max-width:610px)')
  const holder = $('.oscillator', root),
    knob = $('.fork-handle', root)
  const svg = $('.tracks', holder),
    traces = $('.traces', svg),
    base = $('.ruled', svg)
  let profile,
    delta = 0,
    stop = 0,
    travel = 0,
    mode = 0,
    raf = 0,
    moving = null,
    exited = false,
    offset = 0
  function paint(t = travel) {
    travel = t
    const { w, x, min, type } = profile
    const cx = w / 2
    const h = xy(1, split),
      y = xy(1 + delta / 100, split)
    knob.style.top = y / 7.5 + '%'
    knob.setAttribute('aria-valuenow', String(delta))
    knob.setAttribute(
      'aria-valuetext',
      delta === 0
        ? '保持原值'
        : (delta < 0 ? '下调' : '上调') + Math.abs(delta) + '%，存量为 ' + (1 + delta / 100).toFixed(2)
    )
    const rows = roll(split, delta, mode)
    const identical = split ? mode < 2 : !delta
    const paper = [`<path d="M${cx - x} ${h}H${cx}" stroke="#1d3d40" stroke-width="${min * 1.6}"/>`]
    for (let i = -8; i < 0; i++)
      paper.push(
        `<circle cx="${cx + (x * i) / 8}" cy="${h}" r="${i % 2 === 0 ? min * 1.72 : min * 1.14}" fill="#243e41"/>`
      )
    if (delta)
      paper.push(
        `<path d="M${cx} ${h} V${y}" stroke="#922d18" stroke-dasharray="5 5" stroke-width="${min * 1.6}"/>`
      )
    const table = []
    if (t > 0)
      for (let [i, p] of rows.entries()) {
        if (i && identical) continue
        const part = []
        const n = Math.max(1, Math.ceil(t * 12))
        for (let j = 0; j <= n; j++) {
          const q = (t * j) / n
          const y1 = xy(sampleTrace(p, q), split)
          part.push((j === 0 ? 'M' : 'L') + tiny(cx + (x * q) / 8) + ' ' + tiny(y1))
        }
        const k = split && i ? 2 : i
        const ink = identical ? '#1d3d40' : inks[k]
        const dash =
          identical || k === 0 ? '' : k === 1 ? 'stroke-dasharray="13 6"' : 'stroke-dasharray="21 5 3 5"'
        paper.push(
          `<path class="curve-ink" d="${part.join('')}" fill="none" stroke="${ink}" stroke-linejoin="round" stroke-linecap="round" stroke-width="${min * 1.6}" ${dash}/>`
        )
        if (!identical) {
          table.push(node(cx + (x * t) / 8, xy(sampleTrace(p, t), split), k, min * 1.28))
          for (let q = 2; q < t - 0.36; q += 2)
            table.push(node(cx + (x * q) / 8, xy(sampleTrace(p, q), split), k, min * 0.95))
        } else {
          for (let q = 1; q <= Math.floor(t); q++)
            table.push(
              `<circle cx="${cx + (x * q) / 8}" cy="${xy(sampleTrace(p, q), split)}" r="${q % 2 === 0 ? min * 1.72 : min * 1.14}" fill="${ink}"/>`
            )
          table.push(
            `<circle cx="${cx + (x * t) / 8}" cy="${xy(sampleTrace(p, t), split)}" r="${min * 2.44}" fill="${ink}"/>`
          )
        }
      }
    if (t === 0)
      paper.push(
        `<g text-anchor="middle" style="font:520 ${type * 1.2}px var(--serif)" fill="#5d5340"><text x="${cx + x * 0.53}" y="${h - 42}">八季之后</text><text x="${cx + x * 0.53}" y="${h + type * 2.55}" style="font:italic 500 ${type * 2.3}px var(--roman)">?</text></g>`
      )
    traces.innerHTML = paper.concat(table).join('')
  }
  function size() {
    profile = profiles[small.matches ? 1 : 0]
    svg.setAttribute('viewBox', `0 0 ${profile.w} 750`)
    base.innerHTML = scale(profile, split)
    paint()
  }
  function tick(ts) {
    if (exited) return
    if (!stop) stop = ts + 1050
    let q = clamp(1 - (stop - ts) / 1050, 0, 1)
    if (reduce()) q = 1
    paint(8 * q * (2 - q))
    if (q < 1) raf = requestAnimationFrame(tick)
  }
  function trace(d, choice, open, sweep = false) {
    delta = d
    mode = choice
    cancelAnimationFrame(raf)
    if (open && sweep && !reduce()) {
      stop = 0
      paint(0.00001)
      raf = requestAnimationFrame(tick)
    } else paint(open ? 8 : 0)
  }
  knob.addEventListener('keydown', (e) => {
    const map = {
      Home: -20,
      End: 20,
      ArrowUp: delta + 1,
      ArrowDown: delta - 1,
      ArrowLeft: delta - 1,
      ArrowRight: delta + 1,
      PageUp: delta + 5,
      PageDown: delta - 5,
      ' ': 0,
      Enter: 0
    }
    if (!Object.hasOwn(map, e.key)) return
    e.preventDefault()
    change(clamp(map[e.key], -20, 20))
  })
  const project = (e) => {
    const bounds = svg.getBoundingClientRect()
    const dy = (750 * (e.clientY - bounds.top)) / bounds.height
    const desired = Math.round((100 * (xy(1, split) - dy + offset)) / (split ? 338 : 420))
    const d = clamp(desired, -20, 20)
    if (d !== delta) change(d)
  }
  const track = $('.fork-channel', holder)
  track.addEventListener('pointerdown', (e) => {
    if (!e.isPrimary || e.button !== 0 || moving !== null) return
    e.preventDefault()
    knob.focus({ preventScroll: true })
    track.setPointerCapture(e.pointerId)
    holder.classList.add('fork-pull')
    moving = e.pointerId
    const r = svg.getBoundingClientRect()
    offset = knob.contains(e.target) ? (750 * (e.clientY - r.top)) / r.height - xy(1 + delta / 100, split) : 0
    if (!knob.contains(e.target)) project(e)
  })
  track.addEventListener('pointermove', (e) => {
    if (moving === e.pointerId) project(e)
  })
  const lift = (e) => {
    if (e.pointerId !== moving) return
    moving = null
    holder.classList.remove('fork-pull')
    if (track.hasPointerCapture(e.pointerId)) track.releasePointerCapture(e.pointerId)
    if (e.type === 'pointerup') release()
  }
  for (let type of ['pointerup', 'pointercancel', 'lostpointercapture']) track.addEventListener(type, lift)
  small.addEventListener('change', size)
  size()
  return {
    trace,
    end() {
      exited = true
      cancelAnimationFrame(raf)
      small.removeEventListener('change', size)
    }
  }
}
