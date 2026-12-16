// Each press owns its light. The plate is always upright, including during release.
export function enableKarmaSeal(root) {
  const reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches
  const playing = new WeakMap()
  const ease = 'cubic-bezier(.2,.73,.25,1)'
  const taper = 'cubic-bezier(.21,.55,.25,1)'
  function play(el, cx = 0.5, cy = 0.5, hold = false) {
    const part = (s) => el.querySelector(s)
    const body = part('.k-body'),
      glow = part('.k-light'),
      point = part('.k-point'),
      wave = part('.k-silk')
    const state = playing.get(el)
    if (state) {
      state.release = null
      state.list.forEach((a) => a.cancel())
    }
    const list = []
    const run = (node, keys, duration, opts = {}) => {
      if (!node.animate) return
      const anim = node.animate(keys, { duration, ...opts })
      list.push(anim)
      return anim
    }
    const level = +getComputedStyle(el).getPropertyValue('--bloom') || 0.7
    const latest = { list }
    playing.set(el, latest)
    if (reduce()) {
      run(glow, [{ opacity: 0.18 * level }, { opacity: 0 }], 150)
      return
    }
    const x = (cx - 0.5) * 100,
      y = (cy - 0.5) * 100
    const offset = (k) => 'translate(' + (x * k) / 2.22 + '%,' + (y * k) / 2.22 + '%)'
    const minScale = 0.966
    const pressed = run(
      body,
      [{ transform: 'scale(1)', easing: ease }, { transform: 'scale(' + minScale + ')' }],
      96,
      { fill: 'forwards' }
    )
    const comeback = () => {
      if (playing.get(el) !== latest || !pressed) return
      const delay = Math.max(0, 96 - (pressed.currentTime || 0))
      const release = run(
        body,
        [
          { transform: 'scale(' + minScale + ')', easing: 'cubic-bezier(.2,.82,.26,1)' },
          { transform: 'scale(1.005)', offset: 0.56, easing: 'cubic-bezier(.35,0,.25,1)' },
          { transform: 'scale(1)' }
        ],
        410,
        { delay, fill: 'forwards' }
      )
      if (release)
        release.onfinish = () => {
          pressed.cancel()
          release.cancel()
        }
    }
    if (hold) latest.release = comeback
    else comeback()
    run(
      glow,
      [
        { opacity: 0, transform: 'scale(.96)', easing: 'cubic-bezier(.2,.54,.4,1)' },
        { opacity: 0.54 * level, transform: 'scale(1.012)', offset: 0.25, easing: taper },
        { opacity: 0, transform: 'scale(1.075)' }
      ],
      1100
    )
    run(
      point,
      [
        { opacity: 0, transform: offset(0.92) + ' scale(.35)', easing: ease },
        { opacity: 0.72 * level, transform: offset(0.78) + ' scale(.66)', offset: 0.18, easing: taper },
        { opacity: 0, transform: offset(0.21) + ' scale(1.17)' }
      ],
      965
    )
    wave.style.left = 100 * cx + '%'
    wave.style.top = 100 * cy + '%'
    const scale = 0.8 + Math.hypot(cx - 0.5, cy - 0.5) * 0.92
    const spread = 'translate(-50%,-50%) scale('
    run(
      wave,
      [
        { opacity: 0.15, transform: spread + '.07)', easing: 'cubic-bezier(.23,.39,.63,.96)' },
        {
          opacity: 0.98,
          transform: spread + scale * 0.38 + ')',
          offset: 0.235,
          easing: 'cubic-bezier(.22,.49,.62,.96)'
        },
        { opacity: 0.83, transform: spread + scale * 0.86 + ')', offset: 0.56, easing: taper },
        { opacity: 0, transform: spread + scale * 1.25 + ')' }
      ],
      980
    )
  }
  function lift(el) {
    const s = playing.get(el)
    if (s && s.release) {
      const f = s.release
      s.release = null
      f()
    }
  }
  const find = (e) => e.target.closest?.('.k-seal')
  root.addEventListener('pointerdown', (e) => {
    const el = find(e)
    if (!el || e.button !== 0 || !e.isPrimary) return
    const b = el.getBoundingClientRect()
    const clamp = (x) => Math.min(0.99, Math.max(0.01, x))
    if (el.setPointerCapture)
      try {
        el.setPointerCapture(e.pointerId)
      } catch {}
    play(el, clamp((e.clientX - b.left) / b.width), clamp((e.clientY - b.top) / b.height), true)
  })
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture', 'focusout']) {
    root.addEventListener(type, (e) => {
      const el = find(e)
      if (el) lift(el)
    })
  }
  root.addEventListener('click', (e) => {
    const el = find(e)
    if (el && e.detail === 0) play(el)
  })
  return play
}
