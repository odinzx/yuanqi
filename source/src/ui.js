import {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ArrowUp,
  ArrowDown,
  Search,
  NotebookPen,
  BookOpen,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  RotateCcw,
  Check,
  Plus,
  Minus,
  Bookmark,
  Mail,
  Download,
  Play,
  Pause,
  List,
  SlidersHorizontal,
  MoveRight,
  Copy,
  PenLine,
  FileText,
  CircleCheck,
  Expand,
  Home,
  Info,
  Network,
  CircleDot,
  FlipHorizontal2,
  Shuffle,
  Phone,
  PhoneCall,
  Undo2,
  Volume2,
  Archive,
  BookOpenText
} from 'lucide'
const icons = {
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  ArrowUp,
  ArrowDown,
  Search,
  NotebookPen,
  BookOpen,
  Menu,
  X,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  ChevronDown,
  RotateCcw,
  Check,
  Plus,
  Minus,
  Bookmark,
  Mail,
  Download,
  Play,
  Pause,
  List,
  SlidersHorizontal,
  MoveRight,
  Copy,
  PenLine,
  FileText,
  CircleCheck,
  Expand,
  Home,
  Info,
  Network,
  CircleDot,
  FlipHorizontal2,
  Shuffle,
  Phone,
  PhoneCall,
  Undo2,
  Volume2,
  Archive,
  BookOpenText
}
export function ico(name, size = 19, stroke = 1.6) {
  const arr = icons[name]
  if (!arr) throw Error('Missing icon ' + name)
  return (
    '<svg xmlns="http://www.w3.org/2000/svg" width="' +
    size +
    '" height="' +
    size +
    '" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="' +
    stroke +
    '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    arr
      .map(
        ([tag, attrs]) =>
          '<' +
          tag +
          ' ' +
          Object.entries(attrs)
            .map(([k, v]) => k + '="' + v + '"')
            .join(' ') +
          '/>'
      )
      .join('') +
    '</svg>'
  )
}
export const $ = (q, n = document) => n.querySelector(q),
  $$ = (q, n = document) => Array.from(n.querySelectorAll(q))
export const fmt = (n, d = 0) =>
  new Intl.NumberFormat('zh-CN', { maximumFractionDigits: d, minimumFractionDigits: d }).format(n)
export const esc = (x) =>
  String(x ?? '').replace(
    /[&<>"']/g,
    (m) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[m]
  )
export const pad = (n) => String(n).padStart(2, '0')
export const reduce = () => matchMedia('(prefers-reduced-motion:reduce)').matches
export const mark =
  '<svg class="mark" width="54" height="36" viewBox="0 0 57 39" fill="none" aria-hidden="true"><g transform="rotate(-14 28 20)" stroke="currentColor" stroke-width="1.9"><path d="M28 20C-3-16-5 55 26 22S58 54 30 22"/><path d="M26 22C-1 49-6-10 28 20S58-8 30 18" stroke-width="1.2"/><path d="M9 14C15 5 24 15 29 20S45 34 51 25" stroke-width="1"/></g><circle cx="29" cy="19" r="3.4" fill="#c54528" stroke="var(--paper)" stroke-width="1.5"/></svg>'
export const chapters = [
  ['关系', '价值从哪里来', '03–17'],
  ['生命', '让经验回到下一次', '18–30'],
  ['判断', '人要守住什么', '31–46'],
  ['闭环', '能用，到有用', '47–58'],
  ['主权', '谁在掌握方向', '59–88'],
  ['递归', '资产如何生出资产', '89–108'],
  ['估值', '验证如何改变估值', '109–120'],
  ['行动', '写下你的试点', '121–123']
]
export const iconButton = (i, label, cmd, extra = '') =>
  '<button class="iconbtn" data-do="' +
  cmd +
  '" aria-label="' +
  esc(label) +
  '" title="' +
  esc(label) +
  '" ' +
  extra +
  '>' +
  ico(i) +
  '</button>'
export function head(home = false, mail = false, site = typeof __WEB__ !== 'undefined' && __WEB__) {
  return `<header class="topbar">
<a class="brand" href="#home" aria-label="${home ? '北大汇丰创新加速营' : '缘起经济学'}，回到封面">${mark}<span>${home ? '北大汇丰创新加速营' : '缘起经济学'}</span></a>
<nav class="tools" aria-label="全书工具">
${home && mail && site ? `<a class="launch screening" href="cinema.html" aria-label="看互动短片" title="看互动短片，取用随书物件">${ico('Play', 18,1.85)}<span>看短片</span></a>` : ''}
${mail ? `<a class="launch press-mail" href="#leaf/receive" aria-label="收一页" title="收一页，也可以把续页原图拖到封面上">${ico('Mail', 18)}<span>收一页</span></a>` : home ? `<a class="launch" href="#replay" aria-label="平行实验">${ico('FlipHorizontal2', 19)}<span>平行实验</span></a>` : ''}
<button data-do="search" title="检索原稿 /" aria-label="原稿检索">${ico('BookOpen', 18)}<span>原稿检索</span></button>
<button data-do="notes" aria-label="我的手记">${ico('NotebookPen', 18)}<span>我的手记</span></button>
<i></i>
<button data-do="sound" aria-label="开启声音" title="开启声音">${soundGlyph(false)}</button>
<button data-do="menu" title="全书目录" aria-label="全书目录"><span class="bars"></span></button>
</nav>
</header>`
}
export const soundGlyph = (a) =>
  '<span class="soundwave ' +
  (a ? 'on' : '') +
  '" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>'
export function rail(active = 0) {
  return `<nav class="rail" aria-label="章节导航">${chapters.map(([name, title], i) => `<a href="#${i + 1}" title="${title}" ${active == i + 1 ? 'aria-current="page"' : ''}><span>${pad(i + 1)}</span><b>${name}</b></a>`).join('')}</nav>`
}
export const primary = (title, href = '#1') =>
  `<a class="primary" href="${href}">${title}${ico('ArrowRight', 21)}</a>`
