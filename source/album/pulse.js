// The centreline is projected by the same camera as the photograph. It
// includes its own depth test. The warm point goes behind, never across, a leaf.
import trace from './trace.json'
export function cord(img) {
  const plate = document.createElement('canvas')
  plate.width = 2240
  plate.height = 1260
  plate.setAttribute('aria-hidden', 'true')
  plate.style.cssText =
    'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;mix-blend-mode:screen'
  const c = plate.getContext('2d')
  const speed = 11.863 / 2050
  let frame = 0,
    when = 0,
    live = false
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  function stop() {
    if (frame) cancelAnimationFrame(frame)
    live = false
    frame = 0
    if (plate.parentNode) plate.remove()
  }
  function draw(t) {
    if (
      reduced.matches ||
      document.hidden ||
      !img.isConnected ||
      img.classList.contains('gone') ||
      window.scrollY > innerHeight
    )
      return stop()
    const s = (t - when) * speed
    if (s > 12.21) return stop()
    c.clearRect(0, 0, 2240, 1260)
    if (s > 0) {
      const i = Math.max(1, Math.round(s / 0.012))
      c.globalCompositeOperation = 'lighter'
      c.lineCap = 'round'
      for (let j = Math.max(1, i - 97); j <= Math.min(920, i); j++) {
        const [x0, y0, a0] = trace[j - 1]
        const [x1, y1, a1, mm] = trace[j]
        if (!(a0 && a1)) continue
        const power = Math.max(0, 1 - (s - mm) / 1.158) ** 2
        c.globalAlpha = power * Math.min(1, mm * 4)
        c.beginPath()
        c.moveTo(x0 / 2, y0 / 2)
        c.lineTo(x1 / 2, y1 / 2)
        c.strokeStyle = '#ffc76a'
        c.lineWidth = mm < 3.8 ? 3.27 : 2.39
        c.stroke()
      }
      if (i < 921 && trace[i][2]) {
        const [x, y] = trace[i],
          cx = x / 2,
          cy = y / 2
        const r = 28 + 12 * Math.sin(s * 1.607) ** 2
        c.globalAlpha = Math.min(1, s * 3) * Math.min(1, (11.12 - s) * 1.8)
        const g = c.createRadialGradient(cx, cy, 1, cx, cy, r)
        g.addColorStop(0, '#ffed9f')
        g.addColorStop(0.17, '#ffd271c4')
        g.addColorStop(0.52, '#ffa14e47')
        g.addColorStop(1, '#ffa15300')
        c.fillStyle = g
        c.fillRect(cx - r, cy - r, 2 * r, 2 * r)
      }
    }
    frame = requestAnimationFrame(draw)
  }
  function shine(delay = 0) {
    if (live || reduced.matches || document.hidden || !c) return
    live = true
    img.append(plate)
    when = performance.now() + delay
    frame = requestAnimationFrame(draw)
  }
  img.addEventListener('pointerenter', (e) => {
    if (e.pointerType === 'mouse') shine()
  })
  img
    .querySelector('img')
    .decode()
    .then(() => shine(338))
    .catch(stop)
  return stop
}
