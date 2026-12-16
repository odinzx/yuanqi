import { $, $$, ico } from '../ui.js'
import { refs, modal, top, on } from '../core.js'
import { nav, bottom } from './binding.js'
import { sheetId } from './ledger.js'
import { choices, rule, readChoice, within, textile, sight, coords, frame } from './swatches.js'
const example = [
  ['一次', 1, 8, 0],
  ['第二次', 2, 8, 0],
  ['第六次', 6, 8, 0],
  ['愿多花 8 分钟', 2, 8, 8]
]
const label = (key, title, unit, max, min = 0) =>
  `<label for="weave-${key}"><span>${title}<output for="weave-${key}"></output></span><input id="weave-${key}" type="range" aria-label="${title}，${unit}" min="${min}" max="${max}" step="1"></label>`
const body = () => `<div class="leaf-frame paper-room in-register loom">${nav(-1)}
<main id="main" class="weave">
<div class="weave-intro">
<div class="quiet-index">教学演算　/　306 种情形</div>
<h1 tabindex="-1">少退一单，<br>愿多花多久？</h1>
<p>只人审，24 单用 96 分钟，退回 2 单。两种写法都只退 1 单。先挑用时较短的写法。如果工时超过了你给的上限，就只做人审。</p>
<div class="weave-cap">${label('allow', '我最多愿意多花', '分钟', 24)}</div>
<div class="weave-read" aria-live="polite" aria-atomic="true"></div>
<div class="revisit"><a id="to-slice" href="#leaf/duet">${ico('ArrowLeft', 16)} 把这组数带回折线图</a><button data-do="matrixKey">怎么算 ${ico('Info', 15)}</button></div>
</div>
<figure class="copper woven">
<figcaption class="weave-label"><span>每条用例用时 ↑ 分钟</span><span>库位码出现次数 →</span></figcaption>
<svg class="weft" viewBox="${frame}" role="img" aria-label="在 306 种工作条件下的选法，可用下方两根滑杆逐格读数。"><g class="threads"></g><g class="pinpoint"></g></svg>
<div class="zipper">${label('cost', '写一条', '分钟', 16)}${label('k', '库位码出现', '次', 18, 1)}</div>
<div class="weave-types"></div>
</figure>
<div class="thread-route"><p>试试第二次。刚好要写新用例，工时反而上升。</p>${example.map(([label], i) => `<button data-pick="${i}">${label}</button>`).join('')}</div>
</main>${bottom()}</div>`
export function loomPage(parts) {
  const a = parts[4],
    b = parts[5]
  const route = sheetId(a) && sheetId(b) ? a + '/' + b : 'play'
  return {
    body: body(),
    title: '少退一单，愿多花多久',
    start: () => {
      let k = within(parts[2], 1, 18, 2),
        cost = within(parts[3], 0, 16, 8),
        allow = 0,
        last = -1
      const svg = $('.weft')
      const input = (id, v, unit) => {
        const slider = $('#weave-' + id)
        slider.value = v
        slider.setAttribute('aria-valuetext', v + ' ' + unit)
        slider.style.setProperty('--fill', (100 * (v - Number(slider.min))) / (slider.max - slider.min) + '%')
        $('output[for="weave-' + id + '"]').textContent = v + ' ' + unit
      }
      const update = () => {
        if (last !== allow) {
          const { ink, totals } = textile(allow)
          $('.threads').innerHTML = ink
          $('.weave-types').innerHTML = choices
            .map((s, i) => `<div><i class="thread-t${i}"></i>${s} <b>${totals[i]}</b></div>`)
            .join('')
          last = allow
        }
        input('k', k, '次')
        input('cost', cost, '分钟')
        input('allow', allow, '分钟')
        $('.pinpoint').innerHTML = sight(k, cost)
        const v = rule(k, cost, allow)
        const label = v.pick === 3 ? '两种写法都可以' : choices[v.pick]
        $('.weave-read').innerHTML =
          `<div><span>${cost} 分钟 / 条　·　出现 ${k} 次</span><strong>${label}</strong></div><p>${readChoice(v)}</p><dl>${v.minutes.map((m, i) => `<div><dt>${choices[i]}</dt><dd>${m} 分钟</dd></div>`).join('')}</dl>`
        $('#to-slice').href = '#leaf/duet/' + route + '/' + k + '/' + cost
        $$('[data-pick]').forEach((x, i) =>
          x.setAttribute('aria-pressed', String(example[i].slice(1).join() === [k, cost, allow].join()))
        )
      }
      $('#weave-cost').oninput = (e) => {
        cost = +e.target.value
        update()
      }
      $('#weave-allow').oninput = (e) => {
        allow = +e.target.value
        update()
      }
      $('#weave-k').oninput = (e) => {
        k = +e.target.value
        update()
      }
      $$('[data-pick]').forEach(
        (b, i) =>
          (b.onclick = () => {
            ;[, k, cost, allow] = example[i]
            update()
          })
      )
      let pen = null
      const move = (e) => {
        if (e.pointerId !== pen) return
        const r = svg.getBoundingClientRect()
        const [a, b] = coords((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height)
        if (k === a && cost === b) return
        k = a
        cost = b
        update()
      }
      svg.onpointerdown = (e) => {
        if (!e.isPrimary || e.button !== 0) return
        pen = e.pointerId
        svg.setPointerCapture(pen)
        move(e)
      }
      svg.onpointermove = move
      svg.onpointerup = svg.onpointercancel = () => (pen = null)
      update()
      return () => (pen = null)
    }
  }
}
on('matrixKey', () =>
  modal(
    'leaf-help',
    top('给一单退回划个上限', '306 种情形　·　编者实验') +
      `<div class="fold-text">
<p>这张表沿用两封样信。每格是一批 24 单，18 单遇到陌生字段。横向改变其中同一种库位码的出现次数，纵向改变写一条用例所花的分钟数。点按图案或用两根滑杆读数。图下的数字是格数，不代表真实业务的概率。</p>
<h3>先选能少退一单的做法</h3>
<p>已知字段有错先记录。陌生字段可以首次就写，也可以第二次才写。两种都先人审，都只退一单。挑工时更短的那个，一样快就保留两种。只要它不超过 96 分钟加上你的额度，便采用它。否则只人审，退回两单。</p>
<h3>为什么只让多花 24 分钟？</h3>
<p>这张表里，两种写法中较快的那一种最多用 120 分钟。库位码出现两次、每条写 16 分钟时就有这笔开销。额度达到 24 分钟，所有格子都能少退一单。真实的容忍度要由你来定。</p>
<p>工时已含返工。额度反映你的偏好，不会再加进总工时。没有推算客户损失、未来复用、事故风险或因果效应。教学条件中，人审与复用不会出错，识别重复不计时。条件变化，结论需要重算。</p>
<p>回到原稿 ${refs(22, 43, 98, 105)}</p></div>`
  )
)
