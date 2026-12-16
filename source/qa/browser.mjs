import { spawnSync } from 'node:child_process'
const engine = process.env.ENGINE || 'chrome'
const touch = process.env.MOB === '1'
const checks = [
  'test',
  'lab',
  'atlas',
  'cross',
  'personal',
  'panels',
  'leaves',
  'postbox',
  'memo',
  'handover',
  'telephone',
  'annunciator',
  'timeline',
  'fork',
  'index'
]
if (!touch) checks.push('tactile', 'corners', 'retire', 'audio')
if (touch) checks.push('tap-path')
if (engine === 'chrome') checks.push('a11y', 'leafa11y')
for (const name of checks) {
  console.log('Testing', name, engine, touch ? 'touch' : 'desktop')
  const processRun = spawnSync(process.execPath, ['qa/' + name + '.mjs'], { stdio: 'inherit' })
  if (processRun.error) throw processRun.error
  if (processRun.status !== 0) process.exit(processRun.status || 1)
}
console.log('Browser checks passed.')
