import { $, $$, ico } from '../ui.js'
import { state, save, run, top, modal, refs, audioOn } from '../core.js'
import { nav } from '../leaf/binding.js'
import { instrument, cabinet } from './trace.js'
import { lastQuarter, pairs, meter, interventions } from './strings.js'
import { ear } from './ear.js'
const roman = ['Ⅰ', 'Ⅱ', 'Ⅲ']
const deltaName = (d) => (d === 0 ? '不变' : (d < 0 ? '−' : '+') + Math.abs(d) + '%')
const graphTitle = '第 8 季存量 M'
const round = (m) => m.toFixed(3)
const controls = `<div class="bridge-set" role="group" aria-label="第八季末，一次增减">
 <button data-tug="-10">减去 10%</button><button data-tug="0">回原位</button><button data-tug="10">增加 10%</button>
 </div>`
const panel = (split) => `<section class="strings">
 <div class="osc-caption"><span class="tug-clock">${graphTitle}</span><span class="tug-status"></span></div>
 ${cabinet()}
 <div class="readout" aria-live="polite" aria-atomic="true"></div>
 </section>
 <section class="tine">
  <div class="fork-pre">第 91 页　/　${split ? '第二问' : '第一问'}　·　推演</div>
  <h1 tabindex="-1">${split ? '再拨一次，<br>能分开吗？' : '一条直线，<br>几种可能？'}</h1>
  <p class="fork-lead">${split ? '这次两家都取 γ = 1。甲的连接更密，乙的生成效率更高。效率 λ 乘密度 ρ，恰好一样。' : '三家公司的可复用资产指数，连续八季停在 1。它们积累经验的方式，也一样吗？'}</p>
  <div class="fork-trial">
  ${
    split
      ? `<div class="pick-density"><span>从第八季末起，改变两家的密度 ρ</span>
  <div class="fork-ratios" role="group" aria-label="关系密度变化">${interventions.map((s, i) => `<button data-retune="${i}">${s}</button>`).join('')}</div>
  </div>`
      : `<button class="turn-drum" data-wait>再等八季 ${ico('ArrowRight', 17)}</button>`
  }
  <div class="tug-intro">${split ? '也可以同时拨动两家的存量。' : '试着上下拨动红钮，只改变一次存量。'}</div>
  ${controls}</div>
  <div class="fork-reading" role="status"></div>
 </section>`
const foot = (split) => `<footer class="night-foot fork-foot">
 <a href="${split ? '#leaf/tone' : '#6/contrast'}">${ico('ArrowLeft', 15)} ${split ? '第一问' : '第六章　递归资本'}</a>
 <div><button data-ear aria-pressed="false">${ico('Volume2', 15)}<span>逐条听</span></button><button data-calculation>读数与算法 ${ico('ArrowUpRight', 15)}</button></div>
 <a class="fork-next" href="${split ? '#leaf/time' : '#leaf/tone/pair'}">${split ? '再查一次凭据' : '还有两条重在一起'} ${ico('ArrowRight', 15)}</a></footer>`
export function tonePage(parts) {
  const split = parts[2] === 'pair'
  return {
    body: `<div class="leaf-frame fork-view nocturne${split ? ' two-tines' : ''}">${nav(-1)}
 <main class="tuning" id="main">${panel(split)}</main>${foot(split)}</div>`,
    title: split ? '两种调整' : '拨动一条直线',
    night: true,
    start: () => mount(split)
  }
}
function detail(split, delta, mode) {
  const rows = lastQuarter(split, delta, mode)
  const names = split ? ['甲', '乙'] : rows.map((r) => 'γ ' + r.gamma.toFixed(2))
  const table = `<table class="fork-table"><caption>存量指数 M　·　第八季末${delta ? '一次调整 ' + deltaName(delta) : '不改存量'}</caption>
 <thead><tr><th scope="col">季度</th>${names.map((n) => `<th scope="col">${n}</th>`).join('')}</tr></thead>
 <tbody>${Array.from({ length: 9 }, (_, i) => {
   const col = split ? pairs(delta, mode, i) : meter(delta, i)
   return `<tr><th scope="row">${i ? 'Q' + (i + 8) : 'Q8 后'}</th>${col.map((r) => `<td>${r.end.toFixed(4)}</td>`).join('')}</tr>`
 }).join('')}</tbody></table>`
  modal(
    'shift-hint fork-hint',
    top('拨动一条直线', '第 91 页　/　编者假设') +
      `<div class="shift-proof">
 <h3>第八季末只拨一次</h3>
 <p>用第 91 页方程，令资源 C 和能力 H 都等于 1。生成系数 A 就是效率 λ 乘关系密度 ρ，损失系数 μ 固定为每季 0.30。存量 M 取无量纲指数。</p>
 <p class="string-law">dM/dt = λρ M<sup>γ</sup> − 0.30 M</p>
 <p>最初 M = 1，A = 0.30，生成和耗散刚好抵消。只要这些条件不变，任意 γ 都能画出这条直线。第八季结束时把存量一次加减 0 至 20%，再按方程演算八季。${refs(91, 101, 102)}</p>
 ${
   split
     ? `<h3>同减两成，与改成同一个值</h3>
 <p>两家都取 γ = 1。甲的 λ 为 0.30，原来的 ρ 为 1。乙的 λ 为 0.50，原来的 ρ 为 0.60。在模型里只要这两项的乘积相同，给存量同样的改动，两条线始终重合。</p>
 <p>各降两成，ρ 变为 0.80 和 0.48，两个乘积仍同为 0.24。把两家的 ρ 都改成 0.60，乘积分成 0.18 与 0.30。调整都从第八季末起保持到结束。现实中要分清这两项，还要另有测量或能独立改变其中一项的试验。</p>
 <p>当前选的是「${interventions[mode]}」。按 M(t) = M(8⁺) × exp[(λρ − 0.30) × (t − 8)] 计算。</p>`
     : `<h3>三种递归指数，三种走法</h3>
 <p>λ 为 0.30，ρ 为 1。γ 依次取 0.50、1.00、1.30。M 偏离 1 一点时，第一条往 1 靠，第二条留在新位置，第三条离 1 越来越远。向下拨一次，会看见偏离也能往坏处放大。${refs(101, 105)}</p>
 <p>γ 不等于 1 时，令 u = M<sup>1−γ</sup>，解线性方程 u′ = (1 − γ) × (0.30 − 0.30u)。γ 等于 1 时导数为零。读数按解析解计算，图上只画到第十六季。</p>`
 }
 ${table}
 <h3>为什么听得出来？</h3>
 <p>「逐条听」依次播放每一行从第八季末到第十六季的变化。每条用约两秒。存量为 1 时音高约为 294 赫兹，频率按存量成比例变化。数据和图形也可以静音阅读。</p>
 <p>故事中的企业、干预幅度和参数由编者设定。曲线只区分这几组假设。实际经营中很难精确固定其他条件。勿将其用作估计企业参数的工具。${refs(107, 108)}</p></div>`
  )
}
function explanation(split, open, d, m) {
  if (split) {
    return [
      ['两个乘积都是 0.30。', '无论红钮停在哪儿，两家都停在同一个位置。再试「各降两成」。'],
      ['两条都下落，仍然重合。', '关系密度变成 0.80 和 0.48。乘积同为 0.24，原来的比例还在。试试第三种。'],
      ['这才分开了。', '关系密度相同，生成效率的差异就显出来了。甲的生成系数降到 0.18，乙仍是 0.30。']
    ][m]
  }
  if (!open) return ['纸上只见一条线。', '先看一看，时间能不能替你分辨。']
  if (!d) return ['等到第十六季，还是一样。', '三家都处在平衡点。再等多久，都看不出它们对变化的反应。']
  return [
    d < 0 ? '损失也会被放大。' : '三条线终于分开了。',
    d < 0
      ? '第一条逐渐恢复，第二条停在新位置，第三条跌得更深。递归指数最大的一家，这次存量最少。'
      : '第一条慢慢向 1 靠拢，第二条停在新位置，第三条继续上行。试试往下拨。'
  ]
}
function display(split, open, d, m) {
  const arr = lastQuarter(split, d, m)
  return arr
    .map((r, i) => {
      const name = split ? ['甲', '乙'][i] : 'γ ' + r.gamma.toFixed(2)
      const desc = split
        ? r.lambda.toFixed(2) + ' × ' + r.rho.toFixed(2)
        : !open
          ? '第 8 季'
          : !d
            ? '第 16 季'
            : ['往回靠', '留在新值', '越走越远'][i]
      const ink = split && i ? 2 : i
      return `<div class="tine-row str-${ink}" data-voice="${i}"><div class="str-title"><span class="fork-id" aria-hidden="true">${roman[i]}</span><i></i><span>${name}</span></div>
    <b>${round(open ? r.end : r.start)}</b><small>${desc}</small></div>`
    })
    .join('')
}

function mount(split) {
  const root = $('.fork-view'),
    summary = $('.fork-reading'),
    speaker = $('[data-ear]'),
    read = $('.readout')
  const key = split ? 'two' : 'one'
  const prev = state.tones?.[key]
  let delta = Number.isInteger(prev?.d) && Math.abs(prev.d) <= 20 ? prev.d : 0
  let mode = split && [0, 1, 2].includes(prev?.m) ? prev.m : 0
  let open = split || !!delta || !!prev?.o
  let playing = false,
    removed = false
  const glow = (i) => {
    playing = i >= 0
    for (let [j, n] of $$('[data-voice]', root).entries()) n.classList.toggle('sounding', i === j)
    speaker.setAttribute('aria-pressed', String(playing))
    $('span', speaker).textContent = playing ? '停下' : '逐条听'
  }
  const listen = ear(glow)
  const change = (d) => {
    delta = d
    open = true
    print(false, true)
  }
  const pluck = () => {
    if (audioOn && open) listen.hear(split, delta, mode)
  }
  const machine = instrument(root, split, change, pluck)
  function print(sweep, store = true) {
    listen.cancel()
    machine.trace(delta, mode, open, sweep)
    read.innerHTML = display(split, open, delta, mode)
    const [head, desc] = explanation(split, open, delta, mode)
    if (summary.dataset.last !== head) {
      summary.innerHTML = `<h2>${head}</h2><p>${desc}</p>`
      summary.dataset.last = head
    }
    $('.tug-clock', root).textContent = open ? '第 16 季存量 M' : graphTitle
    $('.tug-status', root).textContent = 'Q8　' + deltaName(delta) + ' → ' + round(1 + delta / 100)
    root.dataset.open = String(open)
    root.dataset.amount = String(delta)
    root.dataset.rate = String(mode)
    for (let b of $$('[data-tug]', root))
      b.setAttribute('aria-pressed', String(open && +b.dataset.tug === delta))
    for (let b of $$('[data-retune]', root))
      b.setAttribute('aria-pressed', String(+b.dataset.retune === mode))
    if (!split)
      $('[data-wait]', root).innerHTML = open
        ? '重看前八季 ' + ico('RotateCcw', 17)
        : '再等八季 ' + ico('ArrowRight', 17)
    speaker.disabled = !open
    if (store) {
      state.tones ??= {}
      state.tones[key] = { d: delta, o: open, m: mode }
      save()
    }
  }
  root.addEventListener('click', async (e) => {
    const b = e.target.closest('button')
    if (!b) return
    const type = b.dataset
    if (type.tug) {
      delta = +type.tug
      open = true
      print(true)
      pluck()
    } else if (type.retune) {
      mode = +type.retune
      print(true)
      pluck()
    } else if (Object.hasOwn(type, 'ear')) {
      if (playing) {
        listen.cancel()
        return
      }
      if (!audioOn) await run('sound')
      if (!removed) pluck()
    } else if (Object.hasOwn(type, 'wait')) {
      delta = 0
      open = !open
      print(true)
      if (open) pluck()
    } else if (Object.hasOwn(type, 'calculation')) {
      listen.cancel()
      if (!open) {
        open = true
        print(true)
      }
      detail(split, delta, mode)
    }
  })
  const mute = new MutationObserver(() => {
    if (!audioOn) listen.cancel()
  })
  mute.observe($('[data-do="sound"]', root), { attributes: true, attributeFilter: ['aria-pressed'] })
  print(false, false)
  return () => {
    removed = true
    mute.disconnect()
    machine.end()
    listen.cancel()
  }
}
