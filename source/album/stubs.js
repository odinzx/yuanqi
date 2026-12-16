import { get, icon, directory, z } from './symbols.js'
import { scenario, topics, makeTicket } from '../src/reprise/conditions.js'
import { readPicture, seal, unseal, fromPixels, size } from '../src/reprise/register.js'
import { printTicket, typeReady } from './copper.js'

// A ticket is not a grade. A film can be left unfinished. A person may want
// to keep the first choices, look at the original conditions or replay a variant.
const files = ['清晨五点', '两封信']
const firstBlank = (t) => [0, 1, 2, 3].find((i) => t.b[i] < 0 || t.a[i] < 0) ?? 0
const rowName = (t, i) => topics[t.film][i][1]
const label = (q, choice) => q.options[choice] ?? '留白'
const link = (addr, text) =>
  `<a target="_blank" rel="noopener" href="${directory}#${addr}">${text} ${icon('ne')}</a>`
export function ticketDesk(prints) {
  const popup = get('#ticketDesk'),
    slot = get('#exchange'),
    main = get('#secondAct'),
    art = get('#ticketArt'),
    panel = get('#ticketQuestion'),
    nums = get('#tickets-nav'),
    picker = get('#givenTicket'),
    file = get('#ticket-file'),
    number = get('#pass-code'),
    note = get('#ticket-msg'),
    save = get('#keep-stub'),
    preview = get('#save-pass')
  let t,
    i,
    side,
    opener,
    generation = 0,
    download = '',
    currentSource = false
  const empty = () => {
    if (download) URL.revokeObjectURL(download)
    download = ''
    preview.hidden = true
    preview.removeAttribute('href')
    get('#pass-ready').textContent = ''
    save.disabled = false
  }
  const switchTo = (id, text, focus = false) => {
    t = id
    currentSource = text
    get('#ticketTitle').textContent = text ? '检票' : '散场以后'
    main.hidden = !id
    slot.hidden = !!id
    if (!popup.open) {
      opener = document.activeElement
      popup.showModal()
    }
    if (id) {
      i = firstBlank(t)
      side = t.a[i] < 0 ? 'a' : 'b'
      get('#ticketFilm').textContent = files[t.film]
      refresh(focus)
    } else {
      get('#ticketFilm').textContent = '凭票再读'
      note.textContent = ''
      picker.reset()
      number.value = ''
      get('#choose-file').focus({ preventScroll: true })
    }
  }
  function updatePlate() {
    const tag = ++generation
    empty()
    save.disabled = true
    typeReady()
      .then(() => {
        if (!popup.open || generation !== tag) return
        printTicket(t, prints, art, 1.5)
        art.setAttribute(
          'aria-label',
          files[t.film] +
            '票根。' +
            [0, 1, 2, 3]
              .map((n) => {
                const { a, b } = scenario(t, n)
                return rowName(t, n) + '，片中选' + label(a, t.a[n]) + '，换题选' + label(b, t.b[n])
              })
              .join('。')
        )
        save.disabled = false
      })
      .catch(() => (get('#pass-ready').textContent = '印制失败。可先抄下票号。'))
    get('#ticket-number').textContent = seal(t)
    get('#pass-seal').textContent = t.b.filter((n) => n >= 0).length + ' / 4'
  }
  const redraw = (focus = false, moveTop = true) => {
    const both = scenario(t, i),
      q = both[side],
      ch = t[side][i],
      isB = side === 'b',
      next = [1, 2, 3].map((k) => (i + k) % 4).find((n) => t.b[n] === -1 || t.a[n] === -1)
    nums.innerHTML = topics[t.film]
      .map(
        ([, name], j) =>
          `<button type="button" data-ticket-row="${j}" aria-pressed="${i === j}"><i>${z(j + 1)}</i>${name}<em aria-hidden="true" class="${t.b[j] === -1 ? '' : 'cut-open'}"></em></button>`
      )
      .join('')
    const nrow = `<div class="st-delay" role="group" aria-label="切换题面">
    <button data-side="a" aria-pressed="${!isB}">片中原题</button>
    <button data-side="b" aria-pressed="${isB}">换个条件</button>
    <span>第 ${both.page.join('、')} 页</span>
  </div>`
    const answer = ch >= 0
    const clue = isB ? both.delta : '回到《' + files[t.film] + '》。'
    const prior = t.a[i]
    const memory =
      isB && prior >= 0
        ? `<div class="my-call"><span>片中初选</span><b>${both.a.options[prior]}</b><small>${both.a.legend}</small></div>`
        : ''
    const title = answer ? (ch === q.result ? '和证据相符。' : '再核对一遍。') : ''
    const actions = answer
      ? `<div class="further-reading"><p class="which-side"><span>${isB ? '改题初选' : '片中初选'}</span> ${q.options[ch]}</p>
     <div class="reply-stamp" tabindex="-1"><h4>${title}</h4><p>${q.why}</p>
     ${ch === q.result ? '' : `<p>题设支持的选项是「<strong>${q.options[q.result]}</strong>」。</p>`}</div>
     <div class="after-steps">${
       !isB
         ? '<button class="ticket-ok" data-side="b">换个条件再选 ' + icon('next') + '</button>'
         : t.a[i] === -1
           ? '<button class="ticket-ok" data-side="a">补看原题 ' + icon('next') + '</button>'
           : next !== undefined
             ? '<button class="ticket-ok" data-ticket-row="' +
               next +
               '">再看「' +
               rowName(t, next) +
               '」 ' +
               icon('next') +
               '</button>'
             : '<button class="ticket-ok" data-flip-end>对照四次选择 ' + icon('next') + '</button>'
     }
     ${link(q.route, isB && t.film === 0 && i > 1 ? '回书里看原件' : '回书里试')}</div>
    </div>`
      : `<div class="redo-offers" role="group" aria-label="从中选择一次，印在票根上">${q.options.map((s, idx) => `<button data-restamp="${idx}">${s}</button>`).join('')}</div>
     <p class="quitely">这一栏只印第一次选择。也可以先留白。</p>`
    panel.innerHTML =
      nrow +
      `<div class="flip-card">
   <p class="changed">${clue}</p><h3 tabindex="-1" id="ticket-question">${q.question}</h3>
   <p class="reprise-when">${q.what}</p>
   ${memory}${actions}
  </div>`
    if (focus) {
      const aim = panel.querySelector(focus === 'reveal' ? '.reply-stamp' : 'h3')
      aim?.focus({ preventScroll: true })
      if (moveTop) get('#ticketBody').scrollTop = 0
      else if (
        aim &&
        (aim.getBoundingClientRect().bottom > innerHeight - 50 || aim.getBoundingClientRect().top < 80)
      )
        aim.scrollIntoView({ block: 'nearest' })
    }
  }
  function refresh(focus) {
    main.classList.remove('spread')
    redraw(focus)
    updatePlate()
  }
  function compareAll() {
    main.classList.add('spread')
    nums.querySelectorAll('button').forEach((e) => e.setAttribute('aria-pressed', 'false'))
    panel.innerHTML = `<div class="pass-review"><p class="changed">初选与重答</p>
   <h3 tabindex="-1" id="ticket-question">哪条证据变了？</h3>
   ${[0, 1, 2, 3]
     .map((n) => {
       const q = scenario(t, n)
       return `<button type="button" data-ticket-row="${n}"><span>${rowName(t, n)} · ${q.delta}</span><strong>${label(q.a, t.a[n])} ${icon('next')} ${label(q.b, t.b[n])}</strong></button>`
     })
     .join('')}
   <p>两次选择面对的条件不同。点任意一行，核对当时手里有的材料。</p>
   ${t.film ? '' : link('leaf/fifth', '旅店续篇　·　第五间')}
   ${link(t.film ? 'leaf/write/22/98' : 'leaf/write/50/64', '写自己的第 124 页')}</div>`
    get('#ticket-question').focus({ preventScroll: true })
    get('#ticketBody').scrollTop = 0
  }
  async function exportTicket() {
    empty()
    const tag = generation,
      mark = seal(t)
    save.disabled = true
    get('#pass-ready').textContent = '印制中…'
    try {
      await typeReady()
      if (generation !== tag || !popup.open) return
      const sheet = printTicket(t, prints, document.createElement('canvas'), 2)
      const copy = document.createElement('canvas')
      ;[copy.width, copy.height] = size
      const c = copy.getContext('2d')
      c.drawImage(sheet, 0, 0, ...size)
      if (mark !== seal(fromPixels(c.getImageData(0, 0, ...size).data))) throw Error()
      const blob = await new Promise((r) => sheet.toBlob(r, 'image/png'))
      if (!blob) throw Error()
      if (generation !== tag || !popup.open) return
      preview.href = download = URL.createObjectURL(blob)
      preview.download = files[t.film] + ' · 票根 ' + mark + '.png'
      preview.hidden = false
      get('#pass-ready').textContent = '已印好。'
      preview.focus({ preventScroll: true })
      preview.click()
    } catch {
      get('#pass-ready').textContent = '这次未能出图。可抄下票号，随时还原。'
    } finally {
      if (generation === tag) save.disabled = false
    }
  }
  popup.addEventListener('click', (e) => {
    if (e.target === popup) {
      popup.close()
      return
    }
    const button = e.target.closest('button')
    if (!button) return
    const d = button.dataset
    if (button.id === 'leave-tickets') popup.close()
    if (button.id === 'choose-file') {
      file.click()
      return
    }
    if (button.id === 'keep-stub') {
      exportTicket()
      return
    }
    if (d.trial !== undefined) {
      switchTo(makeTicket(+d.trial), false, true)
      return
    }
    if (!t) return
    if (d.ticketRow !== undefined) {
      i = +d.ticketRow
      side = t.a[i] < 0 ? 'a' : 'b'
      main.classList.remove('spread')
      redraw(true)
    }
    if (d.side !== undefined) {
      side = d.side
      redraw(true)
    }
    if (d.restamp !== undefined && t[side][i] === -1) {
      t[side][i] = +d.restamp
      updatePlate()
      redraw('reveal', false)
    }
    if (d.flipEnd !== undefined) compareAll()
  })
  art.addEventListener('click', (e) => {
    const r = art.getBoundingClientRect(),
      n = Math.floor((((e.clientY - r.top) * 1600) / r.height - 594) / 154)
    if (n >= 0 && n < 4) get('[data-ticket-row="' + n + '"]').click()
  })
  picker.addEventListener('submit', (e) => {
    e.preventDefault()
    try {
      switchTo(unseal(number.value), true, true)
    } catch (err) {
      note.textContent = err.message
      number.focus()
    }
  })
  file.addEventListener('change', async () => {
    const photo = file.files[0]
    if (!photo) return
    note.textContent = '正在读检票孔…'
    const here = ++generation
    try {
      const next = await readPicture(photo)
      if (here === generation && popup.open) switchTo(next, true, true)
    } catch (e) {
      if (here === generation) note.textContent = e.message
    } finally {
      file.value = ''
    }
  })
  popup.addEventListener('close', () => {
    ++generation
    empty()
    panel.replaceChildren()
    art.width = 1
    picker.reset()
    opener?.focus({ preventScroll: true })
    t = null
  })
  const start = (id = null) => {
    switchTo(id, false, true)
    get('#ticketBody').scrollTop = 0
  }
  get('#redeem').onclick = () => start()
  return start
}
