import { read as readOrder } from '../rack/math.js'
import { $, esc, ico, pad, reduce } from '../ui.js'
import { on, state, chime, save, notice, modal, top, action, overlay, persistent, shut } from '../core.js'
import { pages } from '../pages.js'
import { nav, bottom, plateLink, find, entries, active, attach, bound, turn } from './binding.js'
import { nextReading, contrast, infer, events, origin, simulated, canonical, same } from './ledger.js'
import { printCard, textBlocks } from './letter.js'
import { limit, unwrap, letterFile } from './post.js'
import { unfinished } from './write.js'
import { proofMark } from './engrave.js'

let incoming,
  arriving = null,
  readerJob = 0,
  linkURL = ''
const show = (s) => esc(s)
const badge = (slot) =>
  `<span class="leaf-origin">${origin(slot)}　·　${slot.record.when.replaceAll('-', ' . ')}</span>`
const range = (r) => 'P. ' + pad(r.from) + ' ↔ P. ' + pad(r.to)
function title(r) {
  if (r.demo === 'rack') return '第五间，<br>' + esc(r.outcome)
  if (r.demo === 'call') return '清晨五点，<br>' + (r.event === 'saw' ? '四间房不同。' : '两边听来一样。')
  if (r.demo === 'shift') return '换班之后，<br>' + esc(r.outcome)
  if (r.kind === 'lab') {
    if (r.time === 0) return '工时持平，少退了一单。'
    return `少退了 <em>1</em> 单，<br>${r.time > 0 ? '多花' : '省下'} <em>${Math.abs(r.time)}</em> 分钟。`
  }
  return show(r.name)
}
export function fullWords(e) {
  const r = infer(e),
    { seq, mark } = textBlocks(e)
  return `<div class="leaf-words"><h2>${esc(r.name)}</h2>
 <p class="src-line">${esc(simulated(e) ? '教学演算　·　模拟数据' : r.first ? '事前写下　·　' + r.since : '事后回看　·　' + r.since)}　／　${e.when}</p>
 <div class="duet">${plateLink(r.from)}${plateLink(r.to)}</div>
 <dl>${seq.map(([label, s]) => `<dt>${esc(label)}</dt><dd>${esc(s)}</dd>`).join('')}
 ${e.kind === 'rack' ? e.tests.map((s, i) => `<dt>第 ${i + 1} 轮取消顺序</dt><dd>${readOrder(s)}</dd>`).join('') : ''}
 <dt>${esc(mark)}</dt>
 <dd>${r.kind !== 'story' ? `工时 ${r.oldTime} → ${r.newTime} 分钟，退回 ${r.oldFails} → ${r.newFails} 单。` : events[r.event] + '。'}${r.judgment}。</dd>
 ${r.doubt ? `<dt>尚待追问</dt><dd>${esc(r.doubt)}</dd>` : ''}</dl>
 <p class="id-row">№ ${r.id}${r.parent ? '　　↳ ' + r.parent : ''}</p></div>`
}
function readpath(slot) {
  const { record: e, on } = slot
  const { without, withLeaf } = contrast(entries(), e)
  const others = same(entries(), e).filter((x) => x.record.id !== e.id)
  const context = !on ? without : withLeaf
  const alternate = !on ? withLeaf : without
  const copy = on ? '取下此页' : '夹回此页'
  const hint = (s) => s.map((p) => pad(p)).join(' → ')
  let after = `${on ? '取下后' : '夹回后'}　${hint(alternate)}`
  if (without.length === 2)
    after = others.length
      ? '同一对原页还有 ' + others.length + ' 张续页。'
      : '原书已有直连，续页补充了一种读法。'
  else if (!on) after = '夹回后，两端会多出一条直接的读者连线。'
  const portrait = (page) =>
    `<button data-do="page:${page}" title="${esc(pages[page - 1].title)}" aria-label="P.${page} ${esc(pages[page - 1].title)}">${pad(page)}</button>`
  return `<section class="route-panel">
  <div class="route-meta"><span>${on ? '这张续页已接入书中' : '已从书中取下，仍留在夹里'}</span><button data-do="unstitch:${e.id}" aria-pressed="${on}">${ico(on ? 'Minus' : 'Plus', 16)}${copy}</button></div>
  <div class="pinned-path ${on ? '' : 'is-loose'}">
  ${context.map((p, i) => `${i ? (on ? `<button class="link-bead" data-do="leafPaper:${e.id}">${simulated(e) ? '演算续页' : slot.received ? '收到的续页' : '我的续页'}</button>` : '<i></i>') : ''}${portrait(p)}`).join('')}
  </div>
  <div class="route-meta tiny"><span>${after}</span><button data-do="leafCompare:${e.id}">打开两页之间 ${ico('ArrowUpRight', 15)}</button></div>
 </section>`
}
const both = (a, b) => `#leaf/duet/${a.id}/${b.id}`
function response(slot) {
  const e = slot.record,
    r = infer(e),
    tip = nextReading(e, entries())
  const pair = r.kind !== 'story'
  const neighbor =
    (tip.contrary && find(tip.contrary)) ||
    same(entries(), e).find((x) => x.record.id !== e.id) ||
    find(e.parent)
  return `<div class="reader-reply">
 <div class="reply-top">${badge(slot)}<span>${r.judgment}</span></div>
 <h1 tabindex="-1">${title(r)}</h1>
 <p class="reply-outcome">${e.kind === 'lab' ? `前一组只人审，后一组${r.policy === 3 ? '人审后立即记用例' : '对陌生字段等到第二次出现才写'}。库位码出现 ${r.k} 次，写了 ${r.learned} 条用例，复用 ${r.reused} 次。` : `${esc(r.bet)}<br><b>${pair ? esc(r.reason) : esc(events[r.event])}</b>。${esc(r.proof)}`}</p>
 ${e.kind === 'lab' ? `<p class="record-small">仅指本次模拟的 24 单，未来的复用和客户损失未计。</p>` : ''}
 ${e.kind === 'shift' ? `<a class="side-ink replay-shift" href="#leaf/shift/${e.mask}">按这页重放两班 ${ico('ArrowUpRight', 15)}</a>` : ''}
 ${e.kind === 'rack' ? `<a class="side-ink replay-shift" href="#leaf/fifth/${e.id}">重放交班试验单 ${ico('ArrowUpRight', 15)}</a>` : ''}
 ${e.kind === 'call' ? `<a class="side-ink replay-shift" href="#leaf/call/test/${e.mask}">把这天早上再过一遍 ${ico('ArrowUpRight', 15)}</a>　<a class="side-ink date-call" href="#leaf/time">尾声　迟到的回单 ${ico('ArrowRight', 15)}</a>` : ''}
 ${readpath(slot)}
 <div class="answer-index">
 ${
   slot.on
     ? `<p class="answer-top">下一页，读什么？ ${neighbor ? `<a href="${both(e, neighbor.record)}" class="duet-open">把两页叠起来读 ${ico('ArrowUpRight', 15)}</a>` : ''}</p>
 ${plateLink(tip.id)}
 <p>${tip.contrary ? tip.why : ''}${tip.text}</p>`
     : `<p>此页暂停影响「两页之间」、原稿页边和封面上的连线。夹回后可以继续沿这条线读。</p>`
 }
 </div>
 <div class="paper-actions">${action('带走这一页', 'leafPack:' + e.id, 'Download')}<button class="side-ink" data-do="leafAgain:${e.id}">${simulated(e) ? '拿自己的事试' : '再试一轮'} ${ico('ArrowRight', 16)}</button></div>
 </div>`
}
function face(e, button = 'leafPaper:' + e.id) {
  return `<figure class="present"><button class="letter-piece" data-do="${button}" aria-label="放大续页，阅读全部文字"><canvas class="paper-preview" width="1600" height="2240" aria-hidden="true"></canvas>${ico('Expand', 17)}</button>
 <figcaption>点纸面放大 <i></i> 线纹按两张原页和本次结果绘制</figcaption></figure>`
}
export function folioView(slot) {
  const e = slot.record
  const connected = entries().filter((l) => l.record.id === e.parent || e.id === l.record.parent)
  const others = same(entries(), e).filter((x) => x.record.id !== e.id && !connected.includes(x))
  return `<div class="leaf-frame paper-room has-letter">${nav(-1)}
 <main class="single-folio" id="main">
 <div class="show-print">${face(e)}${response(slot)}</div>
 <div class="letter-detail">
 <details><summary>核对这页的文字和判读方法 ${ico('ChevronDown', 17)}</summary>${fullWords(e)}
 <p class="record-small">${e.kind === 'rack' ? '试验单交给 272 台总机副本，按每轮误响房号分组。每台都能分清才符合预期。所有数字都来自题设。' : e.kind === 'call' ? '两套总机共用一份叫醒单。至少一间房的响铃结果不同，就能按本题条件区分两个版本。两边相同，只能说明这次测试分不出来。' : e.kind === 'shift' ? '十二张都由旧表自动写对才算符合预期。转人工保留了把关机会，也意味着未能全自动交付。程序依据交接栏重新运行两次演算。' : e.kind === 'story' ? '是否符合预期由落笔人自己报告。事实描述、反例与无法判断都会保留。' : '首要指标须严格改善，另一项不变差。一个改善、另一个变差时列为「有代价」。首要指标持平且另一项未变差，记为「尚难判断」。'} 这是对本次记录的说明，不能单凭一页判断因果。续页在两张原页间添加一条可撤回的阅读连接，连线本身不证明主张。下一处建议阅读按判读、关联章节和其他续页选择。</p></details>
 <button class="erase-letter" data-do="leafErase:${e.id}">删除这一页</button>
 </div>
 ${
   connected.length || others.length
     ? `<div class="letters-related"><h2>同这张续页一起读</h2>
 ${connected.map((x) => row(x, x.record.id === e.parent ? '上一轮' : '回应本页')).join('')}
 ${others.map((x) => row(x, '同一对原页')).join('')}</div>`
     : ''
 }
 </main>${bottom()}</div>`
}
export function mountFolio(slot) {
  const cv = $('.paper-preview')
  printCard(cv, slot.record).catch(() => {
    if (cv.isConnected) {
      cv.closest('.present').hidden = true
      $('.letter-detail details').open = true
    }
  })
  const el = $('.pinned-path')
  if (el && !reduce())
    el.animate(
      [
        { opacity: 0, transform: 'scaleX(.87)' },
        { opacity: 1, transform: 'none' }
      ],
      { duration: 500, easing: 'cubic-bezier(.19,.85,.2,1)' }
    )
  return () => {}
}
function row(slot, label = '') {
  const e = slot.record,
    r = infer(e)
  return `<div class="letter-list-row ${slot.on ? '' : 'is-away'}">
 <a href="${bound(e.id)}"><span>${label || origin(slot)}<em>${e.when}</em></span>
 <b>${esc(r.name)}</b><span class="list-number">${range(r)}</span><span class="list-type">${slot.on ? r.judgment : '已取下'}</span>${ico('ArrowUpRight', 19)}</a>
 </div>`
}
export function archiveView() {
  const all = entries()
  const drafts = unfinished()
  return `<div class="leaf-frame paper-room">${nav(3)}
 <main class="letter-case" id="main">
 <div class="case-top"><div><div class="quiet-index">第 124 页　/　读者自存</div>
 <h1 tabindex="-1">续页夹<em>${all.length}</em></h1>
 <p>书里接着 ${active().length} 张续页。待写的草稿有 ${drafts.length} 份。<br>每一轮都保留原来的判断，取下后仍能找回。</p>
 <div class="paper-actions">${action('另写一页', 'inkFresh', 'PenLine')}<a href="#leaf/receive" class="side-ink">收一页 ${ico('ArrowRight', 16)}</a></div></div>
 <canvas class="case-ink" width="1200" height="490" aria-hidden="true"></canvas></div>
 ${
   drafts.length
     ? `<section class="case-body"><h2>等下一次</h2>
 ${drafts.map((d) => `<button class="unfinished" data-do="inkResume:${d.id}"><span>${d.stage === 1 ? '在写判断' : d.first ? '已封好，等结果' : '在记一次回看'}</span><b>${esc(d.name || '未题名')}</b><span>接着写 ${ico('ArrowRight', 17)}</span></button>`).join('')}</section>`
     : ''
 }
 <section class="case-body"><h2>放进来的一页页</h2>
 ${all.length ? all.map((x) => row(x)).join('') : `<div class="case-empty"><p>记录一次小试验，或先看同一批订单的两本账。</p><a href="#leaf/trial" class="side-ink">进入演算 ${ico('ArrowUpRight', 17)}</a></div>`}
 </section><div class="keep-notice"><span class="savehint"></span><span>私人副本包含手记、草稿和全部续页，未加密。</span><button data-do="carry" class="side-ink">保存私人副本 ${ico('Download', 16)}</button></div>
 </main>${bottom()}</div>`
}
export function mountArchive() {
  const cv = $('.case-ink'),
    ctx = cv.getContext('2d')
  const items = entries()
  const a = items.length ? infer(items[0].record) : { from: 12, to: 120, tone: 'wait' }
  proofMark(ctx, 0, 0, cv.width, cv.height, a.from, a.to, a.tone, 2)
  return () => {}
}
function removeURL() {
  if (linkURL) {
    URL.revokeObjectURL(linkURL)
    linkURL = ''
  }
}
export function showFace(e, sample = false) {
  modal(
    'read-letter',
    `<header><h2>${sample ? '样信' : '读这一页'}</h2>${sample ? `<button id="take-sample">带走样信 ${ico('Download', 15)}</button>` : ''}<button data-do="plainInk">读纯文字 ${ico('BookOpenText', 15)}</button>${shut()}</header>
 <div class="glass"><canvas width="1600" height="2240" aria-label="一页印本，文字版可在上方切换"></canvas></div>
 <section class="plain-letter" hidden>${fullWords(e)}</section>`
  )
  if (sample) $('#take-sample').onclick = () => exportPage(e)
  const c = $('.glass canvas')
  c.onclick = () => c.classList.toggle('magnify')
  printCard(c, e).catch(() => {
    if (c.isConnected) {
      $('.glass').hidden = true
      $('.plain-letter').hidden = false
    }
  })
}
on('plainInk', (el) => {
  const txt = $('.plain-letter')
  txt.hidden = !txt.hidden
  $('.glass').hidden = !txt.hidden
  el.innerHTML = txt.hidden ? '读纯文字 ' + ico('BookOpenText', 15) : '看印本 ' + ico('FileText', 15)
  overlay.scrollTop = 0
})
on('leafPaper', (id) => {
  const slot = find(id)
  if (slot) showFace(slot.record)
})
on('leafAgain', (id) => {
  if (find(id)) turn('#leaf/reply/' + id)
})
on('unstitch', (id) => {
  const slot = find(id)
  if (!slot) return
  slot.on = !slot.on
  save()
  const focus = document.activeElement?.dataset.do === 'unstitch:' + id
  $('.route-panel')?.classList.add('changed')
  const body = $('.reader-reply')
  body.outerHTML = response(slot)
  if (focus) $('[data-do="unstitch:' + id + '"]').focus({ preventScroll: true })
  if (!reduce())
    $('.pinned-path')?.animate(
      [
        { transform: 'scaleX(.7)', opacity: 0.2 },
        { transform: 'none', opacity: 1 }
      ],
      { duration: 470, easing: 'cubic-bezier(.18,.86,.24,1)' }
    )
  notice(
    !persistent
      ? '本次会话有效。请保存私人副本。'
      : slot.on
        ? '这一页已夹回书里。'
        : '已从阅读路径取下，仍留在续页夹。'
  )
  chime(slot.on ? 4 : 0)
})
on('leafErase', (id) => {
  if (!find(id)) return
  modal(
    'leaf-help',
    top('永久删除此页？', '续页夹') +
      `<div class="fold-text"><p>本机当前读本内的这一页会被删除，其他轮次和已经带走的文件不受影响。只想临时取下，可以回到上一页。</p><div class="paper-actions">${action('保留', 'close')}<button class="side-ink" data-do="leafRemove:${id}">永久删除此页</button></div></div>`
  )
})
on('leafRemove', (id) => {
  if (!find(id)) return
  state.leaves = entries().filter((e) => e.record.id !== id)
  save()
  turn('#leaf/archive')
})
on('leafPack', async (id) => {
  const slot = find(id)
  if (!slot) return
  await exportPage(slot.record)
})
async function exportPage(e) {
  removeURL()
  modal(
    'letter-export',
    top('带走这一页', '只含单页　·　未加密') +
      `<div class="fold-text">
 <p>你将带走一张可阅读的 PNG。图内附有下方同一页的文字、数字、页号和日期。只包含这张续页，其他手记和原稿不会跟着走。</p>
 <p>先核对内容，尤其是你写下的事实。保留 PNG 原文件，另一份读本就能用「收一页」读回。聊天软件压缩、截图或重新保存可能移除记录。</p>
 <div id="pack-down" role="status">正在印制并读回检查……</div>
 ${fullWords(e)}
 </div>`
  )
  const root = $('#pack-down')
  try {
    const c = document.createElement('canvas')
    await printCard(c, e)
    const file = await letterFile(c, e)
    if (!root.isConnected) return
    linkURL = URL.createObjectURL(file)
    const name = `缘起经济学-续页-${e.when}-${e.id.slice(0, 6)}.png`
    root.innerHTML = `<a class="primary" download="${name}" href="${linkURL}">保存 PNG 原件 ${ico('Download', 18)}</a><small>已读回核对　·　${(file.size / 1048576).toFixed(1)} MB</small>`
    const ownURL = linkURL
    const mo = new MutationObserver(() => {
      if (!root.isConnected) {
        mo.disconnect()
        if (ownURL === linkURL) {
          linkURL = ''
          setTimeout(() => URL.revokeObjectURL(ownURL), 60000)
        }
      }
    })
    mo.observe(overlay, { childList: true })
  } catch {
    root.textContent = '本次没有印好。可先保存私人副本，再用浏览器重试。'
  }
}

export function receiveView() {
  return `<div class="leaf-frame paper-room">${nav(2)}
 <main class="letter-in" id="main"><div class="mail-intro">
 <div class="quiet-index">第 124 页　/　读一封来信</div>
 <h1 tabindex="-1">收一页。</h1>
 <p>一张原图就能把一条新线接回这本书。<br>先读，再决定要不要夹进来。</p>
 <p class="mail-rule">只读本书带出的 PNG 记录。本地重排图文并复算，不上传，不执行原文件。校验可以发现文件损坏，无法证明来信身份和事实。</p>
 <label class="choose-file">${ico('Download', 18)} 选取 PNG 原件<input type="file" accept=".png,image/png" aria-label="选取一张续页原图"></label>
 <a class="duet-example" href="#leaf/duet">先读两封样信 ${ico('ArrowUpRight', 15)}</a>
 <p class="inbox-status" role="status"></p></div>
 <section class="mail-tray" aria-label="来信预览"><div class="envelope"><div class="paper-notch"></div><div><span class="envelope-icon">${ico('FileText', 31, 1.1)}</span><b>把一页拖到这里</b><small>原图 PNG　/　最大 12 MB</small></div></div></section></main>
 ${bottom()}</div>`
}
async function readEnvelope(file) {
  if (!file) return
  const job = ++readerJob
  incoming = null
  const area = $('.mail-tray'),
    status = $('.inbox-status')
  area.classList.remove('hovering')
  area.replaceChildren()
  status.textContent = '正在检查原件……'
  try {
    if (file.size > limit) throw Error('文件太大，请选择本书导出的单张原图。')
    const e = unwrap(new Uint8Array(await file.arrayBuffer()))
    if (job !== readerJob || !area.isConnected) return
    if (unfinished().some((d) => d.id === e.id)) throw Error('这个页号还在本机的草稿中，先保留原稿。')
    const old = find(e.id)
    if (old && canonical(old.record) !== canonical(e))
      throw Error('此页号与夹里一页相同，但文字或数字有差异。原记录已保留。')
    incoming = e
    const r = infer(e)
    status.textContent = old
      ? '这页已经在续页夹里。'
      : simulated(e)
        ? '这是模拟数据，已按本地规则复算。'
        : '这是一位读者提供的记录，尚未核实。'
    area.innerHTML = `<div class="mail-confirm"><div class="reply-top"><button class="side-ink" data-do="readIncoming">看重排印本 ${ico('Expand', 15)}</button><span>${r.judgment}</span></div>
  ${fullWords(e)}
  <div class="paper-actions">${old ? `<a class="primary" href="${bound(e.id)}">打开已有的这页 ${ico('ArrowRight', 17)}</a>` : action('夹进这本书', 'receiveInk')}<button class="side-ink" data-do="returnMail">不收这页</button></div>
  <p class="ink-mini">收录后两张原页间会出现一条来信连线。可随时取下。</p></div>`
    if (innerWidth < 861) area.scrollIntoView({ block: 'start' })
  } catch (err) {
    if (job !== readerJob || !status.isConnected) return
    status.textContent = err.message || '无法读出续页。请重新选择导出的原件。'
    area.innerHTML = `<div class="envelope problem"><div>${ico('FileText', 36)}<b>未收取</b><small>请确认发来的是原件</small></div></div>`
  }
}
export function mountInbox() {
  incoming = null
  const input = $('.choose-file input'),
    area = $('.mail-tray'),
    main = $('.letter-in')
  input.onchange = () => {
    const file = input.files[0]
    input.value = ''
    readEnvelope(file)
  }
  const drop = (e) => {
    e.preventDefault()
    if (e.type === 'drop') {
      area.classList.remove('hovering')
      if (e.dataTransfer.files.length !== 1) {
        $('.inbox-status').textContent = '请一次选择一张续页。'
        return
      }
      readEnvelope(e.dataTransfer.files[0])
    }
  }
  main.ondragover = (e) => {
    e.preventDefault()
    area.classList.add('hovering')
  }
  main.ondragleave = (e) => {
    if (!main.contains(e.relatedTarget)) area.classList.remove('hovering')
  }
  window.addEventListener('dragover', drop)
  window.addEventListener('drop', drop)
  if (arriving) {
    const file = arriving
    arriving = null
    readEnvelope(file)
  }
  return () => {
    readerJob++
    incoming = null
    window.removeEventListener('dragover', drop)
    window.removeEventListener('drop', drop)
  }
}
on('readIncoming', () => {
  if (incoming) showFace(incoming)
})
on('receiveInk', () => {
  if (incoming && !find(incoming.id)) attach(incoming, true)
})
on('returnMail', () => {
  incoming = null
  turn('#leaf/receive')
})

// A file drop is always a request for a preview. Only a second action can bind it.
export function mountMailbox() {
  const away = () => $('.press-cover')?.classList.remove('has-mail')
  const drag = (e) => {
    if (!e.dataTransfer || !Array.from(e.dataTransfer.types).includes('Files')) return
    e.preventDefault()
    if (overlay.open || $('.letter-in')) return
    const front = $('.press-cover')
    if (!front && !$('.has-letter') && !$('.letter-case')) return
    if (e.type !== 'drop') {
      e.dataTransfer.dropEffect = 'copy'
      front?.classList.add('has-mail')
      return
    }
    away()
    if (e.dataTransfer.files.length !== 1) {
      notice('请一次带来一张续页原图。')
      return
    }
    arriving = e.dataTransfer.files[0]
    turn('#leaf/receive')
  }
  window.addEventListener('dragover', drag)
  window.addEventListener('dragenter', drag)
  window.addEventListener('drop', drag)
  window.addEventListener('dragleave', (e) => {
    if (!e.relatedTarget) away()
  })
  window.addEventListener('dragend', away)
  window.addEventListener('blur', away)
}
