// Each variant starts with an empty memory and sees the exact same sequence.
// k merges the identity of the first k out of 18 new text codes, not the content
// of the submitted order. All other fields, targets, cost rates and order stay fixed.
import { baseRule, manifest, trial } from '../replay-math.js'
export const treatment = [
  ['只补救', '所有字段转数字。被退回才改，不建用例。'],
  ['先人审', '陌生字段先交人核对，不把结果写成用例。'],
  ['只写用例', '不设人审。收到退回才记成用例，下次先测。'],
  ['人审并写', '陌生字段先人审。退回和人工确认都写成用例。'],
  ['再来才写', '已知字段有错即记。陌生字段先人审，第二次遇到再记。']
]
export const scenarios = (k = 1) => {
  if (!Number.isInteger(k) || k < 1 || k > 18) throw Error('续页试验的重复次数应为 1 至 18。')
  let n = 0
  return manifest(1).map((item) => {
    if (!item.known && ++n <= k) return { ...item, field: 'k3', title: '库位码' }
    return item
  })
}
export function proof(k = 1, build = baseRule.build) {
  const list = scenarios(k)
  return treatment.map(([label, rule], i) => {
    const steps = trial(
      1,
      { ...baseRule, build, guard: i === 1 || i >= 3, learn: i >= 2, defer: i === 4 },
      list
    )
    const { minutes, escaped, manual, learned, reused } = steps.at(-1)
    return { label, rule, steps, minutes, escaped, manual, learned, reused }
  })
}
export const firstReturn = (t = 3, baseline = 1) => {
  for (let k = 1; k <= 18; k++) {
    let r = proof(k)
    if (r[t].minutes < r[baseline].minutes) return k
  }
  return null
}
export function compare(oldValue, newValue, unit = '分钟') {
  const diff = Math.round((newValue - oldValue) * 100) / 100
  return diff ? (diff < 0 ? '少' : '多') + ' ' + Math.abs(diff) + ' ' + unit : '一样多'
}
export const claims = ['更快', '一样久', '更慢']
export function trialRecord(item) {
  const { k, policy } = item
  const data = proof(k),
    old = data[1],
    test = data[policy]
  const time = test.minutes - old.minutes
  return {
    name: policy === 3 ? '每次核对，都值得留成用例吗？' : '再遇一次才写，能省下时间吗？',
    bet: `两组都先人审。只给后一组加用例，${policy === 3 ? '首次核对就写' : '陌生字段第二次出现才写'}。`,
    proof: `18 单涉及陌生字段，库位码出现 ${k} 次。共建 ${test.learned} 条用例，复用 ${test.reused} 次。`,
    doubt: `下一批还会遇见几次？少退一单，值得多花多少分钟？`,
    first: false,
    count: 24,
    aim: 'time',
    oldTime: old.minutes,
    newTime: test.minutes,
    oldFails: old.escaped,
    newFails: test.escaped,
    learned: test.learned,
    reused: test.reused,
    firstChoice: claims[item.guess],
    policy,
    k,
    time
  }
}
