import { pages } from './pages.js'
import { pageMargin, marginButton } from './leaf/margins.js'
import { ico, $, $$, esc, pad, chapters, iconButton } from './ui.js'
import {
  on,
  run,
  top,
  overlay,
  modal,
  close,
  state,
  save,
  tag,
  clamp,
  link,
  shut,
  annotate,
  persistent
} from './core.js'
import pageText from './index-extra.json'
let scope = -1,
  query = '',
  y = 0,
  via = '',
  current = 0,
  zoom = 1,
  focused = 0
const parts = ['导言', ...chapters.map((c) => c[0])]
const norm = (s) =>
  s
    .normalize('NFKC')
    .toLowerCase()
    .replace(/[\s，。．、·（）【】“”「」,:./-]/g, '')
const index = pages.map((p, i) => ({
  head: norm(p.title),
  note: norm(p.note + ' ' + p.kw),
  text: norm(pageText[i] || '')
}))
export function filterPages(q, filter) {
  const terms = q.trim().split(/\s+/).map(norm).filter(Boolean)
  let results = []
  for (const p of pages) {
    if ((filter === -2 && !state.bookmarks.includes(p.id)) || (filter >= 0 && filter !== p.c)) continue
    const f = index[p.id - 1]
    let rank = 0
    for (let term of terms) {
      const num = term.match(/^(?:p|第)?(\d{1,3})页?$/)
      if (num) {
        if (p.id !== +num[1]) {
          rank = -1
          break
        }
        rank += 10
      } else if (f.head.includes(term)) rank += 5
      else if (f.note.includes(term)) rank += 3
      else if (f.text.includes(term)) rank += 1
      else {
        rank = -1
        break
      }
    }
    if (rank >= 0) results.push({ p, rank })
  }
  return results.sort((a, b) => b.rank - a.rank || a.p.id - b.p.id).map((x) => x.p)
}
export const slideUrl = (id) =>
  __WEB__
    ? 'pages/' + String(id).padStart(3, '0') + '.webp'
    : __DEV__
      ? '../assets/original/' + String(id).padStart(3, '0') + '.webp'
      : 'data:image/webp;base64,' + $('#p' + id).textContent
export function pageRow(p) {
  return `<button class="record" data-do="read:${p.id}">
 <span class="page-id">${pad(p.id)}</span><span class="snip"><b>${p.title}${state.bookmarks.includes(p.id) ? ico('Bookmark', 13) : ''}${state.margins[p.id] ? ico('PenLine', 13) : ''}</b><small>${p.note}</small></span>
 ${ico('ChevronRight', 18)}</button>`
}
function results() {
  const data = filterPages(query, scope)
  $('#result-count').textContent = data.length + ' / 123 页'
  const list = $('#records')
  list.innerHTML =
    data.map(pageRow).join('') ||
    `<div class="empty">${ico('BookOpen', 34)}<h3>${scope === -2 && !state.bookmarks.length ? '还没有收藏原页' : '没有匹配的页面'}</h3><p>${scope === -2 && !state.bookmarks.length ? '阅读原稿时，点书签即可收藏。' : '试试「闭环」「估值」或页码。'}</p>${link('查看所有页面', 'clearSearch', 'RotateCcw')}</div>`
  list.scrollTop = 0
  $$('.filters button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.do === 'scope:' + scope))
}
function shelf(back = false) {
  if (!back) {
    scope = -1
    query = ''
    y = 0
    focused = 0
  }
  modal(
    'shelf',
    top('原稿检索', 'SOURCE INDEX').replace(
      '</h2></div>',
      '</h2></div><button class="map-link compare-open" data-do="bridge">两页之间 ' +
        ico('BookOpenText', 16) +
        '</button><button class="map-link" data-do="atlas">全书脉络 ' +
        ico('Network', 16) +
        '</button>'
    ) +
      `
 <label class="search-input">${ico('Search', 19)}<input type="search" id="lookup" aria-label="搜索课件" autocomplete="off" placeholder="搜索概念、关键词或页码" value="${esc(query)}" ${back ? '' : 'autofocus'}></label>
 <div class="filters">${[['全部', -1], [ico('Bookmark', 13) + ' 收藏', -2], ...parts.map((x, i) => [x, i])].map(([x, i]) => tag(x, 'scope:' + i, scope == i)).join('')}</div>
 <div class="shelf-label"><span>檀林 · 智启未来，心驭 AI</span><small id="result-count" aria-live="polite"></small></div>
 <div id="records"></div><div class="search-bottom">摘要已逐页编写，补充检索采用本机文字识别。请以页图为准。</div>`,
    !back
  )
  results()
  $('#lookup').oninput = (e) => {
    query = e.target.value
    results()
  }
  $('#lookup').onkeydown = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      $('#records .record')?.click()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      $('#records .record')?.focus()
    }
  }
  $('#records').scrollTop = y
  if (back) ($('[data-do="read:' + focused + '"]') || $('#lookup')).focus({ preventScroll: true })
}
on('scope', (n) => {
  scope = +n
  results()
})
on('clearSearch', () => shelf())
on('search', () => shelf())
on('returnIndex', () => shelf(true))
on('read', (id) => {
  y = $('#records').scrollTop
  focused = +id
  openPage(+id, 'returnIndex')
})
on('page', (id) => openPage(+id, ''))
on('notedPage', (id) => openPage(+id, 'notes'))
function toggleBook() {
  const btn = $('[data-do="bookmark"]'),
    selected = state.bookmarks.includes(current)
  btn.setAttribute('aria-pressed', String(selected))
  btn.title = selected ? '移除收藏' : '收藏本页'
  btn.setAttribute('aria-label', btn.title)
}
on('annotate', () => {
  const el = $('#page-notes'),
    key = $('[data-do=annotate]')
  el.hidden = !el.hidden
  key.setAttribute('aria-expanded', String(!el.hidden))
  if (!el.hidden) $('#margin-text').focus({ preventScroll: true })
  else key.focus({ preventScroll: true })
  magnify(zoom)
})
document.addEventListener('input', (e) => {
  if (e.target.id === 'margin-text') {
    annotate(current, e.target.value)
    const key = $('[data-do=annotate]')
    key.setAttribute('data-annotated', state.margins[current] ? 'yes' : 'no')
    key.title = state.margins[current] ? '编辑本页批注' : '添加本页批注'
    key.setAttribute('aria-label', key.title)
    $('#page-notes .savehint').textContent = persistent ? '已保存到本机浏览器' : '本次会话有效，请导出留存'
  }
})
on('bookmark', () => {
  const i = state.bookmarks.indexOf(current)
  if (i === -1) state.bookmarks.push(current)
  else state.bookmarks.splice(i, 1)
  save()
  toggleBook()
})
function magnify(z, focus) {
  const sh = $('.slide-holder'),
    img = $('.slide-holder img')
  if (!sh || !img) return
  const vh = sh.clientHeight,
    vw = sh.clientWidth
  const a = focus ? focus[0] : vw / 2,
    b = focus ? focus[1] : vh / 2
  const cx = (a + sh.scrollLeft - img.offsetLeft) / img.offsetWidth,
    cy = (b + sh.scrollTop - img.offsetTop) / img.offsetHeight
  zoom = clamp(z, 1, 5)
  const w = Math.min(vw, (vh * 16) / 9)
  img.style.width = w * zoom + 'px'
  img.style.height = (w * zoom * 9) / 16 + 'px'
  img.style.cursor = zoom > 1 ? 'grab' : 'zoom-in'
  $('#zoom-value').textContent = Math.round(zoom * 100) + '%'
  $('#zoom-value').setAttribute('aria-label', $('#zoom-value').textContent + '，还原大小')
  $('[data-do="zoom:1"]').disabled = zoom >= 5
  $('[data-do="zoom:-1"]').disabled = zoom === 1
  sh.scrollLeft = cx * img.offsetWidth + img.offsetLeft - a
  sh.scrollTop = cy * img.offsetHeight + img.offsetTop - b
}
on('zoom', (d) => magnify(zoom + +d * 0.5))
on('fit', () => magnify(1))
on('step', (d) => openPage(current + +d, via))
export function openPage(n, back = '') {
  if (!pages[n - 1]) return
  current = n
  via = back
  const p = pages[n - 1],
    id = pad(n)
  const previousLabel =
    back === 'bridge' ? '两页之间' : back === 'notes' ? '手记' : back === 'atlas' ? '全书脉络' : '原稿检索'
  const prevFocus = overlay.classList.contains('reader') ? document.activeElement?.dataset.do : null
  modal(
    'reader',
    `<div class="slide-top">
 <button class="reader-back" aria-label="${previousLabel}" data-do="${back || 'search'}">${ico(back ? 'ArrowLeft' : 'BookOpen', 18)}<span>${previousLabel}</span></button>
 <form id="seek"><input aria-label="跳到指定原稿页" type="text" inputmode="numeric" maxlength="3" value="${id}"><span>/ 123</span></form>
 <div>${iconButton('PenLine', state.margins[n] ? '编辑本页批注' : '添加本页批注', 'annotate', 'aria-expanded="false" aria-controls="page-notes" data-annotated="' + (state.margins[n] ? 'yes' : 'no') + '"')}${iconButton('Bookmark', '收藏本页', 'bookmark')}${shut()}</div>
 </div>
 <div class="plate">
 ${iconButton('ChevronLeft', '上一页', 'step:-1', n === 1 ? 'disabled' : '')}
 <div class="slide-holder" tabindex="0" aria-label="课件原页，可放大后拖动"><img src="${slideUrl(n)}" alt="原稿第 ${n} 页，${p.title}。${p.note}" draggable="false"></div>
 ${iconButton('ChevronRight', '下一页', 'step:1', n === 123 ? 'disabled' : '')}
 </div>
 <div id="page-notes" hidden><label for="margin-text"><b>P.${id}　页边批注</b><span class="savehint">${persistent ? '已保存到本机浏览器' : '本次会话有效，请导出留存'}</span></label><textarea id="margin-text" aria-label="P.${id}　页边批注" rows="3" maxlength="1200" placeholder="这一页，哪句话值得再想想？">${esc(state.margins[n])}</textarea><button class="minor" data-do="annotate">完成 ${ico('Check', 15)}</button></div>
 <div class="slide-meta"><div><h2>${p.title}</h2><p>${p.note}</p>${pageMargin(n)}</div>
 <div class="zoom-ctrl">${iconButton('Minus', '缩小', 'zoom:-1')}<button id="zoom-value" data-do="fit" aria-label="还原大小">100%</button>${iconButton('Plus', '放大', 'zoom:1')}</div>
 </div>
 <div class="slide-foot"><button data-do="go:${p.c}">读本 · ${p.c ? pad(p.c) + ' ' + parts[p.c] : '封面'} ${ico('ArrowUpRight', 15)}</button><button class="pair-from" data-do="pairFrom:${n}" title="从本页出发，对读两页" aria-label="两页之间，从本页出发对读两页">${ico('BookOpenText', 17)} <span>两页之间</span></button>${marginButton(n)}<div class="mobile-pages">${iconButton('ChevronLeft', '前一张', 'step:-1', n === 1 ? 'disabled' : '')}${iconButton('ChevronRight', '后一张', 'step:1', n === 123 ? 'disabled' : '')}</div><span>← → 翻页　 + − 缩放　 Esc 关闭</span></div>`,
    false
  )
  toggleBook()
  let sh = $('.slide-holder'),
    img = $('img', sh)
  const go = $('#seek')
  go.onsubmit = (e) => {
    e.preventDefault()
    let x = parseInt($('input', go).value, 10)
    if (x >= 1 && x <= 123) openPage(x, via)
    else {
      $('input', go).value = pad(current)
      $('input', go).select()
    }
  }
  $('input', go).onfocus = (e) => e.currentTarget.select()
  magnify(1)
  sh.focus({ preventScroll: true })
  if (prevFocus) $('[data-do="' + prevFocus + '"]:not(:disabled)', overlay)?.focus({ preventScroll: true })
  let pos = null
  sh.onpointerdown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return
    sh.setPointerCapture(e.pointerId)
    pos = { x: e.clientX, y: e.clientY, l: sh.scrollLeft, t: sh.scrollTop }
    if (zoom > 1) img.style.cursor = 'grabbing'
  }
  sh.onpointermove = (e) => {
    if (pos && zoom > 1) {
      sh.scrollLeft = pos.l + pos.x - e.clientX
      sh.scrollTop = pos.t + pos.y - e.clientY
    }
  }
  sh.onpointerup = (e) => {
    if (!pos) return
    const dx = e.clientX - pos.x,
      dy = e.clientY - pos.y
    if (Math.hypot(dx, dy) < 4) {
      const box = sh.getBoundingClientRect()
      magnify(zoom === 1 ? 2 : 1, [e.clientX - box.left, e.clientY - box.top])
    }
    img.style.cursor = zoom === 1 ? 'zoom-in' : 'grab'
    pos = null
  }
  sh.onpointercancel = () => (pos = null)
  let start = null
  sh.addEventListener(
    'touchstart',
    (e) => {
      const t = e.touches[0]
      start = e.touches.length === 1 ? [t.clientX, t.clientY] : null
    },
    { passive: true }
  )
  sh.addEventListener(
    'touchend',
    (e) => {
      if (!start || zoom > 1) return
      const t = e.changedTouches[0],
        dx = t.clientX - start[0],
        dy = t.clientY - start[1]
      if (Math.abs(dx) > 50 && Math.abs(dy) < 45) openPage(n + (dx < 0 ? 1 : -1), via)
      else if (Math.abs(dx) + Math.abs(dy) < 9) {
        const box = sh.getBoundingClientRect()
        magnify(2.5, [t.clientX - box.left, t.clientY - box.top])
      }
      start = null
    },
    { passive: true }
  )
}
window.addEventListener('resize', () => {
  if (overlay.open && overlay.classList.contains('reader')) magnify(zoom)
})
export function handleModalKeys(e) {
  const unmodified = !(e.ctrlKey || e.metaKey || e.altKey)
  if (e.key === 'Escape') {
    e.preventDefault()
    if ($('#page-notes:not([hidden])')) run('annotate')
    else close()
    return
  }
  if (e.target.matches('input,textarea,select') || !unmodified) return
  if (overlay.classList.contains('bridge') && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
    e.preventDefault()
    run('joinStep:' + (e.key === 'ArrowRight' ? 1 : -1))
    return
  }
  if (overlay.classList.contains('atlas') && ['ArrowLeft', 'ArrowRight'].includes(e.key)) {
    e.preventDefault()
    run('atlasStep:' + (e.key === 'ArrowRight' ? 1 : -1))
    return
  }
  if (overlay.classList.contains('reader')) {
    if (['ArrowLeft', 'ArrowRight', '+', '=', '-', '0', 'b', 'B'].includes(e.key)) e.preventDefault()
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight')
      openPage(current + (e.key === 'ArrowLeft' ? -1 : 1), via)
    if (e.key === '+' || e.key === '=') magnify(zoom + 0.5)
    if (e.key === '-') magnify(zoom - 0.5)
    if (e.key === '0') magnify(1)
    if (e.key.toLowerCase() === 'b') $('[data-do=bookmark]').click()
  }
  if (
    overlay.classList.contains('shelf') &&
    e.target.matches('.record') &&
    ['ArrowDown', 'ArrowUp'].includes(e.key)
  ) {
    e.preventDefault()
    ;(e.key === 'ArrowDown'
      ? e.target.nextElementSibling
      : e.target.previousElementSibling || $('#lookup')
    )?.focus()
  }
}
