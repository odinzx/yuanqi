import { boot, setup, target, mobile, ready, prefix, qaPath } from './env.mjs'
import { resolve } from 'node:path'
import { writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
const b = await boot(),
  { p, errors, requests } = await setup(b)
const checks = [],
  fail = []
const go = async (i) => {
  await p.evaluate((i) => {
    location.hash = i
  }, String(i))
  await p.locator(i === 'home' ? '.cover-view' : i === 'replay' ? '.replay-page' : '.ch' + i).waitFor()
  await ready(p)
}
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
  await check('home')
  await p.goto(target + '#threads')
  await p.locator('.knot0').waitFor()
  await check('threads')
  await hit('knot:2')
  await check('home-expanded')
  await hit('page:12', '.knot-brief')
  await check('page')
  await op('annotate')
  await p.locator('#margin-text').fill('想想第一次失败之后。')
  await op('bookmark')
  await check('annotated')
  await op('pairFrom:12')
  await check('bridge')
  await op('joinStep:1')
  await op('keepLine')
  await check('reading')
  await p.keyboard.press('Escape')
  await hit('search', '.tools')
  await check('search')
  await op('atlas')
  await check('atlas')
  await p.keyboard.press('Escape')
  await hit('menu', '.tools')
  await check('menu')
  await op('about')
  await check('about')
  await p.keyboard.press('Escape')
  const modes = [
    [],
    ['net:2'],
    ['life:2', 'rerun'],
    ['rule:2'],
    ['invoice:2', 'bound:1'],
    ['assign:1', 'advise:1'],
    ['adv'],
    ['scenario:2', 'braid:2'],
    ['check:0', 'period:2', 'answer:0']
  ]
  for (let i = 1; i <= 8; i++) {
    await go(i)
    await check('chapter-' + i)
    for (let cmd of modes[i]) await hit(cmd)
    await p.evaluate(() =>
      document.querySelectorAll('main details').forEach((d) => {
        d.open = true
      })
    )
    await check('chapter-' + i + '-expanded')
  }
  await hit('notes', '.tools')
  await check('notes')
  await p.keyboard.press('Escape')
  await go('replay')
  await check('lab')
  await p.evaluate(() =>
    document.querySelectorAll('main details').forEach((d) => {
      d.open = true
    })
  )
  await check('lab-expanded')
  writeFileSync(qaPath('-a11y.json'), JSON.stringify(checks, null, 2))
  console.log(prefix, checks.length, 'states scanned', fail.length, 'flags', errors, requests)
  assert.deepEqual(errors, [])
  assert.deepEqual(requests, [])
  assert.deepEqual(fail, [])
} finally {
  await b.close()
}
