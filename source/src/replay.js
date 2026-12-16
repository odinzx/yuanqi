import { $, $$, esc, pad, fmt, ico, iconButton, mark, reduce, soundGlyph } from './ui.js'
import {
  state,
  save,
  refs,
  on,
  replace,
  switcher,
  moveTo,
  chime,
  notice,
  range,
  overlay,
  clamp
} from './core.js'
import {
  workloads,
  policies,
  baseRule,
  comparison,
  types,
  timeCost,
  crossover,
  reportDiff
} from './replay-math.js'
import { rng } from './art.js'
import { line, curveBasis } from 'd3-shape'
const cyan = '#91d6bf',
  orange = '#ff8a65',
  gold = '#ebc78d',
  bone = '#e3ebdf',
  slate = '#739490'
const tones = { reuse: cyan, review: gold, renew: gold, pass: '#aec3be', miss: orange }
let point = 24,
  playing = false,
  timer,
  work,
  model,
  series,
  previous = '#home'
function based() {
  return {
    ...baseRule,
    policy: state.rule === -1 ? 0 : state.rule,
    guard: state.routes[2] === -1 || state.routes[2] === 2,
    learn: state.decisions[2] ? state.life === 2 : state.decisions[1] ? state.net === 2 : true
  }
}
const sceneText = [
  '订单号、渠道码等反复出现，先前的判断还能用吗？',
  '十八个新字段各出现一次，建用例的时间还能收回吗？',
  '第 13 单起，渠道码与批次码改按数字验收。旧用例到期。'
]
const policyText = [
  '按初始口径，商品数量适合转换，订单号开头的零会被删除。',
  '订单号能保住，数量会因无法直接求和而被退回。',
  '订单号按文本，商品数量按数字。陌生字段暂按数字候选。'
]
const toggles = [
  ['learn', '留下回归用例', '改判后写入测试库，再次遇到时先回测。'],
  ['guard', '陌生字段先问人', '没有有效用例时，先请业务人员确认含义。']
]
const button = (a, c, icon) => `<button class="lab-link" data-do="${c}">${ico(icon, 16)}${a}</button>`
const fmtFirst = (s) =>
  s.useHuman ? '转人' : typeof s.first === 'number' ? String(s.first) + '（数值）' : s.first + '（文本）'
const expected = (s) => s.expected + (typeof s.expected === 'number' ? '（数值）' : '（文本）')
const sideResult = () => '前 ' + point + ' 单　' + reportDiff(series.a[point - 1], series.b[point - 1])
function controls() {
  return `<div class="rep-trace"><span id="rep-side-result">${sideResult()}</span>${button('看图', 'repTop', 'ArrowUp')}</div>
 <div class="lab-side-head"><h2>改变条件</h2>${button('重置', 'repReset', 'RotateCcw')}</div>
 <div class="rep-modes">${switcher(workloads, work, 'repScene', '选择业务情境')}<p>${sceneText[work]}</p></div>
 <div class="lab-assume"><h3>字段怎样导出？</h3>
 ${switcher(policies, model.policy, 'repPolicy', '选择字段处理规则')}<p>${policyText[model.policy]}</p></div>
 <div class="rep-switches">${toggles.map(([k, t, h]) => `<button class="rep-switch" data-do="repSwitch:${k}" role="switch" aria-checked="${model[k]}" aria-label="${t}"><span><b>${t}</b><small>${h}</small></span><i></i></button>`).join('')}</div>
 <div class="lab-build">${range('build-min', '为一个字段建用例', model.build, 0, 20, 1, '', ' 分钟', '为一个字段建用例，分钟', 0)}
 <p id="breakeven">${threshold()}</p></div>
 <div class="rep-pair">${button('沿用书中选择', 'repMine', 'NotebookPen')}${button('核对时间账', 'repMore', 'List')}</div>`
}
function threshold() {
  const x = crossover(work, model, 24)
  if (!model.learn) return '已关闭用例入库。建用例的工时暂不计入。'
  if (x == null) return '当前没有可入库的改判，不产生建用例工时。'
  if (x <= 0) return '即使建用例不花时间，这批订单也没有工时优势。'
  return `按全部 24 单计算，建用例的工时平衡点约为每条 <b>${fmt(x, 2)}</b> 分钟。低于此值才更省时。`
}
function scoreboard() {
  const { a, b } = series,
    A = a[point - 1],
    B = b[point - 1],
    du = A.minutes - B.minutes,
    ds = A.escaped - B.escaped
  return `<div class="lab-score">
 <div><span>${ds < 0 ? '客户多退回' : '客户少退回'}</span><b>${Math.abs(ds)} <i>单</i></b></div>
 <div><span>${du < 0 ? '额外用时' : '节省时间'}</span><b class="${du < 0 ? 'against' : ''}">${Math.abs(du)} <i>分钟</i></b></div>
 <div><span>有效用例</span><b>${B.held} <i>条</i></b></div>
 <div><span>累计复用</span><b>${B.reused} <i>次</i></b></div>
 </div>`
}
function now() {
  const s = series.b[point - 1],
    a = series.a[point - 1]
  let info = s.blocked
    ? '字段规范已变，旧用例停用。业务人员按新口径复核。'
    : s.useHuman
      ? '未登记的字段先交给人，确认后再交付。'
      : s.miss
        ? '交付后被客户退回，补救这一次花了 9 分钟。'
        : '首次输出符合本单的验收约定。'
  if (s.valid) info = `第 ${pad(s.origin)} 单留下的用例再次运行，验收通过。多用 1 分钟回测。`
  if (s.learn) info += '增加 ' + model.build + ' 分钟建立用例。'
  if (s.notice) info = '改版生效。' + info
  return `<div class="rep-current">
 <div><b>第 ${pad(point)} 单　${s.title} <em>${s.raw}</em></b><p>应交付　${expected(s)}</p></div>
 <div class="rep-read"><b><span style="color:${tones[s.kind]}">${types[s.kind]}</span>　${s.time} 分钟 <small>／ 对照 ${a.time} 分钟</small></b><p>${info}</p></div>
 </div>`
}
const fmt1 = (f) => Number(f.toFixed(1))
const curve = line()
  .x((p) => p[0])
  .y((p) => p[1])
  .curve(curveBasis)
  .digits(1)
const dot = (x, y, r, c, o = 1) =>
  `<circle cx="${fmt1(x)}" cy="${fmt1(y)}" r="${fmt1(r)}" fill="${c}" opacity="${fmt1(o)}"/>`
const poly = (p, c, w = 1, o = 1, dash = '') =>
  `<path d="${p}" stroke="${c}" stroke-width="${w}" fill="none" opacity="${o}" stroke-linecap="round" ${dash ? 'stroke-dasharray="' + dash + '"' : ''}/>`
function axes() {
  const compact = innerWidth <= 620,
    w = compact ? 680 : 954,
    h = compact ? 315 : 334,
    l = compact ? 17 : 26,
    dx = (w - 2 * l) / 23,
    top = compact ? 64 : 74,
    bottom = compact ? 220 : 236
  const x = (i) => l + (i - 1) * dx,
    cursor = x(point)
  const age = point === 24 ? w : cursor + dx / 2
  return { compact, w, h, l, dx, top, bottom, x, cursor, age }
}
function activeGuide() {
  const { cursor, top, bottom, h, compact } = axes()
  const bead = (s, y) => dot(cursor, y, 11, '#15343a') + dot(cursor, y, 7.3, tones[s.kind])
  return (
    poly('M' + fmt1(cursor) + ' 6V' + (h - 34), bone, 1.2, 0.8, '2 3') +
    bead(series.a[point - 1], top) +
    bead(series.b[point - 1], bottom) +
    `<text x="${fmt1(cursor)}" y="${h - 6}" text-anchor="middle" font-size="${compact ? 17 : 13}" fill="${bone}">${pad(point)}</text>`
  )
}
function silk(data) {
  const { compact, w, h, dx, top, bottom, x, age } = axes(),
    r = rng(914)
  let guide = '',
    path = '',
    dots = '',
    links = '',
    numbers = '',
    flags = ''
  for (let i = 1; i <= 24; i++) {
    const xx = fmt1(x(i))
    guide += poly('M' + xx + ' 6V' + (h - 34), slate, 0.6, 0.62, '1 6')
    if (!compact || i === 1 || i % 2 === 0)
      numbers += `<text data-silk-index="${i}" x="${xx}" y="${h - 6}" text-anchor="middle" font-size="${compact ? 17 : 13}" fill="${slate}" opacity="${point === i ? 0 : 1}">${pad(i)}</text>`
  }
  if (work === 2) {
    const xx = fmt1(x(13) - dx / 2)
    flags =
      poly('M' + xx + ' 9V' + (h - 31), gold, 1.7, 0.8, '3 4') +
      `<text x="${xx + 6}" y="16" font-size="${compact ? 17 : 13}" fill="${gold}">改版</text>`
  }
  for (let row = 0; row < 2; row++) {
    const list = row ? data.b : data.a,
      y = row ? bottom : top,
      color = row ? cyan : '#d4ab86'
    const amp = (v) => (v.time === 1 ? 0.08 : Math.min(1, Math.sqrt(v.time / 14)))
    const max = compact ? 55 : 65
    let make = (id, f, u, v) => {
      let ix = Math.max(0, Math.min(23, Math.round(id - 1))),
        n = id - 1 - ix
      let g = amp(list[ix]),
        s = (Math.cos(n * Math.PI * 2) + 1) / 2
      let gain = 0.05 + g * s
      let tilt = Math.sin((ix + 1) * 2.56) * 0.26
      let z = Math.cos(n * 3.1 + u * 2 + ix * 0.1),
        t = gain * max * (f * 0.88 + z * 0.26 + tilt) + Math.sin(id * 0.75 + v) * 3
      return [x(id) + max * gain * 0.3 * Math.sin(n * 4 + f * 2.1 + u * 0.68), y + t]
    }
    for (let j = 0; j < 29; j++) {
      const arr = [],
        f = j / 14 - 1,
        u = j * 0.086,
        v = r() * 2 + Math.sin(f + 1.6)
      for (let k = 0; k <= 288; k++) arr.push(make(0.5 + k / 12, f, u, v))
      path += poly(curve(arr), j % 4 ? color : bone, j % 6 === 0 ? 1.28 : 0.73, (0.13 + 0.2 * r()).toFixed(2))
    }
    path += poly('M2 ' + y + 'H' + (w - 2), color, 0.8, 0.7)
    for (const s of list) {
      const xx = x(s.id),
        c = tones[s.kind],
        a = amp(s)
      for (let j = 0; j < 25; j++) {
        dots += dot(
          xx + (r() - 0.5) * dx * 0.95,
          y + (r() + r() - 1) * max * a,
          0.45 + r() * 0.95,
          r() > 0.71 ? c : bone,
          0.2 + r() * 0.6
        )
      }
      dots += dot(xx, y, 7, '#15343a') + dot(xx, y, 4.65, c)
      if (s.learn)
        dots += `<rect x="${fmt1(xx - 4)}" y="${y + 13}" width="8" height="8" fill="${gold}" transform="rotate(45 ${fmt1(xx)} ${y + 17})"/>`
      if (s.valid) {
        const start = x(s.from),
          end = xx
        const mid = Math.max(top + 23, bottom - 86 - Math.sqrt(s.id - s.from) * 21)
        const d = `M${fmt1(start)} ${bottom - 3}C${fmt1(start)} ${fmt1(mid)} ${fmt1(end)} ${fmt1(mid)} ${fmt1(end)} ${bottom - 3}`
        links += `<path d="${d}" data-silk-link="${s.id}" stroke="${cyan}" fill="none" stroke-width="${s.id === point ? 2.5 : 1.2}" opacity="${s.id === point ? 1 : 0.7}"/>`
        if (!reduce())
          links += `<circle fill="${bone}" r="2.5"><animateMotion path="${d}" begin="-${s.id * 0.29}s" dur="${(1.9 + (s.id - s.from) * 0.18).toFixed(1)}s" repeatCount="indefinite"/></circle>`
      }
    }
  }
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="两条由二十四单工作构成的时间线。波幅表示用时，细弧把相邻的同条用例复用串在一起。" xmlns="http://www.w3.org/2000/svg">
 <defs><linearGradient id="field-age"><stop offset="0" stop-color="#fff"/><stop offset="${Math.max(0, (age - 2) / w)}" stop-color="#fff"/><stop offset="${age / w}" stop-color="#3b3b3b"/></linearGradient>
 <mask id="trail-age"><rect width="${w}" height="${h}" fill="url(#field-age)"/></mask></defs>
 ${guide}<g mask="url(#trail-age)">${path}${links}${dots}</g>${flags}${numbers}<g id="silk-current">${activeGuide()}</g></svg>`
}
function flow() {
  const a = series.a[point - 1],
    b = series.b[point - 1]
  return `<div class="rep-describe"><span><i>A</i> 逐单补救</span><span id="trackA">${a.escaped} 单退回　·　${a.minutes} 分钟</span></div>
 <div class="silk" data-do="repInspect">${silk(series)}</div>
 <div class="rep-describe mine"><span><i>B</i> 你的流程</span><span id="trackB">${b.escaped} 单退回　·　${b.minutes} 分钟</span></div>`
}
// Keep the weave and animated paths intact while the user scrubs.
function seekFlow() {
  const { age, w } = axes()
  const band = $$('#field-age stop')
  band[1].setAttribute('offset', Math.max(0, (age - 2) / w))
  band[2].setAttribute('offset', age / w)
  const printed = (t) => t.escaped + ' 单退回　·　' + t.minutes + ' 分钟'
  $('#trackA').textContent = printed(series.a[point - 1])
  $('#trackB').textContent = printed(series.b[point - 1])
  replace('#silk-current', activeGuide())
  for (const marker of $$('[data-silk-index]'))
    marker.setAttribute('opacity', +marker.dataset.silkIndex === point ? 0 : 1)
  for (const line of $$('[data-silk-link]')) {
    const high = +line.dataset.silkLink === point
    line.setAttribute('stroke-width', high ? 2.5 : 1.2)
    line.setAttribute('opacity', high ? 1 : 0.7)
  }
}
function playback() {
  return `<div class="rep-playback">
 <button class="rep-run" data-do="repPlay">${ico(playing ? 'Pause' : 'Play', 16)} ${playing ? '暂停' : point === 24 ? '从头重演' : '继续'}</button>
 ${iconButton('ChevronLeft', '上一单', 'repStep:-1', point === 1 ? 'disabled' : '')}
 <input id="rep-t" type="range" min="1" max="24" value="${point}" aria-label="当前订单" aria-valuetext="第 ${point} 单" style="--fill:${((point - 1) / 23) * 100}%">
 ${iconButton('ChevronRight', '下一单', 'repStep:1', point === 24 ? 'disabled' : '')}
 <span>${pad(point)} / 24</span>
 </div>`
}
function table() {
  const body = series.b
    .map((s, i) => {
      const a = series.a[i]
      return `<tr class="${s.id === point ? 'sel' : ''}"><td><button data-do="repLook:${s.id}" aria-label="${pad(s.id)} 号订单">${pad(s.id)}</button></td>
  <td>${s.title}　${s.raw}</td><td>${expected(s)}</td><td>${fmtFirst(a)} · ${a.time} 分</td>
  <td>${fmtFirst(s)}</td><td>${types[s.kind]}${s.learn ? '，建用例' : ''}</td><td>${timeCost(s)} = <b>${s.time}</b> 分</td></tr>`
    })
    .join('')
  return `<div class="rep-table" tabindex="0" aria-label="每单耗时表，可横向滑动"><table><thead><tr><th>单号</th><th>输入</th><th>应交付</th><th>A 首次输出与用时</th><th>B 首次输出</th><th>B 处理方式</th><th>B 工时拆解</th></tr></thead><tbody>${body}</tbody></table></div>`
}
function more() {
  return `<section class="rep-more" id="rep-more"><div class="lab-side-head"><h2>每一分钟从哪里来</h2>${button('返回实验', 'repTop', 'ArrowUp')}</div>
 <div class="rep-rules">
 <div><h3>同样的输入</h3><p>每单只追踪一列。A 把数字串都转成数字，客户退回后逐单修正，不记用例。B 采用自选条件。两组最终都补救到正确交付。订单号是文本，商品数量是数值，渠道码等陌生字段初始要求按文本保留。</p></div>
 <div><h3>可重复的时间账</h3><p>每单基础 1 分钟，客户退回另加 9 分钟，事前人工复核另加 3 分钟，两者不重复。启用回测后，补救或人审时另付建用例的时间。已有用例优先于默认规则，再次使用多花 1 分钟。图中波幅随工时增长，表中给出准确数值。</p></div>
 <div><h3>变化与失效</h3><p>「中途改版」把渠道码、批次码改为数值。版本通知使两类旧用例同时停用，有旧记录的字段下次必先转人。模型假定口径变动能被及时发现。手工校对、测试与用例本身都可能出错，现实还要实测。</p></div>
 </div>
 <div class="rep-full"><b>全部 24 单</b><span id="rep-summary">${reportDiff(series.a[23], series.b[23])}</span><span>点单号回到该刻　·　时间单位为分钟</span></div>
 <div id="order-table">${table()}</div>
 <p class="rep-fine">本书据原稿的生命环、人工改判、经营核算与资产回流编写了这组虚构数据。时间由规则逐单累加，未推算 γ、μ、EI 或企业价值。 ${refs(20, 42, 43, 62, 64, 98, 105)}</p>
 <div class="rep-footer"><a href="#2">回看生命环 ${ico('ArrowUpRight', 17)}</a><a href="#8/draft">写成自己的试点 ${ico('ArrowUpRight', 17)}</a></div></section>`
}
function sync(recompute = false, buttons = false, quiet = false) {
  if (!$('.replay-page')) return
  if (recompute) {
    series = comparison(work, model)
    if (buttons) replace('#rep-choices', controls())
    else $('#breakeven').innerHTML = threshold()
    $('#rep-summary').textContent = reportDiff(series.a[23], series.b[23])
    replace('#order-table', table())
  }
  state.parallel = { work, model: { ...model }, point }
  save()
  $('#rep-side-result').textContent = sideResult()
  replace('#rep-stats', scoreboard())
  if (recompute) replace('#rep-flow', flow())
  else seekFlow()
  replace('#rep-now', now())
  $('.rep-playback>span').textContent = pad(point) + ' / 24'
  const ctrl = $('#rep-t')
  ctrl.value = point
  ctrl.style.setProperty('--fill', ((point - 1) / 23) * 100 + '%')
  ctrl.setAttribute('aria-valuetext', '第 ' + point + ' 单')
  $('[data-do="repStep:-1"]').disabled = point === 1
  $('[data-do="repStep:1"]').disabled = point === 24
  const play = $('[data-do="repPlay"]')
  play.innerHTML =
    ico(playing ? 'Pause' : 'Play', 16) + ' ' + (playing ? '暂停' : point === 24 ? '从头重演' : '继续')
  $$('#order-table tr.sel').forEach((t) => t.classList.remove('sel'))
  $('#order-table tbody tr:nth-child(' + point + ')')?.classList.add('sel')
  const t = series.b[point - 1]
  if (!quiet) chime(t.miss ? 0 : t.valid ? 7 : t.useHuman ? 3 : 4)
}
function pause() {
  playing = false
  clearInterval(timer)
}
function step(n) {
  pause()
  point = clamp(n, 1, 24)
  sync()
}
on('repPlay', () => {
  if (playing) {
    pause()
    sync(false, false, true)
    return
  }
  if (point === 24) point = 1
  playing = true
  sync()
  timer = setInterval(() => {
    if (document.hidden || overlay.open) return
    point++
    if (point >= 24) pause()
    sync()
  }, 1330)
})
on('repStep', (n) => step(point + Number(n)))
on('repLook', (n) => {
  step(+n)
  moveTo('running')
})
function inspectAt(el, clientX) {
  const rect = el.getBoundingClientRect(),
    { l, w } = axes()
  const next = clamp(
    1 + Math.round((23 * ((clientX - rect.left) / rect.width - l / w)) / (1 - (2 * l) / w)),
    1,
    24
  )
  if (playing || next !== point) step(next)
}
on('repInspect', (el, e) => inspectAt(el, e.clientX))
function scrub(el) {
  let handle = null
  el.addEventListener('pointerdown', (e) => {
    const silk = e.target.closest('.silk')
    if (!silk || e.button !== 0 || !e.isPrimary) return
    handle = { silk, id: e.pointerId, x: e.clientX, y: e.clientY, moving: false }
    if (e.pointerType === 'mouse') inspectAt(silk, e.clientX)
  })
  el.addEventListener('pointermove', (e) => {
    if (!handle || handle.id !== e.pointerId) return
    if (!handle.moving) {
      const dx = Math.abs(e.clientX - handle.x),
        dy = Math.abs(e.clientY - handle.y)
      if (dy > dx && dy > 6) {
        handle = null
        return
      }
      if (dx < 4) return
      handle.moving = true
      handle.silk.setPointerCapture(e.pointerId)
    }
    inspectAt(handle.silk, e.clientX)
  })
  el.addEventListener('pointerup', (e) => {
    if (handle?.id === e.pointerId) {
      if (handle.moving) inspectAt(handle.silk, e.clientX)
      handle = null
    }
  })
  for (const event of ['pointercancel', 'lostpointercapture']) el.addEventListener(event, () => (handle = null))
}
on('repSwitch', (k) => {
  model[k] = !model[k]
  pause()
  sync(true, true)
})
on('repScene', (n) => {
  work = +n
  pause()
  sync(true, true)
})
on('repPolicy', (n) => {
  model.policy = +n
  pause()
  sync(true, true)
})
on('repReset', () => {
  work = 0
  model = { ...baseRule, guard: true, learn: true }
  point = 24
  pause()
  sync(true, true)
})
on('repMine', () => {
  model = based()
  pause()
  sync(true, true)
  const chapters = [
    state.decisions[2] ? 2 : state.decisions[1] ? 1 : 0,
    state.rule !== -1 ? 3 : 0,
    state.routes[2] !== -1 ? 5 : 0
  ].filter(Boolean)
  notice(
    chapters.length
      ? '已载入第 ' + chapters.join('、') + ' 章选择，未选项沿用示例'
      : '尚无相关判断，已采用示例设置'
  )
})
on('repMore', () => {
  pause()
  sync(false, false, true)
  moveTo('rep-more')
})
on('repTop', () => moveTo('app'))
document.addEventListener('input', (e) => {
  if (e.target.id === 'rep-t') step(+e.target.value)
})
on('range:build-min', (el) => {
  model.build = +el.value
  pause()
  sync(true, false, true)
})
export function replayKeys(e) {
  if (e.key === 'Escape') {
    e.preventDefault()
    $('.lab-out')?.click()
    return
  }
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    e.preventDefault()
    step(point + (e.key === 'ArrowLeft' ? -1 : 1))
    return
  }
  if (e.code === 'Space' && !e.target.closest('button,a,summary')) {
    e.preventDefault()
    $('.rep-run').click()
  }
}
export function replay(origin = '#home') {
  previous = origin
  let saved = state.parallel
  work = saved?.work ?? 0
  model = { ...(saved?.model || { ...baseRule, guard: true, learn: true }) }
  point = saved?.point || 24
  series = comparison(work, model)
  state.parallel = { work, model: { ...model }, point }
  save()
  return `<div class="replay-page">
 <header class="lab-header">
 <a class="lab-mark" href="#home" aria-label="缘起经济学，回到封面">${mark}<span>缘起经济学</span></a>
 <div class="lab-breadcrumb"><i></i> 平行实验 <span> / 24 ORDERS</span></div>
 <nav class="tools" aria-label="实验工具">
 <button data-do="notes" aria-label="我的手记">${ico('NotebookPen', 18)}<span>我的手记</span></button>
 <button data-do="sound" aria-label="开启声音">${soundGlyph(false)}</button>
 <a href="${esc(previous)}" class="lab-out" aria-label="返回读本" title="返回读本">${ico('X', 22)}</a></nav></header>
 <main>
 <div class="lab-main"><div class="lab-stage" id="running">
 <h1 tabindex="-1">同一批订单，跑两遍。</h1>
 <p class="lab-lede">一边逐单补救，一边让经验参与下一次。点按波形，看看两条路径从哪一单分开。</p>
 <div id="rep-stats">${scoreboard()}</div>
 <div class="rep-legend"><span>退回</span><span>人工复核</span><span>复用</span><span>直接通过</span><span>连线为同一用例</span></div>
 <div id="rep-flow">${flow()}</div>
 <div id="rep-controls">${playback()}</div>
 <div id="rep-now" aria-live="polite">${now()}</div></div>
 <aside id="rep-choices" aria-label="实验设置">${controls()}</aside></div>
 <div class="lab-foot"><span>教学模拟　/　数字由逐单工时相加，未使用企业实测数据。</span>${button('逐单核算与原稿依据', 'repMore', 'ArrowDown')}</div>
 ${more()}</main></div>`
}
export function mountReplay() {
  scrub($('#rep-flow'))
  const check = matchMedia('(max-width:620px)')
  const update = () => replace('#rep-flow', flow())
  check.addEventListener('change', update)
  return () => {
    check.removeEventListener('change', update)
    pause()
  }
}
