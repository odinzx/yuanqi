import { graphInk, pageMargin } from './leaf/margins.js'
import { $, pad, ico, chapters, reduce, iconButton } from './ui.js'
import {
  on,
  close,
  moveTo,
  state,
  save,
  chime,
  replace,
  overlay,
  modal,
  shut,
  link,
  tag,
  clamp
} from './core.js'
import { trails, invitations, destinations } from './trails.js'
import { pages } from './pages.js'
import { openPage, slideUrl } from './library.js'
import { graph, polar, dot, connector } from './book.js'
const all = pages.map((p) => [p.id, p.title, p.note])
const lookup = () => [...trails, ['按页浏览', all], ['我的收藏', state.bookmarks.map((i) => all[i - 1])]]
const ids = () => lookup()[path][1].map((a) => a[0])
let path = state.thread?.path ?? 0,
  place = state.thread?.place ?? 0
function sync() {
  if (!lookup()[path] || lookup()[path][1].length === 0) {
    path = 7
    place = 0
  }
  place = clamp(place, 0, lookup()[path][1].length - 1)
  state.thread = { path, place }
  save()
}
const at = () => lookup()[path][1][place]
const TAU = Math.PI * 2,
  t = (id) => (TAU * (id - 1)) / 123 - Math.PI / 2
const partColor = ['#1f4348', '#587e78', '#2d5156', '#57736d', '#193f43', '#8c6450', '#455e60', '#b05337']
const bounds = [1, 18, 31, 47, 59, 89, 109, 121, 124]
const ink = '#142f32',
  red = '#bd4026',
  cream = '#f8f6ef'
const fixed = (x) => Math.round(10 * x) / 10
const pt = (i, r) => polar(340, 340, r, t(i)).map(fixed)
const arc = (a, b, r) => 'M' + pt(a, r).join(' ') + ' A' + r + ' ' + r + ' 0 0 1 ' + pt(b, r).join(' ')
const branch = (a, b, z = 0) => {
  const d = ((b - a + 184.5) % 123) - 61.5,
    n = Math.sign(d)
  const inr = clamp(205 - Math.abs(d) * 3.0 + z, 30, 228)
  return (
    'M' +
    pt(a, 259).join(' ') +
    ' C' +
    pt(a + n * z * 0.46, inr).join(' ') +
    ' ' +
    pt(b - n * z * 0.46, inr).join(' ') +
    ' ' +
    pt(b, 259).join(' ')
  )
}
// A circular page index. A selected thread is one reading path through the PDF.
function circle() {
  const curr = at()[0],
    route = ids()
  const line = (d, c, w, op, dash = '') =>
    `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${op}" ${dash ? 'stroke-dasharray="' + dash + '"' : ''}/>`
  let sections = '',
    bg = '',
    beads = '',
    tufts = '',
    btn = '',
    wires = '',
    lit = ''
  const seen = path === 7 ? [curr] : route
  // Nearby page numbers must be legible even for consecutive entries like 104–106.
  const used = new Map()
  const adjacent = (p, dist) => [...used.values()].some(([x, y]) => Math.hypot(p[0] - x, p[1] - y) < dist)
  if (seen.length <= 15)
    for (const n of [...seen].sort((a, b) => a - b)) {
      for (const r of [213, 170, 127, 84, 41]) {
        const p = pt(n, r)
        if (!adjacent(p, 40)) {
          used.set(n, p)
          break
        }
      }
    }
  for (let i = 0; i < 8; i++) {
    const a = bounds[i] - 0.5,
      b = bounds[i + 1] - 0.5,
      mid = (a + b) / 2
    const col = partColor[i],
      inChapter = curr >= bounds[i] && curr < bounds[i + 1]
    sections += line(arc(a + 0.25, b - 0.25, 283), inChapter ? red : col, inChapter ? 6.5 : 3.8, 1)
    sections += line(arc(a + 0.25, b - 0.25, 289), col, 0.8, 0.72)
    const [x, y] = pt(mid, 318)
    const v = i === 7 ? x - 4 : x
    btn += `<button style="top:${y / 6.8}%;left:${v / 6.8}%" class="arc-label ${inChapter ? 'arc-hot' : ''}" data-do="atlasStart:${i}" aria-label="${pad(i + 1)} ${chapters[i][0]}，跳到第 ${bounds[i]} 页"><span>${pad(i + 1)}</span> ${chapters[i][0]}</button>`
  }
  for (let p of pages) {
    const id = p.id,
      sel = curr === id,
      inPath = seen.includes(id),
      book = state.bookmarks.includes(id),
      c = partColor[Math.max(0, p.c - 1)]
    bg += connector(
      ...pt(id, inPath ? 219 : id % 5 === 0 ? 233 : 245),
      ...pt(id, 278),
      inPath ? red : c,
      inPath ? 1.4 : 0.67
    )
    if (id % 5 === 0 && !inPath && !adjacent(pt(id, 224), 39)) {
      const [x, y] = pt(id, 221)
      bg += `<text x="${x}" y="${y + 4}" text-anchor="middle" class="tiny">${pad(id)}</text>`
    }
    const xy = pt(id, 260)
    if (book) bg += dot(...pt(id, 298), 3.5, red)
    if (inPath) {
      const u = used.get(id)
      if (u) bg += connector(...xy, ...u, sel ? red : ink, 1.1, '3 3')
      lit += dot(...xy, sel ? 10.5 : 6.9, sel ? red : ink, 'stroke="#f8f6ef" stroke-width="2"')
      if (sel) lit += dot(...xy, 4, cream)
      if (u) {
        lit +=
          `<g data-do="atlasDirect:${id}">` +
          dot(...u, 17.5, sel ? red : cream, 'stroke="' + (sel ? red : '#a8b6a9') + '" stroke-width=".82"')
        lit += `<text x="${u[0]}" y="${u[1] + 5.2}" text-anchor="middle" class="atlas-num ${sel ? 'white' : ''}">${pad(id)}</text></g>`
      }
    } else beads += dot(...xy, id % 5 === 0 ? 3.4 : 2.5, c)
  }
  for (let j = 0; j < trails.length; j++) {
    if (j === path) continue
    const rr = trails[j][1]
    for (let i = 1; i < rr.length; i++)
      tufts += line(branch(rr[i - 1][0], rr[i][0], (i % 7) * 1.4 - 4), '#537d75', 0.79, 0.25)
  }
  if (path !== 7)
    for (let i = 1; i < route.length; i++) {
      const a = route[i - 1],
        b = route[i],
        sel = i === place || (place === 0 && i === 1)
      let col = sel ? red : ink
      const curve = branch(a, b)
      for (let j = -9; j <= 9; j++)
        wires += line(
          branch(a, b, j * 1.55),
          col,
          j === 0 ? (sel ? 3 : 1.85) : 0.76,
          j === 0 ? 0.88 : sel ? 0.43 : 0.27
        )
      if (!reduce() && i <= 16)
        wires += `<circle r="${sel ? 5.6 : 3.9}" stroke="${cream}" fill="${col}" stroke-width="1.5"><animateMotion path="${curve}" begin="-${i * 0.53}s" dur="${(2.8 + i * 0.084).toFixed(2)}s" repeatCount="indefinite"/></circle>`
    }
  const graticule = [75, 114, 150, 189, 235, 260]
    .map(
      (r, i) =>
        `<circle cx="340" cy="340" r="${r}" stroke="#87968a" fill="none" opacity=".54" stroke-width=".7" stroke-dasharray="${i % 2 ? '1 5' : '2 8'}"/>`
    )
    .join('')
  return `<div class="ring-wrap">
 <div class="ring-canvas" data-do="atlasHit">
 ${graph('680 680', '123 个刻度对应全部原页。当前第 ' + curr + ' 页。' + (path === 7 ? '' : '沿线页码 ' + route.join('、')), graticule + tufts + sections + bg + beads + wires + graphInk(pt) + lit, 'atlas-diagram')}
 </div>${btn}</div>`
}
function questions() {
  return `<h2>从一个问题出发</h2><p>每条线串起八张原页，跨章节读一个问题。</p>
 <div class="inquiries">${trails.map(([name, steps], i) => `<button data-do="trail:${i}" aria-pressed="${path === i}"><span>${pad(i + 1)}</span><b>${name}</b></button>`).join('')}</div>
 <div class="flexwrap">${tag('按页浏览', 'trail:7', path === 7)}${tag('我的收藏 ' + state.bookmarks.length, 'trail:8', path === 8, state.bookmarks.length ? '' : 'disabled')}</div>
 ${state.leaves.some((x) => x.on) ? `<a class="atlas-letter-note" href="#leaf/archive">${ico('PenLine', 16)} 续页连线　·　${state.leaves.filter((x) => x.on).length} 张 ${ico('ArrowUpRight', 15)}</a>` : ''}`
}
function strip() {
  const route = ids()
  return `<div class="atlas-track">
 ${path < 7 ? `<div class="trail-pages">${route.map((id, i) => `<button data-do="waypoint:${i}" aria-label="P.${pad(id)}　${pages[id - 1].title}" aria-pressed="${i === place}">P.${pad(id)}</button>`).join('')}</div>` : `<input type="range" id="atlas-slider" min="1" max="${route.length}" step="1" value="${place + 1}" aria-label="选择页码" aria-valuetext="原稿第 ${at()[0]} 页" style="--fill:${(100 * place) / Math.max(1, route.length - 1)}%" ${route.length < 2 ? 'disabled' : ''}>`}
 <small>点圆周上的刻度切换原页　·　外圈小朱点标记收藏</small>
 </div>`
}
function target() {
  const p = pages[at()[0] - 1]
  return path < 7 ? destinations[path] : '#' + (p.c || 'home')
}
on('trailOpen', () => {
  const a = target()
  close()
  if (location.hash === a) moveTo(a.split('/')[1] || 'app')
  else location.hash = a
})
function preview() {
  const [id, title, copy] = at(),
    p = pages[id - 1],
    size = ids().length
  return `<div class="way-title">
 <span>${path < 7 ? '线索' : path === 7 ? '原稿' : '收藏'}　${pad(place + 1)} / ${pad(size)}</span>
 <div>${iconButton('ChevronLeft', '前一站', 'atlasStep:-1', place === 0 ? 'disabled' : '')}${iconButton('ChevronRight', '后一站', 'atlasStep:1', place === size - 1 ? 'disabled' : '')}</div></div>
 <div class="way-reading"><h3>${title}</h3><p aria-live="polite">${copy}</p></div>
 <button class="way-source" data-do="mapRead" aria-label="P.${pad(id)}　${p.title}，放大原页">
 <img draggable="false" src="${slideUrl(id)}" alt="原稿第 ${id} 页">
 <span><em>P.${pad(id)}</em> ${p.title} ${ico('Expand', 16)}</span></button>
 ${pageMargin(id)}<div class="way-links"><button class="way-enter" data-target="${target()}" data-do="trailOpen">${path < 7 ? invitations[path] : '读本 · ' + (p.c ? chapters[p.c - 1][0] : '封面')} ${ico('ArrowUpRight', 16)}</button>
 <button class="minor" data-do="mapMark" aria-pressed="${state.bookmarks.includes(id)}">${ico('Bookmark', 15)} ${state.bookmarks.includes(id) ? '已收藏' : '收藏'}</button>
 </div>`
}
function panel() {
  sync()
  modal(
    'atlas',
    `<header class="atlas-head"><div><small>123　/　ORIGINAL PAGES</small><h1>全书脉络</h1></div>
 <div>${link('两页之间', 'bridge', 'BookOpenText')}${link('原稿检索', 'search', 'Search')}${shut()}</div></header>
 <main class="atlas-body">
 <section class="atlas-list" id="inquire">${questions()}</section>
 <section class="atlas-visual" id="atlas-wheel"><div id="atlas-art">${circle()}</div><div id="atlas-route">${strip()}</div></section>
 <section class="atlas-focus" id="atlas-page">${preview()}</section>
 </main><div class="atlas-foot"><span>连线与提问为本书的阅读建议。缩略图可打开原稿。</span>${link('回到目录', 'menu', 'Menu')}</div>`,
    false
  )
  $('.atlas-head .iconbtn')?.focus({ preventScroll: true })
}
function repaint(slider = false) {
  sync()
  replace('#inquire', questions())
  replace('#atlas-art', circle())
  if (!slider) replace('#atlas-route', strip())
  else {
    const el = $('#atlas-slider')
    el.style.setProperty('--fill', (100 * place) / Math.max(1, ids().length - 1) + '%')
    el.setAttribute('aria-valuetext', '原稿第 ' + at()[0] + ' 页')
  }
  replace('#atlas-page', preview())
}
function select(i) {
  path = +i
  place = 0
  repaint()
  chime(+i)
  if (innerWidth < 996) overlay.scrollTop = $('#atlas-wheel').offsetTop - $('.atlas-head').offsetHeight
}
function choose(id, free = false) {
  const i = ids().indexOf(id)
  if (free || i === -1) {
    path = 7
    place = id - 1
  } else place = i
  repaint()
  chime(id % 7)
}
on('atlas', panel)
on('mapRead', () => openPage(at()[0], 'atlas'))
on('waypoint', (x) => {
  place = +x
  repaint()
  chime(place)
})
on('trail', select)
on('atlasDirect', (n) => choose(+n))
on('atlasStart', (i) => choose(bounds[i], true))
on('atlasHit', (el, e) => {
  const b = el.getBoundingClientRect(),
    dx = (e.clientX - b.left) / b.width - 0.5,
    dy = (e.clientY - b.top) / b.height - 0.5
  if (Math.hypot(dx, dy) < 0.265) return
  const angle = (Math.atan2(dy, dx) + Math.PI / 2 + TAU) % TAU
  choose((Math.round((angle / TAU) * 123) % 123) + 1)
})
on('atlasStep', (n) => {
  place = clamp(place + Number(n), 0, ids().length - 1)
  repaint()
  chime(place)
})
on('mapMark', () => {
  const id = at()[0],
    i = state.bookmarks.indexOf(id)
  if (i < 0) state.bookmarks.push(id)
  else state.bookmarks.splice(i, 1)
  repaint()
})
document.addEventListener('input', (e) => {
  if (e.target.id === 'atlas-slider') {
    place = +e.target.value - 1
    repaint(true)
  }
})
