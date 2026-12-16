import { $, $$, esc, ico, chapters, pad } from '../ui.js'
import { on, save, state, modal, top, notice, action, chime, persistent } from '../core.js'
import { pages } from '../pages.js'
import { proofMark } from './engrave.js'
import {
  newId,
  formatVersion,
  today,
  check,
  clean,
  events,
  aims,
  fields,
  invitations,
  infer
} from './ledger.js'
import { nav, bottom, attach, find, turn, bound } from './binding.js'
import { challenges, excerpt, mountExcerpt } from './questions.js'
let ink = null,
  seed = null
const shelf = () => (state.waiting ??= [])
export const unfinished = () => [state.ink, ...(state.waiting || [])].filter(Boolean)
function blank(a = 22, b = 98) {
  return {
    id: newId(),
    parent: '',
    from: a,
    to: b,
    name: '',
    bet: '',
    kind: 'story',
    aim: 'time',
    first: true,
    stage: 1,
    since: today(),
    proof: '',
    doubt: '',
    event: '',
    count: '',
    oldTime: '',
    newTime: '',
    oldFails: '',
    newFails: ''
  }
}
function stash() {
  if (state.ink && state.ink.id !== ink?.id) {
    if (!shelf().some((x) => x.id === state.ink.id)) shelf().unshift(state.ink)
  }
}
function remember() {
  stash()
  state.ink = ink
  save()
  $$('.savehint').forEach(
    (el) => (el.textContent = persistent ? '草稿仅保存在本机浏览器' : '仅本次有效，可另存私人副本')
  )
}
function begin(params) {
  const [, key, x, y] = params
  const reply = key === 'reply' ? find(x) : null
  const lens = key === 'workshop' ? 8 : key === 'chapter' && challenges[+x] ? +x : 0
  let a = +x,
    b = +y
  if (reply) {
    const r = infer(reply.record)
    a = r.from
    b = r.to
  } else if (lens) {
    a = challenges[lens].from
    b = challenges[lens].to
  }
  const valid = pages[a - 1] && pages[b - 1] && a !== b && Number.isInteger(a) && Number.isInteger(b)
  seed = null
  const already = unfinished().find((d) =>
    reply
      ? d.parent === reply.record.id
      : lens
        ? d.lens === lens
        : valid
          ? d.from === a && d.to === b && !d.parent && !d.lens
          : false
  )
  if (already) {
    ink = already
    if (state.ink?.id !== ink.id) {
      state.waiting = shelf().filter((t) => t.id !== ink.id)
      remember()
    }
  } else if (valid) {
    ink = blank(a, b)
    if (lens) ink.lens = lens
    if (reply) {
      const r = infer(reply.record)
      ink.parent = r.id
      ink.name = r.kind === 'lab' || r.demo ? '' : r.name
      ink.bet = r.kind === 'lab' || r.demo ? '' : r.bet
      ink.kind = r.kind === 'lab' ? 'pair' : r.kind
      ink.aim = r.aim || 'time'
    }
    if (key === 'workshop') {
      const draft = state.drafts?.[state.kit]
      seed = clean(draft?.name)
      if (seed && seed.length <= fields.name) ink.name = seed
    }
  } else ink = state.ink || blank()
}
const cap = (k, label, placeholder, rows = 1) =>
  `<label class="ink-field"><span>${label}<small data-left="${k}">${ink[k].length} / ${fields[k]}</small></span>${rows === 1 ? `<input value="${esc(ink[k])}" type="text" data-ink="${k}" id="write-${k}" maxlength="${fields[k]}" placeholder="${esc(placeholder)}" autocomplete="off">` : `<textarea id="write-${k}" data-ink="${k}" rows="${rows}" maxlength="${fields[k]}" placeholder="${esc(placeholder)}">${esc(ink[k])}</textarea>`}</label>`
const group = (values, pick, cmd, aria) =>
  `<div class="leaf-choices" role="group" aria-label="${aria}">${Object.entries(values)
    .map(
      ([id, name]) =>
        `<button type="button" data-do="${cmd}:${id}" aria-pressed="${id === pick}">${name}</button>`
    )
    .join('')}</div>`
function selection(key) {
  const n = ink[key],
    name = key === 'from' ? '起页' : '接到'
  const opts = ['开篇', ...chapters.map((a) => a[0])]
    .map(
      (title, i) =>
        `<optgroup label="${title}">${pages
          .filter((p) => p.c === i)
          .map(
            (p) =>
              `<option value="${p.id}" ${p.id === n ? 'selected' : ''}>${pad(p.id)}　${esc(p.title)}</option>`
          )
          .join('')}</optgroup>`
    )
    .join('')
  return `<div class="stitch-select"><button class="ink-number" data-do="page:${n}" aria-label="P. ${pad(n)} 查看原页">P. ${pad(n)} ${ico('ArrowUpRight', 14)}</button>
 <label><span>${esc(pages[n - 1].title)}</span>${ink.stage === 1 ? `${ico('ChevronDown', 15)}<select data-ink="${key}" aria-label="${name}">${opts}</select>` : ''}</label></div>`
}
function pairBox() {
  const ch = challenges[ink.lens]
  const matched = ch && ch.from === ink.from && ch.to === ink.to
  const q = matched ? ch : invitations.find((i) => i.from === ink.from && i.to === ink.to)
  return `<div class="hint-join"><span>${q?.label || '把两页读到一起'}</span>${ink.stage === 1 ? `<button data-do="wNextPair">${ico('Shuffle', 15)} 换个问题</button>` : ''}</div>
 ${selection('from') + selection('to')}
 <p class="pair-prompt">${matched ? `<span class="turn-page">编者追问</span>` : ''}${q?.question || '这两页放到同一件工作里，需要什么条件才能连得起来？'}</p>`
}
function worktop() {
  let prev = find(ink.parent)
  return `<div class="write-preface"><div class="quiet-index">读者续页　　${ink.stage === 1 ? '01　/　落笔' : '02　/　回看'}</div>
 <h1 tabindex="-1">${ink.stage === 1 ? (ink.parent ? '再试一遍。' : '写给下一次。') : '后来呢？'}</h1>
 ${ink.parent ? `<p class="reply-context">回应 ${prev ? `<a href="${bound(ink.parent)}">《${esc(infer(prev.record).name)}》${ico('ArrowUpRight', 14)}</a>` : '一页旧记录'}，保留前一页的原话。</p>` : ''}
 ${seed !== null ? `<p class="reply-context">从第八章开始。${seed && seed.length <= fields.name ? '只带入你写的试点名称。' : '参考原有试点草案，自己提炼一句判断。'}试跑单数和大修数保留原口径。</p>` : ''}
 <canvas class="ink-engraving" width="1232" height="476" aria-hidden="true"></canvas>
 <div class="ink-references">${pairBox()}</div>
 </div>`
}
function plan() {
  return `<div class="ink-head"><h2>先写下一个判断</h2><button data-do="inkDiscard" title="放弃本页">放弃草稿</button></div>
 <p class="ink-intro">写清谁在什么条件下做了什么，下次会看到什么变化。用代号，略去客户姓名和内部资料。</p>
 ${cap('name', '这一页的题目', '例如　当我不在场')}
 ${cap('bet', '我以为……', '例如　只凭上次的记录，另一位同事也能独立交付。', 2)}
 ${excerpt(ink.lens, state.notes[ink.lens])}
 <div class="type-of-proof"><span>准备用什么核对？</span>${group({ story: '一件具体的事', pair: '同批任务跑两遍' }, ink.kind, 'inkKind', '观察方式')}</div>
 <div id="choose-aim">${aimView()}</div>
 <div class="ink-error" role="alert"></div>
 <div class="paper-actions">${action('封好判断', 'inkSeal:pre')}<button class="side-ink" data-do="inkSeal:post">我已经知道结果 ${ico('ArrowRight', 15)}</button></div>
 <p class="ink-mini">封好后，题目、判断和关联页会保留原样。已经知道结果的记录将标作「事后回看」。</p>`
}
function aimView() {
  return ink.kind === 'story'
    ? `<p class="ink-mini">用一次可描述、能核实的观察回应这句话。可以如实写下「还不知道」。</p>`
    : `<label class="ink-goal"><span>两种做法用同一批任务。先确定怎样算改善。</span><select aria-label="对照目标" data-ink="aim">${Object.entries(
        aims
      )
        .map(([v, l]) => `<option value="${v}" ${ink.aim === v ? 'selected' : ''}>${l}</option>`)
        .join('')}</select></label>`
}
const number = (k, title, dec = false) =>
  `<input type="text" autocomplete="off" inputmode="${dec ? 'decimal' : 'numeric'}" data-ink="${k}" aria-label="${title}" id="write-${k}" value="${esc(ink[k])}" maxlength="${dec ? 8 : 5}" placeholder="—">`
function table() {
  return `<div class="time-slip">
  <label class="batch">同一批任务 ${number('count', '同一批任务单数')} 单</label>
  <table><thead><tr><th>核对指标</th><th>原做法</th><th>新做法</th></tr></thead>
  <tbody><tr><th>总工时 <small>分钟</small></th><td>${number('oldTime', '原做法的总工时，分钟', true)}</td><td>${number('newTime', '新做法的总工时，分钟', true)}</td></tr>
  <tr><th>被退回 <small>单</small></th><td>${number('oldFails', '原做法被退回的单数')}</td><td>${number('newFails', '新做法被退回的单数')}</td></tr></tbody></table>
  <p class="ink-mini">把准备、复核和返工一并计入。每单最多计一次退回。没有发生填 0，尚未核实先留空。</p>
 </div>`
}
function proof() {
  const pair = ink.kind === 'pair'
  return `<div class="ink-head"><h2>${esc(ink.name)}</h2><button data-do="inkDiscard">放弃草稿</button></div>
 <blockquote class="folded-bet">${esc(ink.bet)}<small>${ink.first ? '事前写下' : '事后回看'}　·　${ink.since}${pair ? '　·　' + aims[ink.aim] : ''}</small></blockquote>
 ${pair ? table() : `<div class="type-of-proof"><span>事情如你所料吗？</span>${group(events, ink.event, 'inkEvent', '是否如预期发生')}</div>`}
 ${cap('proof', '实际看到了什么？', pair ? '任务、时间、核对方法，以及还有什么条件同时变了。' : '把可复查的事实写下来，例如哪一次交接、谁做了什么、出现了什么结果。', 2)}
 ${cap('doubt', '下次还要追问什么？（选填）', '什么变化，会让今天的经验失效？')}
 <div class="ink-error" role="alert"></div>
 <div class="paper-actions">${action('把这一页夹进书里', 'inkCommit')}<button class="side-ink" data-do="inkLater">等结果再回来</button></div>
 <p class="ink-mini">写完后可以继续验证，前一轮会独立保留。你可以随时从阅读路径中取下这一页。</p>`
}
export function writeView(params) {
  begin(params)
  return `<div class="leaf-frame paper-room">${nav(1)}
 <main class="writing-desk" id="main"><section class="why-left">${worktop()}</section>
 <section class="write-paper">
 <div id="quill">${ink.stage === 1 ? plan() : proof()}</div>
 <div class="sheet-saved"><span class="savehint"></span><button data-do="carry">另存私人副本 ${ico('Download', 14)}</button></div></section>
 </main>${bottom()}</div>`
}
function printMark() {
  const canvas = $('.ink-engraving')
  if (!canvas) return
  const c = canvas.getContext('2d')
  c.clearRect(0, 0, canvas.width, canvas.height)
  proofMark(c, 0, 0, canvas.width, canvas.height, ink.from, ink.to, 'wait', ink.kind === 'pair' ? 2 : 0)
}
function refresh() {
  $('.ink-references').innerHTML = pairBox()
  printMark()
}
export function mountWriter() {
  printMark()
  const desk = $('.writing-desk')
  const change = (e) => {
    const k = e.target.dataset.ink
    if (!k) return
    if (ink.stage !== 1 && ['from', 'to', 'name', 'bet', 'aim'].includes(k)) return
    let v = e.target.value
    if (k === 'from' || k === 'to') {
      const other = k === 'from' ? 'to' : 'from'
      if (Number(v) === ink[other]) ink[other] = ink[k]
      ink[k] = +v
      refresh()
      $('.ink-references select[data-ink="' + k + '"]')?.focus({ preventScroll: true })
    } else {
      ink[k] = v
      const out = $('[data-left="' + k + '"]')
      if (out) out.textContent = v.length + ' / ' + fields[k]
    }
    $('.ink-error').textContent = ''
    remember()
  }
  desk.addEventListener('input', change)
  mountExcerpt()
  desk.addEventListener('change', (e) => {
    if (e.target.tagName === 'SELECT' && String(ink[e.target.dataset.ink]) !== e.target.value) change(e)
  })
  return () => {
    ink = null
    seed = null
  }
}
on('wNextPair', () => {
  const n = (invitations.findIndex((x) => x.from === ink.from && x.to === ink.to) + 1) % invitations.length
  ink.from = invitations[n].from
  ink.to = invitations[n].to
  refresh()
  remember()
  chime(n)
  $('[data-do="wNextPair"]').focus({ preventScroll: true })
})
function choose(cmd, k, v) {
  ink[k] = v
  $$('[data-do^="' + cmd + ':"]').forEach((el) =>
    el.setAttribute('aria-pressed', String(el.dataset.do === cmd + ':' + v))
  )
  $('.ink-error').textContent = ''
  remember()
}
on('inkKind', (v) => {
  choose('inkKind', 'kind', v)
  $('#choose-aim').innerHTML = aimView()
  printMark()
})
on('inkEvent', (v) => choose('inkEvent', 'event', v))
const invalid = (message, k) => {
  const el = $('.ink-error')
  el.textContent = message
  ;(k ? $('#write-' + k) : el)?.focus({ preventScroll: true })
  el.scrollIntoView({ block: 'nearest' })
}
on('inkSeal', (when) => {
  if (!clean(ink.name)) return invalid('请给这一页起个题目。', 'name')
  if (!clean(ink.bet)) return invalid('请写下一个可以核对的判断。', 'bet')
  ink.name = clean(ink.name)
  ink.bet = clean(ink.bet)
  const trial = {
    v: formatVersion,
    id: ink.id,
    parent: ink.parent,
    kind: 'story',
    name: ink.name,
    bet: ink.bet,
    since: today(),
    when: today(),
    first: when === 'pre',
    from: ink.from,
    to: ink.to,
    proof: '检查',
    doubt: '',
    event: 'unknown'
  }
  const err = check(trial)
  if (err) return invalid(err)
  ink.since = trial.since
  ink.first = trial.first
  ink.stage = 2
  remember()
  chime(4)
  $('.why-left').innerHTML = worktop()
  printMark()
  $('#quill').innerHTML = proof()
  $('.writing-desk h1').focus({ preventScroll: true })
  scrollTo({ top: 0, behavior: 'instant' })
  notice(ink.first ? '判断已封好。可以现在记录，也可以以后回来。' : '此页会标明事后回看。')
})
on('inkLater', () => {
  remember()
  turn('#leaf/archive')
})
function value(k, decimal = false) {
  const t = clean(ink[k])
    .replace(/[０-９]/g, (z) => String(z.charCodeAt(0) - 65296))
    .replace('．', '.')
  if ((decimal ? /^\d{1,6}(?:\.\d)?$/ : /^\d{1,5}$/).test(t)) return Number(t)
  return null
}
on('inkCommit', () => {
  if (!ink || ink.stage !== 2) return
  const e = {
    v: formatVersion,
    id: ink.id,
    parent: ink.parent,
    kind: ink.kind,
    name: ink.name,
    bet: ink.bet,
    since: ink.since,
    when: today(),
    first: ink.first,
    from: ink.from,
    to: ink.to,
    proof: clean(ink.proof),
    doubt: clean(ink.doubt)
  }
  if (e.kind === 'pair') {
    Object.assign(e, {
      aim: ink.aim,
      count: value('count'),
      oldTime: value('oldTime', true),
      newTime: value('newTime', true),
      oldFails: value('oldFails'),
      newFails: value('newFails')
    })
  } else e.event = ink.event
  const error = check(e)
  if (error) return invalid(error, !e.proof ? 'proof' : null)
  attach(e)
})
on('inkDiscard', () =>
  modal(
    'leaf-help',
    top('放弃这一稿？', '未完成的续页') +
      `<div class="fold-text"><p>只删除当前草稿。已夹进书里的记录和其他草稿都会保留。</p><div class="paper-actions">${action('继续写', 'close')}<button class="side-ink" data-do="inkAbandon">删除当前草稿</button></div></div>`
  )
)
on('inkAbandon', () => {
  if (state.ink?.id === ink.id) state.ink = null
  state.waiting = shelf().filter((t) => t.id !== ink.id)
  save()
  turn('#leaf/archive')
})
on('inkResume', (id) => {
  const found = unfinished().find((x) => x.id === id)
  if (!found) return
  ink = found
  state.waiting = shelf().filter((x) => x.id !== id)
  remember()
  turn('#leaf/write')
})
on('inkFresh', () => {
  ink = blank()
  remember()
  turn('#leaf/write')
})
