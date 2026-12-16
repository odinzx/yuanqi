import { $, pad } from './ui.js'
import { state, overlay, notice, on } from './core.js'
export function download(data, name, msg, type = 'text/html;charset=UTF-8') {
  const url = URL.createObjectURL(new Blob([data], { type }))
  const a = document.createElement('a')
  a.href = url
  a.download = name
  const root = overlay.open ? overlay : document.body
  root.appendChild(a)
  a.click()
  a.remove()
  if ($('#export-hint')) $('#export-hint').textContent = msg
  else notice(msg)
  setTimeout(() => URL.revokeObjectURL(url), 60000)
}
// The blank handout never includes local reading data.
function handout(id, name, help) {
  if (__WEB__) {
    const a = document.createElement('a')
    a.href = id === '#yqPaper' ? 'files/worksheet.pdf' : 'files/handover.pdf'
    a.download = name
    a.target = '_blank'
    a.rel = 'noopener'
    ;(overlay.open ? overlay : document.body).appendChild(a)
    a.click()
    a.remove()
    return
  }
  const raw = atob($(id).textContent)
  const bytes = new Uint8Array(raw.length)
  for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i)
  download(bytes, name, help, 'application/pdf')
}
on('workshop', () =>
  handout('#yqPaper', '缘起经济学·双面共读纸.pdf', '双面共读纸已生成。建议用 A4 纸长边翻转打印。')
)
on('shiftPages', () => handout('#yqShift', '换班·双人纸上实验.pdf', '四张纸已备好。A4 单面，同一比例打印。'))
// Reassemble the original, explicitly named assets. Never serialize the live DOM,
// user-input elements, extension scripts, or injected accessibility tooling.
function snapshot() {
  const id = Array.from(crypto.getRandomValues(new Uint8Array(16)), (v) =>
    v.toString(16).padStart(2, '0')
  ).join('')
  const start = /^#(home|threads|leaf(\/[a-z0-9-]+){0,3}|replay|[1-8](\/[a-z0-9-]+)?)$/.test(location.hash)
    ? location.hash
    : '#home'
  const record = JSON.stringify({ id, start, version: 1, content: state })
    .replaceAll('<', '\\u003c')
    .replaceAll('>', '\\u003e')
    .replaceAll('&', '\\u0026')
  return record
}
export function privateEdition(record = snapshot()) {
  const out = [
    '<!doctype html><html lang="zh-Hans"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover"><meta name="theme-color" content="#f8f6ef"><meta name="color-scheme" content="light"><title>缘起经济学 · 私人副本</title>',
    $('#yqIcon').outerHTML,
    $('#yqStyle').outerHTML,
    '</head><body><div id="app"></div><div id="live" role="status" aria-live="polite"></div><dialog id="overlay"></dialog><noscript>请用允许 JavaScript 的浏览器打开离线读本。</noscript>',
    $('#licenses').outerHTML,
    $('#yqPaper').outerHTML,
    $('#yqShift').outerHTML
  ]
  for (let i = 1; i <= 123; i++) out.push($('#p' + i).outerHTML)
  out.push(
    '<script type="application/json" id="yqEdition">',
    record,
    '</script>',
    $('#yqBundle').outerHTML,
    '</body></html>'
  )
  return out.join('')
}
// On the site fetch only the signed-off, blank edition. Reader content stays
// in memory and is inserted in a Blob after the bytes have been verified.
let inProgress = false
async function fromSite(record) {
  const edition = $('#yqEdition')
  const req = await fetch(edition.dataset.book, {
    mode: 'same-origin',
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
    integrity: edition.dataset.integrity
  })
  if (!req.ok) throw Error('Offline book did not load')
  const blank = await req.text()
  const slot = '<script id="yqEdition" type="application/json">{}</script>'
  if (!blank.includes(slot) || blank.indexOf(slot) !== blank.lastIndexOf(slot))
    throw Error('Unexpected edition template')
  return blank
    .replace('<title>缘起经济学 · 第 124 页</title>', '<title>缘起经济学 · 私人副本</title>')
    .replace(slot, () => '<script id="yqEdition" type="application/json">' + record + '</script>')
}
function progress(msg) {
  const hint = $('#export-hint')
  if (hint) hint.textContent = msg
  else notice(msg)
}
on('carry', async () => {
  if (__DEV__) {
    notice('请在完整离线版中生成私人副本')
    return
  }
  const d = new Date(),
    stamp = d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate())
  if (inProgress) return progress('正在取回空白读本，请稍候。')
  const record = snapshot()
  inProgress = true
  try {
    if (__WEB__) progress('正在下载约 31 MB 的空白读本。手记只在本机写入副本。')
    const result = __WEB__ ? await fromSite(record) : privateEdition(record)
    download(result, '缘起经济学·私人副本-' + stamp + '.html', '已生成一份可继续编辑的私人副本。请妥善保管。')
  } catch {
    progress('未能生成副本。你的手记仍在这里，请检查网络后重试，或先点「导出手记」保存文字。')
  } finally {
    inProgress = false
  }
})
