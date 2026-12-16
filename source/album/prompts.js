// Pauses in the two films. All the readouts below are the reader's calculations.
// Nothing in this file saves a guess, signs a report or writes to the reader.
import { topics, scenario } from '../src/reprise/conditions.js'
import { scene, night } from '../src/bell/night.js'
import { reading, hotel, demoDay, rewind } from '../src/time/record.js'
import { proof, compare } from '../src/leaf/counter.js'
const move = (when, name, heading, brief, run) => ({ when, name, heading, brief, run })
const say = (n) => String(n).padStart(2, '0')
const marks = ['检查', '再用', '修复', '续约', '估值', '到账', '再试']
const light = (r) =>
  `<i class="fl${r.ring ? ' on' : ''}${r.failed ? ' miss' : ''}${r.stop ? ' stopped' : ''}"></i>`
const lamps = (
  d
) => `<div class="lamprow" role="img" aria-label="旧版响 ${d.old.rang} 间，新版响 ${d.fresh.rang} 间。旧版误响 ${d.old.wrong} 间，新版误响 ${d.fresh.wrong} 间。两版各漏响 ${d.old.missed} 间。">
${['旧版', '新版'].map((s, j) => `<span aria-hidden="true"><b>${s}</b>${[d.old, d.fresh][j].trace.map(light).join('')}</span>`).join('')}</div>
<div class="lampkey">实心表示响铃，短线表示取消，红圈表示出错。</div>`
const cut = (words) => `<p class="audit-response" role="status">${words}</p>`
const compareRows = (rows) =>
  `<div class="quote-lines">${rows.map(([k, v]) => `<div><span>${k}</span><span>${v}</span></div>`).join('')}</div>`
const button = (group, value, title, selected) =>
  `<button type="button" class="vote" data-attr="${group}" data-vote="${value}" aria-pressed="${selected === value}">${title}</button>`
const buttons = (state, name, options) =>
  `<div class="answers">${options.map(([value, label]) => button(name, value, label, state[name])).join('')}</div>`
const range = (state, key, ttl, min, max, suffix) =>
  `<div class="alter"><label for="gate-${key}">${ttl}</label><output for="gate-${key}">${state[key]} ${suffix}</output><input id="gate-${key}" data-tuning="${key}" type="range" value="${state[key]}" aria-valuetext="${state[key]} ${suffix}" min="${min}" max="${max}" step="1"/></div>`
const rundown = (r) => [r.label, `<b>${r.minutes}</b> 分钟　退回 ${r.escaped} 单`]
const frame = (body, url = '', title = '到读本里试') => ({ body, url, title })
export const blank = (i) =>
  i === 0
    ? { sig: -1, night: 7, m: -1, day: -1, until: -1, trace: -1 }
    : { remove: -1, k: 16, cost: 10, threshold: -1, costguess: -1, wait: -1 }
const fixed = (idx, s) => {
  const film = 'sig' in s ? 0 : 1
  const { a } = scenario({ film, k: s.k, cost: s.cost }, idx)
  const [key, , values] = topics[film][idx]
  return buttons(
    s,
    key,
    values.map((v, i) => [v, a.options[i]])
  )
}
export const pauses = [
  [
    move(
      25.06,
      '签字',
      '你会签字吗？',
      '第二天，日报只写了取消后误响零次。能否据此确认新版已经接手？',
      (s) => {
        const lead = buttons(s, 'sig', [
          [1, '签，可以确认'],
          [0, '先不签']
        ])
        if (s.sig < 0) return frame(lead)
        const sample = night(s.night, false)
        const reason = {
          7: '旧版总机没收到取消。前台逐间核对，手动撤掉了四单。',
          4: '没人取消过，旧版根本没碰上这道题。',
          1: '整层断线。取消的四间没响，该响的八间也没响。'
        }[s.night]
        return frame(
          lead +
            cut(
              s.sig ? '旧版也能交出这个零。选一晚，看看它怎么做到的。' : '再试三种旧版也能交出这个零的夜班。'
            ) +
            buttons(s, 'night', [
              [7, '前台补漏'],
              [4, '无人取消'],
              [1, '线路断开']
            ]) +
            compareRows([
              ['旧版　误响', sample.wrong + ' 间'],
              ['应响 ' + sample.wanted + ' 间', '实际响 ' + sample.rang + ' 间']
            ]) +
            cut(reason),
          'leaf/call/test/' + s.night,
          '重放这一晚'
        )
      }
    ),
    move(
      32.67,
      '复核',
      '只改一个条件。',
      '四间取消，有人逐间复核，线路接通。此时两版响铃相同。怎样才能听出差别？',
      (s) => {
        const d = scene(s.m < 0 ? 7 : s.m)
        const help = {
          5: '八间如约响铃。另外四间被取消的客房，只有旧版响了。',
          6: '没人取消，十二间都该响，两版都做到了。',
          3: '线路断开。两版都漏响了八间。'
        }
        return frame(
          buttons(s, 'm', [
            [5, '前台不介入'],
            [6, '无人取消'],
            [3, '线路断开']
          ]) +
            lamps(d) +
            (s.m < 0 ? '' : cut(help[s.m])),
          'leaf/call/test/' + d.m,
          '去总机前试'
        )
      }
    ),
    move(84.61, '周报', '周报里能写哪一句？', '今天是 5 月 30 日。你手里有五份材料。', (s) => {
      const lead = buttons(s, 'day', [
        [0, '融资款到账了'],
        [1, '钱还没到'],
        [2, '还缺到账凭据']
      ])
      if (s.day < 0) return frame(lead)
      const then = reading(hotel, demoDay, false),
        after = reading(hotel, demoDay, true)
      return frame(
        lead +
          cut(
            [
              '后来知道你猜中了。那天手里的材料，还不足以写下这句话。',
              '没收到回单，不能推出钱还没到。',
              '这句话符合当时手里的证据。把时间往后拨五天。'
            ][s.day]
          ) +
          compareRows([
            ['5 月 30 日　当时可见', then.seen + ' 份'],
            ['同一天　事后补看', after.seen + ' 份']
          ]) +
          cut('6 月 4 日，回单才送到项目组。上面印着 5 月 27 日。'),
        'leaf/time',
        '拨动两只时钟'
      )
    }),
    move(
      99.18,
      '倒查',
      '从支出单能查到哪份？',
      '七份纸都在。07 支出单引用 06 入账回单，回单没写采用哪份估值。05 到 01 逐份相引。',
      (s) => {
        const guess = fixed(3, s)
        if (s.until < 0) return frame(guess)
        const lead = buttons(s, 'trace', [
          [6, '07　支出单'],
          [4, '05　估值记录'],
          [2, '03　放行单']
        ])
        const start = s.trace < 0 ? 6 : s.trace
        const back = rewind(reading(hotel, '2026-06-20', false), start)
        return frame(
          guess +
            `<p class="trail">${back.order.map((i, j) => `<span style="--step:${j}"><i>${say(i + 1)}</i>${marks[i]}</span>`).join('')}</p>` +
            cut(
              start === 6
                ? '支出单指向这笔入账，入账回单没写按哪份估值谈成。沿引用只能走到第六份。'
                : '这条路能追到 508 房的检查。文件里提到过它，还不足以证明只有它起了作用。'
            ) +
            `<span class="test-aside">换个起点，再走一次。</span>` +
            lead,
          'leaf/time/trace/' + (start + 1),
          '核对这条路径'
        )
      }
    )
  ],
  [
    move(
      18.42,
      '拆开',
      '先拿走哪一样？',
      '24 单一起改了两件事。加上人审，也开始写用例。想知道写用例本身值不值，应该和哪一组比？',
      (s) => {
        const lead = buttons(s, 'remove', [
          [1, '只加人审'],
          [2, '只写用例'],
          [0, '两样都不加']
        ])
        if (s.remove < 0) return frame(lead)
        const list = proof(1, 8),
          a = list[s.remove],
          b = list[3]
        const why = [
          '这两组同时改了两件事，分不开各自的功劳。',
          '两边都保留人审。这批多花 ' + (b.minutes - a.minutes) + ' 分钟，只少退回一单。',
          '两组都写用例。这次分出来的是人审带来的差异。'
        ][s.remove]
        return frame(lead + compareRows([rundown(a), rundown(b)]) + cut(why), 'leaf/trial', '拆开再试')
      }
    ),
    move(
      33.94,
      '再来',
      '库位码来几次才省时？',
      '24 单中有 18 单涉及陌生字段，除库位码外各来一次。首次核对就写，每条用 8 分钟。哪一次开始比只人审快？',
      (s) => {
        const guess = fixed(1, s)
        if (s.threshold < 0) return frame(guess)
        const list = proof(s.k, 8),
          a = list[1],
          b = list[3]
        return frame(
          guess +
            range(s, 'k', '出现次数', 1, 18, '次') +
            compareRows([rundown(a), rundown(b)]) +
            cut(`多写的用例复用了 ${b.reused} 次。对比只人审，工时${compare(a.minutes, b.minutes)}。`),
          'leaf/map/' + s.k + '/8',
          '查看这组工时'
        )
      }
    ),
    move(
      66.45,
      '工时',
      '还比只人审快吗？',
      '这封信里，库位码出现 16 次。仍然首次核对就写。把每条用例的工时从 8 分钟调到 10 分钟。',
      (s) => {
        const guess = fixed(2, s)
        if (s.costguess < 0) return frame(guess)
        const list = proof(16, s.cost),
          a = list[1],
          b = list[3]
        return frame(
          guess +
            range(s, 'cost', '每条写入工时', 0, 16, '分钟') +
            compareRows([rundown(a), rundown(b)]) +
            cut(`仍然少退回一单。工时比只人审${compare(a.minutes, b.minutes)}。`),
          'leaf/duet/play/16/' + s.cost,
          '对读两封信'
        )
      }
    ),
    move(
      78.76,
      '时机',
      '哪种写法更省时？',
      '沿用片中试过的值。已知字段出错就记，只改陌生字段的写入时机。',
      (s) => {
        const choices = fixed(3, s)
        if (s.wait < 0)
          return frame(
            compareRows([
              ['库位码出现', s.k + ' 次'],
              ['每条用例', s.cost + ' 分钟']
            ]) + choices
          )
        const p = proof(s.k, s.cost),
          b = p[3],
          c = p[4],
          d = s.wait === 4 ? c : b
        return frame(
          choices +
            range(s, 'k', '库位码出现', 1, 18, '次') +
            range(s, 'cost', '每条写入工时', 0, 16, '分钟') +
            compareRows([rundown(p[1]), rundown(b), rundown(c)]) +
            (s.wait === 5
              ? cut(
                  '两种写法' +
                    (b.minutes === c.minutes
                      ? '确实用时相同。'
                      : '相差 ' + Math.abs(b.minutes - c.minutes) + ' 分钟。')
                )
              : cut(
                  `按所选写法，会写入 ${d.learned} 条用例，复用 ${d.reused} 次。总工时比只人审${compare(p[1].minutes, d.minutes)}。`
                )),
          'leaf/map/' + s.k + '/' + s.cost,
          '在 306 种情形中找它'
        )
      }
    )
  ]
]
export function carry(i, s) {
  if (i === 0)
    return s.until >= 0
      ? ['leaf/time/trace/' + (s.trace < 0 ? 7 : s.trace + 1), '倒查这七份记录']
      : s.day >= 0
        ? ['leaf/time', '回到五月三十日']
        : s.m >= 0
          ? ['leaf/call/test/' + s.m, '带着这一晚，去总机前试']
          : ['leaf/call', '回到 508 房']
  return ['leaf/map/' + s.k + '/' + s.cost, '把次数和工时带回书里']
}
