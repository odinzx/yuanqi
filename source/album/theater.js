import { get, many, directory, icon, clock, z } from './symbols.js'
import { makeTicket, imprint } from '../src/reprise/conditions.js'
import { pauses, blank, carry } from './prompts.js'
// Time belongs to the movie. At four cuts the viewer can take it away.
// A single sheet is active at once. A seek never forces skipped questions.
export function run(films, slides, offer) {
  let ticket
  const dialog = get('#theater'),
    board = get('.theater-inside'),
    v = get('#cinema'),
    page = get('#folioStill'),
    cue = get('#cueStill'),
    gate = get('#gate'),
    hint = get('#soundHint'),
    caption = get('#stillSub'),
    tray = get('#invite'),
    list = get('#timeline'),
    rack = get('#rack'),
    action = get('#action'),
    back = get('#stepBack'),
    next = get('#stepAhead'),
    spot = get('#took'),
    row = get('.breaks')
  let id = 0,
    film,
    cuts,
    state,
    seen = new Set(),
    isPage = false,
    interactive = true,
    current = 0,
    last = 0,
    entry = -1,
    showing = -1,
    step = -1,
    session = 0,
    focusBack = null,
    raf = 0
  // Some browsers do not show the MP4's mov_text track. Keep a VTT copy
  // inside the programme too, derived from the very same cue sheet.
  const stamp = (t) => new Date(Math.round(t * 1000)).toISOString().slice(11, 23)
  const captions = (f) =>
    'data:text/vtt;charset=utf-8,' +
    encodeURIComponent(
      'WEBVTT\n\n' + f.subs.map(([a, b, s]) => stamp(a) + ' --> ' + stamp(b) + '\n' + s + '\n').join('\n')
    )
  const active = () => dialog.open
  const tall = () => matchMedia('(max-width:970px)').matches
  const selectMode = () => {
    const mode = isPage ? '#asText' : interactive ? '#act' : '#linear'
    for (const sel of ['#act', '#linear', '#asText'])
      get(sel).setAttribute('aria-pressed', String(sel === mode))
    board.classList.toggle('reading', isPage)
    page.hidden = !isPage
    v.hidden = isPage
    spot.hidden = isPage
    get('.read-turn').hidden = !isPage
  }
  const source = (k = 0) => directory + '#' + k
  const showList = (show) => {
    list.hidden = !show
    rack.setAttribute('aria-expanded', String(show))
    if (show) {
      v.pause()
      list.querySelector('[aria-current=true]')?.scrollIntoView({ block: 'nearest' })
      if (list.getBoundingClientRect().top > window.innerHeight - 112) list.scrollIntoView({ block: 'start' })
    }
  }
  const info = (time) => {
    const index = Math.max(
      0,
      film.parts.findLastIndex(([t]) => t <= time + 0.002)
    )
    if (index !== entry) {
      entry = index
      const [t, name, address, words, n] = film.parts[index]
      get('#counter').textContent = z(index + 1) + ' / ' + z(film.parts.length)
      get('#episode').textContent = name
      action.href = source(address)
      action.innerHTML = words + ' ' + icon('ne')
      action.setAttribute('aria-label', words + '，参照第 ' + n + ' 页，在新标签打开读本')
    }
    const s = Math.max(
      0,
      film.subs.findLastIndex(([t]) => t <= time + 0.02)
    )
    if (s !== step) {
      if (step >= 0) list.children[step]?.removeAttribute('aria-current')
      list.children[s].setAttribute('aria-current', 'true')
      step = s
    }
  }
  const slice = (t) =>
    Math.max(
      0,
      film.subs.findLastIndex(([when]) => when <= t + 0.009)
    )
  function showPage(i) {
    current = Math.max(0, Math.min(i, film.subs.length - 1))
    const [start, end, s] = film.subs[current]
    info((start + end) / 2)
    get('#stillPhoto').src = slides[id][current]
    caption.textContent = s
    get('#where').textContent = z(current + 1) + ' / ' + z(film.subs.length)
    back.disabled = !current
    next.setAttribute('aria-label', current === film.subs.length - 1 ? '看完了' : '下一幕')
    next.innerHTML = current === film.subs.length - 1 ? '完' : icon('next')
    last = start
  }
  const caught = (p, q) =>
    cuts.findIndex(({ when }, i) => !seen.has(i) && when >= p - 0.015 && when < q + 0.015)
  function forward() {
    if (showing >= 0 || !isPage) return
    if (!tray.hidden) {
      repeat()
      return
    }
    if (current >= film.subs.length - 1) {
      finish()
      return
    }
    const due = caught(film.subs[current][0], film.subs[current + 1][0])
    if (due >= 0) {
      pauseAt(due)
      return
    }
    showPage(current + 1)
  }
  const stop = () => {
    if (raf) cancelAnimationFrame(raf)
    raf = 0
  }
  function pump() {
    if (!active() || v.seeking || isPage || showing >= 0 || !tray.hidden) return
    const q = v.currentTime,
      p = last
    info(q)
    last = q
    if (!interactive || v.paused || q - p > 1.6) return
    const due = caught(p, q)
    if (due !== -1) pauseAt(due)
  }
  const onFrame = () => {
    raf = 0
    if (v.paused || !active() || isPage || showing >= 0 || v.ended) return
    pump()
    if (!v.paused) raf = requestAnimationFrame(onFrame)
  }
  function unroll() {
    if (!active() || isPage || showing >= 0) return
    const token = session
    hint.textContent = ''
    const request = v.play()
    request?.catch((e) => {
      if (token !== session || !active() || isPage || showing >= 0 || e.name === 'AbortError') return
      if (v.error || e.name === 'NotSupportedError')
        turnToPaper('当前播放器没有打开同层影片。已改为逐幕读，仍能动手试。')
      else hint.textContent = '点画面上的播放键继续，也可以选择逐幕读。'
    })
  }
  function useFilm(play = true) {
    const chosen = isPage
    const start = chosen ? film.subs[current][0] : Math.max(0, v.currentTime || 0)
    isPage = false
    selectMode()
    info(start)
    last = start
    const file = v.dataset['reel' + id] || film.title + '.mp4'
    if (v.getAttribute('src') !== file) {
      v.setAttribute('src', file)
      v.load()
    }
    if (chosen || Math.abs(v.currentTime - start) > 0.03)
      try {
        v.currentTime = start
      } catch {}
    if (play) unroll()
  }
  function turnToPaper(message = '') {
    if (!active()) return
    const stay = isPage ? current : slice(last)
    isPage = true
    interactive = true
    stop()
    v.pause()
    if (showing >= 0) closeSheet()
    tray.hidden = true
    hint.textContent = message
    selectMode()
    showPage(stay)
  }
  const mark = () => {
    for (const [j, b] of many('.breaks button').entries()) {
      b.classList.toggle('answered', seen.has(j))
      b.setAttribute('aria-pressed', String(j === showing))
    }
  }
  function answer() {
    const before = document.activeElement,
      key = before?.dataset
    const { body, url, title } = cuts[showing].run(state)
    const target = get('#reply')
    target.innerHTML = body
    const a = get('#follow')
    a.hidden = !url
    if (url) {
      a.href = source(url)
      a.innerHTML = title + ' ' + icon('ne')
    }
    if (key?.attr) {
      const f = target.querySelector('[data-attr="' + key.attr + '"][data-vote="' + key.vote + '"]')
      f?.focus({ preventScroll: true })
    }
    if (key?.tuning) get('#gate-' + key.tuning)?.focus({ preventScroll: true })
  }
  // A pause often lands inside a dissolve. Use the cue's printed frame while
  // the question is open, also when a direct chapter jump is still seeking.
  function freeze(when) {
    const n = slice(when)
    const image = slides[id][n]
    cue.hidden = true
    if (!image) return
    cue.onload = () => {
      if (active() && !isPage && showing >= 0 && cue.getAttribute('src') === image) cue.hidden = false
    }
    cue.alt = film.subs[n][2]
    cue.src = image
    if (cue.complete && cue.naturalWidth) cue.hidden = false
  }
  function pauseAt(i) {
    if (!active()) return
    const item = cuts[i]
    v.pause()
    stop()
    if (document.fullscreenElement === v) document.exitFullscreen?.()?.catch(() => {})
    if (v.webkitDisplayingFullscreen) v.webkitExitFullscreen?.()

    showing = i
    tray.hidden = true
    hint.textContent = ''
    if (isPage) showPage(slice(item.when))
    else {
      freeze(item.when)
      if (Math.abs(v.currentTime - item.when) > 0.035)
        try {
          v.currentTime = item.when
        } catch {}
      last = item.when
      info(last)
    }
    seen.add(i)
    mark()
    showList(false)
    board.classList.add('with-gate')
    gate.hidden = false
    v.inert = true
    v.controls = false
    get('.reel-space').classList.add('held')
    gate.innerHTML = `<div class="score"><div class="hour"><i>${z(i + 1)} / 04</i> <span></span> ${item.name}　${clock(item.when)}</div>
    <h3 tabindex="-1" id="stop-name">${item.heading}</h3><p>${item.brief}</p>
    <div id="reply"></div>
    <footer><button id="roll">${isPage ? '下一幕' : '继续看'} ${icon('next')}</button>
    <a hidden id="follow" target="_blank" rel="noopener"></a></footer></div>`
    answer()
    board.scrollTop = 0
    gate.scrollTop = 0
    get('#stop-name').focus({ preventScroll: true })
    if (tall()) gate.scrollIntoView({ block: 'start', behavior: 'instant' })
  }
  function closeSheet() {
    cue.onload = null
    cue.hidden = true
    cue.removeAttribute('src')
    cue.alt = ''
    gate.hidden = true
    showing = -1
    v.inert = false
    v.controls = true
    board.classList.remove('with-gate')
    get('.reel-space').classList.remove('held')
    gate.replaceChildren()
    mark()
  }
  function keepGoing() {
    if (showing < 0) return
    const at = cuts[showing].when
    closeSheet()
    board.scrollTop = 0
    dialog.scrollTop = 0
    if (isPage) {
      showPage(slice(at) + 1)
      next.focus({ preventScroll: true })
    } else {
      v.focus({ preventScroll: true })
      last = at
      unroll()
    }
  }
  function finish() {
    v.pause()
    stop()
    if (showing >= 0) closeSheet()
    const [addr, title] = carry(id, state)
    tray.innerHTML = `<div class="lastword"><i>${film.english}</i><h3>${id ? '换一件事，再算一次。' : '轮到你来查了。'}</h3>
      <a href="${source(addr)}" target="_blank" rel="noopener">${title} ${icon('ne')}</a>
      <div><button class="tear" data-show-pass>看票根</button><button data-repeat>再看一遍</button><button data-another>换看《${films[1 - id].title}》</button></div></div>`
    tray.hidden = false
    get('.lastword a').focus({ preventScroll: true })
  }
  function repeat() {
    ticket = makeTicket(id)
    state = blank(id)
    tray.hidden = true
    seen.clear()
    mark()
    if (isPage) {
      showPage(0)
      next.focus({ preventScroll: true })
    } else {
      v.currentTime = 0
      last = 0
      unroll()
    }
  }
  function open(index, pages = false, origin = null) {
    session++
    if (!active()) {
      focusBack = origin || document.activeElement
      dialog.showModal()
    }
    v.pause()
    id = index
    film = films[id]
    cuts = pauses[id]
    state = blank(id)
    ticket = makeTicket(id)
    seen = new Set()
    isPage = pages
    interactive = true
    entry = -1
    step = -1
    last = 0
    current = 0
    tray.hidden = true
    get('#film-roman').textContent = z(id + 1)
    get('#watch-title').textContent = film.title
    v.removeAttribute('src')
    v.load()
    v.poster = slides[id][0]
    if (!pages && location.protocol !== 'file:') {
      for (const { when } of cuts) {
        const still = new Image()
        still.fetchPriority = 'low'
        still.src = slides[id][slice(when)]
      }
    }
    dialog.dataset.movie = id
    // Reusing an already loaded HTMLTrackElement can retain the last reel's cues.
    const track = document.createElement('track')
    track.kind = 'captions'
    track.srclang = 'zh'
    track.label = '简体中文 · 画面说明'
    track.src = captions(film)
    v.replaceChildren(track)
    v.setAttribute('aria-label', '《' + film.title + '》短片放映')
    hint.textContent = ''
    row.innerHTML = cuts
      .map(
        ({ when, name }, k) => `<button data-where="${k}"><i>${clock(when)}</i> <span>${name}</span></button>`
      )
      .join('')
    list.innerHTML = film.subs
      .map(([t, end, n], i) => `<button data-line="${i}"><time>${clock(t)}</time> <span>${n}</span></button>`)
      .join('')
    showList(false)
    closeSheet()
    board.scrollTop = 0
    dialog.scrollTop = 0
    selectMode()
    get('#leave').focus({ preventScroll: true })
    if (pages) showPage(0)
    else useFilm()
  }
  v.addEventListener('loadedmetadata', () => {
    if (active() && !isPage && last > 0 && v.currentTime < 0.06)
      try {
        v.currentTime = last
      } catch {}
  })
  v.addEventListener('error', () => {
    if (active() && !isPage && v.hasAttribute('src') && v.error)
      turnToPaper('同一文件夹里的影片暂时无法播放。已切到逐幕读。')
  })
  v.addEventListener('play', () => {
    if (isPage || showing >= 0 || !active()) return v.pause()
    if (!tray.hidden) {
      tray.hidden = true
      seen.clear()
      mark()
    }
    hint.textContent = ''
    showList(false)
    stop()
    raf = requestAnimationFrame(onFrame)
  })
  v.addEventListener('pause', stop)
  v.addEventListener('timeupdate', pump)
  v.addEventListener('seeked', () => {
    if (!active() || isPage || showing >= 0) return
    last = v.currentTime - 0.035
    pump()
  })
  v.addEventListener('ended', () => {
    if (!isPage && active()) finish()
  })
  // Avoid destructive replacement during a drag: update the figures in place.
  gate.addEventListener('input', (e) => {
    const el = e.target,
      key = el.dataset.tuning
    if (!key || showing < 0) return
    state[key] = +el.value
    const val = el.closest('.alter'),
      suffix = key === 'k' ? '次' : '分钟'
    const txt = el.value + ' ' + suffix
    val.querySelector('output').textContent = txt
    el.setAttribute('aria-valuetext', txt)
    const temp = document.createElement('div')
    const out = cuts[showing].run(state)
    temp.innerHTML = out.body
    for (const tag of ['.quote-lines', '.audit-response'])
      if (temp.querySelector(tag)) get('#reply ' + tag).replaceWith(temp.querySelector(tag))
    get('#follow').href = source(out.url)
  })
  gate.addEventListener('click', (e) => {
    if (e.target.closest('#roll')) {
      keepGoing()
      return
    }
    const button = e.target.closest('button[data-attr]')
    if (button) {
      const key = button.dataset.attr,
        value = +button.dataset.vote
      state[key] = value
      if (key === 'threshold') state.k = value
      if (key === 'costguess') state.cost = 10
      if (key === 'until') state.trace = 6
      imprint(ticket, showing, key, value, state)
      answer()
    }
  })
  list.addEventListener('click', (e) => {
    const button = e.target.closest('button')
    if (!button) return
    const n = +button.dataset.line
    if (showing >= 0) closeSheet()
    tray.hidden = true
    showList(false)
    board.scrollTop = 0
    if (isPage) {
      showPage(n)
      next.focus({ preventScroll: true })
    } else {
      last = v.currentTime = film.subs[n][0]
      unroll()
    }
  })
  row.addEventListener('click', (e) => {
    const a = e.target.closest('button')
    if (a) {
      pauseAt(+a.dataset.where)
    }
  })
  back.onclick = () => {
    if (!tray.hidden) {
      tray.hidden = true
      showPage(current)
      return
    }
    showPage(current - 1)
    if (back.disabled) next.focus({ preventScroll: true })
  }
  next.onclick = forward
  get('#leave').onclick = () => dialog.close()
  rack.onclick = () => showList(list.hidden)
  for (const kind of ['act', 'linear', 'asText']) {
    get('#' + kind).onclick = () => {
      if (showing >= 0) closeSheet()
      showList(false)
      if (kind === 'asText') return turnToPaper()
      const restart = !tray.hidden
      tray.hidden = true
      interactive = kind === 'act'
      if (restart) {
        seen.clear()
        ticket = makeTicket(id)
        state = blank(id)
        mark()
        current = last = 0
        try {
          v.currentTime = 0
        } catch {}
      }
      useFilm()
    }
  }
  dialog.addEventListener('keydown', (e) => {
    if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && isPage && showing < 0 && list.hidden) {
      e.preventDefault()
      if (e.key === 'ArrowRight') forward()
      else back.click()
    }
  })
  dialog.addEventListener('click', (e) => {
    const b = e.target.closest('button')
    if (b?.hasAttribute('data-show-pass') || b?.id === 'stubNow') {
      v.pause()
      if (id === 1 && ticket.a[3] < 0 && ticket.b[3] < 0) {
        ticket.k = state.k
        ticket.cost = state.cost
      }
      b.focus({ preventScroll: true })
      offer(ticket)
      return
    }
    if (b?.hasAttribute('data-repeat')) repeat()
    if (b?.hasAttribute('data-another')) open(1 - id, isPage)
    if (e.target === dialog) dialog.close()
    if (e.target.closest('a[target]')) v.pause()
  })
  dialog.addEventListener('close', () => {
    if (active()) return
    session++
    stop()
    v.pause()
    v.removeAttribute('src')
    v.load()
    tray.hidden = true
    closeSheet()
    focusBack?.focus({ preventScroll: true })
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && active()) v.pause()
  })
  return { open }
}
