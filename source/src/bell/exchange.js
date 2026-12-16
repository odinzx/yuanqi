import { $, $$, ico, reduce } from '../ui.js'
import { run, audioOn } from '../core.js'
import { attach, entries, bound, turn } from '../leaf/binding.js'
import { formatVersion, today, newId } from '../leaf/ledger.js'
import { rooms, scene, conditions, choose, finding } from './night.js'
import { metal } from './stills.js'
import { lever, playPair, silence } from './tone.js'

const watch = (j) => `<span class="buzzer" data-channel="${j}" aria-hidden="true"><i></i></span>`
const booth = (ids) => `<div class="call-bank">
<div class="pbx-slot keynames"><span>房号</span><span>旧</span><span>新</span></div>
${ids.map((room) => `<button type="button" data-room="${room}" aria-pressed="false" class="pbx-slot"><span>${room}</span>${watch(0)}${watch(1)}</button>`).join('')}</div>`
const screws = Array.from({ length: 4 }, (_, i) => `<i class="riveted rivet-${i}"></i>`).join('')
const hardware = `<div class="pbx" style="--off:url('${metal[0]}');--lit:url('${metal[1]}');--left:url('${metal[2]}');--right:url('${metal[3]}');--nail:url('${metal[4]}')">
${screws}
<div class="pbx-serial"><span>客房总机</span><i class="grating"></i><small>05 : 00</small></div>
<div class="lampbox" role="group" aria-label="点房号，比较两版的铃声">
${booth(rooms.slice(0, 6))}${booth(rooms.slice(6))}
</div>
<div class="switch-row" role="group" aria-label="三枚开关，两版共用">
${conditions.map((q) => `<button class="rocker" role="switch" aria-checked="false" data-wire="${q.bit}"><span>${q.label}</span><i></i><em></em></button>`).join('')}
</div>
<div class="pbx-key"><span>灯亮才响</span><span>划线表示取消</span><span>点房号细看</span></div>
</div>`
const known = (m) =>
  entries().find(
    (e) => e.record.kind === 'call' && !e.received && e.record.mask === m && e.record.when === today()
  )
const roomText = (r) => (r.ring ? '响' : '静')
const condition = (r) => (r.stop ? '已取消' : '要叫醒')
const rowData = (name, r) =>
  `<div class="meter-line"><span>${name}</span><b>${r.wrong}<em> / ${r.revoked}</em></b><b>${r.missed}<em> / ${r.wanted}</em></b><b>${r.manual} <em>间</em></b></div>`
const stats = (
  r
) => `<div class="ticker" aria-label="日结对照"><div class="meter-line"><span></span><span>误响</span><span>漏响</span><span>人工删单</span></div>
${[r.old, r.fresh].map((k, i) => rowData(i ? '新版' : '旧版', k)).join('')}
</div><p class="ratio-help">${r.old.revoked ? '误响对取消，漏响对仍需叫醒的房间。' : '0 / 0 表示没人取消。这里没有可算的误响率。'}</p>`
const lines = (s, r) =>
  s.removed ? '已同步撤单' : s.fixed ? '前台补删' : r.line ? '总机拨出' : '有任务，线路断'
const explore = `<div class="probe-question">
<div class="call-overline">值班室　/　隔离重放</div>
<h1 tabindex="-1">哪一次，<br>能听出区别？</h1>
<p class="probe-target">同一份叫醒单，两套总机。旧版收不到取消，新版收到就撤单。拨动三枚开关，只凭客房铃声，试着分出新旧。</p></div>`
export const exchange = () => `<main id="main" class="bell-bench">
${explore}
<section class="pbx-case" aria-label="虚拟总机">
${hardware}
<div class="scanner"></div>
</section>
<section class="probe-verdict" aria-label="两套总机验收结果">
<div class="pbx-totals" aria-live="polite" aria-atomic="true"></div>
<div class="pbx-actions">
<button class="brass-go" data-call-save>夹进书里 ${ico('ArrowRight', 17)}</button>
<button class="quiet-key" data-solve>怎么试？</button>
</div>
<div class="pbx-ends"><a class="pbx-fifth" href="#leaf/fifth">续篇　·　第五间 ${ico('ArrowRight', 16)}</a>
<a class="pbx-next" href="#leaf/time">尾声　·　迟到的回单 ${ico('ArrowRight', 16)}</a></div>
</section></main>`

export function wireUp(input = 7) {
  let m = input,
    room = 508,
    shown = false,
    playing = 0,
    active = true
  const root = $('.bell-bench'),
    caseEl = $('.pbx-case'),
    panel = $('.scanner'),
    status = $('.pbx-totals')
  let timers = []
  function clear() {
    silence()
    for (const t of timers) clearTimeout(t)
    timers = []
    playing = 0
    for (const x of $$('.listening', root)) x.classList.remove('listening')
  }
  const after = (t, fn) => timers.push(setTimeout(fn, t))
  const selected = () => {
    const { old, fresh } = scene(m),
      index = room - 501
    const arr = [old.trace[index], fresh.trace[index]]
    for (let b of $$('[data-room]', root)) b.setAttribute('aria-pressed', String(room === +b.dataset.room))
    const focused = document.activeElement?.matches('[data-listen]')
    panel.innerHTML = `<div class="trace-caption"><b>${room}</b>　${condition(arr[0])}<button data-listen title="先旧版，后新版">${ico('Volume2', 15)} <span>${audioOn ? '听两版' : '开声试听'}</span></button></div>
  <div class="tap-pair">${arr.map((r, j) => `<div class="pbx-trace" data-pair="${j}"><small>${j ? '新' : '旧'}版</small><span>${lines(r, j ? fresh : old)}</span><b class="${r.failed ? 'failed' : ''}">${r.failed ? (r.stop ? '误响' : '漏响') : roomText(r)}</b></div>`).join('')}</div>`
    if (focused) $('[data-listen]', panel).focus({ preventScroll: true })
  }
  const listen = () => {
    if (playing) return
    const i = room - 501
    const { old, fresh } = scene(m)
    if (audioOn) {
      silence()
      playPair(old.trace[i].ring, fresh.trace[i].ring)
    }
    if (!audioOn || reduce()) return
    playing = 1
    const move = (v) => {
      for (let el of $$('[data-pair]', panel)) el.classList.toggle('listening', +el.dataset.pair === v)
      for (let el of $$('.pbx-slot[aria-pressed="true"] [data-channel]', caseEl))
        el.classList.toggle('listening', +el.dataset.channel === v)
    }
    move(0)
    after(1070, () => move(1))
    after(2040, clear)
  }
  function update() {
    clear()
    const r = scene(m)
    for (const el of $$('[data-wire]', root)) {
      const bit = +el.dataset.wire,
        q = conditions.find((a) => a.bit === bit),
        flag = !!(m & bit)
      el.setAttribute('aria-checked', String(flag))
      el.setAttribute('aria-label', q.label + '，' + (flag ? q.on : q.off))
      $('em', el).textContent = flag ? q.on : q.off
    }
    for (const [i, b] of $$('[data-room]', root).entries()) {
      const x = r.old.trace[i],
        y = r.fresh.trace[i]
      b.dataset.stop = String(x.stop)
      b.dataset.diff = String(x.ring !== y.ring)
      b.setAttribute(
        'aria-label',
        x.room + '，' + condition(x) + '，旧版' + roomText(x) + '，新版' + roomText(y)
      )
      for (const [j, lens] of $$('.buzzer', b).entries()) lens.dataset.on = String([x, y][j].ring)
    }
    const [result, explain] = finding(m),
      { waiting } = choose(m)
    status.innerHTML = stats(r) + `<div class="probe-summary"><h2>${result}</h2><p>${explain}</p></div>`
    if (shown) {
      status.insertAdjacentHTML(
        'beforeend',
        `<p class="pbx-solution">${waiting.length ? '还差 ' + waiting.length + ' 处。' + waiting.join('，') + '。' : '把这份输入和两份预期输出都写进发布前的检查。只有新版本通过、旧版本失败，才知道这次检查抓得住这个旧错。'}</p>`
      )
    }
    $('[data-call-save]').innerHTML = (known(m) ? '读已夹入的一页' : '夹进书里') + ' ' + ico('ArrowRight', 17)
    const help = $('[data-solve]')
    help.textContent = shown ? '收起' : waiting.length ? '提示' : '留哪条记录？'
    help.setAttribute('aria-expanded', String(shown))
    selected()
  }
  root.addEventListener('click', async (e) => {
    const b = e.target.closest('button')
    if (!b) return
    const d = b.dataset
    if (d.wire) {
      const bit = +d.wire
      m ^= bit
      update()
      lever(m & bit)
      try {
        history.replaceState(null, '', '#leaf/call/test/' + m)
      } catch {}
    } else if (d.room) {
      clear()
      room = +d.room
      selected()
      if (audioOn) listen()
    } else if (Object.hasOwn(d, 'solve')) {
      shown = !shown
      update()
    } else if (Object.hasOwn(d, 'listen')) {
      if (!audioOn) await run('sound')
      if (active && audioOn) {
        selected()
        listen()
      }
    } else if (Object.hasOwn(d, 'callSave')) {
      const copy = known(m)
      if (copy) {
        turn(bound(copy.record.id))
        return
      }
      attach({
        v: formatVersion,
        id: newId(),
        parent: '',
        when: today(),
        from: 50,
        to: 64,
        kind: 'call',
        mask: m
      })
    }
  })
  const obs = new MutationObserver(() => {
    const el = $('[data-listen] span', panel)
    if (el) el.textContent = audioOn ? '听两版' : '开声试听'
    if (!audioOn) clear()
  })
  obs.observe($('.call-view [data-do="sound"]'), { attributes: true, attributeFilter: ['aria-pressed'] })
  update()
  return () => {
    active = false
    clear()
    obs.disconnect()
  }
}
