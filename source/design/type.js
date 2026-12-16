import { start, Blob as FontData, Face, Font, Variation } from 'harfbuzzjs'
import { $, $$, download, asPng } from './common.js'
import lettering from '../src/atelier/letters.json'

// The type shop reads one built-in font. No remote type service, system font
// permission, or reader state is needed. The composition never leaves the page.
let promise
const str = (id) => document.getElementById(id).textContent.trim()
const decode = (id) => {
  const s = atob(str(id)),
    bt = new Uint8Array(s.length)
  for (let i = 0; i < s.length; i++) bt[i] = s.charCodeAt(i)
  return bt
}
async function typeAsset(id) {
  const path = document.getElementById(id).dataset.src
  if (!path) return decode(id)
  const response = await fetch(path, { credentials: 'omit', mode: 'same-origin' })
  if (!response.ok) throw Error('Cannot load type resource ' + id)
  return new Uint8Array(await response.arrayBuffer())
}
const boot = async () => {
  const [bytes, shaper] = await Promise.all([typeAsset('fulltype'), typeAsset('shaper')])
  const inflate = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))
  const [binary] = await Promise.all([new Response(inflate).arrayBuffer(), start(shaper)])
  const face = new Face(new FontData(binary)),
    font = new Font(face)
  font.setScale(1000, 1000)
  return font
}
const title = '缘起经济学'
const original = lettering.title.ink.map((d, i) => ({
  wght: d.wght,
  gap: d.before,
  top: d.optical[1],
  x: [1000, 1000, 1003, 1000, 1018][i],
  y: [1000, 986, 1000, 998, 1010][i]
}))
const limits = { wght: [200, 900], gap: [-70, 340], top: [-220, 820], x: [860, 1140], y: [860, 1140] }
const fields = Object.keys(limits)
const captions = { wght: '字重', gap: '左侧墨距', top: '上缘位置', x: '字宽', y: '字高' }
const defaults = (text) =>
  text === title
    ? original.map((d) => ({ ...d }))
    : Array.from(text, (_, i) => ({ wght: 510, gap: i ? 92 : 0, top: 0, x: 1000, y: 1000 }))
const valid = (s) => typeof s === 'string' && /^\p{Script=Han}{1,10}$/u.test(s)
const trim = (n) => +Number(n).toFixed(2)
const shape = 'http://www.w3.org/2000/svg'
const kit = 'YQ-type-1',
  stock = 'Noto Serif SC 2.003'
export function typeStudy() {
  const room = $('#type-studio'),
    hint = $('#status-type'),
    pdf = $('#measure-ink'),
    form = $('#set-type'),
    text = $('#personal-title'),
    art = $('#hero-type')
  let font = null,
    work = null,
    stamp = null,
    busy = false
  let current = 1,
    show = true,
    measure = true,
    shrink = false,
    turn = false
  let style = { ink: '#143136', text: title, edits: defaults(title) }
  const stash = [],
    cache = new Map()
  const say = (s) => {
    hint.textContent = s
  }
  const glyph = (ch, weight) => {
    const key = ch + weight
    if (cache.has(key)) return cache.get(key)
    const glyphId = font.nominalGlyph(ch.codePointAt(0))
    if (!glyphId) throw Error('内置字体缺少「' + ch + '」。可改用同义字再试。')
    font.setVariations([new Variation('wght', weight)])
    const d = font
      .glyphToPath(glyphId)
      .replace(/-?(?:\d+\.?\d*|\.\d+)(?:[Ee][+-]?\d+)?/g, (n) => String(trim(n)))
    if (!d) throw Error('「' + ch + '」没有可用的字形轮廓。')
    pdf.setAttribute('d', d)
    const { x, y, width, height } = pdf.getBBox()
    if (!width || !height) throw Error('无法读取这个字的实际边缘。')
    const value = { d, l: x, r: x + width, b: y, t: y + height, width, height }
    if (cache.size > 180) cache.delete(cache.keys().next().value)
    cache.set(key, value)
    return value
  }
  // Retain a new character's original baseline. For example, 一 should
  // sit midway across its neighbors, not flush with the top of a tall glyph.
  const initial = (s) => {
    const forms = defaults(s)
    if (s !== title)
      Array.from(s).forEach((ch, i) => {
        forms[i].top = Math.max(-220, Math.min(820, Math.round(850 - glyph(ch, forms[i].wght).t)))
      })
    return forms
  }
  function compose(s, equal = false) {
    let edge = 0
    const forms = Array.from(s.text, (ch, i) => {
      const item = s.edits[i],
        g = glyph(ch, equal ? 520 : item.wght)
      const sx = equal ? 1 : item.x / 1000
      const sy = equal ? 1 : item.y / 1000
      const start = equal ? i * 1000 + g.l : edge + item.gap
      const y = equal ? 850 - g.t : item.top
      const w = g.width * sx,
        h = g.height * sy
      edge = start + w
      const path = `<path transform="translate(${trim(start - g.l * sx)} ${trim(y + g.t * sy)}) scale(${sx} -${sy})" d="${g.d}"/>`
      return { x: start, y, w, h, path }
    })
    const top = Math.min(...forms.map((f) => f.y)),
      bottom = Math.max(...forms.map((f) => f.y + f.h))
    const l = Math.min(...forms.map((f) => f.x))
    const width = trim(Math.max(...forms.map((f) => f.x + f.w)) - l),
      height = trim(bottom - top)
    const pad = 16
    const box = [trim(l - pad), trim(top - pad), width + 2 * pad, height + 2 * pad].join(' ')
    const inside = forms.map((a) => a.path).join('')
    const svg = `<svg xmlns="${shape}" width="${Math.round(width + pad * 2)}" height="${Math.round(height + pad * 2)}" viewBox="${box}" fill="${s.ink}"><title>${s.text}</title><desc>${stock} · 字样台</desc>${inside}</svg>`
    return { forms, width, height, top, bottom, l, inside, svg }
  }
  function paint() {
    const a = compose(style, !show)
    const visible = show ? a : compose(style)
    work = visible
    const p = show ? style.edits[current] : null
    const color = style.ink === '#fffaed' ? '#fbba8a' : '#b4371e'
    const mark = a.forms[current]
    const vertical = a.forms
      .map(
        ({ x, y, w, h }, i) =>
          `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="none" stroke="${i === current ? color : 'currentColor'}" stroke-opacity="${i === current ? 1 : 0.25}" stroke-width="${i === current ? 3 : 2}" />`
      )
      .join('')
    const guide = `<g fill="none" stroke="currentColor" stroke-opacity=".3" stroke-width="2"><path d="M${a.l - 30} ${a.top}h${a.width + 60} M${a.l - 30} ${a.bottom}h${a.width + 60}" stroke-dasharray="10 11"/></g>${vertical}<path d="M${mark.x} ${a.bottom + 48}h${mark.w}" stroke="${color}" stroke-width="10"/>`
    art.setAttribute('viewBox', [trim(a.l - 38), trim(a.top - 70), a.width + 76, a.height + 148].join(' '))
    art.setAttribute('aria-label', (show ? '调整中' : '统一字框') + '的字样 ' + style.text)
    art.style.color = style.ink
    art.classList.toggle('turn-around', turn)
    art.classList.toggle('small-type', shrink)
    $('#invert').textContent = turn ? '转正' : '倒看'
    $('#thumbnail').textContent = shrink ? '放大看' : '缩小看'
    $('#invert').setAttribute('aria-pressed', String(turn))
    $('#thumbnail').setAttribute('aria-pressed', String(shrink))
    $('#measure').disabled = shrink
    art.innerHTML =
      a.inside +
      (measure && !shrink ? guide : '') +
      a.forms
        .map(
          ({ x, y, w, h }, i) =>
            `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent" data-ink-pick="${i}" style="cursor:pointer"/>`
        )
        .join('')
    $('.photo-type').classList.toggle('reverse', style.ink === '#fffaed')
    $('#type-details').textContent =
      `墨面　${Math.round(a.width)} × ${Math.round(a.height)}　 ·　${(a.width / a.height).toFixed(2)} ∶ 1`
    $('#glyph-active').textContent = show
      ? '调「' + Array.from(style.text)[current] + '」'
      : '统一字重 520 · 原始字框'
    $('#type-strips').disabled = !show
    $('#tb-undo').disabled = !stash.length
    $('#tb-switch').setAttribute('aria-pressed', String(!show))
    $('#tb-switch').textContent = show ? '看原始字框' : '回到调样'
    $('#measure').setAttribute('aria-pressed', String(measure && !shrink))
    $('#measure').textContent = measure && !shrink ? '隐去标线' : '看墨迹边界'
    $$('[data-letter]').forEach((b, i) => b.setAttribute('aria-pressed', String(i === current)))
    $$('[data-ink]').forEach((b) => b.setAttribute('aria-pressed', String(style.ink === b.dataset.ink)))
    for (const k of fields) {
      const input = $('#cut-' + k)
      input.disabled = k === 'gap' && current === 0
      const value = p ? p[k] : k === 'wght' ? 520 : k === 'x' || k === 'y' ? 1000 : 0
      input.value = value
      input.style.setProperty('--value', (100 * (value - +input.min)) / (+input.max - +input.min) + '%')
      const cap =
        (!show && ['gap', 'top'].includes(k)) || input.disabled
          ? '—'
          : k === 'x' || k === 'y'
            ? trim(value / 10) + '%'
            : String(value)
      $('#cut-value-' + k).textContent = cap
      input.setAttribute('aria-valuetext', cap)
    }
    $$('[data-send="svg"],[data-send="png"]').forEach((el) => (el.disabled = !show))
  }
  function select(index) {
    current = index
    say('')
    paint()
  }
  function populate() {
    text.value = style.text
    $('#type-tabs').innerHTML = Array.from(
      style.text,
      (ch, i) => `<button type="button" data-letter="${i}" aria-label="第 ${i + 1} 字，${ch}">${ch}</button>`
    ).join('')
    $$('[data-letter]').forEach((b, i) => (b.onclick = () => select(i)))
    paint()
  }
  function saveTurn() {
    const data = JSON.stringify({ style, current })
    if (data === stamp) return
    stamp = data
    stash.push(data)
    if (stash.length > 60) stash.shift()
  }
  let before = null
  for (const k of fields) {
    const row = document.createElement('label')
    row.innerHTML = `<span>${captions[k]}<output for="cut-${k}" id="cut-value-${k}"></output></span><input type="range" step="1" id="cut-${k}" min="${limits[k][0]}" max="${limits[k][1]}" aria-label="${captions[k]}">`
    $('#type-strips').append(row)
    const slider = row.querySelector('input')
    slider.oninput = () => {
      if (before !== slider) {
        saveTurn()
        before = slider
      }
      style.edits[current][k] = +slider.value
      paint()
    }
    slider.onchange = slider.onblur = () => (before = null)
  }
  const alphabet = new Set(['#143136', '#b4381f', '#fffaed'])
  function set(next, selected = 0) {
    if (!font) return
    try {
      compose(next)
    } catch (e) {
      say(e.message)
      return
    }
    saveTurn()
    current = selected
    show = true
    style = next
    populate()
    say('')
  }
  const open = async () => {
    if (!room.open) room.showModal()
    document.documentElement.classList.add('in-studio')
    if (font) {
      text.focus()
      text.select()
      return
    }
    if (busy) return
    busy = true
    say('正在本地打开宋体字库…')
    try {
      font = await (promise ??= boot())
      current = 1
      populate()
      $('#face-ready').hidden = false
      $('#studio-actions').hidden = false
      say('')
      if (room.open) {
        text.focus({ preventScroll: true })
        text.select()
      }
      document.documentElement.dataset.letterpress = 'ready'
    } catch (e) {
      console.error('type studio:', e)
      say('这个浏览器未能打开离线字库。请试用近期版本的桌面浏览器。')
    } finally {
      busy = false
    }
  }
  $$('[data-compose]').forEach((b) => (b.onclick = open))
  room.onclose = () => document.documentElement.classList.remove('in-studio')
  $('#exit-type').onclick = () => room.close()
  form.onsubmit = (e) => {
    e.preventDefault()
    const s = text.value.trim()
    if (!valid(s)) {
      say('字样台只排中文短题，请写 1 至 10 个汉字。')
      return
    }
    if (s === style.text) {
      say('标题没变。点一个字，微调它的墨面。')
      return
    }
    try {
      set({ text: s, ink: style.ink, edits: initial(s) }, Array.from(s).length > 1 ? 1 : 0)
    } catch (e) {
      say(e.message)
    }
  }
  art.onclick = (e) => {
    const id = e.target.dataset.inkPick
    if (id !== undefined) select(+id)
  }
  $('#tb-switch').onclick = () => {
    show = !show
    paint()
    say(show ? '' : '原始字框供对照。回到调样后可导出作品。')
  }
  $('#measure').onclick = () => {
    measure = !measure
    paint()
  }
  $('#thumbnail').onclick = () => {
    shrink = !shrink
    paint()
    say(shrink ? '缩到拇指宽看节奏。导出仍用完整尺寸。' : '')
  }
  $('#invert').onclick = () => {
    turn = !turn
    paint()
    say(turn ? '倒过来看哪道白缝先跳出来。导出仍是正向。' : '')
  }
  $('#tb-reset').onclick = () =>
    set({ text: style.text, ink: '#143136', edits: initial(style.text) }, current)
  $('#tb-undo').onclick = () => {
    const saved = stash.pop()
    if (!saved) return
    const data = JSON.parse(saved)
    style = data.style
    current = data.current
    stamp = null
    show = true
    populate()
    say('已撤回上一次改动。')
  }
  $$('[data-ink]').forEach(
    (b) =>
      (b.onclick = () => {
        saveTurn()
        style.ink = b.dataset.ink
        paint()
      })
  )
  $$('[data-send]').forEach(
    (b) =>
      (b.onclick = async () => {
        if (!work) return
        const ext = b.dataset.send
        const name = '字样 · ' + style.text + '.' + ext
        try {
          if (ext === 'svg') download(work.svg, name, 'image/svg+xml;charset=utf-8')
          else if (ext === 'json')
            download(JSON.stringify({ v: kit, face: stock, ...style }, null, 2), name, 'application/json')
          else {
            const data = work,
              img = new Image()
            const url = URL.createObjectURL(new Blob([data.svg], { type: 'image/svg+xml' }))
            try {
              img.src = url
              await img.decode()
              const cv = document.createElement('canvas')
              const f = Math.min(5600 / img.naturalWidth, 2060 / img.naturalHeight)
              cv.width = Math.round(f * img.naturalWidth)
              cv.height = Math.round(f * img.naturalHeight)
              cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height)
              download(await asPng(cv), name, 'image/png')
            } finally {
              URL.revokeObjectURL(url)
            }
          }
          say(
            ext === 'json'
              ? '已生成调样记录。用「读入」可以恢复。'
              : '已生成透明底 ' + ext.toUpperCase() + '，保留字形，去掉标线。'
          )
        } catch {
          say('没有生成文件，请再试一次。')
        }
      })
  )
  const file = $('#type-data')
  $('#read-type').onclick = () => file.click()
  file.onchange = async () => {
    const f = file.files[0]
    file.value = ''
    if (!f) return
    try {
      if (f.size > 8192) throw Error()
      const r = JSON.parse(await f.text())
      if (
        !r ||
        r.v !== kit ||
        r.face !== stock ||
        !valid(r.text) ||
        !alphabet.has(r.ink) ||
        !Array.isArray(r.edits) ||
        r.edits.length !== Array.from(r.text).length
      )
        throw Error()
      const edits = r.edits.map((d, i) =>
        Object.fromEntries(
          fields.map((k) => {
            const v = d[k],
              [lo, hi] = limits[k]
            if (!Number.isInteger(v) || v < lo || v > hi || (!i && k === 'gap' && v !== 0)) throw Error()
            return [k, v]
          })
        )
      )
      set({ text: r.text, ink: r.ink, edits })
    } catch {
      say('无法读入。请使用本字样台保存的 JSON 调样记录。')
    }
  }
  if (location.hash === '#type') open()
}
