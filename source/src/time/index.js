import { $, $$, esc, ico, pad } from '../ui.js'
import { state, save, persistent, note, modal, overlay, top, close, refs } from '../core.js'
import { nav } from '../leaf/binding.js'
import { today } from '../leaf/ledger.js'
import {
  points,
  labels,
  hotel,
  bypass,
  demoDay,
  fmtDay,
  shortDay,
  dayInt,
  dayOf,
  validDay,
  trimFile,
  restore,
  started,
  issue,
  isClosed,
  ticks,
  reasons,
  reading,
  clarify,
  rewind
} from './record.js'
import { magic, pickedAt } from './sewing.js'

const sites = [
  [554, 707, 444, 517],
  [106, 733, 211, 595],
  [91, 208, 247, 329],
  [701, 605, 620, 368],
  [920, 463, 826, 328],
  [896, 63, 784, 177],
  [479, 71, 586, 248]
]
const blankSites = [
  [393, 462],
  [272, 511],
  [250, 266],
  [600, 312],
  [733, 315],
  [715, 121],
  [510, 219]
]
const leaders = sites
  .map(
    ([x, y, a, b], i) =>
      `<g data-sight="${i}"><path d="M${x} ${y} L${a} ${b}" /><circle cx="${a}" cy="${b}" r="6.4"/></g>`
  )
  .join('')
const project = (mine) => `<div class="gathering">
 <div class="dates-model">
 <canvas class="dates-flat" aria-hidden="true"></canvas>
 <canvas class="dates-webgl" aria-hidden="true"></canvas>
 <svg aria-hidden="true" viewBox="0 0 1000 800" class="dates-leads">${leaders}</svg>
 <div class="dates-tabs" role="group" aria-label="七份凭据。选择一份细看">${sites.map(([x, y], i) => `<button data-slip="${i}" style="left:${x / 10}%;top:${y / 8}%"><span><i>${pad(i + 1)}</i>${mine ? labels[i] : points[i][0]}</span></button>`).join('')}</div>
 </div>
 <div class="dates-head">
 <span>${mine ? '我的卷宗' : '清晨五点　·　尾声'}</span>
 <h1 tabindex="-1">${mine ? '两行日期' : '迟到的回单'}</h1>
 </div>
</div>`
const prestamp = (row, mine, lag) => {
  const stamp = row ? fmtDay(row.received) : '待　收'
  const ink = mine ? '个人记录' : '编者拟作'
  const word = lag ? '事后补入' : '项目收件'
  return `<svg aria-hidden="true" class="post-date${row ? ' stamped' : ''}" viewBox="0 0 252 132" fill="none" stroke="currentColor">
 <g stroke-width="1.32" opacity=".55">${[0, 8, 16, 24, 32, 40].map((n) => `<path d="M3 ${44 + n}q18 -9 39 0t40 0t40 0t40 0"/>`).join('')}</g>
 <g transform="translate(185 66) rotate(-9)">
 <circle r="62" stroke-width="2.6"/><circle r="57" stroke-width="1.1"/>
 <path d="M-52 -22H52 M-52 22H52 M-53 -19H53 M-53 19H53" stroke-width="1.3"/>
 <g text-anchor="middle" stroke="none" fill="currentColor">
 <text y="-30" font-size="15" letter-spacing="3">${word}</text>
 <text y="43" font-size="14" letter-spacing="2">${ink}</text>
 <text y="9" class="stamp-day" font-size="${row ? 29 : 23}">${stamp}</text>
 </g></g></svg>`
}
function blurb(mine, i, day, later, data, list, route) {
  const row = data.rows[i],
    lag = row && !data.received[i],
    q = points[i]
  const dates = row
    ? `<span>发生　<b>${row.day}</b></span><span>收到　<b>${row.received}</b></span>`
    : `<span>发生　<b>—</b></span><span>收到　<b>—</b></span>`
  let text = '',
    follow = ''
  if (row) {
    text = row.record
    follow = lag
      ? `这份凭据晚了 ${dayInt(row.received) - dayInt(row.day)} 天才到。那天还不能这样说。`
      : !mine && i === 5
        ? '入账日期清楚了。采用的哪份估值，回单里没写。'
        : !mine && i === 6
          ? '试着从这份支出往回查。能一直追到那通来电吗？'
          : i === 0
            ? '有了检查记录。下一轮还要查它被谁调用。'
            : data.chain[i - 1] === 'traced'
              ? row.tie
              : clarify(data.chain[i - 1], i - 1, mine)
  } else if (mine && !isClosed(list[i])) {
    text = started(list[i]) ? issue(list[i]) : `这一处还空着。可以先找一份${q[4]}，写下发生和收到凭据的日子。`
    follow = '手上没有的材料，可以一直空着。'
  } else if (!mine && i === 5) {
    text = later
      ? '把后来收齐的材料都翻过一遍，截至这天，仍查不到这笔入账。'
      : '你在总机软件商的项目组。翻到这一天，卷宗里没有这笔融资的到账回单。'
    follow = later
      ? '把日历往后拨。留意事情发生和回单到手的时间差。'
      : '暂时只能写「未见回单」。换到「事后补看」，再看同一天。'
  } else {
    text = later
      ? '把后来收齐的材料算进来，截至这天，这件事仍没有凭据。'
      : `截至这天，卷宗里还没有这份${q[4]}。`
    follow = later ? '试着把日期往后拨。' : '未见记录，暂时不能断言这件事没有发生。'
  }
  let title = mine
    ? [
        '留了什么？',
        '再次调用了吗？',
        '改了哪一步？',
        '客户的选择',
        '谁改了判断？',
        '钱到了吗？',
        '钱用到哪儿了？'
      ][i]
    : q[1]
  if (route && row) {
    const { order, at, reason } = route
    title = reason === 'end' ? (at === i ? '从这份开始。' : '追到了第一份。') : `停在第 ${at + 1} 份。`
    text =
      reason === 'end'
        ? i === 0
          ? '这是起点。可以点后面的凭据，看哪些能倒查回来。'
          : '每一步都有出处。仍要排除其他解释，才能谈因果。'
        : clarify(reason, at - 1, mine)
    follow = '倒查　' + order.map((n) => pad(n + 1) + ' ' + (mine ? labels[n] : points[n][0])).join(' → ')
    if (!mine && at === 5 && i === 6) follow += '。支出指向这笔入账，再往前就断了。'
  }

  return `<div class="slip-mask">
 <div class="receipt-over"><span>№ ${pad(i + 1)}　·　${q[4]}</span>${prestamp(row, mine, lag)}</div>
 <h2>${title}</h2>
 <p class="slip-reading">${esc(text)}</p>
 <p class="receipt-days">${dates}</p>
 <p class="late-follow">${esc(follow)}</p>
 </div>`
}
const weekly = (mine) => `<div class="date-caption">
 <div class="today-row">
 <span data-day-year></span><time data-day></time>
 </div>
 <div class="clock-tabs" role="group" aria-label="按哪一天查卷宗">
 <button data-clock="0">只看当时</button>
 <button data-clock="1">事后补看</button>
 </div>
 </div>
 <div class="date-stock"><div class="slip-body" role="status" aria-atomic="true"></div>
 <div class="slip-keys">
 <span class="bound-count"></span>
 <button data-pull aria-pressed="false">从它倒查</button>
 <button data-clock-map>六处连接 ${ico('ArrowUpRight', 16)}</button>
 </div></div>
 <div class="fast-dates">
 ${mine ? `<button data-author>填写这份凭据 ${ico('PenLine', 14)}</button><button data-do="notes">保存与手记 ${ico('ArrowUpRight', 15)}</button>` : `<button data-at="2026-04-04">第一次重放</button><button data-at="2026-05-30">回到五月底</button><button data-at="2026-06-20">翻到最后 ${ico('ArrowRight', 15)}</button>`}
 </div>`
const figure = `<section class="year-ruler" aria-label="卷宗截止日">
 <button data-roll="-1" aria-label="上一处日期">${ico('ArrowLeft', 21)}</button>
 <div class="strip-wrap">
  <div class="cutmarks" aria-hidden="true"></div>
  <input id="dates-range" type="range" step="1" aria-label="逐日拨动，查看双环">
  <div class="strip-meta"><span data-first></span><span class="strip-caption">拖动日期，点书上的纸签</span><span data-last></span></div>
 </div>
 <button data-roll="1" aria-label="下一处日期">${ico('ArrowRight', 21)}</button>
 </section>`
export function datePage(parts) {
  const mine = parts[2] === 'mine'
  const body = `<div class="leaf-frame archive-time">${nav(-1)}
    <main id="main" class="dawn">
    ${project(mine)}
    <section class="roll-file" aria-label="核对这天的凭据">${weekly(mine)}</section>
    ${figure}
    </main>
    <footer class="leaf-tail day-tail">
    <a href="${mine ? '#leaf/time' : '#leaf/call/test/5'}">${ico('ArrowLeft', 16)} ${mine ? '旅店的回单' : '回到总机'}</a>
    <button data-time-about>${mine ? '怎样记录' : '编者虚构'}　/　第 120 页 ${ico('ArrowUpRight', 15)}</button>
    <a href="${mine ? '#leaf/write/98/120' : '#leaf/time/mine'}">${mine ? '另写一张续页' : '换成我的事'} ${ico('ArrowRight', 16)}</a></footer>
    </div>`
  return { body, title: mine ? '两行日期' : '迟到的回单', start: () => mount(mine, parts) }
}

function about(mine) {
  modal(
    'about shift-hint time-scope',
    top('一件事，两行日期', '第 120 页　/　双环') +
      `<div class="shift-proof">
  <h3>哪一天可以这样说？</h3>
  <p>第一行记事情发生的日子，第二行记项目组收到原始凭据的日子。「只看当时」按收件日翻卷。「事后补看」用今天手里的材料，按发生日把过去补齐。</p>
  <p>每一叠纸代表一份凭据。红丝带留给读者。哪一步有凭据就装上哪一叠，不替前后补齐。这里的分叠与讲义页码无关。</p>
  ${
    mine
      ? `<h3>给自己的卷宗</h3><p>选一枚纸签，填写发生日、收件日和凭据摘要。能追查到上一步时，再写下引用的编号或原句。缺一项也能存下，前三项齐全才计入。这里只收一组七件事。</p>
  <p>请用代号，别填人名、账号或客户原文。文字只记在当前浏览器、导出的手记和私人副本中，均未加密。另写续页时不会抄入。</p>`
      : `<h3>从 508 房到下一次发布</h3>
  <p>一间旅店用着总机软件，住客取消叫醒后电话还是响了。在本篇里，软件商采用的是四间取消、前台不补漏、整层通话正常的重放。换条件可回到<button data-do="special:leaf/call/test/5" class="receipt-inline">那台总机</button>。所有日期、凭据、资金与情节均为编者虚构。${refs(50, 64, 98)}</p>`
  }
  <h3>日期排得上，理由呢？</h3>
  <p>点「从它倒查」只留下从手里这份能逐步追到的纸。每两份相邻记录中，前一件事先发生，且后一份凭据明确援引前者，才在这里记作「有引用」。同一天要补查时刻。即使六处都有引用，仍可能有其他解释。${refs(91, 112, 120)}</p>
  <p>讲义把两环画成连续的回路。七件事是沿着图做的一次拆读，不代表固定业务流程。图中没有从 M 换算 EI 的函数。<button data-do="special:7/double-loop" class="receipt-inline">回第七章读双环</button></p></div>`
  )
}
const apart = (date) => date.slice(0, 4) + ' 年 ' + shortDay(date)
const viewDate = (d, year) => (year ? d.replaceAll('-', '.') : fmtDay(d))
function mount(mine, parts) {
  const root = $('.archive-time'),
    room = $('.dates-model'),
    spool = magic(room),
    bar = $('#dates-range')
  const t = today(),
    prior = state.timepage || {}
  let list = mine ? restore(state.dates) : hotel
  let id = mine ? (Number.isInteger(prior.id) && prior.id >= 0 && prior.id < 7 ? prior.id : 0) : 5
  let day = mine ? (validDay(prior.day) ? prior.day : t) : demoDay,
    later = mine ? !!prior.later : false
  let pulling = false
  // Film cuts and counterfactuals only link to the public, fictional dossier.
  // The paper index is one based, just like its printed number.
  if (!mine && ['doc', 'trace'].includes(parts[2]) && /^[1-7]$/.test(parts[3] || '')) {
    id = Number(parts[3]) - 1
    pulling = parts[2] === 'trace'
    day = pulling ? hotel[6].received : hotel[id].received
  }
  let table,
    data,
    previous = '',
    keys = '',
    shown = ''
  const viewState = () => {
    if (mine) {
      state.timepage = { id, day, later }
      save()
    }
  }
  function marks() {
    table = ticks(list, mine, t)
    let { start, end, stops } = table
    day = dayOf(Math.min(end, Math.max(dayInt(day), start)))
    bar.min = start
    bar.max = end
    const long = stops.at(-1).slice(0, 4) !== stops[0].slice(0, 4)
    $('[data-first]').textContent = viewDate(stops[0], long)
    $('[data-last]').textContent = viewDate(stops.at(-1), long)
    $('.cutmarks').innerHTML = stops
      .map((d) => `<i style="left:${(100 * (dayInt(d) - start)) / Math.max(1, end - start)}%"></i>`)
      .join('')
  }
  function pinLines() {
    const d = room.getBoundingClientRect()
    if (!d.width || !d.height) return
    const centers = $$('[data-slip]', room).map((b) => b.getBoundingClientRect())
    for (let [i, box] of centers.entries()) {
      const x = ((box.left + box.width / 2 - d.left) * 1000) / d.width,
        y = ((box.top + box.height / 2 - d.top) * 800) / d.height
      const pin = $('[data-sight="' + i + '"]')
      const dot = $('circle', pin)
      $('path', pin).setAttribute('d', `M${x} ${y} L${dot.getAttribute('cx')} ${dot.getAttribute('cy')}`)
    }
  }
  const guide = new ResizeObserver(pinLines)
  guide.observe(room)
  function draw() {
    const { start, end } = table
    bar.value = dayInt(day)
    bar.setAttribute('aria-valuetext', apart(day))
    $('.strip-wrap').style.setProperty(
      '--elapsed',
      ((dayInt(day) - start) * 100) / Math.max(1, end - start) + '%'
    )
    $('[data-roll="-1"]').disabled = dayInt(day) <= start
    $('[data-roll="1"]').disabled = dayInt(day) >= end
    $('[data-day-year]').textContent = day.slice(0, 4)
    $('[data-day]').textContent = fmtDay(day)
    $('[data-day]').dateTime = day
    for (let b of $$('[data-clock]', root))
      b.setAttribute('aria-pressed', String(+b.dataset.clock === +later))
    for (let b of $$('[data-at]', root)) b.setAttribute('aria-pressed', String(b.dataset.at === day))
    data = reading(list, day, later)

    const pull = $('[data-pull]')
    if (!data.rows[id]) pulling = false
    const route = pulling ? rewind(data, id) : null
    const displayed = route ? route.rows : data.rows
    const image = displayed.map((r) => (r ? 1 : 0)).join('')
    pull.disabled = !data.rows[id]
    pull.setAttribute('aria-pressed', String(pulling))
    pull.textContent = pulling ? '看全部' : '从它倒查'

    const key = [id, pulling, data.seen].join(':')
    if (image !== previous || keys !== key) {
      for (let [i, b] of $$('[data-slip]', room).entries()) {
        const row = data.rows[i]
        b.setAttribute('aria-pressed', String(id === i))
        b.setAttribute(
          'aria-label',
          pad(i + 1) + ' ' + (mine ? labels[i] : points[i][0]) + '，' + (row ? '有凭据' : '缺凭据')
        )
        b.dataset.exists = String(!!row)
        b.dataset.free = String(!!row && !displayed[i])
        if (row && !displayed[i])
          b.setAttribute('aria-label', b.getAttribute('aria-label') + '，不在当前倒查路径上')
        const [, , a, c] = sites[i]
        const [u, v] = displayed[i] ? [a, c] : blankSites[i]
        const pin = $('[data-sight="' + i + '"]')
        $('circle', pin).setAttribute('cx', u)
        $('circle', pin).setAttribute('cy', v)

        $('[data-sight="' + i + '"]').classList.toggle('is-current', i === id)
      }
      if (previous && image !== previous) {
        const count = (s) => s.replaceAll('0', '').length
        const a = count(image) > count(previous)
        note(a ? 435 : 338, 0, 0.23, 0.023, 'triangle')
        note(a ? 640 : 247, 0.057, 0.31, 0.016)
      }
      pinLines()
      spool.place(displayed, id)
      keys = key
      previous = image
    }
    let text = blurb(mine, id, day, later, data, list, route)
    const field = $('.slip-body')
    if (shown !== text) {
      field.innerHTML = text
      shown = text
    }
    $('.bound-count').textContent = pulling
      ? '倒查 ' + route.order.length + ' / ' + data.seen
      : '入卷 ' + data.seen + ' / 7'
    if (mine)
      $('[data-author]').innerHTML = (started(list[id]) ? '编辑' : '填写') + '这份凭据 ' + ico('PenLine', 14)
    viewState()
  }
  function pick(i) {
    if (i < 0 || i > 6) return
    id = i
    keys = ''
    draw()
  }
  function moveTo(d, step = false) {
    const before = data
    day = d
    pulling = false
    if (step) {
      const after = reading(list, day, later)
      const j = after.rows.reduce((v, r, n) => (r && !before.rows[n] ? n : v), -1)
      if (j >= 0) id = j
      else if (!mine && day === demoDay) id = 5
    }
    draw()
  }
  function passage() {
    const rows = data.rows
    modal(
      'about chain-lookup',
      top('哪一步引了上一步？', fmtDay(day) + '　/　' + (later ? '事后补看' : '只看当时')) +
        `<div class="time-thread">
   <div class="cite-summary"><em>${data.seen}<i> / 7</i></em> 份有凭据　 <em>${data.links}<i> / 6</i></em> 处有引用</div>
   <p>先看两步是否都有凭据和明确先后，再找后一步有没有写到前一步。引用可以追查，因果关系还要另证。</p>
   <div class="seams">${data.chain
     .map((c, i) => {
       const left = rows[i],
         right = rows[i + 1],
         resolved = c === 'traced'
       const point = (n) => (mine ? labels[n] : points[n][0])
       const tip = resolved ? right.tie : clarify(c, i, mine)
       return `<section class="seam-line" data-why="${c}">
       <h3><i>${pad(i + 1)}</i> ${point(i)}　${ico('ArrowRight', 16)}　${point(i + 1)} <b>${reasons[c]}</b></h3>
       <p>${esc(tip)}</p>
       ${left && right ? `<small>发生　${left.day}　→　${right.day}</small>` : ''}
       <button data-open-slip="${i + 1}">看第 ${i + 2} 份 ${ico('ArrowUpRight', 14)}</button>
      </section>`
     })
     .join('')}</div>
   ${
     !mine && day >= bypass.day
       ? `<aside class="other-call"><h3>别把这两小时算进去。</h3>
    <p>${shortDay(bypass.day)}，${bypass.record}${rows[5] ? '那时这笔融资还未入账。' : '凭眼下的材料，不能说演练花了这笔融资。'}即使外部那一环接不上，团队也可以先用自己的时间检验。</p></aside>`
       : ''
   }
    <div class="time-source">核对原稿 ${refs(91, 98, 112, 120)}</div>
    <button class="side-ink" data-do="special:${mine ? 'leaf/write/98/120' : 'leaf/time/mine'}">${mine ? '另写一张续页' : '换成我的事'} ${ico('ArrowRight', 16)}</button>
    </div>`
    )
    $('.seams', overlay).addEventListener('click', (e) => {
      const b = e.target.closest('[data-open-slip]')
      if (b) {
        close()
        pulling = false
        keys = ''
        pick(+b.dataset.openSlip)
        $('[data-slip="' + id + '"]').focus({ preventScroll: true })
      }
    })
  }
  function edit() {
    const row = list[id],
      k = points[id]
    const dateField = (key, name) =>
      `<label>${name}<input type="date" min="1000-01-01" max="9999-12-31" aria-label="${name}" name="${key}" value="${esc(row[key])}"></label>`
    modal(
      'write-time',
      top(k[4], pad(id + 1) + '　/　我的卷宗') +
        `<form class="my-dates">
   <h3>${k[3]}</h3>
   <p>不确定就留空。两行日期和凭据摘要都填齐，才装上这一叠纸。</p>
   <div class="pair-dates">${dateField('day', '发生日') + dateField('received', '收到凭据日')}</div>
   <label>凭据摘要<textarea name="record" rows="3" maxlength="120" placeholder="${k[2]}，最多 120 字">${esc(row.record)}</textarea></label>
   ${
     id
       ? `<label>引用上一份「${labels[id - 1]}」的地方　<small>可空</small>
    <textarea name="tie" rows="2" maxlength="90" placeholder="只有当这份材料明确写到上一步时再填">${esc(row.tie)}</textarea></label>`
       : ''
   }
   <p class="time-fine">仅用代号，避免敏感数据。保存到当前浏览器，也随手记和私人副本导出，未加密。另写续页不会自动抄入。</p>
   <p data-date-bad role="alert"></p>
   <div class="file-fast"><button type="submit" class="primary">保存这一份 ${ico('Check', 16)}</button><button type="button" class="side-ink" data-do="close">取消</button></div>
   </form>`
    )
    const form = $('.my-dates', overlay)
    form.addEventListener('submit', (e) => {
      e.preventDefault()
      const r = trimFile(Object.fromEntries(new FormData(form)))
      const error = $('[data-date-bad]', form)
      if (
        (r.day && !validDay(r.day)) ||
        (r.received && !validDay(r.received)) ||
        (r.day && r.received && r.received < r.day)
      ) {
        error.textContent = issue(r)
        form.elements.received.focus()
        return
      }
      list[id] = r
      state.dates = list
      pulling = false
      keys = ''
      if (isClosed(r)) day = later ? r.day : r.received
      save()
      close()
      marks()
      draw()
      if (!persistent) $('.strip-caption').textContent = '仅本次有效，请存私人副本'
    })
  }
  bar.addEventListener('input', () => moveTo(dayOf(+bar.value)))
  root.addEventListener('click', (e) => {
    const b = e.target.closest('button')
    if (!b) {
      if (e.target.closest('.dates-model')) {
        const d = room.getBoundingClientRect()
        pick(pickedAt(((e.clientX - d.left) / d.width) * 1000, ((e.clientY - d.top) / d.height) * 800))
      }
      return
    }
    const d = b.dataset
    if (d.slip) pick(+d.slip)
    if (d.clock) {
      pulling = false
      later = !!+d.clock
      draw()
    }
    if (d.roll) {
      const next =
        +d.roll === 1 ? table.stops.find((t) => t > day) : table.stops.filter((t) => t < day).at(-1)
      if (next) moveTo(next, true)
    }
    if (d.at) {
      id = d.at === demoDay ? 5 : d.at === hotel[0].day ? 0 : 6
      moveTo(d.at)
    }
    if (Object.hasOwn(d, 'timeAbout')) about(mine)
    if (Object.hasOwn(d, 'pull')) {
      pulling = !pulling
      keys = ''
      draw()
    }
    if (Object.hasOwn(d, 'clockMap')) passage()
    if (Object.hasOwn(d, 'author')) edit()
  })
  marks()
  draw()
  return () => {
    guide.disconnect()
    spool.release()
  }
}
