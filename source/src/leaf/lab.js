import { $, $$, ico, pad, reduce } from '../ui.js'
import { on, save, state, modal, top, chime, action, refs } from '../core.js'
import { timeCost, types } from '../replay-math.js'
import { proof, claims, firstReturn, treatment, compare } from './counter.js'
import { formatVersion, newId, today } from './ledger.js'
import { nav, attach, entries, turn, bound } from './binding.js'
import { chronos } from './chronos.js'

const defaults = () => ({ part: 0, guess: -1, k: 1, policy: 3 })
let scene = null,
  dial = null,
  current,
  readings,
  wager
const aim = () => (wager.part === 3 ? [1, wager.policy] : wager.part === 2 ? [1, 3] : [0, 3])
const restart = () =>
  `<button data-do="wReset" class="reset-wager">${ico('RotateCcw', 15)} 重新押一次</button>`
const threshold = { all: firstReturn(3, 0), test: firstReturn(3, 1), wait: firstReturn(4, 1) }
export const isTrial = () =>
  location.hash === '#leaf/trial' || (location.hash === '#leaf' && !entries().length)
const showNumber = (n) => `<em>${n}</em>`
function score() {
  const [a, b] = aim().map((i) => readings[i])
  const t = b.minutes - a.minutes
  return `<p class="work-diff" aria-live="polite"><strong>${t === 0 ? '工时持平' : (t > 0 ? '多用 ' : '少用 ') + Math.abs(t) + ' 分钟'}</strong><span>退回${compare(a.escaped, b.escaped, '单')}</span></p>`
}
function outcome() {
  const k = wager.k,
    wait = wager.policy === 4
  const n = wait ? threshold.wait : threshold.test
  const future = readings[4].minutes - readings[3].minutes
  return `${score()}<p class="w-caveat">和只人审比，${wait ? '等一次再写' : '每次都写'}从第 <b>${n}</b> 次出现起才省时。${wait ? (k === 1 ? '只写出错的订单号，工时刚好持平。' : future < 0 ? '这批比立即写少用 ' + -future + ' 分钟。' : future > 0 ? '这批立即写反而少用 ' + future + ' 分钟。' : '两种写法工时相同。') : '改用最初的甲作对照，门槛却是第 <b>' + threshold.all + '</b> 次。'}</p>`
}
function story() {
  let { part, guess, k, policy } = wager
  const step = `<div class="lesson-index"><i></i>教学演算 <span> / </span> ${pad(part + 1)} <small>— 04</small></div>`
  const next = (title, i) =>
    `<button data-do="wStep:${i}" class="primary">${title}${ico('ArrowRight', 19)}</button>`
  const prev = part
    ? `<button class="step-back" data-do="wStep:${part - 1}">${ico('ArrowLeft', 16)} 上一步</button>`
    : ''
  if (part === 0)
    return `${step}<h1 tabindex="-1">少退了 ${showNumber(19)} 单，<br>就更省时吗？</h1>
 <p class="lesson-lede">同一批 24 单，甲等客户退回再补救。乙遇到陌生字段先交人核对，出错或核对过就写成用例，下次先测。</p>
 <div class="choose-claim"><p>把写用例的时间也算上，你猜乙会<span>……</span></p>
 <div>${claims.map((s, i) => `<button data-do="wGuess:${i}" ${guess === i ? 'aria-pressed="true"' : ''}>${s} ${ico('ArrowUpRight', 16)}</button>`).join('')}</div></div>
 <p class="lesson-low">用时可以逐单核对。${wager.guess !== -1 ? '上次猜的是「' + claims[wager.guess] + '」。' : '先选一次，看看账会怎么变。'}</p>`
  if (part === 1)
    return `${step}<h1 tabindex="-1">乙多花了<br>${showNumber(36)} 分钟。</h1>
 <p class="lesson-lede">你猜乙会${claims[guess]}。甲用了 204 分钟，乙用了 240 分钟。乙写了 19 条用例，这一批只复用了 1 次。</p>
 <p class="lesson-ask">乙还多做了一件事。<br>如果保留人审，单独拿掉用例呢？</p>
 <div class="w-turn">${next('只拿掉用例', 2)} ${prev}</div>`
  if (part === 2)
    return `${step}<h1 tabindex="-1">用例只多拦下<br>${showNumber(1)} 单退回。</h1>
 <p class="lesson-lede">只开人审，退回已从 20 单降到 2 单，只用 96 分钟。再添用例，退回降到 1 单，多花 144 分钟。</p>
 <p class="lesson-ask">假如明天，这些陌生字段又来了呢？</p>
 <div class="w-turn">${next('让同一字段再来', 3)}<button data-do="wSplit" class="w-inline">换个拆法 ${ico('ArrowUpRight', 14)}</button></div>
 <div class="lesson-low">${prev}</div>`
  return `${step}<h1 class="question-last" tabindex="-1">再来几次，才值得？</h1>
 <p class="lesson-lede">仍是 24 单。18 单涉及陌生字段。只改库位码出现的次数，其余陌生字段各出现一次。比较时两组都先人审。</p>
 <div class="w-setting">
 <label for="repeat-n">库位码出现 <output id="repeat-k" for="repeat-n">${k} 次</output></label>
 <input id="repeat-n" type="range" min="1" max="18" step="1" aria-label="库位码出现次数" value="${k}" style="--fill:${((k - 1) / 17) * 100}%" data-sweep="y">
 <div class="w-policies"><button data-do="wPolicy:3" aria-pressed="${policy === 3}">首次就写</button><button data-do="wPolicy:4" aria-pressed="${policy === 4}">再来才写</button>
 <button data-do="wRules" class="explain" aria-label="说明规则">${ico('Info', 17)}</button></div>
 </div>
 <div class="w-outcome">${outcome()}</div>
 <div class="w-turn">${action('夹进书里', 'wAttach')}<button data-do="wSplit" class="w-inline">看五种做法 ${ico('ArrowUpRight', 14)}</button></div>
 <div class="lesson-low">${prev}<span>仅保存演算　·　<a href="#leaf/duet">叠读两封样信 ${ico('ArrowUpRight', 14)}</a></span></div>`
}
function comparison() {
  const [a, b] = aim().map((i) => readings[i])
  const blind = wager.part === 0
  const outer = blind ? '甲 · ' + a.label : a.label
  const inner = blind ? '乙 · ' + b.label : b.label
  const number = (t) => (blind ? t.escaped + ' 单退回' : t.minutes + ' 分钟')
  return `<div class="rim-caption"><div><span>外圈</span>${outer}<em>${number(a)}</em></div><i></i><div><span>内圈</span>${inner}<em>${number(b)}</em></div></div>
 <button data-do="wInspect" class="tally-key">${blind ? '<u></u>朱珠代表退回，浅色珠代表通过' : '<u></u>朱珠为退回，珠子越靠外越耗时'} <i></i> 点珠查账 ${ico('ArrowUpRight', 15)}</button>`
}
export function wagerView() {
  wager = state.wager ? { ...state.wager } : defaults()
  readings = proof(wager.part === 3 ? wager.k : 1)
  return `<div class="leaf-frame nocturne" data-part="${wager.part}">${nav(0)}
 <main class="night-bench" id="main"><div class="night-page">${story()}</div>
 <div class="movable">
 <div class="tally-well">
 <canvas class="tally" width="1080" height="1080" tabindex="0" role="button" aria-label="逐单核对两种做法"></canvas>
 <span class="tally-equivalent visually-silent"></span>
 <div class="tally-lens" aria-hidden="true"></div></div>
 <div class="dial-notes">${comparison()}</div>
 </div></main>
 <footer class="night-foot"><button data-do="wRules">${ico('Info', 17)} 计时规则与依据</button>
 <span id="again">${wager.part ? restart() : '同批任务　·　两套做法　·　逐单计时'}</span><a href="#leaf/write">带自己的事来写 ${ico('PenLine', 16)}</a></footer></div>`
}
function update(instant = false) {
  readings = proof(wager.part === 3 ? wager.k : 1)
  state.wager = { ...wager }
  save()
  scene.dataset.part = wager.part
  const [a, b] = aim().map((i) => readings[i])
  if (instant) {
    $('#repeat-k').textContent = wager.k + ' 次'
    $('.w-outcome').innerHTML = outcome()
    const input = $('#repeat-n')
    input.value = wager.k
    input.setAttribute('aria-valuetext', wager.k + ' 次')
    input.style.setProperty('--fill', ((wager.k - 1) / 17) * 100 + '%')
    $$('.w-policies button[aria-pressed]').forEach((el, i) =>
      el.setAttribute('aria-pressed', String(wager.policy === i + 3))
    )
  } else {
    $('.night-page').innerHTML = story()
    $('#again').innerHTML = wager.part ? restart() : '同批任务　·　两套做法　·　逐单计时'
    $('.night-page h1').focus({ preventScroll: true })
    if (!reduce())
      $('.night-page').animate(
        [
          { opacity: 0.3, transform: 'translateY(7px)' },
          { opacity: 1, transform: 'none' }
        ],
        { duration: 340, easing: 'cubic-bezier(.16,.7,.25,1)' }
      )
    if (innerWidth < 861) scrollTo({ top: 0, behavior: 'instant' })
  }
  $('.dial-notes').innerHTML = comparison()
  dial.update(a, b, wager.part === 0, instant)
}
function inspect(i = -1) {
  current = i >= 0 && i < 24 ? i : 0
  const [a, b] = aim().map((x) => readings[x])
  const s = a.steps[current],
    t = b.steps[current],
    blind = wager.part === 0
  const line = (group, order) => `<div class="spindle-row">
 <div><b>${group.label}</b><i>${order.miss ? '客户退回' : '验收通过'}</i></div>
 ${blind ? '' : `<p>${types[order.kind]}${order.learn ? '，写入用例' : ''}${order.valid ? '，调用第 ' + order.origin + ' 单的记录' : ''}</p><small>${timeCost(order)} ＝ ${order.time} 分钟</small>`}
 </div>`
  modal(
    'spindle',
    top('第 ' + pad(current + 1) + ' 单　' + s.title, '逐单核对') +
      `<div class="spindle-paper">
 <div class="order-ink"><small>原始字段</small><em>${s.raw}</em>${ico('ArrowRight', 17)}<small>应交付</small><em>${s.expected}</em><small>${typeof s.expected === 'string' ? '文本' : '数字'}</small></div>
 ${line(a, s)}${line(b, t)}
 <p>${blind ? '先猜总工时。揭晓后可以回来看这一单的时间明细。' : '这一单截至当前的累计工时为 ' + s.minutes + ' 和 ' + t.minutes + ' 分钟。'}</p>
 <div class="minute-steps"><button data-do="wOrder:-1" ${current === 0 ? 'disabled' : ''}>${ico('ChevronLeft', 17)} 上一单</button><label><span class="visually-silent">选择订单号</span><select id="order-pick">${a.steps.map((d, i) => `<option value="${i}" ${i === current ? 'selected' : ''}>${pad(i + 1)}　${d.title}</option>`).join('')}</select></label><button data-do="wOrder:1" ${current === 23 ? 'disabled' : ''}>下一单 ${ico('ChevronRight', 17)}</button></div>
 </div>`
  )
  $('#order-pick').onchange = (e) => inspect(+e.target.value)
}
function table() {
  const { k, part } = wager
  const [a, g, l, b] = readings
  const n = part === 3 ? k : 1
  const f = (x, y) => `退回${compare(x.escaped, y.escaped, '单')}，用时${compare(x.minutes, y.minutes)}`
  modal(
    'w-explain',
    top('先动哪一步，差别很大', '同一批 24 单') +
      `<div class="fold-text">
 <p>库位码出现了 ${n} 次。用例的作用取决于拿什么作对照。下表的每一行都从空白记录开始。</p>
 <table class="what-if"><thead><tr><th>做法</th><th>总分钟</th><th>退回</th><th>写入</th><th>复用</th></tr></thead>
 <tbody>${readings.map((r) => `<tr><th>${r.label}</th><td>${r.minutes}</td><td>${r.escaped}</td><td>${r.learned}</td><td>${r.reused}</td></tr>`).join('')}</tbody></table>
 <h3>先有人审，再加用例</h3><p>从「先人审」到「人审并写」，${f(g, b)}。</p>
 <h3>先有用例，再加人审</h3><p>从「只写用例」到「人审并写」，${f(l, b)}。</p>
 <p>两条路径都从「只补救」走到「人审并写」，合计${f(a, b)}。单独环节的差额会随起点改变。两者合用时可能互相替代，也可能互相补足。</p>
 <h3>再来才写</h3><p>${treatment[4][1]} 次数只用当时已见到的信息，统计次数本身的开销没有另算。</p>
 <p>只比较这 24 单，还没有把流失、信任或未来批次算进来。对照读 ${refs(42, 43, 98)}</p></div>`
  )
}
on('wRules', () =>
  modal(
    'w-explain',
    top('一单怎样计时', '演算假设　·　编者设计') +
      `<div class="fold-text">
 <p>同一批 24 单，起初有 2 个订单号、4 个商品数量和 18 个各不相同的陌生编码。每单只核对一个字段。订单号和编码要保留前导零，数量需要转为数字。</p>
 <h3>五项时间相加</h3>
 <p>每单基础 1 分钟。退回补救加 9 分钟，先交人审加 3 分钟，写一条用例加 8 分钟，调用旧用例回测加 1 分钟。按总工时计，不估算排队或并发。先人审和用例一旦生效，都假定能判断正确。</p>
 <p>初始处理一律转数字。先人审只拦陌生字段。若有同类用例则直接回测，不重复人审。延后写入时，只依靠已经出现过的字段做判断。</p>
 <h3>边界从哪里来</h3>
 <p>原稿第 22、43、98 页给出经验复用与分账的线索。订单、工时和结果均为教学设定。原稿没有给出本演算的次数门槛。</p>
 <div>${refs(22, 43, 98, 105)}</div>
 <p>进入平行实验，可另外改变人工核对、字段策略或单条用例的成本。</p>
 <a href="#replay" class="alink">进入平行实验 ${ico('ArrowUpRight', 16)}</a></div>`
  )
)
on('wInspect', () => inspect())
on('wOrder', (d) => {
  inspect(current + Number(d))
  $('.minute-steps button[data-do="wOrder:' + d + '"]')?.focus({ preventScroll: true })
})
on('wSplit', table)
on('wGuess', (d) => {
  wager.guess = +d
  wager.part = 1
  chime(1)
  update()
})
on('wStep', (d) => {
  wager.part = +d
  chime(3 + +d)
  update()
})
on('wPolicy', (d) => {
  wager.policy = +d
  update(true)
  chime(+d)
})
on('wReset', () => {
  wager = defaults()
  update()
})
on('wAttach', () => {
  const old = entries().find(
    (x) =>
      !x.received &&
      x.record.kind === 'lab' &&
      x.record.guess === wager.guess &&
      x.record.k === wager.k &&
      x.record.policy === wager.policy
  )
  if (old) {
    turn(bound(old.record.id))
    return
  }
  attach({
    v: formatVersion,
    id: newId(),
    kind: 'lab',
    from: 22,
    to: 98,
    when: today(),
    parent: '',
    guess: wager.guess,
    k: wager.k,
    policy: wager.policy
  })
})
export function mountWager() {
  scene = $('.nocturne')
  dial = chronos($('.tally'), inspect)
  const [a, b] = aim().map((i) => readings[i])
  dial.update(a, b, wager.part === 0)
  scene.oninput = (e) => {
    if (e.target.matches('#repeat-n')) {
      wager.k = Number(e.target.value)
      update(true)
    }
  }
  return () => {
    scene.oninput = null
    dial.drop()
    dial = null
    scene = null
  }
}
