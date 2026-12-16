// Two identical lots replayed on two rosters. "label" is a string
// with a fixed width. "sum" is numeric. Only the shift can change.
// The original value is always visible. Serial numbers are NEVER keys.
export const options = [
  { bit: 1, key: 'field', title: '栏目', examples: '货号 / 件数' },
  { bit: 2, key: 'to', title: '去向', examples: '吊牌 / 台账' },
  { bit: 4, key: 'who', title: '班次', examples: '早班 / 晚班' }
]
export const switches = [0, 1, 2, 4, 3, 5, 6, 7]
export const maskValid = (m) => Number.isInteger(m) && m >= 0 && m < 8
export const keep = (m) => options.filter((t) => m & t.bit)
export const selected = (m) => ['原值', ...keep(m).map((t) => t.title)].join('、')
export function runLot(after = false) {
  return ['007', '012', '021'].flatMap((original, i) =>
    [
      ['件数', '吊牌'],
      ['件数', '台账'],
      ['货号', '台账'],
      ['货号', '吊牌']
    ].map(([field, to], j) => {
      const total = field === '件数' && to === '台账'
      const who = to === '台账' && (field === '货号') === after ? '晚班' : '早班'
      return { id: 4 * i + j, field, to, original, who, need: total ? 'sum' : 'label' }
    })
  )
}
export const answer = (row, required = row.need) =>
  required === 'sum' ? '数字 ' + Number(row.original) : '文本 ' + row.original
const keyFor = (m, row) => [row.original, ...keep(m).map((o) => row[o.key])].join('·')
export function catalog(mask, rows = runLot()) {
  if (!maskValid(mask)) throw Error('请选择有效的交接栏。')
  const result = new Map()
  for (const row of rows) {
    const key = keyFor(mask, row)
    if (!result.has(key)) result.set(key, { key, labels: 0, sums: 0, sources: [] })
    const item = result.get(key)
    item.sources.push(row)
    item[row.need === 'sum' ? 'sums' : 'labels']++
  }
  let floor = 0,
    ambiguous = 0
  for (const item of result.values()) {
    const { sums, labels, sources } = item
    item.floor = Math.min(sums, labels)
    item.decision = item.floor ? null : sums ? 'sum' : 'label'
    if (item.floor) ambiguous += sources.length
    floor += item.floor
  }
  return { result, ambiguous, floor, ready: rows.length - ambiguous }
}
export function apply(mask, table, next) {
  const totals = { correct: 0, wrong: 0, missing: 0, conflict: 0 }
  const results = next.map((row) => {
    const key = keyFor(mask, row),
      group = table.get(key)
    const status = !group
      ? 'missing'
      : !group.decision
        ? 'conflict'
        : row.need === group.decision
          ? 'correct'
          : 'wrong'
    totals[status]++
    return { key, row, group, status }
  })
  return { results, ...totals, review: totals.conflict + totals.missing }
}
export function audit(mask) {
  const old = runLot(),
    after = runLot(true)
  const before = catalog(mask, old)
  return {
    mask,
    old,
    after,
    before,
    practice: apply(mask, before.result, old),
    fresh: apply(mask, before.result, after),
    refit: catalog(mask, after)
  }
}
export function handoverText(mask) {
  const { before, fresh } = audit(mask)
  const { correct, wrong, review } = fresh
  const success = correct === 12
  const title = mask
    ? keep(mask)
        .map((e) => e.title)
        .join('与')
    : '原值'
  return {
    // In the generic letter viewer this is a qualitative claim with computed evidence.
    demo: 'shift',
    kind: 'story',
    first: false,
    event: success ? 'saw' : 'miss',
    name: '换班之后 · ' + (mask === 0 ? '只看' : '留下') + title,
    bet:
      '以' +
      selected(mask) +
      '查旧表，验收结果一致才照写。调换台账的早晚班后，十二张单子还能全由程序写对吗？',
    proof:
      '原班自动写对 ' +
      before.ready +
      ' 张。只换排班，栏目和去向不变。旧表写对 ' +
      correct +
      ' 张，写错 ' +
      wrong +
      ' 张，' +
      (review ? review + ' 张交人复核，其中 ' + fresh.missing + ' 张查不到旧例。' : '没有转交人工。'),
    doubt:
      mask === 7
        ? '去掉班次后，再看看找不到旧例的六张单子。'
        : mask === 3
          ? '若台账的验收规则改了，谁会停用旧表？'
          : '哪一栏说明了用途，哪一栏只记录那天谁在值班？',
    outcome: success
      ? '十二张都写对了。'
      : wrong === 6
        ? '写错了六张。'
        : wrong === 3
          ? '三张错，三张待审。'
          : review === 12
            ? '全都要问人。'
            : '六张要问人。',
    summary: '写对 ' + correct + ' 张　·　写错 ' + wrong + ' 张　·　待审 ' + review + ' 张'
  }
}
