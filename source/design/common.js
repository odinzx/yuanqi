export const $ = (s, e = document) => e.querySelector(s)
export const $$ = (s, e = document) => Array.from(e.querySelectorAll(s))
export const two = (n) => ('0' + n).slice(-2)
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v))
export function download(value, name, mime) {
  const blob = value instanceof Blob ? value : new Blob([value], { type: mime })
  const a = document.createElement('a')
  a.href = URL.createObjectURL(blob)
  a.download = name
  document.body.append(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(a.href), 45000)
}
export function asPng(canvas) {
  return new Promise((ok, bad) =>
    canvas.toBlob((blob) => (blob ? ok(blob) : bad(Error('无法生成 PNG，请改存矢量版。'))), 'image/png')
  )
}
export const setChecked = (sel, item) =>
  $$(sel).forEach((b) => b.setAttribute('aria-pressed', String(item === b)))
