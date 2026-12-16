import { $, $$, ico, pad, reduce } from '../ui.js'
import { chime, refs, modal, top, on } from '../core.js'
import { attach, entries, bound, nav, turn, plateLink } from './binding.js'
import { formatVersion, today, newId } from './ledger.js'
import { pendants, printLabels, turnTags } from './ticket.js'
import { options, switches, audit, selected, keep, answer } from './shift-table.js'

const arrow = ico('ArrowRight', 18)
const steps = ['两张纸签', '交接旧例', '核对新班']
const back = (n, s) =>
  `<button class="shift-back" data-shift-step="${n}">${ico('ArrowLeft', 15)} ${s}</button>`
const footer = (i) =>
  `<footer class="leaf-tail shift-foot">${i === 0 ? `<a href="#3">${ico('ArrowLeft', 15)} 第三章<span class="shift-full">判断</span></a>` : back(i - 1, steps[i - 1])}<button type="button" data-do="shiftPages" class="in-paper">${ico('Download', 15)} <span class="shift-full">双人纸上实验 · PDF</span><span class="shift-tiny">纸上版</span></button><button type="button" data-do="shiftRule">题设<span class="shift-full">与原页</span> ${ico('ArrowUpRight', 15)}</button></footer>`
const body = (n) => `<div class="leaf-frame paper-room shift-room" data-level="${n}">${nav(-1)}
<main id="main" class="shift-desk"></main><div class="shift-floor">${footer(n)}</div></div>`
const chapter = (n) => `<div class="quiet-index">换班　/　教学演算　${pad(n + 1)}　${steps[n]}</div>`
const greeting = `<section class="shift-greeting">
<div class="ticket-copy">${chapter(0)}
<div class="ticket-question"></div>
</div>
<div class="ticket-art" role="button" tabindex="0">${pendants()}<span class="turn-cue"></span></div>
<div class="ticket-buttons"></div>
</section>`

const initial = `<h1 tabindex="-1">两个 <i>007</i>，<br>写法一样吗？</h1>
<p>程序收到两次相同的输入。它只看得见三个字符 <span>007</span>，每次都得用同一条规则。你会怎么写？</p>`
const answers = ['原样写成 007', '写成数字 7', '先问一句']
const feedback = [
  ['有一张加不了。', '纸签要印够三位，文本 007 正好。台账只收能相加的数字，这一张没通过。'],
  ['有一张少了两个零。', '数字 7 能进台账。同一份件数印上吊牌时，左边的两个零得留着。'],
  ['要写到哪儿？', '两张都记件数。吊牌要印够三位，台账要能直接相加。这次只要多问一句去向。']
]
const questionBlock = (n) =>
  n === null
    ? initial
    : `<h1 tabindex="-1">${['台账里，<br>加不起来。', '吊牌上，<br>少了两个零。', '这行字，<br>要写到哪儿？'][n]}</h1><p>${feedback[n][1]}</p>`
const optionsBlock = (n) =>
  n === null
    ? `<div class="shift-answers" role="group" aria-label="两次都用同一条规则">${answers.map((a, i) => `<button type="button" data-vote="${i}">${a} ${ico('ArrowUpRight', 14)}</button>`).join('')}</div>`
    : `<div class="ticket-finding"><span>吊牌印文本 007</span><i></i><span>台账记数字 7</span></div>
 <div class="shift-tools"><button class="primary" data-shift-step="1">给下一班留一张表 ${arrow}</button><button class="shift-soft" data-vote="-1">再选一次</button></div>`
function invite(root, pick) {
  root.innerHTML = greeting
  const q = $('.ticket-question'),
    b = $('.ticket-buttons'),
    art = $('.ticket-art')
  const populate = (n, first = false, hand = false) => {
    q.innerHTML = questionBlock(n)
    b.innerHTML = optionsBlock(n)
    art.setAttribute('aria-description', n === null ? '翻开两张纸签，问去向' : '翻回正面，再选一次')
    $('.turn-cue', art).textContent = n === null ? '拖动纸签　·　看背面' : '拖动纸签　·　回正面'
    turnTags(art, n !== null, first)
    if (!first) {
      if (!hand) q.querySelector('h1').focus({ preventScroll: true })
      chime(n === null ? 0 : n + 1)
    }
    $$('[data-vote]', b).forEach(
      (el) =>
        (el.onclick = () => {
          const choice = +el.dataset.vote
          pick(choice === -1 ? null : choice)
          populate(choice === -1 ? null : choice)
        })
    )
  }
  let down,
    progress = 0,
    ignoreUntil = 0
  const planes = $$('.ticket-swivel', art)
  const lock = () => {
    for (const el of planes) el.style.removeProperty('transform')
  }
  const finish = (accepted) => {
    const next = accepted ? (pick() === null ? 2 : null) : pick()
    const from = pick() === null ? progress : 1 - progress
    pick(next)
    lock()
    if (accepted) populate(next, true)
    if (!reduce())
      planes.forEach((el, i) => {
        const to = next === null ? 0 : 1,
          sign = i ? 1 : -1
        el.animate(
          [
            { transform: 'rotateY(' + sign * 180 * from + 'deg)' },
            { transform: 'rotateY(' + sign * 180 * to + 'deg)' }
          ],
          { duration: 170 + Math.abs(to - from) * 355, easing: 'cubic-bezier(.28,.75,.23,1)' }
        )
      })
    if (accepted) chime(next === null ? 0 : 2)
    down = null
    progress = 0
  }
  art.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return
    down = { x: e.clientX, y: e.clientY, id: e.pointerId }
    progress = 0
    art.setPointerCapture(e.pointerId)
  }
  art.onpointermove = (e) => {
    if (e.pointerId !== down?.id) return
    const dx = Math.abs(e.clientX - down.x),
      dy = Math.abs(e.clientY - down.y)
    if (dx < 6 && !progress) return
    if (dy > dx * 1.3 && !progress) {
      down = null
      return
    }
    progress = Math.min(1, dx / (art.clientWidth * 0.3))
    if (!reduce())
      planes.forEach((el, i) => {
        el.getAnimations().forEach((a) => a.cancel())
        el.style.transform =
          'rotateY(' + (i ? 1 : -1) * 180 * (pick() === null ? progress : 1 - progress) + 'deg)'
      })
  }
  art.onpointerup = (e) => {
    if (e.pointerId !== down?.id) return
    if (progress) {
      ignoreUntil = performance.now() + 350
      finish(progress >= 0.42)
    }
    down = null
  }
  art.onpointercancel = art.onlostpointercapture = (e) => {
    if (e.pointerId === down?.id) {
      if (progress) finish(false)
      down = null
    }
  }
  const turnByHand = () => {
    const next = pick() === null ? 2 : null
    pick(next)
    populate(next, false, true)
  }
  art.onclick = (e) => {
    if (!e.detail || performance.now() > ignoreUntil) turnByHand()
  }
  art.onkeydown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      if (!e.repeat) turnByHand()
    }
  }

  populate(pick(), true)
  printLabels(art)
}
const labels = { correct: '写对', wrong: '写错', conflict: '有分歧', missing: '无旧例' }
const col = (m) =>
  m === 7
    ? '三栏全留'
    : m
      ? keep(m)
          .map((e) => e.title)
          .join('＋')
      : '只看原值'
const saveText = '把这次演算夹进书里'
const stateText = (m) =>
  [
    '四张相同的原值，旧例里却有两种写法。还缺一条区分它们的线索。',
    '货号一律照抄。件数要看送往哪里，只记栏目还分不出来。',
    '吊牌一律印三位。到了台账，还要分货号和件数。',
    '货号保留原文，件数按用途区分。即使换了值班人，这两栏也没变。',
    '原来只有晚班往台账里写件数。换班后，程序还以为晚班总在写数字。',
    '原来早班的件数都去印吊牌，晚班没写过货号。现在两件事都变了。',
    '旧表把台账里的早班认成货号，晚班认成件数。换班后恰好写反。',
    '档案里明明有相同用途的旧例。坚持班次也相同，换班的六张就查不到了。'
  ][m]
const order = (a) => a.fresh.results.map(({ status }) => `<i class="run-${status}"></i>`).join('')
const cases = (first) => `<section class="eight-runs" aria-labelledby="eight-title">
<div class="eight-intro"><div class="quiet-index">复验　/　同一批十二张</div>
<h2 id="eight-title" tabindex="-1">八种留法，<br>哪几种经得起换班？</h2>
<p>每一行都只用原班的十二张单子制表，再到新班试。点一行，回到那张表逐单看。</p>
<div class="run-key"><span><i class="run-correct"></i>写对</span><span><i class="run-wrong"></i>写错</span><span><i class="run-conflict"></i>有分歧</span><span><i class="run-missing"></i>无旧例</span></div>
<p class="eight-tip">档案可以多记。调取旧例时，哪些条件必须相同？</p>
</div>
<div class="cases-sheet">
<div class="case-run case-guides"><span>原值以外</span><span>原班写对</span><span>换班后 · 第 01 至 12 张</span><span>新班写对</span></div>
${switches
  .map((m) => {
    const v = audit(m),
      title = (m ? col(m) : '无') + (m === first ? '　初选' : '')
    return `<button class="case-run" data-setting="${m}" aria-description="${title}，原班写对 ${v.before.ready} 张，新班写对 ${v.fresh.correct} 张，写错 ${v.fresh.wrong} 张，待审 ${v.fresh.review} 张"><span>${m ? col(m) : '无'}${m === first ? '<em>初选</em>' : ''}</span><span>${v.before.ready}</span><span class="run-track" aria-hidden="true">${order(v)}</span><span>${v.fresh.correct} ${ico('ArrowUpRight', 13)}</span></button>`
  })
  .join('')}
<p class="run-note">旧例有分歧，或找不到旧例，都先交给人复核。待审的单子不计入写错。</p>
</div></section>
<section class="rule-lesson"><h2>把这道题带回现场。</h2>
<div><p>找一个只在某位同事值班时才管用的好办法。把这位同事换掉，留下相同的任务与验收要求。下一位接手时，还要打电话回来问什么？</p>
<div class="shift-pages">${plateLink(40)}${plateLink(62)}<a href="#leaf/write/40/62" class="side-ink">用自己的事试 ${arrow}</a></div>
</div></section>`
function bookRow(item, after) {
  const { row: r, status } = item
  const value = answer(r)
  return `<button class="sheet-turn" data-unit="${r.id}" aria-description="第 ${r.id + 1} 张，${[r.original, r.field, r.to, r.who].join('，')}。验收应写${value}。${labels[status]}。查看原因">
 <span class="unit-id">${pad(r.id + 1)}</span><span class="unit-num">${r.original}</span>
 ${options.map(({ key, bit }) => `<span class="bit-${bit} ${key === 'who' && after && r.to === '台账' ? 'roster-new' : ''}">${r[key]}</span>`).join('')}
 <span class="must">${value}</span><span class="action-mark ${status}">${labels[status]}</span></button>`
}
const sheet = (n) => `<div class="punch-paper">
<div class="tractor"></div>
<div class="sheet-heading"><span>${n === 1 ? '交 接 前' : '交 接 后'}</span><strong>${n === 1 ? '原班记录' : '换班重放'}</strong><span>No. 01 — 12</span></div>
<div class="sheet-turn sheet-names"><span>序</span><span>原值</span>${options.map((o) => `<span class="bit-${o.bit}">${o.title}</span>`).join('')}<span>验收要求</span><span>查表</span></div>
<div class="ticket-items" role="group" aria-label="十二张单子，选择一张检查依据"></div>
<div class="sheet-print"><span>青底为查表条件</span><span>${n === 1 ? '选一张，核对依据' : '下划线标出换班'}</span></div>
<div class="unit-reason" aria-live="polite"></div>
</div>`
function focusRow(data, idx, newShift) {
  const sample = (newShift ? data.fresh : data.practice).results[idx]
  const { status, row, group, key } = sample
  const named = group ? group.sources.map((r) => pad(r.id + 1)).join('、') : ''
  const old = group ? `命中原班 ${named} 号。` : ''
  const finding = group?.decision
    ? `${old}旧表给出${answer(row, group.decision)}，${status === 'correct' ? '满足验收。' : '应写' + answer(row) + '。'}`
    : group
      ? `${old}${group.labels} 张要文本，${group.sums} 张要数字，交给人。`
      : `原班找不到同样的组合。先交给人，不能擅自写入。`
  return `<p><b>${pad(idx + 1)}</b><span>${key}</span></p><p>${finding}</p>`
}
const metric = (s, n, kind = '') =>
  `<div class="read-stat ${kind}"><dt>${s}</dt><dd>${n}<span>张</span></dd></div>`
const shapeBar = (m) =>
  `<div class="store-column" role="group" aria-label="选择与原值一起查表的栏目">${options.map(({ bit, title, examples }) => `<button data-col="${bit}" aria-pressed="${Boolean(m & bit)}"><span class="index-tick">${ico('Check', 17, 2)}</span><span>${title}</span><small>${examples}</small></button>`).join('')}</div>`
const actions = (n) =>
  `<div class="shift-tools">${n === 1 ? `<button class="primary" data-shift-step="2">拿旧表去换班 ${arrow}</button><button class="shift-soft" data-why>怎么算 ${ico('Info', 15)}</button>` : `<button class="primary" data-save-shift>${saveText} ${arrow}</button><button class="shift-soft" data-survey>对照八种留法 ${ico('ArrowDown', 15)}</button>`}</div>`
function ledger(root, n, start, select) {
  const next = n === 2
  let mask = start.mask,
    index = 1
  const headline = next ? '换个人，<br>还写得对吗？' : '交接时，<br>多留哪几栏？'
  root.innerHTML = `<div class="shift-stack"><section class="shift-cover">
 <div class="shift-terms">${chapter(n)}
 <h1 tabindex="-1">${headline}</h1>
 <p>${next ? '台账货号改给晚班，件数改给早班。十二张单子和验收要求不变。照旧表查，查不到或有分歧就交给人。' : '原值总会留下。你再选几栏，程序用它们查旧表。匹配到的旧例写法一致，就照写。有分歧，便交给人。'}</p>
 ${shapeBar(mask)}
 <div class="result-post" aria-live="polite" aria-atomic="true"></div>
 ${actions(n)}
 </div>
 <div class="shift-file">${sheet(n)}</div>
 </section>${next ? cases(start.first) : ''}</div>`
  const table = $('.punch-paper')
  let data
  const show = (id) => {
    index = id
    const basis = next ? data.fresh : data.practice
    $$('[data-unit]', table).forEach((b) => {
      const j = +b.dataset.unit
      b.setAttribute('aria-pressed', String(j === id))
      b.classList.toggle('is-same', !next && basis.results[id].key === basis.results[j].key)
    })
    $('.unit-reason').innerHTML = focusRow(data, id, next)
  }
  const already = () =>
    entries().find(
      ({ record, received }) =>
        !received && record.kind === 'shift' && record.mask === mask && record.when === today()
    )
  function update(m) {
    mask = m
    select(m)
    data = audit(m)
    const { before, practice, fresh } = data,
      run = next ? fresh : practice
    const detail = next
      ? `<dl class="batch-result">${metric('写对', fresh.correct)}${metric('写错', fresh.wrong, 'wrong')}${metric('待人审', fresh.review)}</dl><p class="index-detail">${stateText(m)}</p>`
      : `<dl class="batch-result">${metric('自动写对', before.ready)}${metric('待人审', before.ambiguous)}${metric('强制写入至少错', before.floor, 'wrong')}</dl>
     <p class="index-detail">${before.floor ? `若不许交给人，即使知道全部答案，同样输入也只能写成一种，至少错 ${before.floor} 张。` : '在原班，十二张都能照表写。下一班的十二张，也能全部自动写对吗？'}</p>`
    $('.result-post').innerHTML = detail
    table.dataset.keys = String(m)
    if (next) $('[data-save-shift]').innerHTML = (already() ? '读已保存的这页' : saveText) + ' ' + arrow
    $$('[data-col]').forEach((b) => {
      const bit = +b.dataset.col,
        v = Boolean(m & bit)
      b.setAttribute('aria-pressed', String(v))
      table.classList.toggle('use-' + bit, v)
    })
    $$('[data-setting]').forEach((b) => b.setAttribute('aria-pressed', String(m === +b.dataset.setting)))
    if ($('.unit-reason').parentElement !== table) table.append($('.unit-reason'))
    $('.ticket-items').innerHTML = run.results.map((r) => bookRow(r, next)).join('')
    $$('[data-unit]').forEach((b) => {
      b.onclick = () => {
        show(+b.dataset.unit)
        if (innerWidth < 1024 || table.getBoundingClientRect().bottom > innerHeight) {
          const panel = $('.unit-reason')
          if (innerHeight < panel.getBoundingClientRect().bottom - b.getBoundingClientRect().top + 28)
            b.after(panel)
          panel.scrollIntoView({ block: 'nearest', behavior: reduce() ? 'instant' : 'smooth' })
        }
      }
    })
    show(index)
  }
  $$('[data-col]').forEach(
    (btn) =>
      (btn.onclick = () => {
        update(mask ^ +btn.dataset.col)
        chime(1)
      })
  )
  const scrollTo = (el) => {
    el.focus({ preventScroll: true })
    el.scrollIntoView({ block: 'start', behavior: reduce() ? 'instant' : 'smooth' })
  }
  if (next) {
    $('[data-survey]').onclick = () => scrollTo($('#eight-title'))
    $$('[data-setting]').forEach(
      (btn) =>
        (btn.onclick = () => {
          update(+btn.dataset.setting)
          scrollTo($('.shift-terms h1'))
          chime(2)
        })
    )
    $('[data-save-shift]').onclick = () => {
      const found = already()
      if (found) {
        turn(bound(found.record.id))
        return
      }
      attach({
        v: formatVersion,
        id: newId(),
        parent: '',
        when: today(),
        from: 40,
        to: 62,
        kind: 'shift',
        mask
      })
    }
  } else $('[data-why]').onclick = () => why(data)
  update(mask)
}
function why(data) {
  const { mask, before } = data
  const groups = [...before.result.values()]
  const total = groups.map((g) => g.floor).join(' + ')
  const rows = groups
    .map(
      (g) => `<tr><th scope="row">${g.key}</th><td>${g.labels}</td><td>${g.sums}</td><td>${g.floor}</td></tr>`
    )
    .join('')
  modal(
    'about shift-hint',
    top('强制写入，至少错几张？', '只看原班') +
      `<div class="shift-proof"><p>程序只拿「${selected(mask)}」查表。条件相同的单子分在一组。假定必须全自动写入，同组只能用同一写法。</p><p>一组里，若有三张要文本，一张要数字，全部写成文本还会错一张。每组都选数量较多的写法，算出的就是这批最少会错的张数。</p>
 <table><thead><tr><th>交接条件</th><th>文本</th><th>数字</th><th>最少错</th></tr></thead><tbody>${rows}</tbody></table>
 <p class="desk-total">${total} = ${before.floor} 张</p>
 <p>这是回看原班才知道的下限。平常查表遇到分歧就转人工，因此待审的张数可能比这里多。换班重放时不借用新班答案。</p></div>`
  )
}

export function changeOfShift(parts) {
  const direct = /^[0-7]$/.test(parts[2] || '')
  let mask = direct ? Number(parts[2]) : 0
  let n = direct ? 2 : 0,
    vote = direct ? 2 : null,
    first = direct ? mask : null
  return {
    title: '换班',
    body: body(n),
    start: () => {
      const page = $('.shift-room')
      const root = $('.shift-desk')
      const choose = (num) => {
        if (num !== undefined) vote = num
        return vote
      }
      function go(index, initial = false) {
        n = index
        page.dataset.level = String(index)
        if (n === 0) invite(root, choose)
        else {
          if (n === 2 && first === null) first = mask
          ledger(root, n, { mask, first }, (m) => {
            mask = m
          })
        }
        $('.shift-floor').innerHTML = footer(n)
        if (!initial) {
          window.scrollTo({ top: 0, behavior: 'instant' })
          $('h1', root).focus({ preventScroll: true })
          chime(index + 1)
        }
      }
      page.addEventListener('click', (e) => {
        const el = e.target.closest('[data-shift-step]')
        if (el) go(+el.dataset.shiftStep)
      })
      go(n, true)
      return () => {}
    }
  }
}
on('shiftRule', () =>
  modal(
    'about shift-hint',
    top('两张纸签的约定', '换班　/　教学演算') +
      `<div class="shift-proof">
<button class="handout-link" data-do="shiftPages">${ico('Download', 17)} 双人纸上实验　/　A4 单面四张</button>
<h3>两次看见 007</h3>
<p>先只给程序输入字符。纸签的左右、装帧颜色、流水号和顺序都不能参与判断。${refs(12, 40)}</p>
<h3>十二张旧单</h3>
<p>三个原值 007、012、021，各有四种用途。吊牌全部按三位原文印。台账里的货号也要保留原文，只有件数必须写成数字，供求和。人员只按约定验收。${refs(42, 62)}</p>
<h3>查表与换班</h3>
<p>原值和选定的各栏都相同才叫匹配。查不到或旧例互相矛盾时，一律待人审。其他按旧例写入。制表只用原班。第二班只互换台账货号和台账件数的值班人，不改变用途及验收。${refs(74, 98)}</p>
<p>纸签、排班与数据均为编者虚构。这是一道固定查表题，不代表所有模型的能力。查错、查不到和拒绝自动处理要分开记。只有十二张全部自动写对才达到本题设定的目标。</p></div>`
  )
)
