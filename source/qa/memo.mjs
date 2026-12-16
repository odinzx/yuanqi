import { boot, setup, ready, engine, mobile, target, qaPath, shot } from './env.mjs'
import { unwrap } from '../src/leaf/post.js'
import { readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const b = await boot()
const { p, errors, requests } = await setup(b)
const go = async (hash, el) => {
  await p.goto(target + '#' + hash)
  await p.locator(el).first().waitFor()
  await ready(p)
}
const hit = async (s) => {
  const el = p.locator(s).first()
  if (mobile) await el.tap()
  else await el.click()
  await ready(p)
}
const cmd = (k) => hit(`[data-do="${k}"]`)
const state = () => p.evaluate(() => JSON.parse(localStorage.getItem('yuanqi.local.2026.v2')))
const noOverflow = async () =>
  assert(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1))
const long = '这是一句很长的个人手记'.repeat(20) + '。'
const privateText = '本地保密条目 <script>window.shouldnot=3</script>'
const choice = '明天换人，他能只凭上次留下的记录完成同一项工作吗？'
const original = [privateText, choice, long].join('\n')
try {
  for (const [i, a, z] of [
    [1, 12, 64],
    [3, 40, 74],
    [4, 50, 55],
    [5, 71, 81],
    [6, 91, 105],
    [7, 98, 115],
    [8, 55, 121],
    [2, 22, 98]
  ]) {
    await go(String(i), '[data-note="' + i + '"]')
    if (i === 2) await p.locator('[data-note="2"]').fill(original)
    await hit('.leaf-to a')
    await p.locator('#quill').waitFor()
    await p.locator('.turn-page').waitFor()
    assert.equal(await p.inputValue('[data-ink="from"]'), String(a))
    assert.equal(await p.inputValue('[data-ink="to"]'), String(z))
    assert.equal(await p.locator('.quilt').count(), +(i === 2))
    await noOverflow()
  }
  assert.equal(await p.inputValue('#write-bet'), '')
  await p.locator('#write-name').fill('一次交接')
  await p.locator('#write-bet').fill('保留的原文')
  await hit('.quilt summary')
  await hit('[data-line="2"]')
  assert(await p.locator('[data-keep]').isDisabled())
  assert.equal(await p.inputValue('#pluck-words'), long)
  assert.equal(await p.inputValue('#write-bet'), '保留的原文')
  await p.locator('#pluck-words').fill('先试着改短')
  assert(!(await p.locator('[data-keep]').isDisabled()))
  assert.equal(await p.inputValue('#write-bet'), '保留的原文')
  await hit('[data-line="1"]')
  await noOverflow()
  if (process.env.PROOF) await shot(p, '-memo', true)
  assert.equal(await p.inputValue('#pluck-words'), choice)
  assert.equal((await p.locator('[data-keep]').innerText()).trim(), '替换已有判断')
  await hit('[data-keep]')
  assert.equal(await p.inputValue('#write-bet'), choice)
  assert.equal((await state()).notes[2], original)
  await cmd('wNextPair')
  await go('leaf/write/22/98', '#write-name')
  assert.equal(await p.inputValue('#write-name'), '')
  await p.locator('#write-name').fill('与手记无关')
  await go('leaf/chapter/2', '.quilt')
  assert.equal(await p.inputValue('#write-name'), '一次交接')
  assert.equal(await p.inputValue('#write-bet'), choice)
  assert.notEqual(await p.inputValue('[data-ink="from"]'), '22')
  await cmd('inkSeal:pre')
  assert.equal(await p.locator('.quilt').count(), 0)
  await cmd('inkEvent:miss')
  await p.locator('#write-proof').fill('交接后他仍旧需要向原作者核对一份例外。')
  await cmd('inkCommit')
  await p.locator('.reader-reply').waitFor()
  const s = await state()
  assert.equal(s.notes[2], original)
  assert.equal(s.waiting[0].name, '与手记无关')
  const e = s.leaves[0].record
  await cmd('leafPack:' + e.id)
  const [d] = await Promise.all([p.waitForEvent('download'), hit('#pack-down a')])
  await d.saveAs(qaPath('-chosen.png'))
  const png = readFileSync(qaPath('-chosen.png'))
  const data = unwrap(png)
  assert.equal(data.bet, choice)
  assert(!('lens' in data))
  for (const forbidden of [
    '本地保密条目',
    '很长的个人手记',
    '先试着改短',
    '保留的原文',
    '与手记无关',
    'window.shouldnot'
  ])
    assert(!png.includes(Buffer.from(forbidden)))
  assert.equal(await p.evaluate(() => window.shouldnot), undefined)
  assert.deepEqual(errors, [])
  assert.deepEqual(requests, [])
  console.log(
    engine,
    mobile ? 'touch' : 'desktop',
    '8 editorial tests + selected note + changed pair + independent draft + isolated PNG passed.'
  )
} finally {
  await b.close()
}
