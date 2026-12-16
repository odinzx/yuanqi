// A filmed reading of the shipped HTML file. Cue timing and the camera live in
// the outer frame. Everything in the inner frame runs the actual reader code.
import { stage } from './lens.mjs'
import { once } from 'node:events'
import { spawn } from 'node:child_process'
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'

const story = JSON.parse(readFileSync('film/sequence.json', 'utf-8'))
const draft = Number(process.env.DRAFT || 0)
const rate = draft || 24
const root = 'tmp/film'
mkdirSync(root + '/proof', { recursive: true })
const start = Number(process.env.START || 0),
  end = Number(process.env.END || story.length)
const { browser, p, f, errors, draw } = await stage()
const encode = draft
  ? null
  : spawn(
      'ffmpeg',
      [
        '-y',
        '-hide_banner',
        '-loglevel',
        'error',
        '-f',
        'image2pipe',
        '-framerate',
        String(rate),
        '-vcodec',
        'mjpeg',
        '-i',
        'pipe:0',
        '-an',
        '-vf',
        'scale=in_range=full:out_range=tv:in_color_matrix=bt601:out_color_matrix=bt709,format=yuv420p',
        '-colorspace',
        'bt709',
        '-color_trc',
        'bt709',
        '-color_primaries',
        'bt709',
        '-c:v',
        'libx264',
        '-threads',
        '6',
        '-preset',
        'medium',
        '-crf',
        '14',
        '-movflags',
        '+faststart',
        root + '/silent.mp4'
      ],
      { stdio: ['pipe', 'ignore', 'inherit'] }
    )
const ease = (n) => {
  let v = Math.min(1, Math.max(0, n))
  return v * v * v * (10 + v * (-15 + 6 * v))
}
const tween = (a, b, w) => a.map((n, i) => n + (b[i] - n) * w)
const home = [720, 447, 0.889]
const wide = [720, 447, 0.898]
const views = [
  [0, 1028, 440, 1.61],
  [0.46, 1023, 440, 1.59],
  [3.38, ...home],
  [4.94, ...home],
  [5, ...wide],
  [7.95, ...wide],
  [9.89, 856, 408, 1.19],
  [10, 1420, 245, 1.16],
  [11.52, 1420, 259, 1.36],
  [12.98, 1420, 259, 1.36],
  [13, ...wide],
  [14.42, ...wide],
  [15.86, 662, 427, 1.011],
  [17.8, 650, 426, 1.02],
  [19.85, ...wide],
  [21.2, ...wide],
  [23.5, 635, 456, 1.04],
  [24.44, 635, 456, 1.04],
  [24.45, 1420, 285, 1.07],
  [25.84, 1420, 301, 1.2],
  [27.83, 1420, 332, 1.24],
  [29.2, 1420, 278, 1.145],
  [29.21, ...wide],
  [30.1, ...wide],
  [31.4, 698, 438, 0.95],
  [34.4, 690, 438, 0.965],
  [37.26, 690, 438, 0.965],
  [39.56, ...wide],
  [39.6, 720, 447, 0.91],
  [41.5, 772, 450, 0.975],
  [43.3, 799, 456, 1.025],
  [43.82, 799, 456, 1.025],
  [43.83, 720, 344, 0.893],
  [45.36, 720, 333, 0.907],
  [48.5, 720, 337, 0.907],
  [49.54, 720, 320, 0.889],
  [49.59, 720, 345, 0.889],
  [50.19, 720, 345, 0.889],
  [50.2, ...home],
  [52.21, ...home],
  [52.22, 720, 443, 0.91],
  [53.55, 742, 481, 0.935],
  [55.38, 748, 515, 0.943],
  [55.59, 748, 515, 0.943],
  [55.6, ...wide],
  [57.9, 789, 451, 1.018],
  [60.7, 810, 465, 1.035],
  [61.59, 811, 465, 1.035],
  [61.6, ...wide],
  [63.45, ...wide],
  [65.2, 733, 432, 0.933],
  [66.7, 736, 445, 0.93],
  [67.6, 708, 478, 0.93],
  [70.32, 708, 478, 0.93],
  [72.55, 990, 485, 1.664],
  [74.9, 990, 489, 1.727],
  [77.4, 990, 491, 1.724],
  [79.12, 720, 346, 0.895],
  [79.2, 720, 346, 0.895],
  [79.21, ...wide],
  [80.8, 743, 405, 0.956],
  [83.76, 760, 420, 0.982],
  [85.48, 760, 425, 0.982],
  [86.87, 720, 458, 0.921],
  [87.9, ...wide],
  [89.5, 720, 346, 0.895],
  [89.59, 720, 346, 0.895],
  [89.6, 945, 446, 1.256],
  [92.26, ...home],
  [95.99, ...home]
]
function camera(t) {
  const i = views.findLastIndex((k) => k[0] <= t)
  const [a, ...from] = views[Math.max(0, i)],
    [b, ...to] = views[i + 1] || [story.length, ...from]
  const [x, y, z] = b - a < 0.2 ? from : tween(from, to, ease((t - a) / Math.max(0.001, b - a)))
  return [Math.max(640 / z, Math.min(1440 - 640 / z, x)), Math.max(310 / z, Math.min(900 - 310 / z, y)), z]
}
const op = (time, selector, next = '', kind = 'tap', info = null) => ({ time, selector, next, kind, info })
const doIt = (s) => '[data-do="' + s + '"]'
const moves = [
  op(5, '.press-actions .primary', '.tally'),
  op(10, '.tally', '.spindle-paper', 'order'),
  op(13, '#overlay [data-do="close"]'),
  op(13.875, doIt('wGuess:0'), doIt('wStep:2')),
  op(18.8, doIt('wStep:2'), doIt('wStep:3')),
  op(24.45, doIt('wSplit'), '.what-if'),
  op(29.21, '#overlay [data-do="close"]'),
  op(29.65, doIt('wStep:3'), '#repeat-n'),
  op(31.22, '#repeat-n', '', 'drag', [1, 16, 4.22]),
  op(39.6, doIt('wAttach'), '.single-folio'),
  op(43.83, '[data-do^="leafCompare:"]', '.cross-dot'),
  op(45.03, '#compare-layer'),
  op(48, '#compare-layer'),
  op(49.59, '#overlay [data-do="close"]'),
  op(50.2, '.leaf-wordmark', '.press-cover'),
  op(50.59, '.press-cover', '', 'air'),
  op(52.22, '.press-cover', '.mail-confirm', 'drop'),
  op(55.6, doIt('receiveInk'), '.duet-open'),
  op(61.6, '.duet-open', '.duet-desk'),
  op(64.3, '.close-measure'),
  op(67.63, '#duet-price', '', 'drag', [8, 10, 2.72]),
  op(79.21, '.leaf-mast a[href="#leaf/write"]', '#write-name'),
  op(80.38, '#write-name', '', 'type', ['当我不在场', 1.04]),
  op(81.89, '#write-bet', '', 'type', ['只凭上次的记录，同事也能独立完成下一次交付。', 3.18]),
  op(86.94, doIt('inkSeal:pre'), '#write-proof'),
  op(89.6, '.leaf-wordmark', '.press-cover')
]
const when = (ms) => new Promise((r) => setTimeout(r, ms))
const idle = async () => {
  await f.evaluate(async () => {
    await document.fonts.ready
    await Promise.all(
      Array.from(document.querySelectorAll('img[src]'))
        .filter((e) => !e.loading || e.loading !== 'lazy')
        .map((el) => el.decode().catch(() => {}))
    )
  })
}
const locate = async (m) => {
  return f.evaluate(
    ({ sel, kind }) => {
      const node = document.querySelector(sel)
      if (!node) return null
      let { left, top, width, height } = node.getBoundingClientRect()
      let x = left + width / 2,
        y = top + height / 2
      if (kind === 'order') y = top + height * 0.15
      if (kind === 'drag')
        x = left + 8 + ((width - 16) * (node.valueAsNumber - +node.min)) / (+node.max - +node.min)
      if (kind === 'type') x = left + 20
      return { x, y, left, top, width, height }
    },
    { sel: m.selector, kind: m.kind }
  )
}
const show = async (m, progress = 0) => {
  const { selector, kind, info } = m
  if (kind === 'air') {
    if (!m.drag) {
      const file = resolve('dist/两封来信/其一 · 多花144分钟.png')
      const fbox = await f.evaluateHandle(() => {
        const t = document.createElement('input')
        t.type = 'file'
        t.hidden = true
        document.body.appendChild(t)
        return t
      })
      await fbox.asElement().setInputFiles(file)
      await f.evaluate((el) => {
        const d = new DataTransfer()
        d.items.add(el.files[0])
        el.remove()
        window.__arrivingPage = d
        document
          .querySelector('.press-cover')
          .dispatchEvent(new DragEvent('dragover', { dataTransfer: d, bubbles: true, cancelable: true }))
      }, fbox)
      m.drag = true
    }
  } else if (kind === 'drop') {
    await f.evaluate(() => {
      document
        .querySelector('.press-cover')
        .dispatchEvent(
          new DragEvent('drop', { dataTransfer: window.__arrivingPage, bubbles: true, cancelable: true })
        )
      window.__arrivingPage = null
    })
  } else if (kind === 'drag' || kind === 'type') {
    let val =
      kind === 'drag'
        ? Math.round(info[0] + (info[1] - info[0]) * ease(progress))
        : info[0].slice(0, Math.floor(progress * info[0].length))
    if (val !== m.prior)
      await f.evaluate(
        ([s, v]) => {
          const node = document.querySelector(s)
          node.focus({ preventScroll: true })
          node.value = v
          node.dispatchEvent(new Event('input', { bubbles: true }))
        },
        [selector, val]
      )
    m.prior = val
  } else if (kind === 'order') {
    await f.evaluate(
      ({ x, y }) =>
        document
          .querySelector('.tally')
          .dispatchEvent(new MouseEvent('click', { clientX: x, clientY: y, bubbles: true })),
      m.xy
    )
  } else await f.evaluate((s) => document.querySelector(s).click(), selector)
  if (m.next) await f.locator(m.next).first().waitFor({ state: 'attached', timeout: 5000 })
  if (kind !== 'type' && kind !== 'drag') {
    await idle()
    if (m.next === '.press-cover' || m.next === '.tally' || m.next === '.single-folio') await when(155)
  }
}
const locxy = (m, t) => {
  const { x, y, width, left } = m.xy
  if (m.kind === 'drag') {
    const [a, b, d] = m.info
    const n = a + (b - a) * ease((t - m.time) / d)
    const pct = m.selector === '#duet-price' ? n / 16 : (n - 1) / 17
    return [left + 8 + (width - 16) * pct, y]
  }
  return [x, y]
}
const cursor = async (t) => {
  for (const m of moves) {
    let length = m.kind === 'drag' || m.kind === 'type' ? m.info.at(-1) : 0,
      tail = m.time + length
    if (t < m.time - 0.82) break
    if (!m.xy) {
      m.xy = await locate(m)
      if (!m.xy) {
        if (t >= m.time) throw Error('Missing ' + m.selector + ' at ' + t)
        continue
      }
    }
    if (t >= m.time && !m.done) {
      if (draft && !m.fired) console.log(m.time, m.selector, m.kind, Math.round(m.xy.x), Math.round(m.xy.y))
      await show(m, length ? Math.min(1, (t - m.time) / length) : 0)
      m.fired = true
      if (t >= tail) m.done = true
      if (m.time === 13.875) assert.match(await f.locator('.night-page').innerText(), /36/)
      if (m.time === 39.6) assert.match(await f.locator('.reader-reply').innerText(), /省下/)
      if (m.time === 45.03) assert.equal(await f.locator('.cross-dot').count(), 3)
      if (m.time === 48) assert.equal(await f.locator('.cross-dot').count(), 2)
      if (m.time === 55.6) assert.match(await f.locator('.reader-reply').innerText(), /144/)
      if (m.time === 61.6) assert.equal(await f.locator('#duet-repeat').inputValue(), '16')
      if (m.time === 67.63 && m.done)
        assert.deepEqual(
          await f.locator('.cost-lines b').evaluateAll((bs) => bs.map((b) => parseInt(b.textContent))),
          [96, 98, 80]
        )
      if (m.time === 89.6) assert.match(await f.locator('.press-epigraph').innerText(), /两种/)
    }
  }
  const m = moves.findLast(
    (m) =>
      m.xy &&
      m.time - 0.74 <= t &&
      t <= m.time + (['drag', 'type'].includes(m.kind) ? m.info.at(-1) : 0) + 0.49
  )
  if (!m || m.kind === 'drop' || m.kind === 'air') return null
  const d = t - m.time
  const length = m.kind === 'drag' || m.kind === 'type' ? m.info.at(-1) : 0
  const xy = locxy(m, t)
  const a = ease((d + 0.74) / 0.42) * (1 - ease((d - length - 0.04) / 0.41))
  const v = ease(1 + d / 0.74)
  return [xy[0] + (1 - v) * (xy[0] < 720 ? -56 : 58), xy[1] + (1 - v) * 36, a, d, m.kind === 'drag']
}
try {
  for (let i = 0; i < Math.round(end * rate); i++) {
    const t = i / rate
    const cue = story.subs.findLast((s) => s[0] <= t) || story.subs[0]
    const j = story.parts.findLastIndex((s) => s[0] <= t)
    const pointer = await cursor(t)
    await draw({
      view: camera(t),
      cue,
      part: [j + 1, story.parts[j][1]],
      t,
      pointer,
      air: t > 50.58 && t < 52.67 ? t - 50.58 : null,
      duration: story.length
    })
    assert.deepEqual(errors, [])
    if (t < start) continue
    const num = String(i).padStart(4, '0')
    const data = await p.screenshot({ type: 'jpeg', quality: draft ? 90 : 96 })
    if (draft) writeFileSync(root + '/proof/' + num + '.jpg', data)
    else if (!encode.stdin.write(data)) await once(encode.stdin, 'drain')
    if (i % Math.round(8 * rate) === 0) console.log('frame', num, 'at', t, new Date().toISOString())
  }
  if (encode) {
    encode.stdin.end()
    const [code] = await once(encode, 'exit')
    assert.equal(code, 0)
  }
  writeFileSync(
    root + '/cues.json',
    JSON.stringify(
      moves.map(({ time, selector, kind, xy }) => [time, selector, kind, xy]),
      null,
      2
    )
  )
} finally {
  if (encode && !encode.stdin.writableEnded) encode.stdin.end()
  await browser.close()
}
