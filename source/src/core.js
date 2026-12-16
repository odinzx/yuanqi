import { stories } from './stories.js'
import { $, $$, esc, ico, iconButton, pad, soundGlyph, chapters, reduce } from './ui.js'
import { pages } from './pages.js'
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
export const meter = (v, min, max) => (100 * (v - min)) / (max - min)
const storedEdition = JSON.parse($('#yqEdition').textContent || '{}')
export const isPersonal = storedEdition.version === 1 && /^[\da-f]{32}$/.test(storedEdition.id)
const key = 'yuanqi.local.2026.v2' + (isPersonal ? '.' + storedEdition.id : '')
if (isPersonal && !location.hash && storedEdition.start) {
  try {
    history.replaceState(null, '', storedEdition.start)
  } catch {
    location.hash = storedEdition.start
  }
}
export const presets = {
  normal: { m: 1, lambda: 0.28, rho: 1, c: 1, alpha: 0.56, h: 1.3, beta: 0.72, gamma: 0.68, mu: 0.16 },
  cycle: { m: 1, lambda: 0.28, rho: 1, c: 1, alpha: 0.56, h: 1.3, beta: 0.72, gamma: 1.18, mu: 0.16 },
  tool: { m: 1, lambda: 0.28, rho: 1, c: 1, alpha: 0.56, h: 1.3, beta: 0.72, gamma: 0, mu: 0.16 }
}
export const events = [
  ['需求验证', '20 家目标客户中，12 家确认痛点。', 0.1],
  ['MVP 上线', '50 名种子用户开始使用产品。', 0.15],
  ['首次付费', '第一位客户愿意为结果付费。', 0.35],
  ['复购验证', '同一批客户复购率达到 60%。', 0.4],
  ['获客成本', '客户终身价值与获客成本之比超过 3。', 0.3],
  ['口碑反馈', '净推荐值 NPS 超过 50，开始出现自发推荐。', 0.45]
]
export const initial = {
  visited: [],
  last: 0,
  notes: {},
  margins: {},
  bookmarks: [],
  decisions: {},
  net: 0,
  life: 0,
  rule: -1,
  layer: 1,
  invoice: 0,
  perm: [true, true, true, true, true, true],
  route: 0,
  routes: [-1, -1, -1, -1],
  token: [500, 80, 180, 55, 20],
  params: { ...presets.cycle },
  base: { ...presets.normal },
  seed: 500,
  ei: events.map((x) => x[2]),
  event: 3,
  plan: {},
  drafts: {},
  quiz: {},
  leaves: [],
  ink: null,
  wager: null,
  kit: 0
}
export let state = JSON.parse(JSON.stringify(initial))
export let persistent = true
if (isPersonal) Object.assign(state, storedEdition.content)
export const annotatedPages = () =>
  Array.from(
    new Set([
      ...state.bookmarks,
      ...Object.keys(state.margins)
        .map(Number)
        .filter((i) => state.margins[i]?.trim())
    ])
  )
export function annotate(id, txt) {
  if (txt.trim()) state.margins[id] = txt
  else delete state.margins[id]
  save()
}
try {
  const saved = JSON.parse(localStorage.getItem(key) || 'null')
  if (saved && typeof saved === 'object') Object.assign(state, saved)
  localStorage.setItem(key, JSON.stringify(state))
} catch {
  persistent = false
}
export function save() {
  try {
    localStorage.setItem(key, JSON.stringify(state))
    persistent = true
  } catch {
    persistent = false
  }
}
export function decision(i, t) {
  state.decisions[i] = t
  save()
  const out = $('[data-reflect="' + i + '"]')
  if (out) out.textContent = t
}
const commands = new Map()
export function on(cmd, fn) {
  if (commands.has(cmd)) throw Error('Repeated action ' + cmd)
  commands.set(cmd, fn)
}
export function run(cmd, el, e) {
  if (!cmd) return
  if (commands.has(cmd)) return commands.get(cmd)(el, e)
  const [key, ...args] = cmd.split(':')
  if (commands.has(key)) commands.get(key)(...args, el, e)
  else console.warn('Missing action', key)
}
export function chapter() {
  return clamp(Number((location.hash.match(/^#([1-8])(?:\/|$)/) || [])[1]) || 0, 0, 8)
}
export const overlay = $('#overlay')
let exitModal = null
export function modal(view, markup, initFocus = true) {
  if (!overlay.open) exitModal = document.activeElement
  overlay.className = view
  overlay.innerHTML = markup
  if (!overlay.open) overlay.showModal()
  document.documentElement.classList.add('sheet-open')
  overlay.scrollTop = 0
  overlay.setAttribute('aria-label', $('h2', overlay)?.textContent || '阅读工具')
  if (initFocus) ($('[autofocus]', overlay) || $('button', overlay))?.focus({ preventScroll: true })
}
export function close() {
  if (overlay.open) overlay.close()
  overlay.innerHTML = ''
  document.documentElement.classList.remove('sheet-open')
  if (exitModal && exitModal.isConnected) exitModal.focus({ preventScroll: true })
  exitModal = null
}
let toast
export function clearNotice() {
  clearTimeout(toast)
  const el = $('#live')
  el.classList.remove('active')
  el.textContent = ''
}
export function notice(t) {
  const el = $('#live')
  el.textContent = t
  el.classList.add('active')
  clearTimeout(toast)
  toast = setTimeout(() => el.classList.remove('active'), 2550)
}
export const shut = () => iconButton('X', '关闭', 'close')
export function top(title, pre = '', back = '') {
  return `<div class="sheet-top">${back ? iconButton('ArrowLeft', '返回', back) : ''}<div><small>${pre}</small><h2>${title}</h2></div>${shut()}</div>`
}
export const info = (html) => '<aside class="note">' + ico('Info', 16) + '<p>' + html + '</p></aside>'
export const refs = (...ids) =>
  '<span class="refs">' +
  ids
    .map(
      (id) =>
        `<button data-do="page:${id}" title="原稿第 ${id} 页 · ${pages[id - 1].title}" aria-label="P.${pad(id)}　${pages[id - 1].title}，查看原稿">P.${pad(id)}</button>`
    )
    .join('') +
  '</span>'
export const link = (label, cmd, icon = 'ArrowUpRight') =>
  `<button class="alink" data-do="${cmd}">${label} ${ico(icon, 17)}</button>`
export const action = (label, cmd, icon = 'ArrowRight', extra = '') =>
  `<button class="primary" data-do="${cmd}" ${extra}>${label} ${icon ? ico(icon, 19) : ''}</button>`
export const tag = (label, cmd, active = false, extra = '') =>
  `<button class="tag" data-do="${cmd}" aria-pressed="${active}" ${extra}>${label}</button>`
export const switcher = (items, active, prefix, aria = '切换视图') =>
  `<div class="switcher" role="group" aria-label="${aria}">${items.map((x, i) => tag(x, prefix + ':' + i, i == active)).join('')}</div>`
export const choices = (list, which, cmd) =>
  `<div class="choices">${list.map(([title, text], i) => `<button data-do="${cmd}:${i}" aria-pressed="${which == i}"><span class="radio"></span><span><b>${title}</b>${text ? '<small>' + text + '</small>' : ''}</span>${ico('ArrowRight', 15)}</button>`).join('')}</div>`
export function range(id, name, v, lo, hi, step = 0.01, pre = '', suf = '', aria = '', digits = 2) {
  const fixed = Number(v).toFixed(digits)
  return `<label class="range"><span><span>${name}</span><output for="${id}" data-val="${id}">${pre}${fixed}${suf}</output></span><input id="${id}" type="range" min="${lo}" max="${hi}" value="${v}" step="${step}" data-range="${id}" style="--fill:${meter(v, lo, hi)}%" aria-label="${aria || name.replace(/<[^>]+>/g, '')}" data-pre="${pre}" data-suf="${suf}" data-digits="${digits}"></label>`
}
export function updateRange(el) {
  el.style.setProperty('--fill', meter(+el.value, +el.min, +el.max) + '%')
  const out = $('[data-val="' + el.id + '"]')
  if (out) out.textContent = el.dataset.pre + Number(el.value).toFixed(+el.dataset.digits) + el.dataset.suf
}
export const afterFrame = (fn) => requestAnimationFrame(() => requestAnimationFrame(fn))
export function replace(el, html) {
  if (typeof el === 'string') el = $(el)
  if (!el) return
  let a = el.contains(document.activeElement) ? document.activeElement : null
  const cmd = a?.dataset.do,
    rangeid = a?.id
  el.innerHTML = html
  if (cmd || rangeid)
    (rangeid ? $('#' + rangeid, el) : $$('[data-do]', el).find((b) => b.dataset.do === cmd))?.focus({
      preventScroll: true
    })
}
export const moveTo = (id, instant = false) => {
  const el = typeof id === 'string' ? document.getElementById(id) : id
  if (el) el.scrollIntoView({ behavior: reduce() || instant ? 'instant' : 'smooth', block: 'start' })
}
on('scroll', (id) => moveTo(id))
on('close', close)
on('go', (n) => {
  close()
  if (chapter() == +n && location.hash !== '#replay') moveTo('app')
  else location.hash = +n || 'home'
})
on('special', (key) => {
  if (
    ![
      'leaf',
      ...stories.map((x) => x[0]),
      'leaf/call/test/5',
      'leaf/time',
      'leaf/time/mine',
      '7/double-loop',
      'leaf/write/98/120',
      'replay',
      'threads'
    ].includes(key)
  )
    return
  close()
  if (location.hash === '#' + key) moveTo('app')
  else location.hash = key
})
on('tocScroll', (entry) => {
  const tgt = entry === 'stories' ? $('#story-title', overlay) : $('.toc-home', overlay)
  if (tgt) {
    const head = $('.sheet-top', overlay)
    const y =
      entry === 'stories'
        ? tgt.offsetTop - (getComputedStyle(head).position === 'sticky' ? head.offsetHeight : 0)
        : 0
    overlay.scrollTo({ top: y, behavior: reduce() ? 'instant' : 'smooth' })
    tgt.focus({ preventScroll: true })
  }
})
on('menu', () =>
  modal(
    'contents',
    top('全书目录', 'CONTENTS') +
      `
<button data-do="atlas" class="atlas-entry">${ico('Network', 18)}<b>全书脉络</b><small>七个问题，跨章节读</small>${ico('ArrowUpRight', 16)}</button>
<button data-do="bridge" class="bridge-launch">${ico('BookOpenText', 18)}<b>两页之间</b><small>任选两页，沿线对读</small>${ico('ArrowUpRight', 16)}</button>
<div class="toc-body"><div class="toc-open"><a class="toc-home" href="#home">${ico('Home', 16)} 封面</a><button data-do="tocScroll:stories">按故事读　八场实验 ${ico('ArrowDown', 15)}</button></div>
${chapters
  .map(
    (
      [title, intro, ps],
      i
    ) => `<a class="toc-link" href="#${i + 1}" ${chapter() == i + 1 ? 'aria-current="page"' : ''}>
<small>${pad(i + 1)}</small><b>${title}</b><span>${intro}</span><em>${ps}</em>${ico('ArrowUpRight', 16)}</a>`
  )
  .join('')}
<button class="toc-link special-entry" data-do="special:leaf"><small>124</small><b>续页</b><span>把你的观察带回书里</span><em>读者</em>${ico('ArrowUpRight', 16)}</button>
<div class="part-break"><h3 id="story-title" tabindex="-1">八场实验</h3><button data-do="tocScroll:chapters">按章节读 ${ico('ArrowUp', 15)}</button></div>
${stories.map(([route, title, line, page, icon]) => `<button class="toc-link special-entry story-slot" data-do="special:${route}"><small>${ico(icon, 18)}</small><b>${title}</b><span>${line}</span><em>P.${page}</em>${ico('ArrowUpRight', 16)}</button>`).join('')}
${__WEB__ ? `<a class="toc-link special-entry" href="cinema.html"><small>${ico('Play', 18)}</small><b>短片</b><span>清晨五点 · 两封信</span><em>放映厅</em>${ico('ArrowUpRight',16)}</a>` : ''}
<h3 class="early-print">初版选读</h3>
<button class="toc-link special-entry" data-do="special:threads"><small>${ico('CircleDot', 18)}</small><b>丝线</b><span>初版封面，读因缘果</span><em>初版</em>${ico('ArrowUpRight', 16)}</button>
<button class="toc-link special-entry" data-do="special:replay"><small>${ico('FlipHorizontal2', 19)}</small><b>实验</b><span>同一批订单，跑两遍</span><em>24 单</em>${ico('ArrowUpRight', 16)}</button>
</div><div class="toc-foot">${link('原稿检索', 'search', 'Search')}${link('笔记与导出', 'notes', 'NotebookPen')}${link('双面共读纸', 'workshop', 'Download')}${link('关于本书', 'about', 'Info')}</div>
<p class="keys">← → 切换章节　 / 检索　 Esc 关闭</p>`
  )
)
const readingLinks = [
  [
    'https://storage.googleapis.com/deepmind-media/Era-of-Experience%20/The%20Era%20of%20Experience%20Paper.pdf',
    'Silver & Sutton · Welcome to the Era of Experience',
    '从环境经验中学习的研究设想，参读第 21 页。'
  ],
  [
    'https://www.mercor.com/blog/series-c/',
    'Mercor · Series C',
    '2025 年 10 月的企业公告，可核对第 23 页的融资事件。'
  ],
  [
    'https://www.anthropic.com/engineering/building-effective-agents',
    'Anthropic · Building effective agents',
    '工作流、智能体、环境反馈和人工检查点。'
  ],
  [
    'https://mathworld.wolfram.com/BernoulliDifferentialEquation.html',
    'Wolfram MathWorld · Bernoulli Differential Equation',
    '第六章方程的变量代换方法。'
  ],
  [
    'https://www.dear-data.com/theproject',
    'Giorgia Lupi & Stefanie Posavec · Dear Data',
    '用一张往来的信件记录日常观察。'
  ],
  [
    'https://worrydream.com/ExplorableExplanations/',
    'Bret Victor · Explorable Explanations',
    '把改变前提的机会放回读者手里。'
  ],
  ['https://ncase.me/loopy/', 'Nicky Case · LOOPY', '用可操纵的模型讨论系统行为。'],
  [
    'https://www.tylerxhobbs.com/words/flow-fields',
    'Tyler Hobbs · Flow Fields',
    '用连续曲线描绘流动的视觉启发。'
  ]
]
on('about', () =>
  modal(
    'about',
    top('关于本书', 'COLOPHON', 'menu') +
      `
<div class="about-main">
<h3>缘起经济学</h3><p>交互书实验 · Demo v1.0<br>Made by Karma 郑　·　Powered by GPT-6.3 Astra</p>
<p>根据檀林《智启未来 · 心驭 AI》重构。原课副题为「AI 原生企业的转型路径和估值模型」，北京，2026 年 12 月 9 日。123 页课件的页序保留，八章标题与导读为本版编排。</p>
<div class="flexwrap">${refs(1, 2, 3, 120, 121)}</div>
${__WEB__ ? `<div class="flexwrap"><a class="alink" href="cinema.html">两部互动短片 ${ico('ArrowUpRight', 16)}</a><a class="alink" href="cinema.html#objects">随书物件 ${ico('ArrowUpRight', 16)}</a><a class="alink" download="缘起经济学·第124页.html" href="files/book.html">下载空白离线版 ${ico('Download', 16)}</a></div>` : ''}
<h4>如何阅读</h4>
<p>拖动封面纸雕或移动页标，点纸面读相应原稿。朱色书签连向读者续页。初版封面保留在目录的「丝线」里。进入章节后，先做一次选择，再往下读解说。朱色页码打开原稿。「全书脉络」提供七条从问题出发的跨章路径。「两页之间」让你任选两页并排对读。「平行实验」把同一批订单按两套规则重放。「换班」用十二张单子试验交接时要保留哪些查表条件。「来电」把第 64 页的报错电话写成一则短篇。可以在目录里找到这三篇。我的手记会收录章节判断、实验结果与第八章的行动书。</p>
<h4>和同伴一起读，18 分钟</h4>
<p>先各自预测，再打开「平行实验」核对。双面共读纸正面留给你们填写，背面有三笔工时账、两种证据和一份 90 天试点提纲。请用 A4 纸双面打印，沿长边翻转。文件不含私人记录。</p>
${link('下载双面共读纸 · PDF', 'workshop', 'Download')}
<h4>两页之间的连线从哪里来？</h4>
<p>本版为 123 页原稿编写了 269 条两两之间的导读。任选两页，程序按连接步数最少、页码往返距离最短的次序找一条路径。开场和收尾的四张页图只作起终点。点页码可以逐段对照，选择绕开某一页，看同一对起终点还能怎样读。导读可以双向阅读，连线表示阅读联系，不代表统计关联或因果证明。</p>
<h4>第 124 页</h4>
<p>课程止于第 123 页。第 124 页是本版为读者留下的位置，可以写很多次。夹进来的一页，会在两页间加入一条可双向阅读的连接，改变「两页之间」的路径选择。原有 269 条导读保留。关掉「续页读法」可作对照。取下某张续页，它就不再影响路径、章节和封面。若这两张原页本来已经相连，补充的只是读法，步数不会减少。</p>
<p>纸雕以第 120 页的双环为形。墨青纸是第 1 至 58 页，纸白从第 59 页组织网络展开直到结尾。朱色书签通向续页。封面标出最近夹入的一对原页。有不同判读时，封面多一根线，点「叠读这两页」可以并排看。遇到代价或反例时用虚线提示。续页纸的横轴从左到右对应 123 页，两个朱点标出所选位置。线纹由页码与判读生成，只是印记。</p>
<p>封面的「收一页」里有两封样信，可直接叠读。在图上比较写入时机、出现次数和单条工时。演算里的代码、计时和订单是编者设定。读者案例及来信都是尚待核对的陈述。PNG 原件含单页记录，可在「收一页」读回。私人副本包含所有草稿、续页、已取下的记录和手记，未加密。</p>
<h4>八场实验</h4>
<p>可以从一通来电读起。508 房为何响铃，下一次发布用上了什么？翻到回单，补齐七件事，再顺着引用倒查。换班时让两个相同的 007 分开写，再用订单、来信和工时试一试，留下来的经验什么时候能抵掉记录的成本。最后在拨弦和收据里，核对两条方程各自能回答到哪一步。目录里的页码指向编者选取的讲义出处。</p>
<h4>原稿与推演的边界</h4>
<p>带页码的内容为课件观点或转述。编号丢零的客服工单、可选路径、离线辨析题和操作结果是本书编写的教学情境。所有互动由本地规则与公式驱动，没有连接真实业务系统。课件企业数据、估值倍数与预测保留其课堂语境。数值示范不构成投资建议。</p>
<p>第六章使用原方程和新设的无量纲参数。第七章复算课件原例。两个模型各自回答一个问题，没有把资产指数换算成企业市值的系数。</p>
<h4>资料与延伸阅读</h4>
${readingLinks.map(([u, t, h]) => `<a class="ext" href="${u}" rel="noreferrer noopener" target="_blank"><b>${t} ${ico('ArrowUpRight', 15)}</b><small>${h}</small></a>`).join('')}
<h4>使用与署名</h4>
<p>课件及其中图像的权利归各自权利人。本书为独立创作的学习体验实验，未经原作者审订。阅读时可对照课件原页。延伸阅读会打开外部网站。手记、续页和页边批注保存在当前浏览器，本站不上传这些内容。私人副本会包含保存那一刻的文字和操作，未加密，请妥善保管。之后的修改仍只保存在浏览器，带走新修改时请再生成一份副本。</p>
<p>内嵌 Noto Serif SC 字体子集、Cormorant Garamond、IBM Plex Mono、Lucide 图标与 Three.js、D3、simplex-noise 的部分代码。生成式回路用曲线、噪声场与三角网现场绘制。</p>
<details><summary>开源组件许可</summary><pre>${esc($('#licenses').textContent)}</pre></details>
</div>`
  )
)
let ac,
  out,
  ambient = 0
export let audioOn = false
export function note(f, dt = 0, len = 1, gain = 0.022, type = 'sine', sustain = 0) {
  if (!audioOn || !ac || document.hidden) return
  const o = ac.createOscillator(),
    g = ac.createGain(),
    t = ac.currentTime + dt
  o.type = type
  o.frequency.setValueAtTime(f, t)
  o.connect(g)
  g.connect(out)
  g.gain.setValueAtTime(0.00001, t)
  g.gain.exponentialRampToValueAtTime(gain, t + Math.min(sustain ? 0.034 : 0.18, len * 0.11))
  if (sustain) g.gain.exponentialRampToValueAtTime(gain * 0.78, t + len * sustain)
  g.gain.exponentialRampToValueAtTime(0.00001, t + len)
  o.start(t)
  o.stop(t + len + 0.07)
  return o
}
const scale = [196, 220, 261.6256, 293.6648, 329.6276, 392, 440, 523.2511]
export function chime(i = 0) {
  if (!audioOn) return
  const f = scale[Math.abs(i) % scale.length]
  note(f, 0, 1.7, 0.06)
  note(f * 2.006, 0.035, 1.1, 0.022)
  note(f * 3.01, 0.08, 0.63, 0.012)
}
let beat = 0
function drift() {
  if ($('.call-view,.fork-view')) return
  const f = [196, 146.83, 130.813, 110, 98, 146.83, 110, 130.813][beat++ % 8]
  note(f, 0.1, 8, 0.028)
  note(f * 1.5, 0.72, 7, 0.016)
  note(2 * f, 0.3, 5, 0.012)
  note(3 * f, 1.4, 5, 0.004)
}
export function soundState() {
  const el = $('[data-do="sound"]')
  if (el) {
    el.innerHTML = soundGlyph(audioOn)
    el.title = audioOn ? '关闭声音' : '开启声音'
    el.setAttribute('aria-label', el.title)
    el.setAttribute('aria-pressed', String(audioOn))
  }
}
on('sound', async () => {
  try {
    if (!ac) {
      ac = new (window.AudioContext || window.webkitAudioContext)()
      out = ac.createGain()
      out.connect(ac.destination)
    }
    if (!audioOn) {
      await ac.resume()
      audioOn = true
      out.gain.setTargetAtTime(0.62, ac.currentTime, 0.04)
      if ($('.call-view')) document.dispatchEvent(new Event('call-unmute'))
      else if (!$('.fork-view')) chime(3)
      drift()
      ambient = setInterval(drift, 5100)
    } else {
      audioOn = false
      clearInterval(ambient)
      out.gain.setTargetAtTime(0, ac.currentTime, 0.05)
    }
    soundState()
    notice(audioOn ? '已开启声景' : '已关闭声景')
  } catch {
    audioOn = false
    soundState()
    notice('当前浏览器无法播放声音')
  }
})
document.addEventListener('visibilitychange', () => {
  if (audioOn && ac) document.hidden ? ac.suspend() : ac.resume()
})
