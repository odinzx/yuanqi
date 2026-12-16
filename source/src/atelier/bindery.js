import { stage, project, pose } from './illumination.js'
import { sheet, count } from './press.js'
import { $, esc, ico, pad, reduce } from '../ui.js'
import { pages } from '../pages.js'
import { clamp, state, chime, run, overlay } from '../core.js'
import { cover, coverTitle } from './front.js'
import seal from '../../assets/brand/seal.png'
import autograph from '../../assets/brand/mini.svg'
import proof from '../../assets/atelier/proof.webp'
import lettering from './letters.json'
export const title = coverTitle(lettering.title)
const marks = Array.from({ length: count }, (_, i) => {
  const { at } = sheet(i)
  return [
    [-1, -1],
    [0, -1],
    [1, -1],
    [-1, 0],
    [0, 0],
    [1, 0],
    [-1, 1],
    [0, 1],
    [1, 1]
  ].map(([u, v]) => at(u, v))
})
const facets = [
  [0, 1, 4],
  [0, 4, 3],
  [1, 2, 5],
  [1, 5, 4],
  [3, 4, 7],
  [3, 7, 6],
  [4, 5, 8],
  [4, 8, 7]
]
function picking(x, y, m) {
  let nearest = -8,
    hit = 0
  for (let i = 0; i < count; i++) {
    const points = marks[i]
    const [u, v] = project(points[4], m)
    if (Math.abs(x - u) > 0.145 || Math.abs(y - v) > 0.17) continue
    const projected = points.map((z) => project(z, m))
    for (let [a, b, c] of facets) {
      const A = projected[a],
        B = projected[b],
        C = projected[c]
      const e = B[0] - A[0],
        f = B[1] - A[1],
        g = C[0] - A[0],
        h = C[1] - A[1]
      const det = e * h - f * g
      if (Math.abs(det) < 1e-7) continue
      let k = ((x - A[0]) * h - (y - A[1]) * g) / det,
        l = (e * (y - A[1]) - f * (x - A[0])) / det
      if (k < -0.007 || l < -0.007 || k + l > 1.007) continue
      const z = A[2] + k * (B[2] - A[2]) + l * (C[2] - A[2])
      if (z > nearest) {
        hit = i + 1
        nearest = z
      }
    }
  }
  if (!hit && x > 0.52 && y > 0.48 && x < 0.88 && y < 0.81) {
    const path = [
      [0.535, 0.5],
      [0.62, 0.61],
      [0.7, 0.64],
      [0.775, 0.62],
      [0.82, 0.65],
      [0.845, 0.775]
    ]
    if (
      path.some(([u, v], i) => {
        if (!i) return false
        let [a, b] = path[i - 1]
        const g = u - a,
          h = v - b,
          t = clamp(((x - a) * g + (y - b) * h) / (g * g + h * h), 0, 1)
        return Math.hypot(x - a - g * t, y - b - h * t) < 0.035
      })
    )
      return 124
  }
  return hit
}
export function firstImpression(latest) {
  return cover(latest, { state, title, proof, seal, autograph })
}
function eye(coords, id) {
  const points = marks[id - 1].map((x) => project(x, coords)).sort((a, b) => b[2] - a[2])
  return points[0].map((x, i) => +(x * (i ? 800 : 1000)).toFixed(1))
}
export function sewn(m, pair) {
  if (!pair) return ''
  const [x, y] = eye(m, pair.from),
    [u, v] = eye(m, pair.to)
  const d = Math.hypot(u - x, v - y)
  const tx = (u + x) / 2,
    ty = (v + y) / 2
  const a = clamp(tx + (v - y) / 3.4, 50, 950),
    b = clamp(ty - (u - x) / 3.4 - 60, 50, 750)
  const curve =
    d > 90 ? `M${x},${y} Q${a},${b} ${u},${v}` : `M${x},${y} c-115,-175 120,-140 ${u - x},${v - y}`
  const alt = pair.partner
  const path2 =
    d > 90
      ? `M${x},${y} Q${clamp(tx - (v - y) / 5, 48, 955)},${clamp(ty + (u - x) / 5 + 52, 58, 750)} ${u},${v}`
      : `M${x},${y} c-82,94 82,115 ${u - x},${v - y}`
  const second = alt
    ? `<path d="${path2}" fill="none" stroke="#fff9e6" stroke-width="4.7" stroke-opacity=".79"/><path d="${path2}" fill="none" stroke="#8c4319" stroke-width="2.4" ${alt.opposed ? 'stroke-dasharray="8 5"' : ''}/>`
    : ''
  const pin = (x, y) =>
    `<circle cx="${x}" cy="${y}" r="6.5" fill="#c34224" stroke="#fff9e6" stroke-width="2.2"/>`
  return `${second}<path d="${curve}" fill="none" stroke="#fff9e6" stroke-opacity=".55" stroke-width="4.8"/><path d="${curve}" fill="none" stroke="#c34224" stroke-width="2.5" ${pair.opposed ? 'stroke-dasharray="8 5"' : ''}/>${pin(x, y)}${pin(u, v)}`
}
const pickLabel = (id) => (id === 124 ? '第 124 页 · 读者续页' : pages[id - 1]?.title || '')
export function mountBook(pair = null) {
  const root = $('.press-cover'),
    frame = $('.paper-show'),
    el = $('.mobiletype'),
    pin = $('.held'),
    art = $('.first-proof')
  const nav = $('.browse-slot'),
    bar = $('.scrub'),
    cap = $('.browse-open'),
    caption = $('.leaf-callout')
  const once = reduce()
  let now = 0,
    yaw = 0,
    tilt = 0,
    aimX = 0,
    aimY = 0,
    paused = false,
    exited = false,
    pick = 0,
    hover = 0,
    start = -1,
    raf = 0,
    drag = null
  let it = pose(0, 0, 0),
    engine,
    rest = false,
    last = -1
  const listeners = []
  const on = (target, type, fn, opts) => {
    target.addEventListener(type, fn, opts)
    listeners.push(() => target.removeEventListener(type, fn, opts))
  }
  const size = () => {
    const w = frame.getBoundingClientRect().width
    const W = Math.max(360, Math.min(2300, Math.ceil(w * Math.max(1.68, Math.min(devicePixelRatio, 2.4)))))
    if (el.width !== W) {
      el.width = W
      el.height = Math.round(W * 0.8)
    }
    repaint()
  }
  function animate(ts) {
    raf = 0
    if (exited || document.hidden || paused) return
    if (!engine) {
      pin.innerHTML = sewn(it, pair)
      return
    }
    if (start < 0) start = ts
    const dt = last < 0 ? 16 : Math.min(70, ts - last)
    last = ts
    if (once || rest || overlay.open) now = 1
    else now = clamp((ts - start) / 2250, 0, 1)
    const progress = 1 - (1 - now) ** 3
    const k = once ? 1 : 1 - Math.exp(-dt / 106)
    yaw += (aimX - yaw) * k
    tilt += (aimY - tilt) * k
    if (Math.abs(yaw - aimX) < 0.0006) yaw = aimX
    if (Math.abs(tilt - aimY) < 0.0006) tilt = aimY
    it = pose(yaw - 0.185 * (1 - progress), tilt + 0.103 * (1 - progress), -0.047 * (1 - progress))
    engine.draw(it, {
      selected: pick,
      hover,
      open: Math.sin(now * Math.PI),
      wave: now * 1.32 - 0.16,
      t: Math.PI * now,
      from: pair?.from || 0,
      to: pair?.to || 0,
      shine: progress * 0.7 + yaw
    })
    if (pair) pin.innerHTML = sewn(it, pair)
    if (pick) {
      const [x, y] = eye(it, pick)
      caption.style.left = clamp(x / 10, 12, 87) + '%'
      caption.style.top = clamp(y / 8, 6, 97) + '%'
    }
    if (!frame.classList.contains('has-model')) frame.classList.add('has-model')
    if (now < 1 || yaw !== aimX || tilt !== aimY) repaint()
  }
  function repaint() {
    if (!raf && !exited) raf = requestAnimationFrame(animate)
  }
  function update(id) {
    if (!id) {
      cap.innerHTML = '<span>拖动翻页</span><i></i>点开原稿'
      cap.setAttribute('aria-label', '拖动翻页 点开原稿，打开第 1 页')
      bar.value = '1'
      bar.setAttribute('aria-valuetext', pickLabel(1))
      nav.classList.remove('has-focus')
      return
    }
    const label = pickLabel(id)
    cap.innerHTML = `<span>P. ${pad(id)}</span><i></i><b>${esc(id === 124 ? '读者续页' : label)}</b>${ico('ArrowUpRight', 14)}`
    cap.removeAttribute('aria-label')
    bar.value = String(id)
    bar.setAttribute('aria-valuetext', '第 ' + id + ' 页，' + label)
    nav.classList.add('has-focus')
    nav.style.setProperty('--page-percent', ((id - 1) / 123) * 100 + '%')
  }
  function select(id, voice = false) {
    if (pick === id && hover === 0) {
      update(id)
      return
    }
    pick = id
    hover = 0
    rest = true
    caption.hidden = !id
    if (id) {
      caption.textContent = 'P. ' + pad(id)
      const [x, y] = eye(it, id)
      caption.style.left = clamp(x / 10, 12, 87) + '%'
      caption.style.top = clamp(y / 8, 6, 97) + '%'
    }
    update(id)
    if (voice && id) chime((id - 1) % 7)
    repaint()
  }
  function open(id = pick || 1) {
    if (id === 124) {
      location.hash = 'leaf'
      return
    }
    select(id)
    run('page:' + id)
  }
  function locate(e) {
    const box = frame.getBoundingClientRect()
    return [(e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height]
  }
  function cancelHover() {
    if (!drag) {
      aimX = aimY = hover = 0
      update(pick)
      repaint()
    }
  }
  const step = (d) => select((((pick || bar.valueAsNumber || 1) + d + 123) % 124) + 1, true)
  on($('.browse-previous'), 'click', () => step(-1))
  on($('.browse-next'), 'click', () => step(1))
  on(bar, 'input', () => select(bar.valueAsNumber))
  on(bar, 'focus', () => {
    if (!pick) select(bar.valueAsNumber)
  })
  on(bar, 'keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      open()
    }
    if (e.key === 'Escape') {
      e.preventDefault()
      select(0)
    }
  })
  on(cap, 'click', () => open())
  on(art, 'dragstart', (e) => e.preventDefault())
  on(frame, 'pointerdown', (e) => {
    if (e.button !== 0 || !e.isPrimary) return
    rest = true
    let [x, y] = locate(e)
    const chosen = picking(x, y, it)
    drag = { x, y, index: chosen || pick || 1, scrubbing: false, chosen }
    frame.setPointerCapture?.(e.pointerId)
  })
  on(frame, 'pointermove', (e) => {
    if (!e.isPrimary || overlay.open) return
    let [x, y] = locate(e)
    if (drag) {
      if (!drag.scrubbing && Math.abs(x - drag.x) < 0.014) return
      drag.scrubbing = true
      frame.style.cursor = 'grabbing'
      if (!once) {
        aimX = clamp((x - drag.x) * 0.53, -0.4, 0.4)
        aimY = clamp((y - drag.y) * 0.5, -0.19, 0.19)
      }
      select(clamp(drag.index + Math.round((x - drag.x) * 102), 1, 124))
      repaint()
      return
    }
    if (e.pointerType === 'touch') return
    const current = picking(x, y, it)
    if (!once) {
      aimX = 0.07 * (x - 0.5)
      aimY = 0.06 * (y - 0.5)
    }
    frame.style.cursor = current ? 'pointer' : 'grab'
    if (hover !== current) {
      hover = current
      update(hover || pick)
    }
    repaint()
  })
  on(frame, 'pointerup', (e) => {
    if (!drag || !e.isPrimary) return
    const d = drag
    drag = null
    frame.style.cursor = 'grab'
    if (!d.scrubbing && d.chosen) {
      open(d.chosen)
    } else if (!d.scrubbing) select(0)
    cancelHover()
  })
  on(frame, 'pointercancel', () => {
    drag = null
    cancelHover()
  })
  on(frame, 'pointerleave', cancelHover)
  on(document, 'visibilitychange', () => {
    if (!document.hidden) {
      rest = true
      repaint()
    }
  })
  on(el, 'webglcontextlost', () => {
    engine = null
    it = pose(0, 0, 0)
    frame.classList.remove('has-model')
    repaint()
  })
  const observer = new ResizeObserver(size)
  observer.observe(frame)
  const io = new IntersectionObserver(([entry]) => {
    paused = !entry.isIntersecting
    if (!paused) repaint()
  })
  io.observe(frame)
  size()
  stage(el)
    .then((model) => {
      if (exited) {
        model?.drop()
        return
      }
      if (model) {
        engine = model
        repaint()
      }
    })
    .catch((error) => {
      if (__DEV__) console.warn('Using paper fallback', error)
    })
  return () => {
    exited = true
    cancelAnimationFrame(raf)
    observer.disconnect()
    io.disconnect()
    for (let unbind of listeners) unbind()
    engine?.drop()
    el.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext()
  }
}
