import { chromium } from 'playwright'
import { build } from 'esbuild'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
import 'node:fs'
import { check, formatVersion, newId } from '../src/leaf/ledger.js'
const js = (
  await build({
    entryPoints: ['src/leaf/letter.js'],
    bundle: true,
    write: false,
    format: 'iife',
    globalName: 'Edition'
  })
).outputFiles[0].text
const b = await chromium.launch({ channel: 'chrome', headless: true })
try {
  const p = await b.newPage({ viewport: { width: 650, height: 910 }, reducedMotion: 'reduce' })
  p.on('pageerror', (e) => console.log(e.message.slice(0, 300)))
  await p.goto(pathToFileURL(resolve('tmp/index.html')).href + '#1')
  await p.addScriptTag({ content: js })
  await p.evaluate(() => {
    document.getElementById('app').innerHTML = '<canvas style="display:block;width:650px"></canvas>'
    document.body.style = 'min-width:0'
    document.body.className = ''
  })
  const base = { id: newId(), parent: '', when: '2026-12-16', v: formatVersion }
  const lab = { ...base, kind: 'lab', from: 22, to: 98, guess: 0, k: 1, policy: 3 }
  const st = {
    ...base,
    from: 105,
    to: 62,
    kind: 'story',
    first: true,
    since: '2026-12-12',
    name: '当我不在场',
    bet: '星期一我不去值班，同事只凭旧记录，也能把新订单做对。',
    proof: '第一笔订单就卡住了。客户改了字段含义，旧记录没有说明它只适用于上一版。',
    event: 'miss',
    doubt: '当客户更新了口径，谁能让过期的判断停止运行？'
  }
  const pair = {
    ...st,
    kind: 'pair',
    name: '专家再看一眼，省了谁的时间？',
    from: 74,
    to: 43,
    aim: 'time',
    count: 36,
    oldTime: 120,
    newTime: 76,
    oldFails: 3,
    newFails: 2,
    bet: '让专家从最后一次签字提前到第一轮筛选，减少后面推倒重做的时间。',
    proof: '同一批提案分两组复看，含专家投入共少花 44 分钟。两位验收者互换后再测一次。',
    doubt: '这次只是为了演示，下一轮要看问题复杂时还管不管用。'
  }
  delete pair.event
  const full = {
    ...pair,
    parent: newId(),
    name: '缘'.repeat(32),
    bet: '缘'.repeat(76),
    proof: '缘'.repeat(106),
    doubt: '缘'.repeat(60),
    count: 99999,
    oldTime: 999998.9,
    newTime: 999999,
    oldFails: 99999,
    newFails: 99999
  }
  let batch = [lab, lab, lab, lab, st, pair, full]
  for (const [i, e] of batch.entries()) {
    if (check(e)) throw Error(check(e))
    const bounds = await p.evaluate(
      async ([e, i]) => {
        let c = document.querySelector('canvas')
        await Edition.printCard(c, e, i < 4 ? i : 0)
        return [c.dataset.inkEnd, Math.round(c.toDataURL().length * 0.75)]
      },
      [e, i]
    )
    console.log(i, ...bounds)
    await p.screenshot({ path: 'tmp/proof/card' + i + '.png' })
  }
} finally {
  await b.close()
}
