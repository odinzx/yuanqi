import { boot, setup, target, ready, prefix, qaPath } from './env.mjs'
import { resolve } from 'node:path'
import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const b = await boot(),
  { p, errors, requests } = await setup(b)
const checks = [],
  fail = []
const hit = async (cmd, where = '#app') => {
  const el = p.locator(where + ' [data-do="' + cmd + '"]').first()
  await el.evaluate((x) => x.click())
  await ready(p)
}
const op = async (cmd) => hit(cmd, '#overlay')
const check = async (label) => {
  await ready(p)
  const violations = await p.evaluate(async () => {
    const ax = await axe.run({
      runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'best-practice'] }
    })
    return ax.violations.map(({ id, impact, help, nodes }) => ({
      id,
      impact,
      help,
      nodes: nodes.map((x) => [x.target.join(), x.failureSummary])
    }))
  })
  checks.push({ label, violations })
  for (let item of violations) {
    fail.push(label + ' / ' + item.id + ' / ' + item.nodes[0][0])
    console.log(fail.at(-1))
  }
}
try {
  await p.goto(target + '#home')
  await p.addScriptTag({ path: resolve('node_modules/axe-core/axe.min.js') })
  const jump = async (where, el) => {
    await p.goto(target + '#leaf/' + where)
    await p.locator(el).first().waitFor({ state: 'visible' })
    await ready(p)
  }
  await jump('trial', '.night-bench')
  await check('first choice')
  await hit('wRules', '.night-foot')
  await check('rules')
  await op('close')
  await hit('wGuess:1')
  await check('two')
  await hit('wInspect')
  await check('bead')
  await op('close')
  await hit('wStep:2')
  await check('three')
  await hit('wSplit')
  await check('split')
  await op('close')
  await hit('wStep:3')
  await check('four')
  await hit('wAttach')
  await p.locator('.reader-reply').waitFor()
  await check('edition')
  const cmd = async (name, where = '#app') => {
    await p
      .locator(where + ' [data-do^="' + name + ':"]')
      .first()
      .evaluate((e) => e.click())
    await ready(p)
  }
  await cmd('leafCompare')
  await check('linked')
  await op('close')
  await cmd('leafPaper')
  await check('stamp')
  await op('plainInk')
  await check('words')
  await op('close')
  await cmd('leafPack')
  await p.locator('#pack-down a').waitFor()
  await check('save')
  await op('close')
  await jump('write', '#quill')
  await check('new')
  await hit('inkKind:pair')
  await check('observation')
  await p.locator('#write-name').fill('一种用例')
  await p.locator('#write-bet').fill('第二次交付时用得上')
  await hit('inkSeal:pre')
  await check('numbers')
  await hit('inkCommit')
  await check('issues')
  for (const [k, v] of Object.entries({
    count: 3,
    oldFails: 2,
    newFails: 1,
    oldTime: 20,
    newTime: 12,
    proof: '后两次未发现问题。'
  })) {
    await p.locator('#write-' + k).fill(String(v))
  }
  await hit('inkCommit')
  await p.locator('.reader-reply').waitFor()
  await p.locator('.letter-detail details').evaluate((d) => (d.open = true))
  await check('related')
  await p.locator('.duet-open').click()
  await p.locator('.facing').waitFor()
  await check('facing')
  await p.locator('.double-foot a').first().click()
  await p.locator('.reader-reply').waitFor()
  await cmd('leafAgain')
  await p.locator('#write-name').waitFor()
  await hit('inkKind:story')
  await hit('inkSeal:post')
  await check('story')
  await hit('inkLater')
  await p.locator('.letter-case').waitFor()
  await check('archive')
  await jump('receive', '.letter-in')
  await check('inbox')
  await jump('duet', '.duet-desk')
  await check('two letters')
  await hit('plateKey')
  await check('two letters legend')
  await op('close')
  await jump('map/2/8', '.weft')
  await check('allowable time')
  await hit('matrixKey')
  await check('how many minutes')
  await op('close')
  await jump('duet/missing', '.lost-pair')
  await check('empty')
  await jump('trial', '.nocturne')
  await jump('archive', '.letter-case')
  await hit('notes', '.leaf-tail')
  await check('attached notes')
  await op('close')
  await p.goto(target + '#2')
  await p.locator('[data-note="2"]').fill('保留这句话。\n明天换一个人试。')
  await jump('chapter/2', '.quilt')
  await p.locator('.quilt summary').click()
  await p.locator('[data-line="1"]').click()
  await check('selected excerpt')
  await p.goto(target + '#7/receipt')
  await p.locator('#receipt-sums').waitFor()
  await check('receipt')
  await hit('sixSlip:2')
  await check('same purchaser')
  writeFileSync(qaPath('-leafa11y.json'), JSON.stringify(checks, null, 2))
  console.log(prefix, checks.length, 'states scanned', fail.length, 'flags', errors, requests)
  assert.deepEqual(errors, [])
  assert.deepEqual(requests, [])
  assert.deepEqual(fail, [])
} finally {
  await b.close()
}
