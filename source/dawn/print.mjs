import { readFileSync, writeFileSync, existsSync, mkdirSync, readdirSync, statSync } from 'node:fs'
import { resolve, join } from 'node:path'
import { boot } from '../qa/env.mjs'
import { build } from 'esbuild'
import { once } from 'node:events'
import { spawn } from 'node:child_process'
import { strict as assert } from 'node:assert'
const env = process.env
const still = !!env.POSTER,
  draft = env.SAMPLE || '',
  full = !draft && !still,
  hi = still ? 2 : 1
const load = (path) => JSON.parse(readFileSync(path, 'utf-8'))
const reel = load('dawn/reel.json')
const base = 'tmp/dawn',
  proof = base + '/proof'
mkdirSync(proof, { recursive: true })
mkdirSync('dist', { recursive: true })
const start = Number(env.START || 0),
  end = Number(env.END || reel.length),
  rate = reel.rate
const probes = draft
  .split(/[\s,]+/)
  .filter(Boolean)
  .map(Number)
const ticks = still
  ? [-1, -2]
  : draft
    ? probes
    : Array.from({ length: (end - start) * rate }, (_, i) => start + i / rate)
const raw = (p) => readFileSync(p).toString('base64')
const image = (p) => 'data:image/' + p.split('.').at(-1) + ';base64,' + raw(p)
const get = (p) =>
  p[0] === '@'
    ? 'node_modules/@fontsource/' +
      p.replace(/^@([\w-]+)\//, (_, f) => f + '/files/' + f + '-latin-') +
      '.woff2'
    : 'dawn/type/' + p + '.woff2'
const face = [
  ['Plex', 400, '@ibm-plex-mono/400-normal'],
  ['Book', '300 800', 'book'],
  ['Job', '350 700', 'job'],
  ['Old', 500, '@cormorant-garamond/500-normal'],
  ['Poet', 500, '@cormorant-garamond/500-italic']
]
  .map(
    ([name, wt, p]) =>
      `@font-face{font-family:'${name}';font-weight:${wt};src:url(data:font/woff2;base64,${raw(get(p))}) format('woff2')}`
  )
  .join('\n')
const bundle = (
  await build({
    entryPoints: ['dawn/engine.js'],
    bundle: true,
    write: false,
    format: 'iife',
    minify: true,
    charset: 'utf8',
    legalComments: 'none'
  })
).outputFiles[0].text
const html = `<!doctype html><html lang="zh-Hans"><meta charset="utf-8"><title>清晨五点</title><style>${face}</style><canvas></canvas><script>${bundle}</script></html>`
const browser = await boot()
let proc,
  alerts = []
const filmPath = full ? env.CUT || 'tmp/dawn/silent.mp4' : ''
const type = { ...load('src/atelier/letters.json'), ...load('dawn/type/masters.json') }
const arts = Object.fromEntries(
  ['off', 'on', 'left', 'right', 'screw'].map((k, i) => [k, image(`assets/bell/metal-${i}.webp`)])
)
if (still) {
  arts.desk = image('dawn/art/desk.webp')
  arts.packet = image('dawn/art/packet.webp')
}
const rush = (n, k, full) => {
  const draft = env.SCOUT || 'gpu2',
    hd = 'gpufilm'
  const src = `tmp/rushes/${hd}/${n}-${String(k).padStart(3, '0')}.png`
  if (full || existsSync(src)) return src
  const path = 'tmp/rushes/' + draft
  const frame = (p) => Number(p.slice(2, 5))
  return join(
    path,
    readdirSync(path)
      .filter((f) => f.startsWith(n + '-'))
      .sort((a, b) => Math.abs(frame(a) - k) - Math.abs(frame(b) - k))[0]
  )
}
const plate = (t) =>
  t < 0
    ? null
    : t < 4.25
      ? rush(0, Math.round(t * rate), full)
      : t < 10
        ? rush(1, Math.min(101, Math.round((t - 4.25) * rate)), full)
        : t >= 113
          ? rush(2, Math.min(167, Math.round((t - 113) * rate)), full)
          : null
try {
  const p = await browser.newPage({ viewport: { width: 1920, height: 1080 }, locale: 'zh-CN' })
  await p.context().setOffline(true)
  p.on('pageerror', (e) => {
    console.error(e.message)
    alerts.push(e.message)
  })
  await p.setContent(html)
  const settings = await p.evaluate((a) => window.init(a), { arts, type, hi, check: !full })
  assert(
    settings.fonts.length === 5 && settings.fonts.every(([f, z]) => z === 'loaded'),
    JSON.stringify(settings.fonts)
  )
  console.log('Plate', settings.size, 'in', ticks.length, 'exposures')
  if (full)
    proc = spawn(
      'ffmpeg',
      [
        '-y',
        '-hide_banner',
        '-v',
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
        '5',
        '-preset',
        'medium',
        '-crf',
        '14',
        '-movflags',
        '+faststart',
        filmPath
      ],
      { stdio: ['pipe', 'ignore', 'inherit'] }
    )
  let prev
  for (const [no, t] of ticks.entries()) {
    const id = plate(t)
    const [data, flags] = await p.evaluate(
      async (a) => {
        let { img, flags } = await window.render(...a)
        return [img, flags]
      },
      [t, id && id !== prev ? image(id) : null, id, still]
    )
    prev = id
    const frame = Buffer.from(data, 'base64')
    if (flags.length) alerts.push([t.toFixed(3), flags])
    if (still) writeFileSync(t === -1 ? 'dist/清晨五点·海报.png' : 'dist/两封信·海报.png', frame)
    else if (draft)
      writeFileSync(
        proof +
          '/t' +
          Math.round(t * 100)
            .toString()
            .padStart(5, '0') +
          '.jpg',
        frame
      )
    else {
      if (!proc.stdin.write(frame)) await once(proc.stdin, 'drain')
      if (no % 120 === 0 || no === ticks.length - 1)
        console.log(new Date().toISOString(), no + 1, t.toFixed(2))
    }
  }
  if (proc) {
    const done = once(proc, 'exit')
    proc.stdin.end()
    const [code] = await done
    assert.equal(code, 0)
  }
  console.log('Composition flags', alerts.length, JSON.stringify(alerts).slice(0, 1400))
  assert.equal(alerts.length, 0)
} finally {
  if (proc && proc.exitCode === null) proc.kill()
  await browser.close()
}
