// All of these runs start with calls ordered for rooms 501–512. A manual pass
// removes ONLY cancellations still on the calling list. R is the ring at the
// endpoint, never a claim about whether someone actually woke up.
export const rooms = Array.from({ length: 12 }, (_, i) => 501 + i)
export const canceled = [502, 505, 508, 511]
export const validTest = (m) => Number.isInteger(m) && m >= 0 && m <= 7
export const conditions = [
  { bit: 1, label: '客人取消', off: '没有', on: '四间' },
  { bit: 2, label: '前台补漏', off: '不介入', on: '逐间核对' },
  { bit: 4, label: '整层线路', off: '断开', on: '接通' }
]
export const report = [
  { label: '该响的呢？', entry: '漏响 0 次', find: (r) => r.missed === 0, bit: 1 },
  { label: '有人取消吗？', entry: '4 间取消', find: (r) => r.revoked === 4, bit: 2 },
  { label: '有人补漏吗？', entry: '无人复核', find: (r) => !r.clerk, bit: 4 }
]
export function night(m, sync) {
  if (!validTest(m) || typeof sync !== 'boolean') throw Error('请指定夜班条件和版本。')
  const clerk = !!(m & 2),
    line = !!(m & 4)
  const trace = rooms.map((room) => {
    const stop = !!(m & 1) && canceled.includes(room)
    const removed = sync && stop
    const fixed = clerk && stop && !removed
    const pending = !(removed || fixed)
    const ring = pending && line
    const failed = ring === stop
    return { room, stop, removed, fixed, pending, ring, failed }
  })
  const count = (fn) => trace.filter(fn).length
  return {
    m,
    sync,
    clerk,
    line,
    trace,
    revoked: count((r) => r.stop),
    wanted: count((r) => !r.stop),
    manual: count((r) => r.fixed),
    wrong: count((r) => r.stop && r.ring),
    missed: count((r) => !r.stop && !r.ring),
    rang: count((r) => r.ring)
  }
}
export function scene(m) {
  const old = night(m, false),
    fresh = night(m, true)
  const heard = old.trace.filter((r, i) => fresh.trace[i].ring !== r.ring).map((r) => r.room)
  return { m, old, fresh, heard, distinct: !!heard.length }
}
export const cast = [0, 2, 4, 6, 1, 3, 7, 5].map(scene)
export function evaluate(mask, r) {
  if (!validTest(mask)) throw Error('记录栏有误。')
  return r.wrong === 0 && report.every((q) => !(q.bit & mask) || q.find(r))
}
export function witnesses(mask) {
  const left = cast.map((s) => s.old).filter((r) => evaluate(mask, r))
  const right = cast.map((s) => s.fresh).filter((r) => evaluate(mask, r))
  return { left, right, total: left.length + right.length }
}
export function conditionLine(m) {
  return [
    m & 1 ? '四间取消' : '无人取消',
    m & 2 ? '前台逐间复核' : '前台不介入',
    m & 4 ? '线路接通' : '整层断线'
  ].join('，')
}
export function choose(m) {
  const { old, distinct } = scene(m)
  const waiting = []
  if (!old.line) waiting.push('接通整层线路')
  if (!old.revoked) waiting.push('加入四次取消')
  if (old.clerk) waiting.push('让前台暂不介入')
  return { distinct, waiting }
}
export function finding(m) {
  const { old, fresh, distinct } = scene(m)
  if (distinct)
    return [
      '这一次，能听出区别。',
      '四间取消，旧版照响，新版安静。其余八间，两版都响。这个测试能抓到旧故障。'
    ]
  if (!old.line)
    return [
      '整层都没响。',
      '两套都漏了 ' + old.missed + ' 间。总机即使拨出，断掉的线路也送不到客房。零误响掩盖了整层失约。'
    ]
  if (!old.revoked)
    return ['没人试过取消。', '十二间都该响，也都响了。没有一间提出取消，无从检验取消能不能传到总机。']
  return [
    '前台替旧版补了漏。',
    '旧版要人划掉 ' + old.manual + ' 间，新版要划掉 ' + fresh.manual + ' 间。客房听到的一样，夜班做的事不同。'
  ]
}
export function listening(m) {
  const { old, fresh, distinct } = scene(m)
  const [outcome] = finding(m)
  const record = (r) => '误响 ' + r.wrong + ' 次，漏响 ' + r.missed + ' 次，人工删 ' + r.manual + ' 间'
  return {
    demo: 'call',
    kind: 'story',
    first: false,
    event: distinct ? 'saw' : 'miss',
    name: '清晨五点 · ' + (distinct ? '听出了区别' : '听不出区别'),
    bet:
      '同一批十二间房，' +
      conditionLine(m) +
      '。旧版只在前台登记取消，新版同时撤掉总机任务。只听铃响，就能分辨版本。',
    proof: '旧版' + record(old) + '。新版' + record(fresh) + '。' + outcome,
    doubt: distinct
      ? '若下次更新又漏掉取消，谁会在放行之前叫停？'
      : '把这次的条件改到两套总机能被听出区别，最少要动哪几处？',
    outcome,
    summary: distinct ? '四间客房响得不同。' : '十二间客房听到的都一样。'
  }
}
