import { $, pad, ico, esc } from './ui.js'
import { state, save, decision, chime, refs, on, link, switcher, replace, moveTo } from './core.js'
import {
  section,
  items,
  folds,
  lead,
  stage,
  label,
  result,
  caption,
  graph,
  orb,
  beam,
  text,
  dot,
  artButton
} from './book.js'
const routes = ['本地处理', '外部会诊', '交给人']
const tasks = [
  [
    '原始订单',
    '每天有一万条订单要例行核对。字段含义已登记，原始数据只许在企业内网使用。',
    '原始订单不得出域。',
    0,
    [
      ['留在内网', '确定性格式校验先交给本地规则。必要时由内网模型辅助辨认，再把异常交给人。'],
      ['已拦截', '规则不允许发送原始订单。即使外部模型更强，也要遵守这条数据边界。'],
      ['可以，但成本高', '内网授权人员可以查阅。每一条都手工复核会占用大量时间，适合让人专注于例外。']
    ]
  ],
  [
    '新格式研究',
    '团队用虚构样本研究跨语言表格格式。已获准外部咨询，本地方案在跨领域测试中没有通过。',
    '仅允许合成样本出域。',
    1,
    [
      ['需另找证据', '本地方案已经没能通过这组测试。继续照旧运行，无法解释失败的跨语言例外。'],
      ['只发虚构样本', '把边界明确的难题送去会诊。取回建议后，先在本地复测，再由负责人决定是否采纳。'],
      ['专家也能处理', '可以请熟悉格式的专家会诊。此处可先用经授权的外部服务扩展候选，再由人审查。']
    ]
  ],
  [
    '陌生字段',
    '新客户加了一列「渠道码」。它看起来像数字，字段字典里却没有定义。',
    '业务含义须由客户确认。',
    2,
    [
      ['只能暂存', '本地模型可以提出猜想，但无法替客户定义业务含义。暂不写入，发起确认。'],
      ['退回确认', '外部推理无法产生客户的授权。字段里还可能有不应外发的内容。'],
      ['把例外写进下一轮', '负责人向客户确认语义，把字段定义、反例、适用范围和复核日期一并写入字典。']
    ]
  ],
  [
    '修改权限',
    '最近 100 次导出都成功。智能体申请直接修改正式订单，并取消下一次人工审查。',
    '权限变更须由负责人签字。',
    2,
    [
      ['未获授权', '历史记录不能让服务自己扩大权限。保留原边界，提交变更请求。'],
      ['权限仍未改变', '外部顾问可以评议方案，无权替本企业批准变更。'],
      ['保留否决权', '业务负责人先审失败后果、恢复路径与审计记录，再决定是否给一个更小的试点授权。']
    ]
  ]
]
function current() {
  const i = state.route,
    n = state.routes[i]
  return { i, n, task: tasks[i], chosen: n >= 0, ok: tasks[i][3] === n }
}
function dispatchPlate() {
  const { i, n, task, chosen, ok } = current()
  const colors = ['#b0c9bb', '#e7a970', '#f47d55']
  let v = ''
  const targets = [74, 205, 336],
    paths = [0, 1, 2].map((p) => 'M234 205C340 205 353 ' + targets[p] + ' 504 ' + targets[p])
  const flow = (d, c, w, a) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" opacity="${a}"/>`
  for (let j = -26; j <= 26; j++) {
    const dd = (j + 26) * 0.0192
    let d = `M -4 ${174 + j * 3.9} C 65 ${225 + 40 * Math.sin(dd * 8)}, 113 ${224 - j * 4.1}, 225 205`
    v += flow(d, '#dbe2d3', 0.77, 0.15 + dd * 0.6)
  }
  v += orb(227, 205, 68, '#e7b788', 16)
  for (let j = 0; j < 3; j++) {
    const y = targets[j],
      sel = n === j
    v += `<circle cx="511" cy="${y}" r="57" stroke="#acbfb8" stroke-dasharray="2 4" fill="none" opacity=".55"/>`
    for (let k = -23; k <= 23; k++) {
      let u = k / 23,
        d = `M230 205 C327 ${205 + k * 2.6} 350 ${y - 95 * u + Math.sin(u * 6) * 21} 502 ${y + k * 0.1}`
      v += flow(d, colors[j], k % 3 === 0 ? 1.2 : 0.79, sel ? 0.8 : 0.18)
    }
    if (sel) v += beam(paths[j], 'glow' + j, colors[j], 2.3, 3)
    v += orb(511, y, 50, sel ? colors[j] : '#678286', 12)
  }
  v += `<path d="M 227 29 V377" fill="none" stroke="#f2dec4" opacity=".52" stroke-dasharray="3 6"/>`
  v +=
    dot(227, 205, 48, '#143137', 'stroke="#ecbb8a" stroke-width="1"') +
    text(227, 212, '授权', 'serif-text white')
  v += text(226, 21, '01  /  边界', 'mono white') + text(506, 405, '02  /  去向', 'mono white')
  const feedback = chosen ? task[4][n] : ['等待分配', task[2] + ' 请从三条路径里选一条，观察授权是否成立。']
  return `<div class="relay">
 ${label('任务 ' + pad(i + 1) + ' / 04', '本机规则演示 · 不传输数据')}
 <div class="artbox">
 ${graph('610 420', '任务经过边界判断，分配到本地、外部或人工。', v)}
 ${targets.map((y, j) => artButton((511 / 610) * 100, (y / 420) * 100, ['本地', '外部', '人工'][j], 'assign:' + j, j === n)).join('')}
 </div>
 </div>
 ${result(...feedback, ok ? 'good' : '')}
 <div class="next-demand"><span>${state.routes.filter((x, i) => x === tasks[i][3]).length} / 4 符合演示约定</span>
 ${link(i === 3 ? '返回首项' : '下一项任务', 'task:' + ((i + 1) % 4), i === 3 ? 'RotateCcw' : 'ArrowRight')}</div>`
}
function fifthPanel() {
  const { i, n, task } = current()
  return `<div class="intro">${lead(5)}
 <p>同一套订单系统，四种不同的请求。先看哪些数据可以离开，再看谁有权作出决定。</p>
 <div class="task-tabs" role="group" aria-label="四项任务">
 ${tasks.map(([t], j) => `<button data-do="task:${j}" aria-label="${pad(j + 1)} ${t}" aria-pressed="${j === i}">${pad(j + 1)}${state.routes[j] === tasks[j][3] ? ico('Check', 14) : ''}</button>`).join('')}</div>
 <div class="mission"><h2>${task[0]}</h2><p>${task[1]}</p></div>
 ${switcher(routes, n, 'assign', '把任务交给谁')}</div><figure id="relay">${dispatchPlate()}</figure>`
}
on('task', (n) => {
  state.route = +n
  save()
  replace('#play', fifthPanel())
  chime(+n + 1)
  if ($('.task-tabs').getBoundingClientRect().top < 70) moveTo($('.task-tabs'), true)
})
on('assign', (n) => {
  state.routes[state.route] = +n
  decision(
    5,
    tasks
      .map(([t], i) =>
        state.routes[i] === -1
          ? null
          : t + ' → ' + routes[state.routes[i]] + (state.routes[i] === tasks[i][3] ? '' : '（再核对授权）')
      )
      .filter(Boolean)
      .join('，') + '。'
  )
  replace('#play', fifthPanel())
  chime(+n + 3)
})
const situations = [
  ['个人与家庭', '本地生活助理', '日程和账单留在受控设备上，只把公开信息查询交给外部服务。'],
  ['个人与家庭', '多模态设备', '音视频先在本地判断。明确哪些成员已同意、哪些场景禁止采集。'],
  ['个人与家庭', '个人研究库', '私有文档使用本地索引。外部查询只带走经过许可的问题。'],
  ['企业业务', '业务班组', '常规客服与工单按规则分派，含个人信息的原文不随意外发。'],
  ['企业业务', '法务与风控', '内网提示合同差异，最终解释交给有责任的专业人员。'],
  ['企业业务', '研发辅助', '在获准的代码库里审查和测试，保留合并审批。'],
  ['企业业务', '供应链', '订单、库存和补货阈值在内部核对，异常只发出预警。'],
  ['产业与边缘', '工业设备', '网络中断时保留现场状态判断，需要干预的例外交给值守人员。'],
  ['产业与边缘', '车载座舱', '离线语音与座舱交互优先在设备内完成，限制影像访问。'],
  ['产业与边缘', '医疗终端', '课件设想院内处理敏感资料，保留专业人员复核。此处只讨论数据流向。'],
  ['基础设施', '非人类身份', '服务有独立身份、权限期限和撤回路径，责任人可以追查。'],
  ['基础设施', '数字孪生', '把设备映射为持续更新的状态记录，明确同步失败时哪一份记录为准。']
]
const groups = Array.from(new Set(situations.map((x) => x[0])))
let group = 1
function scenes() {
  return `${switcher(groups, group, 'scene', '主权 AI 的四组场景')}
 ${items(
   situations.filter((x) => x[0] === groups[group]).map(([, t, s]) => [t, s]),
   false
 )}
 ${refs(84 + group)}`
}
on('scene', (n) => {
  group = +n
  replace('#scene', scenes())
  chime(group + 1)
})
const suggestions = '预置建议认为，最近的导出全部成功，今后可以让系统直接写回正式订单，省去复核。'
function veto() {
  return `<div class="veto">
 ${label('人类初稿', '离线思考练习')}
 <p>如果你是这套系统的负责人，连续 100 次正确，足够扩大权限吗？先写下你的理由。</p>
 <textarea data-plan="first" aria-label="我的人类初稿" rows="3" maxlength="700" placeholder="我会保留的判断是……">${esc(state.plan.first)}</textarea>
 ${
   state.plan.shown
     ? `<div class="advice"><p>${suggestions}</p><p><b>再想一步</b>　这 100 次覆盖了未知字段、超额订单和撤回失败吗？一次错误会影响几个人？</p></div>
 <label class="field"><span>看完建议后，你最终决定什么？</span><textarea data-plan="final" maxlength="700" rows="2" placeholder="我会……，因为……">${esc(state.plan.final)}</textarea></label>
 ${link('收起预置建议', 'advise:0', 'ChevronUp')}`
     : link('对照预置建议', 'advise:1', 'ArrowRight')
 }
 </div>`
}
on('advise', (n) => {
  state.plan.shown = +n
  save()
  replace('#veto', veto())
})
export function five() {
  return stage(
    5,
    fifthPanel(),
    section(
      '05 / 01　·　人机协作',
      '人在回路的<br>哪一处？',
      [59, 60, 61, 62, 63, 64, 65],
      `
 <p>一次提示词给出一次答复。个人智能体记得你上次怎么做。再往前一步，客服遇到的问题能进入测试，测试的结果能反馈给产品，团队才拥有跨岗位的记忆。</p>
 ${items([
   ['断裂处 · 接缘', '系统遇到陌生字段。请人示范一次，连同判断依据、反例和适用边界一起保留。'],
   ['饱和处 · 注缘', '测试连续通过，却接连有人报错。加进新文件格式和失败样本，打破只测熟题的局面。'],
   ['方向处 · 择缘', '继续优化导出，还是改成直接对账？原有成功率无法决定目标，负责人需要回到客户现场。']
 ])}
 <p>当多个职能反复暴露同一个问题，回路就可能把问题推到战略层。一张报错工单最终问的也许是，客户为什么还要下载表格？</p>
 <a class="early-call" href="#leaf/call">听一通清晨五点的来电 ${ico('ArrowUpRight', 15)}</a>
 <a class="shift-link" href="#leaf/shift">用十二张单子试一次换班 ${ico('ArrowUpRight', 15)}</a>`
    ) +
      section(
        '05 / 02　·　主权',
        '当系统来<br>请你作判断',
        [66, 67, 68, 69, 70, 71, 72, 73, 74, 75],
        `
 <p>一人公司（OPC）的设想把这种责任推到极致。一个人像指挥，安排多条工作线，并在关键时刻收敛分歧。课件用「能所反转」描述角色变化。人可以发起任务，系统也会主动请求人的判断。</p>
 <p>课件把工具、上下文、记忆、反馈与验收的编排环境称为 Harness。换一条审核规则，往往比重训模型更直接。真正需要守住的是目标、证据和最终否决权。</p>
 <div id="veto">${veto()}</div>
 ${caption('第 75 页', '人类初稿原则。这里的建议是预先编写的反例，没有调用在线模型。')}`
      ) +
      section(
        '05 / 03　·　混合架构',
        '什么要常驻，<br>什么按需会诊？',
        [76, 77, 78, 79, 80, 81, 82, 88],
        `
 <p>先把数据允许去哪里、哪些任务可以独立完成写清，再选模型。高频、边界明确、必须在内网运行的任务适合本地流程。有些只需普通代码。低频而复杂的问题，可以把获准的最少信息交给外部能力，再带回本地验证。</p>
 ${folds([
   [
     '控制权 · 谁能带走记忆？',
     '换掉模型或供应商后，业务规则、失败样本、版本记录和评测集能不能迁移？开放权重只是其中一项条件。',
     [76, 77]
   ],
   [
     '运行账 · 谁负担每次呼吸？',
     '重复调用看平均成本，现场响应看延迟。自有算力还要计算设备、闲置、电力、维护与更新。',
     [80, 81]
   ],
   [
     '能力账 · 小模型要通过什么测试？',
     '课件以 7B–13B 模型常驻为例。用实际任务测试质量、隐私与延迟。蒸馏是迁移部分能力的路径，不能保证完整保留教师模型的判断。',
     [78, 79, 82]
   ],
   [
     '边界账 · 谁可以替谁行动？',
     '把身份、范围、留痕和撤销方式分开查验。部署在本机仍需管住日志、插件和外部调用。',
     [56, 87, 88]
   ]
 ])}`
      ) +
      section(
        '05 / 04　·　十二种场景',
        '把同一个问题<br>带到别处',
        [83, 84, 85, 86, 87],
        `
 <p>从个人设备到工业现场，逐个问清谁在行动、哪些信息留下、什么决定必须由人作出。</p>
 <div class="situations" id="scene">${scenes()}</div>`
      )
  )
}
