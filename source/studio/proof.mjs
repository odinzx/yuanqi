import { chromium } from 'playwright'
import { build } from 'esbuild'
import { writeFileSync } from 'node:fs'
const js = (
  await build({
    entryPoints: ['src/atelier/illumination.js'],
    bundle: true,
    write: false,
    format: 'iife',
    globalName: 'Press',
    loader: { '.webp': 'dataurl' }
  })
).outputFiles[0].text
const b = await chromium.launch({ channel: 'chrome', headless: true })
try {
  const p = await b.newPage({ viewport: { width: 960, height: 768 }, reducedMotion: 'reduce' })
  p.on('pageerror', (e) => console.log(e.message.slice(0, 300)))
  p.on('console', (x) => {
    if (x.type() === 'error') console.log(x.text().slice(0, 300))
  })
  await p.setContent(
    '<body style="margin:0;background:#f8f6ef"><canvas style="width:960px;height:768px;display:block" width="2160" height="1728"></canvas>'
  )
  await p.addScriptTag({ content: js })
  const data = await p.evaluate(async () => {
    window.model = await Press.stage(document.querySelector('canvas'))
    window.model.draw(Press.pose(0, 0, 0))
    return document.querySelector('canvas').toDataURL('image/webp', 0.976)
  })
  writeFileSync('assets/atelier/proof.webp', Buffer.from(data.split(',')[1], 'base64'))
  await p.screenshot({ path: 'tmp/proof/shader.png' })
  await p.evaluate(() =>
    model.draw(Press.pose(-0.18, 0.13, 0.012), { from: 27, to: 109, selected: 6, hover: 57, shine: 0.13 })
  )
  await p.screenshot({ path: 'tmp/proof/tilt.png' })
} finally {
  await b.close()
}
