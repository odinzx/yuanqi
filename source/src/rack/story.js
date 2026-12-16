import { $, $$, ico } from '../ui.js'
import { refs, on, top, modal, notice, close } from '../core.js'
import { attach, find, nav, bound } from '../leaf/binding.js'
import { newId, today, formatVersion, sheetId } from '../leaf/ledger.js'
import { lever, peal, silence } from '../bell/tone.js'
import {
  floor,
  extended,
  free,
  c17,
  accepted,
  address,
  read,
  orderShift,
  roomCount,
  fail,
  trace,
  grade,
  suggest,
  describe,
  compact,
  maxTests,
  validSuite
} from './math.js'
import { board, cabinet } from './cabinet.js'

const arrow = ico('ArrowRight', 16)
const labels = ['查房', '再加一间', '盲测', '交班']
const tabs = labels
  .map((name, i) => `<button data-action="to-${i}"><i>0${i + 1}</i>${name}</button>`)
  .join('')
const act = (id, txt, cls = '', disabled = false) =>
  `<button class="${cls}" data-action="${id}" ${disabled ? 'disabled' : ''}>${txt}</button>`
const action = (id, txt, disabled = false) => act(id, txt, 'brass-go', disabled)
const next = (i, text) => act('to-' + i, text + ' ' + arrow, 'fifth-go')
const help = `<button data-do="rackRule">题设与原页 ${ico('ArrowUpRight', 15)}</button>`
const template = () => `<div class="leaf-frame nocturne call-view rack-view">${nav(-1)}
 <main id="main" class="rack-main">
  <div class="rack-layout">
   <section class="rack-opening"><div class="rack-imprint"><span>清晨五点</span><i></i>旅店续篇</div>
   <nav class="rack-tabs" aria-label="第五间，四幕">${tabs}</nav>
   <div class="rack-lead"></div></section>
   <section class="rack-room" aria-label="五楼房牌">
    <div class="rack-key"></div>
    ${board}
    <div class="rack-sequence"></div>
    <div class="rack-controls"></div>
   </section>
   <section class="rack-trial" aria-label="本轮结果">
    <div class="rack-output" role="status" aria-atomic="true"></div><div class="rack-ops"></div>
   </section>
  </div>
  <div class="rack-records"></div>
 </main>
 <footer class="night-foot"><a href="#leaf/call/test/5">${ico('ArrowLeft', 15)} 原来的总机</a><span>第五间　·　虚构的试验室</span><a href="#leaf/time">迟到的回单 ${arrow}</a>${help}</footer></div>`

export function fifth(parts) {
  const found = sheetId(parts[2]) ? find(parts[2])?.record : null
  const saved = found?.kind === 'rack' && validSuite(found.tests) ? found : null
  const step = saved ? 3 : Math.max(0, ['floor', 'extra', 'blind', 'press'].indexOf(parts[2]))
  return { title: '第五间', night: true, body: template(), start: () => openFloor(step, saved) }
}
const intro = [
  ['第五间', '十二间房，只有四间试过取消叫醒，都成功了。', '另外八间呢？'],
  ['多一位客人', '换台总机。每轮只试四间，' + accepted + ' 种组合全过了。', '再翻一块白牌。'],
  ['哪台总机？', '能通过原四间的总机有 272 台。只看误响的房号，你能认出接入的这一台吗？', ''],
  ['给下一班', '把你选的次序交给所有 272 台总机。能揪出多少种故障？每台都能认出来吗？', '']
]
const heading = (i) => `<h1 tabindex="-1">${intro[i][0]}</h1><p>${intro[i][1]} <em>${intro[i][2]}</em></p>`
const row = (a, b) => `<div class="rack-measure"><b>${a}</b><span>${b}</span></div>`
const words = (s, cl = '') => `<p class="${cl}">${s}</p>`
const summary = (a, b, c) => row(a, b) + words(c)
const sub = (a, b) => act(a, b, 'rack-secondary')
const blindDraw = () => (crypto.getRandomValues(new Uint8Array(1))[0] % 2 ? 263 : 271)
const blankCase = () => ({
  picked: floor,
  id: blindDraw(),
  runs: [],
  annex: false,
  shown: false,
  message: '',
  result: null
})
const cases = [
  ['普通', '固定房号', '处理上限', '漏掉某一位'],
  ['普通总机', '固定房号取消无效', '到达处理上限', '只漏掉特定顺位']
]
const wrong = (s) => (s ? read(s) + ' 室误响。' : '没有误响。')
const piece = (s, bad = '') =>
  `<span class="rack-print">${[...s].map((d) => `<i class="${bad.includes(d) ? 'miss' : ''}">${address(d)}</i>`).join('')}</span>`
const candidateList = (matches) =>
  matches.length <= 4 ? matches.map((id) => `<li>${describe(id)}</li>`).join('') : ''
const tableRow = (i, s, rest) => `<li><span>第 ${i + 1} 轮</span>${piece(s)}<div>${rest}</div></li>`

function openFloor(step, saved) {
  const main = $('.rack-main')
  const art = cabinet($('.room-cabinet', main))
  let checks = { picked: c17, passed: c17, count: 0, gained: 0 }
  let queue = { picked: c17 }
  let blind = blankCase()
  let hand = { picked: floor, tests: saved ? saved.tests.slice() : [], annex: true }
  let known = !!saved,
    fromBlind = false
  const state = () => [checks, queue, blind, hand][step]
  const press = (x) => x.tests.length > 0 && grade(x.tests)
  const totalText = (r) => `共 ${r.calls} 次取消，能检出 <b>${r.caught}</b> / 271 种故障。`
  const contents = () => {
    let { picked } = state(),
      passed = '',
      missed = '',
      out = '',
      ops = '',
      list = ''
    const n = picked.length
    if (step === 0) {
      passed = checks.passed
      const remain = 12 - passed.length
      const old = checks.count
        ? checks.gained
          ? '本轮有 ' + checks.gained + ' 间初次取消，都通过了。'
          : '这一轮查过的房间都通过了，没有新房号。'
        : '原检查单 C17 只查过四间。'
      out = summary(
        roomCount(passed),
        '种可能',
        old +
          (remain
            ? '若故障固定在房号上，另有 ' + remain + ' 间各有成败两种可能。'
            : '若故障只跟房号走，十二间全过关。要是故障跟先后次序走呢？')
      )
      const start = picked === c17 && remain
      ops =
        (start
          ? action('more', '另试 ' + Math.min(4, remain) + ' 间 ' + arrow) + sub('inspect', '重复原四间')
          : action('inspect', '试这 ' + n + ' 间 ' + arrow, !n) +
            sub('fresh', remain ? '挑未查的' : '从头查房')) + next(1, '换台总机')
    }
    if (step === 1) {
      missed = fail(256, picked)
      out = summary(
        missed.length,
        '间误响',
        !missed.length
          ? n === 4
            ? '四个人都睡了个安稳觉。第五个人也想多睡一会儿。'
            : n
              ? '这次被取消的叫醒都停了。把人数加到五位试试。'
              : '还没有客人取消。选几间，再听听。'
          : wrong(missed) + '它只受理前四次取消。把第一位移到最后，听听这次是谁被叫醒。'
      )
      ops =
        (n <= 4
          ? action('increase', n === 4 ? '再加一间 ' + ico('Plus', 16) : '凑到五间 ' + ico('Plus', 16))
          : action('shift', '首位移到末尾 ' + ico('MoveRight', 18))) + next(2, '去盲测')
    }
    if (step === 2) {
      const { id, runs, annex, shown, result } = blind
      const { matches, kinds } = trace(id, runs)
      const m = matches.length,
        stuck = m === 2 && matches.includes(263) && matches.includes(271)
      const clue =
        m === 1
          ? '记录只容许一种解释。' + describe(matches[0]) + '。'
          : stuck && !annex
            ? '只要不超过十二次，末位漏掉和只收前十一位听起来始终一样。试着多借一间。'
            : !runs.length
              ? '先把十二间都取消，听五点钟哪里还响。'
              : m <= 4
                ? '再排一张不同的叫醒单，试着分出下面几种可能。'
                : '换一批房号或换次序，每一轮都用同一台。'
      const obs = result ? wrong(result.failed) : ''
      missed = result?.failed || ''
      out =
        summary(m, '台相符', obs + clue) +
        (shown && m !== 1 ? words('揭晓　' + describe(id) + '。', 'rack-shown') : '')
      if (m > 1 && m <= 4) out += `<ul class="rack-candidates">${candidateList(matches)}</ul>`
      else if (m > 1)
        out += `<div class="rack-shape">${kinds.map((v, i) => `<span title="${cases[1][i]}">${cases[0][i]} <b>${v}</b></span>`).join('')}</div>`
      if (blind.message && m > 1) out += words(blind.message, 'rack-note')
      ops =
        (m === 1
          ? action('use', '带这张单去交班 ' + arrow)
          : action('ring', '听这 ' + n + ' 间 ' + arrow, !n)) +
        (m === 1 ? '' : stuck && !annex ? sub('annex', '借一间 513') : sub('suggest', '建议下一试'))
      ops += `<div class="rack-small">${runs.length ? sub('undo', '撤回一轮') : ''}${!shown && m !== 1 ? sub('show', '揭晓') : ''}${sub('another', '换一台')}${m > 1 ? next(3, '自己排验收单') : ''}</div>`
      if (runs.length)
        list = `<h2>刚才听到的</h2><ol>${runs
          .map((s, i) => tableRow(i, s, wrong(fail(id, s))))
          .reverse()
          .join('')}</ol>`
    }
    if (step === 3) {
      let r = press(hand)
      let count = hand.tests.length
      out = !r
        ? summary(
            0,
            '轮已排好',
            '试验单从空白开始。先把十二间放进第一轮，看看「查出有错」和「分清谁错」差多远。'
          )
        : summary(
            r.groups,
            '组记录',
            totalText(r) +
              (r.clear
                ? '每一台留下的记录都不同。' +
                  (r.calls === 16 ? '你还找到了最省次数的排法。' : '能用更少的取消次数做到吗？')
                : r.caught === 271
                  ? '每种故障都会露面，还有总机会交出相同记录。'
                  : '还有 ' + (271 - r.caught) + ' 种故障从头到尾不露面。')
          )
      if (r && r.shared.length) {
        const identical = r.shared.reduce((x, y) => (y.length < x.length ? y : x))
        out += words(
          '比如「' + describe(identical[0]) + '」与「' + describe(identical[1]) + '」听起来一样。',
          'rack-note'
        )
      }
      if (fromBlind && r && !r.clear && trace(blind.id, hand.tests).matches.length === 1)
        out += words('刚才你认出了手里那一台。换成同事手里的另一台，原来的试法还够用吗？', 'rack-note')
      if (known) out += words('这张试验单来自你的续页，结果已按次序重算。', 'rack-note')
      ops =
        action(
          'add',
          count === maxTests ? '已排满六轮' : '加入第 ' + (count + 1) + ' 轮 ' + ico('Plus', 16),
          !n || count === maxTests
        ) + (r ? sub('save', '夹回第 124 页') : '')
      ops += `<div class="rack-small">${r ? sub('short', '看最短排法') : ''}${blind.runs.length ? sub('use', '换用盲测记录') : ''}${saved ? `<a class="rack-secondary" href="${bound(saved.id)}">回到原信</a>` : ''}<a class="rack-secondary" href="#leaf/write/50/75">写自己的验收条件 ${arrow}</a></div>`
      if (r)
        list = `<h2>交班试验单 <span>${count} / ${maxTests} 轮</span></h2><ol>${hand.tests.map((s, i) => tableRow(i, s, sub('copy-' + i, '重排') + sub('drop-' + i, '移除'))).join('')}</ol>`
      if (r && r.clear)
        list += `<div class="rack-after"><h2>我还是会先问一句。</h2><p>这张单能认出这里的全部总机。要是客人在五点整才取消，或者同一间连按两次呢？试验室没有这两种情形。离开之前，写下一个你会拒绝放行的条件。</p><a href="#leaf/write/50/75">写下条件 ${arrow}</a></div>`
    }
    return { passed, missed, out, ops, list }
  }

  function update(go = false) {
    const { picked, annex } = state()
    const { passed, missed, out, ops, list } = contents()
    const cur = document.activeElement
    const restore = main.contains(cur) && cur.dataset.action
    if (go) {
      main.dataset.act = String(step)
      $('.rack-lead').innerHTML = heading(step)
      for (const [i, el] of $$('.rack-tabs button', main).entries()) {
        if (i === step) el.setAttribute('aria-current', 'step')
        else el.removeAttribute('aria-current')
      }
    }
    art.paint(picked, passed, missed)
    $('.rack-output').innerHTML = out
    $('.rack-ops').innerHTML = ops
    $('.rack-records').innerHTML = list
    const full = annex ? extended : floor
    const annexPressed = picked.includes('D')
    $('.rack-key').innerHTML =
      `<span class="turnable"><i></i>翻牌申请取消</span>${step === 3 ? '<span>按先后入列</span>' : `<span class="${step ? 'lamp-red' : 'lamp-gold'}"><i></i>${step ? '红灯误响' : '金灯已查'}</span>`}<span>线路通　无人补漏</span>`
    $('.rack-sequence').innerHTML =
      `<span>${step === 0 ? '本轮' : '次序'}</span>${picked ? piece(picked, missed) : '<em>点房牌选择房间</em>'}`
    $('.rack-controls').innerHTML =
      `${annex ? `<button class="annex ${missed.includes('D') ? 'miss' : ''}" data-action="extra" aria-label="513 室，借用的模拟房" aria-pressed="${annexPressed}">${annexPressed ? ico('Check', 15) : ico('Plus', 15)} 513</button>` : step === 2 ? act('annex', '借 513 室') : ''}${act('clear', '清空', '', !picked)}${act('all', '全部按房号', '', picked === full)}${step > 1 ? act('reverse', '反序', '', picked.length < 2) : act('four', '原四间', '', picked === c17)}${step === 0 && checks.count && checks.passed.length < 12 ? act('reset', '重查') : ''}`
    if (go && cur && main.contains(cur)) {
      $('.rack-lead h1').focus({ preventScroll: true })
      if (main.getBoundingClientRect().top < 0) main.scrollIntoView({ block: 'start', behavior: 'instant' })
    } else if (restore && !cur.isConnected) {
      const after = $('[data-action="' + restore + '"]', main)
      if (after && !after.disabled) after.focus({ preventScroll: true })
      else $('.rack-ops button:not(:disabled)', main)?.focus({ preventScroll: true })
    }
  }
  function move(v) {
    state().picked = v
    if (step === 2) {
      blind.result = null
      blind.message = ''
    }
  }
  function turn(i) {
    step = i
    silence()
    update(true)
  }
  function toggle(d) {
    const s = state().picked
    move(s.includes(d) ? s.replace(d, '') : s + d)
  }
  function click(e) {
    const el = e.target.closest('button')
    if (!el || !main.contains(el) || el.disabled) return
    const a = el.dataset.action
    if (!a && !el.dataset.tag) return
    const cur = state(),
      s = cur.picked
    silence()
    if (el.dataset.tag) toggle(el.dataset.tag)
    else if (a.startsWith('to-')) return turn(+a.slice(3))
    else if (a === 'clear') move('')
    else if (a === 'four') move(c17)
    else if (a === 'all') move(cur.annex ? extended : floor)
    else if (a === 'increase')
      move(
        s +
          [...floor]
            .filter((x) => !s.includes(x))
            .slice(0, 5 - s.length)
            .join('')
      )
    else if (a === 'shift') move(orderShift(s))
    else if (a === 'reverse') move([...s].reverse().join(''))
    else if (a === 'extra') toggle('D')
    else if (a === 'annex') {
      blind.annex = true
      move(extended)
      blind.message = '加进独立的 513 室。这次最多可以排十三位。'
    } else if (a === 'inspect' || a === 'more') {
      let before = checks.passed
      if (a === 'more')
        move(
          [...free]
            .filter((x) => !before.includes(x))
            .slice(0, 4)
            .join('')
        )
      checks.passed = Array.from(new Set(before + checks.picked)).join('')
      checks.count++
      checks.gained = checks.passed.length - before.length
    } else if (a === 'fresh' || a === 'reset') {
      const group = [...free]
        .filter((x) => !checks.passed.includes(x))
        .slice(0, 4)
        .join('')
      if (a === 'fresh' && group) move(group)
      else checks = { picked: c17, passed: c17, count: 0, gained: 0 }
    } else if (a === 'ring') {
      const d = fail(blind.id, s)
      blind.result = { failed: d }
      const m = trace(blind.id, blind.runs).matches.length
      if (blind.runs.includes(s)) blind.message = '相同次序已经试过，保留原来的记录。'
      else {
        if (blind.runs.length >= 24) {
          notice('试验簿已满二十四轮，请撤回一轮或换台。')
          return
        }
        blind.runs.push(s)
        blind.message = trace(blind.id, blind.runs).matches.length === m ? '这一轮没有排除新的可能。' : ''
      }
      if (d) peal(0.14)
    } else if (a === 'suggest') {
      const next = suggest(trace(blind.id, blind.runs).matches, blind.annex)
      if (next) {
        move(next)
        blind.message = '已排好建议次序，按下「听这 ' + next.length + ' 间」后再记结果。'
      } else blind.message = '把次序加长到十三次才有机会，先借一间模拟房。'
    } else if (a === 'another') {
      fromBlind = false
      let id = (blind.id + 1 + (crypto.getRandomValues(new Uint32Array(1))[0] % 271)) % 272
      blind = { ...blankCase(), id }
    } else if (a === 'show') blind.shown = true
    else if (a === 'undo') {
      const last = blind.runs.pop()
      move(last)
    } else if (a === 'use') {
      hand = { tests: blind.runs.slice(0, maxTests), annex: true, picked: floor }
      known = false
      fromBlind = true
      if (blind.runs.length > maxTests) notice('试验单只接收前六轮，你可以移除一轮再补。')
      return turn(3)
    } else if (a === 'short')
      return shortSolution(() => {
        hand.tests = compact.slice()
        hand.picked = compact[0]
        known = false
        update()
      })
    else if (a === 'add') {
      fromBlind = false
      if (hand.tests.length >= maxTests) return
      hand.tests.push(s)
      known = false
    } else if (a.startsWith('drop-')) {
      fromBlind = false
      hand.tests.splice(+a.slice(5), 1)
      known = false
    } else if (a.startsWith('copy-')) {
      move(hand.tests[+a.slice(5)])
      notice('已载入次序。改好后加入新一轮，原轮仍保留。')
      $('.rack-room').scrollIntoView({ block: 'nearest', behavior: 'instant' })
    } else if (a === 'save') {
      if (!validSuite(hand.tests)) return
      attach({
        v: formatVersion,
        id: newId(),
        parent: '',
        when: today(),
        from: 50,
        to: 75,
        kind: 'rack',
        tests: hand.tests.slice()
      })
      return
    } else return
    if (step === 1 && fail(256, state().picked)) peal(0.14)
    lever(!el.dataset.tag || state().picked.includes(el.dataset.tag))
    update()
  }
  main.addEventListener('click', click)
  update(true)
  return () => {
    main.removeEventListener('click', click)
    silence()
    art.stop()
  }
}

function shortSolution(apply) {
  modal(
    'about shift-hint',
    top('十六次就够了', '第五间　/　最短排法') +
      `<div class="shift-proof floor-proof">
 <h3>第一轮　十三次</h3>${piece(compact[0])}
 <h3>第二轮　三次</h3>${piece(compact[1])}
 <p>第一轮把五个不会固定失灵的房号 502、505、508、511、513 填进第 5 到 12 位，其中 513 放在第 12 位。凡是有处理上限的总机，都会漏掉 513 和末位，还可能漏更多。</p>
 <p>这八个位置里还有三间，错在房号和错在位置会听来一样。第二轮只试这三间。它们都排在前四位，按位置出错的总机不会再漏。</p>
 <h3>为什么少一次也不行？</h3>
 <p>不做满十三次，就分不出「只收前十一位」和「只漏第十二位」。做满一轮后，第 5 到 12 位里至少有三个房号也可能固定失灵。若仅余两次，其他轮够不到第五位，也试不全这三个房号。至少得十三加三。</p>
 <p>这只是本题 272 种规则下，事先排好的试验单所需的最少取消次数。没有计算开机、换轮与复核的时间。用这张排法会替换当前试验单，已经夹进书里的续页会保留。</p>
 <button class="primary" data-rack-solve>排进试验单 ${arrow}</button></div>`
  )
  $('[data-rack-solve]').addEventListener(
    'click',
    () => {
      close()
      apply()
    },
    { once: true }
  )
}

on('rackRule', () =>
  modal(
    'about shift-hint',
    top('第五间', '清晨五点　/　编者续篇') +
      `<div class="shift-proof">
<h3>谁有权说可以放行？</h3>
<p>第 50 页要求用对照验证，第 75 页把否决权留给人。这里拿我自己编的那条检查 C17 再试一次。检查能否叫停一种故障，只涉及验证的一部分。净价值还得另外核算。${refs(50, 64, 75)}</p>
<h3>四间房与八间房</h3>
<p>十二间都预约了五点叫醒。取消的房间不应再响，没取消的照常响。线路一直接通，没人替总机补漏。C17 只取消 502、505、508、511，四间都成功了。第一幕只考虑固定房号故障。另八间各有成败两种可能，合起来有 2 的八次方种。查房时接入的是正常总机。</p>
<p>第二幕换一台。四间的选法有 12 × 11 × 10 × 9 ÷ 24 种。即使四间全试过，多一间时仍可能出错。每次翻牌立即重放这一轮。</p>
<h3>盲测与交班</h3>
<p>只考虑三类互斥的规则。① 上面那 256 台，含一台普通总机。② 只处理排在前面若干次的取消，上限从 4 到 11，各一台。③ 只漏掉特定位置，从第 5 到 12 位，各一台。共 272 台，都能通过 C17。数字是枚举数量，不能用来估计现场发生率。</p>
<p>初次盲测给你两台最难区分的总机之一。「换一台」会从其余 271 台中抽取。每轮重新预约，按翻牌次序递交，每间至多一次。第十三间是借来的模拟房，在第一类规则里永不固定失灵。建议只依据已观察的结果，在一批候选次序中挑选。</p>
<p>交班时，试验单里的每一轮都会交给全部总机。至少有一次误响就检出了故障。按每轮具体误响的房号分组，单独成组才认得出这一台。夹回书里会保存先后次序，收信人能重放。${refs(52, 62, 98, 105)}</p>
<p>四幕都是虚构演算，没接入客房。离开时未夹进书里的试验单不会保存。</p></div>`
  )
)
