import { ico } from '../ui.js'
import { modal, top, refs, on } from '../core.js'
import { nav } from '../leaf/binding.js'
import { reception, cradle } from './hook.js'
import { logPage, lodge, lastInquiry } from './docket.js'
import { exchange, wireUp } from './exchange.js'
const foot = (k) => `<footer class="night-foot call-bottom">
<a href="${k === 0 ? '#5' : k === 1 ? '#leaf/call' : '#leaf/call/check/' + lastInquiry}">${ico('ArrowLeft', 15)} ${['第五章　主权', '回到来电', '核对值班簿'][k]}</a>
<span>清晨五点　·　编者虚构</span>
<button data-do="callRules">${k === 0 ? '据第 64 页改编' : '题设与原稿'} ${ico('ArrowUpRight', 15)}</button></footer>`
export function callPlay(parts) {
  const mode = parts[2]
  const mask = /^[0-7]$/.test(parts[3] || '') ? +parts[3] : null
  const opened = mode === 'check'
  const k = mode === 'test' ? 2 : mode === 'log' || opened ? 1 : 0
  const story = k === 0 ? reception() : k === 1 ? logPage(opened) : exchange()
  return {
    title: '清晨五点',
    night: true,
    body: `<div class="leaf-frame nocturne call-view part-${k}">${nav(-1)}${story}${foot(k)}</div>`,
    start: k === 0 ? cradle : k === 1 ? () => lodge(opened ? (mask ?? 0) : null) : () => wireUp(mask ?? 7)
  }
}
on('callRules', () =>
  modal(
    'about shift-hint',
    top('清晨五点', '编者短篇　/　来电') +
      `<div class="shift-proof"><h3>第 64 页的那通报错电话</h3>
<p>讲义把客服放到网络的中心。这里把一通来电写成虚构的旅店夜班，试着跟到下一次发布。只有 508 房是一开始投诉的那一间。${refs(12, 50, 64)}</p>
<h3>一张日报，十六种可能</h3>
<p>第二天另有十二间预约。若有人取消，固定是 502、505、508、511 四间。每间只看五点时床头是否响铃。取消后还响算误响。仍要叫醒却没响算漏响。报表按各房记录计数。${refs(40, 42)}</p>
<p>两个版本都能在前台登记取消。新版还会撤掉总机里的任务。若派人复核，前台补删所有漏撤的任务。整层线路断开时所有房间都不响。除此以外，响铃无误。</p>
<p>有人取消吗？有人工复核吗？线路接通吗？每一问有两种答案。共八种值班条件，每种都能交给新旧两个版本，共十六种。数目只表示可能性，不推断发生概率。</p>
<h3>只在副本上重放</h3>
<p>在总机前可以试另外七种条件，实际客房不受影响。灯亮表示响，房号下的横线表示已取消。试听先旧后新，短促的拨动声标出换版，安静也会占一拍。${refs(55, 62, 98, 107)}</p>
<p>测试只检查能否区分这两个版本。用例能抓住这次故障，不能证明其他版本没有别的故障。要把这次来电和下次发布连起来，还得找到检查被再次调用的记录。${refs(91, 120)}</p>
</div>`
  )
)
