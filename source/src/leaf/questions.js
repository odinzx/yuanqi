import { esc, $, ico } from '../ui.js'
import { clean, fields } from './ledger.js'

// Each question is an editorial test. No reference to a private note is part of a letter.
const prompts = [
  [
    12,
    64,
    '谁有权让来电变少？',
    '同一条报错，一次只记进工单，一次交给能改产品的人。下周再看，同一种来电还多吗？'
  ],
  [22, 98, '经验留给了谁？', '请另一位同事接手，原作者不在场。只凭上次留下的记录，他能认出同类错误吗？'],
  [
    40,
    74,
    '署名的人做了判断吗？',
    '请验收人先写下拒绝的理由，再看系统给出的推荐。两次判断相同吗？什么让他改了主意？'
  ],
  [
    50,
    55,
    '谁在等这份产出？',
    '挑一次没有按时交付的记录。谁最先来问，哪一步因此停了下来？如果没人等，先查谁真的在用。'
  ],
  [
    71,
    81,
    '换掉助手，还能找回原判吗？',
    '保留同样的数据权限，换一个助手。新接手的人能否复原上次否决的理由，指出哪条材料不能交出去？'
  ],
  [
    91,
    105,
    '同样的损耗，都在缩水吗？',
    '两个团队从同样的存量出发，耗散率也一样。只改变每期能留下的新经验，在哪一点上，一个开始增加，另一个还在减少？'
  ],
  [
    98,
    115,
    '客户又作了一次选择吗？',
    '流程提速后，核对两张收据。如果它们对应同一笔付款，我们还拿得出第二次选择的证据吗？'
  ],
  [
    55,
    121,
    '什么时候肯叫停？',
    '试跑前，写下一种足以叫停的结果和有权叫停的人。如果它真的出现，谁在什么时候按下了暂停？'
  ]
]
export const challenges = Object.fromEntries(
  prompts.map(([from, to, label, question], i) => [i + 1, { from, to, label, question }])
)
export function phrases(value) {
  const split =
    typeof Intl.Segmenter === 'function' ? new Intl.Segmenter('zh-Hans', { granularity: 'sentence' }) : null
  return String(value || '')
    .split(/\r?\n/u)
    .flatMap((line) =>
      split ? Array.from(split.segment(line), (s) => s.segment) : line.split(/(?<=[。！？])/u)
    )
    .map(clean)
    .filter(Boolean)
}
export function excerpt(n, note) {
  if (!n || !note?.trim()) return ''
  const lines = phrases(note)
  return `<details class="quilt">
  <summary>从第 ${n} 章手记里选一句 ${ico('ChevronDown', 16)}</summary>
  <p class="ink-mini">先点一句，再确认。原手记留在本机，只有放进判断的文字会写进信里。</p>
  <div class="pluck" role="group" aria-label="选择一句手记">${lines.map((s, i) => `<button type="button" aria-pressed="false" data-line="${i}"><span>${String(i + 1).padStart(2, '0')}</span><span>${esc(s)}</span></button>`).join('')}</div>
  <div class="pluck-edit" hidden>
  <label class="ink-field"><span>这次想带走的话<small class="pluck-len"></small></span><textarea rows="2" autocomplete="off" id="pluck-words"></textarea></label>
  <div class="pluck-toolbar"><span role="status"></span><button type="button" data-keep>带入判断</button></div>
  </div></details>`
}
export function mountExcerpt() {
  const panel = $('.quilt')
  if (!panel) return
  const editing = $('.pluck-edit'),
    preview = $('#pluck-words'),
    goal = $('#write-bet'),
    accept = $('[data-keep]'),
    hint = $('.pluck-toolbar span')
  const refresh = () => {
    const value = clean(preview.value)
    $('.pluck-len').textContent = value.length + ' / ' + fields.bet
    const over = value.length > fields.bet
    const prior = Boolean(clean(goal.value))
    accept.disabled = over || !value
    accept.textContent = prior ? '替换已有判断' : '带入判断'
    hint.textContent = over
      ? '请先精简到 ' + fields.bet + ' 字以内。'
      : !value
        ? '请留下一句话。'
        : prior
          ? '上面的判断已有内容。'
          : '带入后还可以再改。'
  }
  goal.addEventListener('input', refresh)
  preview.addEventListener('input', refresh)
  panel.addEventListener('click', (e) => {
    const choice = e.target.closest('[data-line]')
    if (!choice) return
    panel.querySelectorAll('[data-line]').forEach((b) => b.setAttribute('aria-pressed', String(choice === b)))
    preview.value = choice.lastElementChild.textContent
    editing.hidden = false
    refresh()
    editing.scrollIntoView({ block: 'nearest' })
    ;(accept.disabled ? preview : accept).focus({ preventScroll: true })
  })
  accept.addEventListener('click', () => {
    refresh()
    if (accept.disabled) return
    goal.value = clean(preview.value)
    goal.dispatchEvent(new Event('input', { bubbles: true }))
    panel.open = false
    goal.focus({ preventScroll: true })
    goal.scrollIntoView({ block: 'nearest' })
  })
}
