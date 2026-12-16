import { enableKarmaSeal } from '../src/seal.js'
import { icon, get, many, art, clock, directory, z } from './symbols.js'
import { cord } from './pulse.js'
import { stories } from '../src/stories.js'
import reel from '../dawn/reel.json'
import strands from '../film/sequence.json'
import { ticketDesk } from './stubs.js'
import { run } from './theater.js'
const { pics, posters, prints, slides } = art()
const films = [
  {
    ...reel,
    english: 'Five in the Morning',
    stroke: 'morning',
    route: 'leaf/call',
    cta: '亲手接听',
    alt: '红线从 508 房的听筒穿入双环书的书脊。'
  },
  {
    title: '两封信',
    caption: '同一种做法，为何结论相反？',
    english: 'Two Letters',
    stroke: 'twice',
    route: 'leaf/duet',
    cta: '拆开来信',
    alt: '两张带着不同曲线的信纸和一枚双环蜡封。',
    ...strands,
    parts: strands.parts.map(([t, name], i) => [
      t,
      name,
      ...[
        ['leaf/trial', '拿一批订单试试', 22],
        ['replay', '逐单看', 22],
        ['leaf/trial', '拿掉一个条件', 43],
        ['leaf/map/16/8', '改出现次数', 52],
        ['leaf/write/22/98', '写一张续页', 22],
        ['leaf/receive', '收信', 98],
        ['leaf/duet', '叠读两封信', 43],
        ['leaf/write', '写自己的判断', 40],
        ['home', '回到读本', 120]
      ][i]
    ])
  }
]
const offer = ticketDesk(prints)
const lights = run(films, slides, offer)
const motion = matchMedia('(prefers-reduced-motion: reduce)')
function show(which, effect = true) {
  const p = films[which],
    g = prints[p.stroke]
  const section = get('.entry')
  section.dataset.playbill = String(which)
  const bay = get('#movieArt')
  const before = bay.querySelector('.backdrop:not(.gone)')
  if (before) {
    before.tabIndex = -1
    before.classList.add('gone')
    before.setAttribute('aria-hidden', 'true')
    setTimeout(() => before.remove(), 630)
  }
  const still = document.createElement('a')
  still.className = 'backdrop'
  still.tabIndex = -1
  still.href = directory + '#' + p.route
  still.setAttribute('aria-label', p.cta)
  const img = document.createElement('img')
  img.alt = p.alt
  img.src = posters[which]
  still.append(img)
  bay.append(still)
  if (!which) cord(still)
  const intro = get('#introduction')
  intro.innerHTML = `<div class="leaders"><s></s><span>互动短片</span><i>${z(which + 1)} / 02</i></div>
  <h1 id="movieName"><span class="vh">${p.title}</span><svg aria-hidden="true" viewBox="0 0 ${g.w} ${g.h}" fill="currentColor" focusable="false">${g.outline}</svg></h1>
  <i class="caption" lang="en">${p.english}</i><p class="hook">${p.caption}</p>
  <div class="go"><button class="primary" aria-haspopup="dialog" data-view="${which}">${icon('play')} 边看边试 <i>${clock(p.length)}</i></button>
  <a class="direct" href="${directory}#${p.route}">${p.cta} ${icon('ne')}</a></div>`
  for (const a of many('[data-select]')) a.setAttribute('aria-pressed', String(+a.dataset.select === which))
  if (effect && !motion.matches && intro.animate) {
    intro.animate(
      [
        { opacity: 0.08, transform: 'translateY(6px)' },
        { opacity: 1, transform: 'none' }
      ],
      { duration: 486, easing: 'cubic-bezier(.22,.67,.23,.99)' }
    )
    still.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 620, easing: 'ease-out' })
    if (before) before.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 486, fill: 'forwards' })
  }
}
for (const e of many('img[data-asset]')) e.src = pics[e.dataset.asset]
const excerpts = [
  '提起听筒，听 508 房把话说完。',
  '把日期拨回五月底。你当时知道多少？',
  '翻过纸签，看看答案写到哪里。',
  '先扣掉人审的功劳，再算这笔账。',
  '把两封结论相反的信叠起来读。',
  '在一块织物上找出工时变号的那一格。',
  '给三根弦同样的扰动，再等八季。',
  '多出一张收据，就多了一位回头客吗？'
]
const scrim = get('#samplePhoto')
scrim.src = pics[8]
let shown = 8
function preview(k) {
  if (k === shown) return
  const item = stories[k]
  shown = k
  const caption = k === 8 ? '翻一页，查看讲义原稿。' : excerpts[k]
  const page = k === 8 ? '01 — 123' : 'P. ' + z(item[3])
  const link = get('#sample')
  scrim.src = pics[k]
  link.href = directory + '#' + (item?.[0] || 'home')
  link.setAttribute('aria-label', item?.[2] || '翻开缘起经济学')
  get('#sampleText').textContent = caption
  get('#samplePage').textContent = page
  for (let [i, e] of many('.route').entries()) e.classList.toggle('chosen', i === shown)
  if (!motion.matches && scrim.animate)
    scrim.animate([{ opacity: 0.58 }, { opacity: 1 }], { duration: 237, easing: 'ease-out' })
}
get('#routes').innerHTML = stories
  .map(
    ([url, name, tag, p], i) =>
      `<a class="route" href="${directory}#${url}"><i>${z(i + 1)}</i><strong>${name}</strong><span>${tag}</span><small>P. ${z(p)}</small>${icon('ne')}</a>`
  )
  .join('')
for (const [k, link] of many('.route').entries()) {
  link.onpointerenter = () => preview(k)
  link.onfocus = () => preview(k)
}
get('.shelf').onpointerleave = () => {
  if (!document.activeElement.closest('.route')) preview(8)
}
get('.shelf').addEventListener('focusout', (e) => {
  if (!e.relatedTarget?.closest('.shelf')) preview(8)
})
const index = location.hash === '#second' ? 1 : 0
show(index, false)
document.addEventListener('click', (event) => {
  const origin = event.target.closest('button')
  const d = origin?.dataset
  if (!d) return
  if (d.select !== undefined) {
    if (get('.entry').dataset.playbill === d.select) return
    show(+d.select)
    try {
      history.replaceState(null, '', d.select === '1' ? '#second' : '#top')
    } catch {}
  }
  if (d.view !== undefined) lights.open(+d.view, false, origin)
  if (d.read !== undefined) lights.open(+d.read, true, origin)
})
function changeFromAddress() {
  const hash = location.hash
  if (hash === '#ticket') {
    offer()
    return
  }
  if (hash === '#cinema' || hash === '#mailroom') {
    lights.open(+(hash === '#mailroom'), true)
    return
  }
  if (get('#theater').open) get('#theater').close()
  if (hash === '#second' || hash === '#top' || hash === '') {
    const second = +(hash === '#second')
    if (+get('.entry').dataset.playbill !== second) show(second)
    if (second) window.scrollTo({ top: 0, behavior: 'instant' })
  }
}
window.addEventListener('hashchange', changeFromAddress)
changeFromAddress()

// One delegated listener also covers newly rendered covers.
enableKarmaSeal(document)
