import { $, $$, esc, pad, ico, chapters } from './ui.js'
import { download } from './copy.js'
import {
  on,
  state,
  isPersonal,
  annotatedPages,
  persistent,
  link,
  action,
  top,
  modal,
  overlay,
  close,
  moveTo
} from './core.js'
import { chapterIntro } from './book.js'
import { pages } from './pages.js'
import { full, flower, marked } from './field.js'
import { quizSummary, kits } from './practice.js'
import { handout, storedKits, kitState, parallelNote } from './report.js'
function summaries() {
  return chapters
    .map(([cn, t, ps], i) => {
      const n = i + 1,
        note = state.notes[n],
        dec = state.decisions[n],
        a = state.visited.includes(n)
      return `<div class="memo-entry" id="memo-${n}"><div class="memo-title"><em>${pad(n)}</em>
  <button data-do="go:${n}"><b>${cn}</b><span>${t}</span>${ico('ArrowUpRight', 16)}</button></div>
  <p class="prompt">${chapterIntro[i][4]}</p>
  ${dec ? `<p class="choice-note">${esc(dec)}</p>` : ''}
  <textarea data-note="${n}" rows="2" aria-label="第 ${n} 章手记" maxlength="2400" placeholder="${a ? '补记这一章的想法…' : '写下初步判断…'}">${esc(note)}</textarea>
  ${n === 5 && (state.plan.first || state.plan.final) ? `<details class="memo-before"><summary>初稿与最终判断</summary><p>${esc(state.plan.first || '尚未记录初稿')}</p><p>${esc(state.plan.final || '尚未记录最终判断')}</p></details>` : ''}
  </div>`
    })
    .join('')
}
function bookmarks() {
  const ids = annotatedPages()
  return `<div class="memo-bookmarks"><h3>收藏与批注 <small>${ids.length} 页</small></h3>${!ids.length ? '' : ids.map((n) => `<div class="margin-item"><button data-do="notedPage:${n}"><span>P.${pad(n)}</span><b>${pages[n - 1].title}${state.bookmarks.includes(n) ? ico('Bookmark', 13) : ''}</b>${ico('ArrowUpRight', 16)}</button>${state.margins[n] ? '<p>' + esc(state.margins[n]) + '</p>' : ''}</div>`).join('')}
 ${!ids.length ? '<p class="micro">翻到原稿任意一页，点右上角的笔写批注，点书签收藏。</p>' : ''}${link('翻阅原稿', 'search', 'BookOpen')}</div>`
}
function lineNotes() {
  const rows = state.lines || []
  if (!rows.length) return ''
  return `<section class="connect-list">
 <button class="memo-connections" data-do="bridge">两页之间<small>${rows.length} 条对读路径</small></button>
 ${rows.map(({ from, to, nodes, woven }, i) => `<button class="line-book" data-do="memoLine:${i}"><span><b>${pages[from - 1].title}　→　${pages[to - 1].title}</b><small>${nodes.map(pad).join('　→　')}${woven ? '　·　含续页，重开按现状计算' : ''}</small></span>${ico('ArrowUpRight', 17)}</button>`).join('')}</section>`
}
function panel() {
  const notes = Object.values(state.notes).filter((v) => v.trim()).length
  const d = full()
  modal(
    'notes',
    top('我的手记', isPersonal ? 'PRIVATE EDITION' : 'FIELD NOTES') +
      `
 <div class="memo-actions"><div class="flexwrap">
 ${action('导出手记', 'export', 'Download')}<button class="alink" data-do="jumpBookmarks">收藏与批注 (${annotatedPages().length}) ${ico('ArrowDown', 15)}</button></div>
 <p class="micro"><span class="savehint">${persistent ? '已保存到本机浏览器' : '仅本次会话有效，请导出留存'}</span>。下载的 HTML 可独立阅读、打印或另存为 PDF。包含个人文字、试点、凭据卷宗、计算参数和已夹入的续页。</p>
 <details class="carry"><summary>${ico('Archive', 16)} 在另一台设备上继续编辑 ${ico('ChevronDown', 16)}</summary><div><p>下载含全部原页的完整交互书。手记、批注、试点、凭据卷宗、模型参数、续页和草稿会写进文件。内容未加密，请仅供自己使用。</p><p>副本保存的是此刻的进度。若有新修改，请再次另存。</p>${action('另存私人副本', 'carry', 'Download')}</div></details>
 <p class="micro" id="export-hint" role="status"></p></div>
 <a class="memo-leaf" href="#leaf/archive"><b>第 124 页</b><span>续页夹　·　${state.leaves.length} 张　${ico('ArrowUpRight', 15)}</span></a>
 <a class="memo-pilot"  href="#8/draft">
 <figure>${flower(marked(), true)}</figure>
 <div><small>行动书　/　${kitState(state.kit)}</small><h3>${esc(d.name || '写下自己的试点')}</h3><p>${kits[state.kit]} · 已确认 ${marked().length} / 8 项</p><span>编辑试点 ${ico('ArrowUpRight', 15)}</span></div></a>
 ${
   storedKits().length > 1
     ? `<p class="micro">导出时还会收录${storedKits()
         .slice(1)
         .map((i) => kits[i])
         .join('、')}。</p>`
     : ''
 }
 <div class="memo-index">
 <div class="memo-stats"><b>八次判断</b><small>读过 ${state.visited.length} 章　·　<span id="memo-n">${notes}</span> 篇手记</small></div>
 <div class="memo-jump">${chapters.map((c, i) => `<button data-do="jumpMemo:${i + 1}" class="${state.notes[i + 1]?.trim() ? 'noted' : ''}" aria-label="${pad(i + 1)} 跳到${c[0]}手记">${pad(i + 1)}</button>`).join('')}</div>
 </div>
 ${state.parallel ? `<button class="memo-scores again" data-do="memoParallel"><b>平行实验</b><span>24 单　${parallelNote()}</span>${ico('ArrowUpRight', 17)}</button>` : ''}
 ${lineNotes()}
 ${summaries()}
 <button class="memo-scores" data-do="memoReview"><b>离线自测</b><span>${quizSummary(state.quiz)}</span>${ico('ArrowUpRight', 17)}</button>
 ${bookmarks()}
 <div class="memo-bottom">${action('导出手记', 'export', 'Download')}${link('回到顶部', 'topMemo', 'ArrowUp')}</div>`
  )
}
on('notes', panel)
on('memoParallel', () => {
  close()
  if (location.hash === '#replay') moveTo('app')
  else location.hash = 'replay'
})
on('memoReview', () => {
  close()
  if (location.hash === '#8/review') moveTo('review')
  else location.hash = '8/review'
})
function position(el) {
  const to = el.getBoundingClientRect().top + overlay.scrollTop - $('.sheet-top', overlay).offsetHeight - 4
  overlay.scrollTop = to
}
on('jumpBookmarks', () => position($('.memo-bookmarks')))
on('jumpMemo', (n) => {
  const el = $('#memo-' + n)
  position(el)
  $('textarea', el).focus({ preventScroll: true })
})
on('topMemo', () => (overlay.scrollTop = 0))
document.addEventListener('input', (e) => {
  if (e.target.dataset.note && $('#memo-n')) {
    const values = $$('.memo-entry textarea').map((t) => !!t.value.trim())
    $$('.memo-jump button').forEach((b, i) => b.classList.toggle('noted', values[i]))
    $('#memo-n').textContent = values.filter(Boolean).length
  }
})
on('export', () =>
  download(handout(), '缘起经济学·我的手记.html', '已生成手记，打开下载的 HTML 即可阅读或打印。')
)
