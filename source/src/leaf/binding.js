import { esc, mark, ico, pad, iconButton, soundGlyph } from '../ui.js'
import { state, on, save, close, notice, chime, persistent } from '../core.js'
import { check, live, infer, sheetId, canonical, nextReading } from './ledger.js'
import { pages } from '../pages.js'
export const entries = () => state.leaves || []
export const active = () => live(entries())
export const latest = () => {
  const picked = active()[0]
  if (!picked) return null
  const alt = nextReading(picked.record, entries()).contrary
  const other = alt ? find(alt)?.record : null
  return { ...infer(picked.record), received: picked.received, partner: other ? infer(other) : null }
}
export const find = (id) => entries().find((x) => x.record.id === id)
export const bound = (id) => '#leaf/folio/' + id
export function turn(hash) {
  close()
  if (location.hash === hash) window.dispatchEvent(new Event('hashchange'))
  else location.hash = hash
}
export const plateLink = (id, small = false) =>
  `<button class="source-mark" data-do="page:${id}"><span>P. ${pad(id)}</span>${small ? '' : esc(pages[id - 1].title)}${ico('ArrowUpRight', 14)}</button>`
export function attach(e, received = false) {
  const error = check(e)
  if (error) {
    notice(error)
    return false
  }
  const old = find(e.id)
  if (old) {
    if (canonical(e) !== canonical(old.record)) {
      notice('页号相同，内容有差异。保留了现有版本。')
      return false
    }
    turn(bound(e.id))
    notice('已在续页夹中，没有重复收录。')
    return true
  }
  const p = find(e.parent)
  if (p?.record.parent === e.id) {
    notice('两页的回信顺序有误，未收录。')
    return false
  }
  state.leaves.unshift({ record: JSON.parse(canonical(e)), received, on: true })
  if (!received && (e.kind === 'story' || e.kind === 'pair')) state.ink = null
  save()
  turn(bound(e.id))
  chime(4)
  if (!persistent) notice('当前只能在本次会话使用，请带走这一页。')
  return true
}
export const nav = (current) => {
  let hrefs = ['#leaf/trial', '#leaf/write', '#leaf/receive', '#leaf/archive']
  let names = ['试一批订单', state.ink ? '接着写' : '自己写一页', '收一页', '续页夹']
  let icons = ['CircleDot', 'PenLine', 'Download', 'BookOpen']
  return `<header class="leaf-mast">
 <a class="leaf-wordmark" href="#home" aria-label="缘起经济学 124，回到封面">${mark}<span>缘起经济学</span><i></i><em>124</em></a>
 <nav aria-label="续页工具">
 ${hrefs.map((url, i) => `<a href="${url}" title="${names[i]}" aria-label="${names[i]}${i === 3 && entries().length ? ' ' + entries().length : ''}" ${current === i ? 'aria-current="page"' : ''}>${ico(icons[i], 17)}<span>${names[i]}${i === 3 && entries().length ? ' ' + entries().length : ''}</span></a>`).join('')}
 <i></i><button title="开启声音" data-do="sound" aria-label="开启声音">${soundGlyph(false)}</button>
 ${iconButton('X', '回到封面', 'leafHome')}
 </nav>
 </header>`
}
on('leafHome', () => turn('#home'))
on('leafRead', (id) => {
  if (sheetId(id) && find(id)) turn(bound(id))
})
on('leafGo', () => turn('#leaf'))
on('leafNew', (a, b) => {
  let route = '#leaf/write'
  if (pages[Number(a) - 1] && pages[Number(b) - 1] && a !== b) route += '/' + Number(a) + '/' + Number(b)
  turn(route)
})
export const bottom = () =>
  `<footer class="leaf-tail"><a href="#home">${ico('ArrowLeft', 16)} 回到封面</a><span>读者续页　·　独立于 123 页讲义</span><button data-do="notes">手记与私人副本 ${ico('ArrowUpRight', 16)}</button></footer>`
