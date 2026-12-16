// The cover woodcut and the two trajectories originate in the reader itself.
import { render } from '../src/art.js'
import { mark } from '../src/ui.js'
import { trial, baseRule, baseData, workloads, crossover } from '../src/replay-math.js'
const $ = (s) => document.querySelector(s)
document.querySelectorAll('.logotype').forEach((e) => (e.innerHTML = mark))
const canvas = document.createElement('canvas')
const w = 350,
  h = 222,
  d = 4,
  x = w * 0.495,
  y = h * 0.52,
  s = 0.31
canvas.width = w * d
canvas.height = h * d
const ctx = canvas.getContext('2d')
ctx.fillStyle = '#fff'
ctx.fillRect(0, 0, w * d, h * d)
ctx.setTransform(d * s, 0, 0, d * s, d * x, d * y)
render(ctx, { x, y, w, h, s })
ctx.setTransform(1, 0, 0, 1, 0, 0)
const edge = ctx.createLinearGradient(0, 0, w * d, 0)
edge.addColorStop(0, '#fff')
edge.addColorStop(0.15, '#ffffff00')
edge.addColorStop(0.895, '#ffffff00')
edge.addColorStop(1, '#fff')
ctx.fillStyle = edge
ctx.fillRect(0, 0, w * d, h * d)
$('#silk').src = canvas.toDataURL('image/jpeg', 0.95)
const rules = { ...baseRule, guard: true, learn: true }
const mine = workloads.map((_, i) => trial(i, rules))
const scenes = ['5 种字段反复出现', '18 种陌生字段各来一次', '第 13 单起两种规则失效']
$('#choices').innerHTML = workloads
  .map(
    (k, i) =>
      `<tr><td><b>${k}</b><small>${scenes[i]}</small></td><td><label>省时</label><label>持平</label><label>费时</label></td><td><span class="answer-space"></span>分钟</td></tr>`
  )
  .join('')
$('#answers').innerHTML = workloads
  .map((k, i) => {
    const a = baseData[i].at(-1),
      b = mine[i].at(-1),
      diff = b.minutes - a.minutes
    return `<tr><td><b>${k}</b></td><td><code>${a.minutes}</code> 分钟</td><td><code>${b.minutes}</code> 分钟</td><td class="${i === 1 ? 'hot' : ''}">${diff > 0 ? '多花' : '节省'} ${Math.abs(diff)} 分钟</td><td><code>${a.escaped} → ${b.escaped}</code></td><td><code>${b.learned} / ${b.reused}</code></td></tr>`
  })
  .join('')
const u = (i) => 6 + i * 9.69,
  v = (m) => 120 - m * 0.443
const inks = ['#24464b', '#ae3d25']
const guides = [0, 60, 120, 180, 240]
  .map(
    (m) =>
      `<path stroke="#bacbc4" stroke-width=".7" stroke-dasharray="${m ? '2 3' : 'none'}" d="M6 ${v(m)}H239"/>`
  )
  .join('')
const paths = [baseData[1], mine[1]]
  .map((rows, j) => {
    const color = inks[j],
      xy = rows.map((r) => [u(r.id), v(r.minutes)]),
      dots = xy.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.65" fill="${color}"/>`).join('')
    return `<polyline points="6,120 ${xy.map((a) => a.join(',')).join(' ')}" fill="none" stroke="${color}" stroke-width="1.65" stroke-dasharray="${j ? 'none' : '4 2'}"/>${dots}<text x="248" y="${xy.at(-1)[1] + 4}" fill="${color}" font-size="13.5">${j ? 'B' : 'A'} ${rows.at(-1).minutes}</text>`
  })
  .join('')
const ticks = [1, 6, 12, 18, 24]
  .map((i) => `<text font-size="11.5" x="${u(i)}" text-anchor="middle" y="137" fill="#425c5d">${i}</text>`)
  .join('')
$('#plot').innerHTML =
  `<svg viewBox="0 0 298 141" xmlns="http://www.w3.org/2000/svg" font-family="Plex">${guides}${paths}${ticks}<text x="255" y="137" fill="#425c5d" font-family="YQS, PingFang SC, sans-serif" font-size="11.4">单号</text></svg>`
if (
  crossover(1, rules).toFixed(2) !== '6.11' ||
  trial(1, { ...rules, build: 6 }).at(-1).minutes !== 202 ||
  trial(1, { ...rules, build: 7 }).at(-1).minutes !== 221
)
  throw Error('Update the prediction sheet with the current timing model.')
