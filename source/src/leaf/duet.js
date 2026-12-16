import { within } from './swatches.js'
import { $, $$, esc, ico, reduce } from '../ui.js'
import { chime, refs, modal, top, on, clamp } from '../core.js'
import { nav, bottom, bound, find } from './binding.js'
import { origin, aims, events } from './ledger.js'
import { exemplars, printRun, intervals, discuss } from './overprint.js'
import { showFace } from './folio.js'
import { proofMark } from './engrave.js'

const label = (i) => (i ? '二' : '一')
const gap = (n) => (n ? (n > 0 ? '多 ' : '少 ') + Math.abs(n) + ' 分钟' : '同样久')
const order = (r) => (r.policy === 3 ? '首次就写' : '再来才写')
const readback = (r, i, sample) => {
  const action = sample
    ? `<button data-reprint="${i}">看样信 ${ico('Expand', 15)}</button>`
    : `<a href="${bound(r.id)}">读原页 ${ico('ArrowUpRight', 15)}</a>`
  return `<div class="dyad">
 <button class="take-letter" data-first="${r.k}" aria-pressed="false">
 <span>其${label(i)}　·　${r.k} 次</span>
 <em>${gap(r.time)}</em>
 <small>${order(r)}　/　${r.newTime} 分钟</small></button>
 ${action}</div>`
}
const title = (s, klass = '') => `<h1 class="${klass}" tabindex="-1">${s}</h1>`
const study = (a, b, prompts, sample) => `<main id="main" class="duet-desk">
 <div class="compare-intro">
 <div class="quiet-index">${sample ? '两封样信' : '叠读两页'}　/　教学演算</div>
 ${title('写成用例，<br>几次能省时？')}
 <p class="double-body">${prompts[0]}每条用例写 8 分钟，和只人审比，两封信都少退一单。</p>
 <div class="double-source">${readback(a, 0, sample)}${readback(b, 1, sample)}</div>
 <div class="go-weave">点数字还原条件。<a href="#leaf/map">试算 306 种情形 ${ico('ArrowUpRight', 14)}</a></div>
 <div class="change-price">
 <label for="duet-price">每写一条用例 <output id="price-cost" for="duet-price"></output></label>
 <input type="range" id="duet-price" step="1" min="0" max="16" value="8" aria-label="每写一条用例所用分钟">
 <div class="price-steps"><button data-rate="0">0 分钟</button><button data-rate="8">还原 8 分钟</button><button data-rate="16">16 分钟</button></div></div>
 </div>
 <section class="copper" aria-label="总工时随出现次数变化的折线图">
 <div class="copper-head"><div><span>工时</span><small>分钟</small></div><button class="plate-note close-measure" aria-pressed="false">${ico('Search', 15)} 放大 96 分钟附近</button><button class="plate-note" data-do="plateKey">图怎么读 ${ico('Info', 15)}</button></div>
 <div class="print-stack">
 <svg viewBox="0 0 784 407" class="register" aria-hidden="true"></svg>
 </div>
 <div class="compare-field">
 <label for="duet-repeat">库位码出现 <output id="freq" for="duet-repeat"></output></label>
 <input id="duet-repeat" type="range" value="${b.k}" min="1" max="18" aria-label="库位码出现的次数">
 </div>
 <div class="cost-lines" aria-live="polite" aria-atomic="true"></div>
 <div class="compare-tips"></div>
 </section>
 </main>`

const field = (tag, s) => `<div><dt>${tag}</dt><dd>${esc(s)}</dd></div>`
function column(r, i, slot) {
  let details = [
    field(
      r.demo === 'rack'
        ? '验收目标'
        : r.demo === 'shift'
          ? '查表规则'
          : r.demo === 'call'
            ? '检验假设'
            : '写下的判断',
      r.bet
    )
  ]
  if (r.kind === 'story')
    details.push(field(r.demo ? '演算判读' : '亲历者的判断', r.summary || events[r.event]))
  else {
    details.push(field('如何核对', r.count + ' 单　·　' + aims[r.aim]))
    details.push(field('工时与退回', `${r.oldTime} → ${r.newTime} 分钟，${r.oldFails} → ${r.newFails} 单`))
  }
  details.push(field('留下的记录', r.proof))
  details.push(field('还不知道', r.doubt || '未写下'))
  return `<article class="double-item">
  <div class="context-pair"><span>其${label(i)}　·　${origin(slot)}${slot.on ? '' : '　·　已取下'}</span><span>${r.when}</span></div>
  <canvas width="1120" height="432" data-proof="${i}" aria-hidden="true"></canvas>
  <div class="double-issue">${refs(r.from, r.to)}<b>${r.judgment}</b></div>
  <h2>${esc(r.name)}</h2>
  <dl>${details.join('')}</dl>
  <div class="double-foot"><a href="${bound(r.id)}">读原页 ${ico('ArrowUpRight', 15)}</a>
  <a href="#leaf/reply/${r.id}">接着这一页写 ${ico('PenLine', 15)}</a></div>
 </article>`
}
const facing = (l, r, prompts, slots) => `<main id="main" class="meeting">
 <div class="context-heading">
 <div><div class="quiet-index">叠读　/　两张续页</div>
 ${title('说的是同一件事吗？')}</div>
 <div class="context-why">${prompts.map((t) => `<p>${t}</p>`).join('')}</div>
 </div>
 <div class="facing">${column(l, 0, slots[0])}${column(r, 1, slots[1])}</div>
 <p class="ink-mini">并排阅读保留两份记录各自的条件。相同的页码只说明关注同一处原稿，仅凭这两页无法判定哪种解释成立。</p>
 </main>`
const missing = () =>
  `<main class="lost-pair" id="main"><div class="quiet-index">叠读　/　手边只有一页</div>${title('需要两张不同的续页。')}<p>有一张可能已删除，或保存在另一本书里。可以先收一页，也可以直接看两封教学样信。</p><div class="paper-actions"><a class="primary" href="#leaf/receive">收一页 ${ico('ArrowRight', 18)}</a><a href="#leaf/duet">读两封样信 ${ico('ArrowUpRight', 15)}</a></div></main>`

export function duetPage(parts) {
  const sample = parts.length === 2 || parts[2] === 'play'
  const slots = sample ? exemplars.map((record) => ({ record })) : parts.slice(2, 4).map((id) => find(id))
  const valid = slots.length === 2 && slots[0] && slots[1] && slots[0].record.id !== slots[1].record.id
  const data = valid ? discuss(...slots.map((s) => s.record)) : null
  const { left: l, right: r, lab, prompts } = data || {}
  const content = valid ? (lab ? study(l, r, prompts, sample) : facing(l, r, prompts, slots)) : missing()
  const body = `<div class="leaf-frame paper-room in-register">${nav(-1)}${content}${bottom()}</div>`
  const start = () => {
    if (!valid) return () => {}
    if (!lab) {
      $$('.double-item canvas').forEach((cv, i) => {
        const x = i ? r : l
        proofMark(cv.getContext('2d'), 0, 0, cv.width, cv.height, x.from, x.to, x.tone, 2)
      })
      return () => {}
    }
    const n = sample ? 3 : 4
    return intaglio(
      slots,
      within(parts[n], 1, 18, r.k),
      within(parts[n + 1], 0, 16, 8),
      sample ? '' : '/' + slots[0].record.id + '/' + slots[1].record.id
    )
  }
  return { title: valid && lab ? '两封信，三种做法' : '叠读两页', body, start }
}

const X = (i) => 52 + (i - 1) * 41.65
const Y = (v, near) => (near ? 363 - (v - 64) * 5.45 : 363 - 0.873 * v)
const path = (rows, method, near = false) =>
  rows
    .map(({ k, [method]: d }, i) => (i ? 'L' : 'M') + X(k).toFixed(1) + ',' + Y(d.minutes, near).toFixed(1))
    .join(' ')
const policy = ['only', 'now', 'again']
const names = ['只人审', '首次就写', '再来才写']
const colors = ['#827545', '#b83c20', '#0d4c50']
const initialPlate = (near) => {
  const guide = (near ? [64, 80, 96, 112, 128] : [0, 96, 192, 288, 384])
    .map(
      (v) =>
        `<g transform="translate(0 ${Y(v, near)})"><text y="5" x="35" text-anchor="end">${v}</text><line x1="50" y1="0" x2="766" y2="0" stroke="#263826" stroke-opacity=".25" stroke-dasharray="${v !== (near ? 64 : 0) ? '1.5 5' : '0'}"/></g>`
    )
    .join('')
  const reg = printRun()
    .map(
      ({ k }) =>
        `<g transform="translate(${X(k)},0)"><text class="mark-k" x="0" y="393" text-anchor="middle">${k}</text><line x1="0" y1="18" x2="0" y2="366" stroke="#8e8466" stroke-opacity=".14"/></g>`
    )
    .join('')
  // Every hairline is another full run at an integer cost, read on a common,
  // fixed linear scale. No bezier interpolation and no fitted curve.
  const rays = Array.from(
    { length: 17 },
    (_, i) =>
      `<path d="${path(printRun(i), 'now', near)}" fill="none" stroke="#ab4524" stroke-width="1.02" opacity=".37"/> <path d="${path(printRun(i), 'again', near)}" fill="none" stroke="#195353" stroke-width=".68" opacity=".34"/>`
  ).join('')
  return `<defs><clipPath id="copper-frame"><rect x="43" y="9" width="732" height="355"/></clipPath></defs>${guide}${reg}<g clip-path="url(#copper-frame)">${rays}<g fill="none">${policy.map((_, i) => `<path id="mode-${i}" stroke="${colors[i]}" stroke-dasharray="${i ? '0' : '7 5'}" stroke-width="${i ? 3.3 : 2.2}"/>`).join('')}</g></g><g id="indicator"></g>`
}
const symbols = (j, y, c) => {
  if (j === 0)
    return `<rect x="-5.2" y="${y - 5.2}" width="10.4" height="10.4" fill="#f9f5e8" stroke="${c}" stroke-width="2.5"/>`
  if (j === 1) return `<circle cx="0" cy="${y}" r="6.4" fill="${c}" stroke="#fffbef" stroke-width="2"/>`
  return `<path d="M0 ${y - 7.8} l7.8 7.8 -7.8 7.8 -7.8 -7.8Z" fill="${c}" stroke="#fff9ed" stroke-width="2"/>`
}
const duration = (d) => `<b>${d.minutes}<small> 分</small></b><em>${d.escaped} 单退回</em>`
function compact(arr) {
  if (!arr.length) return '本批没有'
  return arr.join('、') + ' 次'
}
function describe(rows, k, cost) {
  const now = intervals(rows, 'now'),
    again = intervals(rows, 'again')
  let highlight = `比只人审省时的范围　<b>首次就写</b> ${compact(now)}，<b>再来才写</b> ${compact(again)}。`
  if (again.length > 1) highlight += ` 第二次才触发写入，刚省下的时间又用掉了。`
  else if (k === 16 && cost === 8) highlight += ' 试着把 8 调到 10，原来的结论还成立吗？'
  else if (k === 16 && cost === 10) highlight += ' 同是 16 次，首次就写从省下 6 分钟变为多花 2 分钟。'
  else highlight += ' 这里只算 24 单，未计将来。'
  return highlight
}
function intaglio(slots, initial, rate0, ids) {
  const svg = $('.register'),
    kbar = $('#duet-repeat'),
    cbar = $('#duet-price')
  let price = -1,
    k = initial,
    series,
    down = null,
    near = false
  svg.innerHTML = initialPlate(near)
  const input = (el, value, label) => {
    el.value = String(value)
    el.setAttribute('aria-valuetext', value + ' ' + label)
    el.style.setProperty('--fill', (100 * (value - Number(el.min))) / (Number(el.max) - Number(el.min)) + '%')
  }
  const read = (picked, rate) => {
    k = picked
    if (rate !== price) {
      price = rate
      series = printRun(price)
      for (const [i, tag] of policy.entries()) $('#mode-' + i).setAttribute('d', path(series, tag, near))
      input(cbar, price, '分钟')
      $('#price-cost').textContent = price + ' 分钟'
    }
    input(kbar, k, '次')
    $('#freq').textContent = k + ' 次'
    $('.go-weave a').href = '#leaf/map/' + k + '/' + price + ids
    const sample = series[k - 1]
    const pen = $('#indicator')
    const levels = policy.map((tag) => Y(sample[tag].minutes, near))
    pen.setAttribute('transform', `translate(${X(k)} 0)`)
    const position = (i) => levels.filter((v, j) => Math.abs(levels[i] - v) < 14 && j !== i)
    pen.innerHTML = `<line x1="0" x2="0" y1="13" y2="366" stroke="#273f39" stroke-opacity=".83" stroke-width="1.24"/><path d="M-5 4 L5 4 0 11Z" fill="#243534"/>${policy
      .map((_, j) => {
        if (levels[j] < 9) return `<path d="M-6 18 L0 8 6 18Z" fill="${colors[j]}"/>`
        const near = position(j)
        const sign = levels.slice(0, j).filter((y) => Math.abs(y - levels[j]) < 14).length
        return `<g transform="translate(${near.length ? (sign - near.length / 2) * 15 : 0} 0)">${symbols(j, levels[j], colors[j])}</g>`
      })
      .join('')}`
    $$('.take-letter').forEach((el) =>
      el.setAttribute('aria-pressed', String(k === +el.dataset.first && price === 8))
    )
    $$('.mark-k').forEach((el, i) => el.classList.toggle('here', k === i + 1))
    $('.cost-lines').innerHTML = policy
      .map((tag, i) => `<div><span><i></i>${names[i]}</span>${duration(sample[tag])}</div>`)
      .join('')
    $('.compare-tips').innerHTML = describe(series, k, price)
  }
  const zoom = $('.close-measure')
  zoom.onclick = () => {
    near = !near
    zoom.setAttribute('aria-pressed', String(near))
    zoom.innerHTML = ico('Search', 15) + (near ? ' 回到整张图' : ' 放大 96 分钟附近')
    svg.innerHTML = initialPlate(near)
    const rate = price
    price = -1
    read(k, rate)
    if (!reduce()) svg.animate([{ opacity: 0.45 }, { opacity: 1 }], { duration: 280 })
  }
  read(initial, rate0)
  const scrub = (e) => {
    const rect = svg.getBoundingClientRect()
    const n = clamp(1 + Math.round((((e.clientX - rect.left) * 784) / rect.width - X(1)) / 41.65), 1, 18)
    if (k !== n) read(n, price)
  }
  svg.onpointerdown = (e) => {
    if (e.button === 0 && e.isPrimary) {
      down = e.pointerId
      svg.setPointerCapture?.(down)
      scrub(e)
    }
  }
  svg.onpointermove = (e) => {
    if (down === e.pointerId) scrub(e)
  }
  svg.onpointerup = svg.onpointercancel = () => (down = null)
  kbar.oninput = () => read(+kbar.value, price)
  cbar.oninput = () => read(k, +cbar.value)
  $$('[data-rate]').forEach((el) => (el.onclick = () => read(k, +el.dataset.rate)))
  $$('[data-reprint]').forEach((el, i) => (el.onclick = () => showFace(slots[i].record, true)))
  $$('.take-letter').forEach(
    (el, i) =>
      (el.onclick = () => {
        read(+el.dataset.first, 8)
        chime(2 + i)
        if (innerWidth <= 880)
          svg.closest('.copper').scrollIntoView({ block: 'start', behavior: reduce() ? 'instant' : 'smooth' })
      })
  )
  if (!reduce())
    svg.animate(
      [
        { opacity: 0.1, transform: 'translateY(12px)' },
        { opacity: 1, transform: 'none' }
      ],
      { duration: 610, easing: 'cubic-bezier(.16,.84,.21,1)' }
    )
  return () => {
    down = null
  }
}
on('plateKey', () =>
  modal(
    'leaf-help',
    top('两封信放在同一张图上', '叠读　·　教学演算') +
      `<div class="fold-text">
 <p>一列是一批 24 单。其中 18 单含陌生字段。横向从左到右，只把其中 1 至 18 个字段换成库位码，其余各不相同。纵向是完成每批的总分钟数。点按或横拖图面，逐列读数。</p>
 <h3>认准三种记号</h3>
 <p>方块与虚线为只人审。圆点与朱线为第一次就写。菱形与青线为陌生字段到第二次才写。三个记号靠得很近时略微左右错开，仍表示同一列。比较看数字，不能用交点估算半次。</p>
 <p>每一条淡线都重放了完整的 24 单，每条用例分别用 0 到 16 分钟写完。拖动写入工时，一对淡线就会加深。两封信的原始数据保持不变。放大时纵轴只看 64 至 128 分钟，超出上沿用向上箭头标记，图下保留完整数字。</p>
 <h3>每一笔工夫</h3>
 <p>每单基础 1 分钟，退回补救另加 9 分钟，人审加 3 分钟，调用用例加 1 分钟，写入时间由你设定。三种做法都先拦住陌生字段。两种写法都立即记录已知字段的错误。假定人审和复用均不出错，发现重复本身不计时。只记录这批工时和退回，未给信任、未来复用和流失估价。</p>
 <p>演算由编者设计。相关原页 ${refs(22, 43, 98, 105)}</p>
 <button class="side-ink" data-do="special:leaf/trial">逐单查看每条 8 分钟的演算 ${ico('ArrowUpRight', 15)}</button></div>`
  )
)
