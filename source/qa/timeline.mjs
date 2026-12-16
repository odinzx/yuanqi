import { boot, setup, target, mobile, engine, ready, qaPath, shot } from './env.mjs'
import { hotel, demoDay } from '../src/time/record.js'
import { pathToFileURL } from 'node:url'
import { readFileSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import assert from 'node:assert/strict'

const b = await boot()
const { p, errors, requests } = await setup(b)
const access = [],
  issues = []
const item = (s) => p.locator(s).first()
const wait = (s) => item(s).waitFor({ state: 'visible' })
const text = (s) => item(s).innerText()
const where = () => p.evaluate(() => JSON.parse(localStorage.getItem('yuanqi.local.2026.v2')))
const close = async () => {
  await p.keyboard.press('Escape')
  await p.locator('dialog[open]').waitFor({ state: 'detached' })
}
const click = async (s) => {
  if (mobile) await item(s).tap()
  else await item(s).click()
  await ready(p)
}
const jump = async (hash, sel) => {
  await p.goto(target + '#' + hash)
  await wait(sel)
  await ready(p)
}
const inspect = async (n) => {
  await ready(p)
  const result = await p.evaluate(async (run) => {
    const el = document.querySelector('dialog[open]') || document.documentElement
    const width = el.scrollWidth - el.clientWidth
    const words = el.innerText
    const flags = run
      ? (
          await axe.run({
            runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }
          })
        ).violations.map((t) => [t.id, t.nodes[0].target, t.nodes[0].failureSummary])
      : []
    return { width, empty: /NaN|undefined|\[object Object\]/u.test(words), flags }
  }, engine === 'chrome')
  assert(result.width < 2, n + ' width ' + result.width)
  assert.equal(result.empty, false, n + ' missing word')
  for (let f of result.flags) {
    issues.push([n, ...f])
    console.log('flag', n, JSON.stringify(f).slice(0, 235))
  }
  access.push({ n, ...result })
  if (process.env.PROOF === '1') await shot(p, '-timeline-' + n, true)
}
const files = async (s, guess, q = p) => {
  const [dl] = await Promise.all([q.waitForEvent('download'), q.locator(s).first().click()])
  const fn = qaPath('-time-' + guess + '.html')
  assert.equal(await dl.failure(), null)
  await dl.saveAs(fn)
  return fn
}
const stamp = async (d) => {
  const out = await item('[data-day]').getAttribute('datetime')
  assert.equal(out, d)
}
const onPaper = async (file) => assert.equal(await item('.dates-model').getAttribute('data-file'), file)
const edit = async (i, day, received, record, tie = '', invalid = false) => {
  await click('[data-slip="' + i + '"]')
  await click('[data-author]')
  await wait('.my-dates')
  for (const [name, val] of Object.entries({ day, received, record, tie })) {
    if (i === 0 && name === 'tie') continue
    await item('.my-dates [name="' + name + '"]').fill(val)
  }
  await click('.my-dates button[type="submit"]')
  if (invalid) {
    await wait('[data-date-bad]')
    assert.match(await text('[data-date-bad]'), /早于发生日/)
    await inspect('invalid')
    await close()
  } else await item('.my-dates').waitFor({ state: 'detached' })
}
try {
  p.setDefaultTimeout(10200)
  for (let route of ['doc', 'trace']) {
    for (let k = 0; k < 7; k++) {
      await jump('leaf/time/' + route + '/' + (k + 1), '.dates-model')
      await stamp(hotel[route === 'doc' ? k : 6].received)
      assert.equal(await item('[data-pull]').getAttribute('aria-pressed'), String(route === 'trace'))
      assert.equal(await item('[data-slip="' + k + '"]').getAttribute('aria-pressed'), 'true')
    }
  }
  await jump('leaf/call/test/7', '.pbx-next')
  if (engine === 'chrome') await p.addScriptTag({ path: resolve('node_modules/axe-core/axe.min.js') })
  await click('.pbx-next')
  await wait('.dates-model')
  if (engine === 'chrome') await wait('.thread-lit')
  await stamp(demoDay)
  await onPaper('1111100')
  assert.doesNotMatch(await text('.slip-body'), /05-27|06-04/)
  await inspect('unknown')
  await click('[data-clock="1"]')
  await stamp(demoDay)
  await onPaper('1111110')
  assert.match(await text('.slip-body'), /05-27.*06-04/s)
  assert.match(await text('.slip-body'), /8 天/)
  await inspect('late')
  await click('[data-clock="0"]')
  await click('[data-roll="1"]')
  await stamp('2026-06-04')
  await onPaper('1111110')
  await click('[data-roll="-1"]')
  await onPaper('1111100')
  await stamp(demoDay)
  await click('[data-at="2026-06-20"]')
  await onPaper('1111111')
  await inspect('full')
  await click('[data-pull]')
  await onPaper('0000011')
  assert.match(await text('.slip-reading'), /估值/)
  await inspect('two')
  await click('[data-slip="4"]')
  await onPaper('1111100')
  await inspect('five')
  await click('[data-clock-map]')
  assert.equal(await p.locator('[data-why=traced]').count(), 5)
  assert.equal(await p.locator('[data-why=loose]').count(), 1)
  assert.match(await text('.other-call'), /还未入账/)
  await inspect('links')
  await click('[data-open-slip="5"]')
  await onPaper('1111111')
  assert.match(await text('.late-follow'), /入账日期/)
  await click('[data-time-about]')
  await inspect('notes')
  await click('[data-do="page:120"]')
  await wait('.slide-holder img')
  assert.match(await item('.slide-holder img').getAttribute('alt'), /120/)
  await close()
  await click('[data-at="2026-04-04"]')
  await onPaper('1000000')
  await inspect('one')
  if (!mobile) {
    await item('#dates-range').focus()
    await p.keyboard.press('Home')
    await onPaper('0000000')
    await p.keyboard.press('ArrowRight')
    await onPaper('1000000')
    await p.keyboard.press('End')
    await onPaper('1111111')
  }
  const calendar = await p.evaluate(() => {
    const $ = (s) => document.querySelector(s)
    const obj = $('#dates-range'),
      result = []
    for (let t of [0, 1]) {
      $('[data-clock="' + t + '"]').click()
      for (let j = +obj.min; j <= +obj.max; j++) {
        obj.value = j
        obj.dispatchEvent(new Event('input', { bubbles: true }))
        result.push([t, $('[data-day]').dateTime, $('.dates-model').getAttribute('data-file')])
      }
    }
    return result
  })
  assert.equal(calendar.length, 158)
  for (let [t, day, mask] of calendar) {
    const v = hotel.map((r) => Number((t ? r.day : r.received) <= day)).join('')
    assert.equal(mask, v, day)
  }
  if (await item('.thread-lit').count()) {
    const forced = await p.evaluate(() => {
      const gl = document.querySelector('.dates-webgl').getContext('webgl2')
      const ext = gl.getExtension('WEBGL_lose_context')
      if (!ext) return false
      ext.loseContext()
      return true
    })
    if (forced) {
      await item('.thread-lit').waitFor({ state: 'detached' })
      await wait('.dates-flat')
      await onPaper('1111111')
      await click('[data-at="2026-05-30"]')
      await onPaper('1111110')
      const count = await item('.dates-flat').evaluate((c) => {
        const a = c.getContext('2d').getImageData(0, 0, c.width, c.height).data
        let n = 0
        for (let i = 3; i < a.length; i += 4) n += a[i] > 10 ? 1 : 0
        return n
      })
      assert(count > 10000)
      await inspect('retired')
    }
  }
  await click('a[href="#leaf/time/mine"]')
  await wait('[data-author]')
  await onPaper('0000000')
  await inspect('mine')
  const secret = '记录编号 1508 <em>底稿</em> & </script> 保留文字'
  await edit(0, '2026-02-17', '', secret)
  await onPaper('0000000')
  assert.equal((await where()).dates[0].record, secret)
  await edit(0, '2026-02-17', '2026-02-23', secret)
  await onPaper('1000000')
  await stamp('2026-02-23')
  assert((await text('.slip-reading')).includes(secret))
  assert.equal(await p.locator('.slip-reading em').count(), 0)
  await edit(1, '2026-02-16', '2026-02-15', '本次运行日志', '旧检查编号', true)
  assert.equal((await where()).dates[1].record, '')
  await edit(1, '2026-02-16', '2026-02-25', '本次运行日志', '旧检查编号')
  await onPaper('1100000')
  await click('[data-clock-map]')
  assert.equal(await p.locator('[data-why=backwards]').count(), 1)
  await inspect('backwards')
  await close()
  await edit(1, '2026-02-17', '2026-02-25', '同一日', '旧检查编号')
  await click('[data-clock-map]')
  assert.equal(await p.locator('[data-why=same]').count(), 1)
  await close()
  await edit(1, '2026-02-18', '2026-02-25', '本次运行日志', '旧检查编号')
  await click('[data-clock-map]')
  assert.equal(await p.locator('[data-why=traced]').count(), 1)
  await close()
  await edit(2, '2026-02-19', '2026-02-22', '这一天先收到放行的纸')
  await onPaper('0010000')
  await click('[data-clock="1"]')
  await onPaper('1110000')
  await inspect('mineLate')
  await click('[data-slip="0"]')
  await p.reload()
  await wait('[data-author]')
  assert.equal((await where()).dates[0].record, secret)
  await stamp('2026-02-22')
  await onPaper('1110000')
  await click('.fast-dates [data-do="notes"]')
  await wait('#overlay[open]')
  const fn = await files('[data-do="export"]', 'handout')
  const data = readFileSync(fn, 'utf8')
  assert(data.includes('记录编号 1508 &lt;em&gt;底稿'))
  assert(!data.includes(secret))
  await click('.carry summary')
  const out = await files('[data-do="carry"]', 'private')
  const source = readFileSync(out, 'utf8')
  assert(source.includes('记录编号 1508 \\u003cem'))
  assert(!source.includes(secret))
  const guest = await setup(b)
  const t = guest.p
  await t.goto(pathToFileURL(out).href)
  await t.locator('[data-author]').waitFor()
  assert.equal(await t.locator('.dates-model').getAttribute('data-file'), '1110000')
  assert((await t.locator('.slip-reading').innerText()).includes(secret))
  await t.locator('[data-author]').click()
  assert.equal(await t.locator('[name="record"]').inputValue(), secret)
  await t.locator('[name="record"]').fill('私人重写')
  await t.locator('.my-dates button[type="submit"]').click()
  await t.reload()
  await t.locator('[data-author]').waitFor()
  assert.match(await t.locator('.slip-reading').innerText(), /私人重写/)
  await t.locator('a[href="#leaf/write/98/120"]').click()
  await t.waitForURL(/#leaf\/write\/98\/120$/)
  await ready(t)
  assert(!(await t.locator('body').innerText()).includes('私人重写'))
  assert(
    !JSON.stringify(await t.locator('input,textarea').evaluateAll((es) => es.map((e) => e.value))).includes(
      '私人重写'
    )
  )
  assert.deepEqual(guest.errors.concat(guest.requests), [])
  await guest.ctx.close()
  await close()
  assert.equal((await where()).dates[0].record, secret)
  await jump('7/double-loop', '#double-loop')
  await click('#double-loop a[href="#leaf/time"]')
  await wait('.date-stock')
  await onPaper('1111100')
  assert.deepEqual(errors.concat(requests), [])
  writeFileSync(qaPath('-timeline-access.json'), JSON.stringify(access, null, 2))
  console.log(
    engine,
    mobile ? 'touch' : 'desktop',
    calendar.length,
    'days, trace, input, private & handout, scenes',
    access.length,
    'flags',
    issues.length
  )
  assert.deepEqual(issues, [])
} catch (e) {
  console.error(e, errors, requests)
  await shot(p, '-time-fail', true)
  process.exitCode = 1
} finally {
  await b.close()
}
