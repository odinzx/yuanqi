import { stage, project, pose } from '../atelier/illumination.js'
import { sheet, ribbon } from '../atelier/press.js'
import { $, reduce } from '../ui.js'

export const cuts = [0, 18, 37, 58, 75, 91, 107, 123]
const camera = pose(0, 0, 0)
const xy = (v) => {
  const [x, y, z] = project(v, camera)
  return [1000 * x, 800 * y, z]
}
const point = (i, u = 0, v = 0) => xy(sheet(i).at(u, v))
const spine = (i) => point(i, -1.011, -0.61)
const pieces = Array.from({ length: 124 }, (_, i) => {
  const [x, y, z] = point(i)
  const group = cuts.findIndex((n) => n > i) - 1
  const corners = [
    [-1, -1],
    [0, -1],
    [1, -1],
    [1, 0],
    [1, 1],
    [0, 1],
    [-1, 1],
    [-1, 0]
  ].map(([u, v]) => point(i, u, v))
  return { i, x, y, z, corners, group }
})
const byDepth = pieces.slice().sort((a, b) => a.z - b.z)
const thread = Array.from({ length: 497 }, (_, i) => spine(i / 4))
let silk
function plate(canvas, flags, picked) {
  const ctx = canvas.getContext('2d')
  if (!ctx) return
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.setTransform(canvas.width / 1000, 0, 0, canvas.height / 800, 0, 0)
  const draw = (verts, stroke, width, fill = '') => {
    ctx.beginPath()
    for (let [x, y] of verts) ctx.lineTo(x, y)
    if (fill) {
      ctx.closePath()
      ctx.fillStyle = fill
      ctx.fill()
    }
    ctx.strokeStyle = stroke
    ctx.lineWidth = width
    ctx.stroke()
  }
  for (let p of byDepth) {
    const { i, group, corners, x, y } = p
    if (i !== 123 && !flags[group]) continue
    const deep = i < 58
    const g = ctx.createLinearGradient(corners[0][0], corners[0][1], corners[4][0], corners[4][1])
    g.addColorStop(0, deep ? '#0d262b' : '#999386')
    g.addColorStop(0.7, deep ? '#224449' : '#e3dfd5')
    g.addColorStop(1, deep ? '#112e31' : '#fffef5')
    draw(corners, group === picked ? '#c14e2e' : deep ? '#c5a170' : '#fffcf1', 1, i === 123 ? '#de4523' : g)
    draw(
      corners.map(([a, b]) => [a * 0.89 + x * 0.11, b * 0.89 + y * 0.11]),
      deep ? '#c3b69960' : '#78673c75',
      0.64
    )
  }
  draw(thread, '#c44421', 2.68)
  draw(
    thread.map(([x, y]) => [x, y - 1.7]),
    '#f6c87f',
    1
  )
  if (!silk) {
    const dots = []
    ribbon({ length: () => dots.length, vertex: (v) => dots.push(xy(v)), quad: () => {} })
    silk = [...dots.filter((_, i) => i % 9 === 0), ...dots.filter((_, i) => i % 9 === 8).reverse()]
  }
  const sheen = ctx.createLinearGradient(574, 390, 875, 667)
  for (let [at, c] of [
    [0, '#ad2018'],
    [0.22, '#e54721'],
    [0.51, '#b32714'],
    [0.78, '#ff5625'],
    [1, '#ad2717']
  ])
    sheen.addColorStop(at, c)
  draw(silk, '#ef9a51', 1, sheen)
}
export function pickedAt(x, y) {
  let d = 90 * 90,
    id = -1
  for (const p of pieces) {
    if (p.i === 123) continue
    for (let spot of [[p.x, p.y], spineCached(p.i)]) {
      let a = (x - spot[0]) ** 2 + (y - spot[1]) ** 2
      if (a < d) {
        d = a
        id = p.group
      }
    }
  }
  return id
}
const spineCached = (i) => thread[i * 4]
export function magic(root) {
  const el = $('.dates-webgl', root),
    draft = $('.dates-flat', root)
  let bound = Array(7).fill(0),
    current = bound.slice(),
    goal = bound.slice(),
    who = -1,
    engine,
    raf = 0,
    closed = false,
    started = -1,
    ready = false
  function frame(at) {
    raf = 0
    if (closed || !engine) return
    if (started < 0) started = at
    const t = reduce() ? 1 : Math.min(1, Math.max(0, (at - started) / 610))
    current = bound.map((v, i) => v + (goal[i] - v) * (t * t * (3 - 2 * t)))
    engine.draw(camera, { bound: current, index: who })
    root.classList.add('thread-lit')
    if (t < 1 && current.some((v, i) => v !== goal[i])) raf = requestAnimationFrame(frame)
  }
  function paper() {
    root.classList.remove('thread-lit')
    plate(draft, goal, who)
  }
  function paint() {
    cancelAnimationFrame(raf)
    if (!engine) paper()
    else raf = requestAnimationFrame(frame)
  }
  function place(rows, id) {
    const values = rows.map(Boolean).map(Number)
    if (!ready || values.some((v, i) => v !== goal[i])) {
      bound = ready && engine ? current.slice() : values.slice()
      current = bound.slice()
      goal = values
      started = -1
    }
    ready = true
    who = id
    root.setAttribute('data-file', goal.join(''))
    paint()
  }
  function resize() {
    let s = Math.min(
      2150,
      Math.max(620, Math.ceil(root.getBoundingClientRect().width * Math.max(1.75, devicePixelRatio)))
    )
    for (let c of [el, draft]) {
      if (c.width !== s) {
        c.width = s
        c.height = Math.round(s * 0.8)
      }
    }
    paint()
  }
  function lost() {
    cancelAnimationFrame(raf)
    engine = null
    if (!closed) paper()
  }
  el.addEventListener('webglcontextlost', lost)
  const ob = new ResizeObserver(resize)
  ob.observe(root)
  resize()
  stage(el)
    .then((model) => {
      if (closed) {
        model?.drop()
        return
      }
      if (model) {
        engine = model
        current = bound = goal.slice()
        paint()
      }
    })
    .catch(() => {
      if (!closed) paper()
    })
  return {
    place,
    release: () => {
      closed = true
      cancelAnimationFrame(raf)
      ob.disconnect()
      el.removeEventListener('webglcontextlost', lost)
      engine?.drop()
      el.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext()
    }
  }
}
