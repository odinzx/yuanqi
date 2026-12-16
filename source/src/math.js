// Exact constant-coefficient solution of the stock model on original p.91.
// M is positive. Keep the loss coefficient in continuous time throughout.
export const coefficient = (p) => p.lambda * p.rho * p.c ** p.alpha * p.h ** p.beta
export const derivative = (p, m = p.m) => coefficient(p) * m ** p.gamma - p.mu * m
export function singularTime(p) {
  const b = p.gamma - 1,
    a = coefficient(p)
  if (b <= 0 || a <= 0) return Infinity
  const z = p.m ** -b / a
  if (z * p.mu >= 1 - 1e-13) return Infinity
  return p.mu === 0 ? z / b : -Math.log1p(-p.mu * z) / (b * p.mu)
}
export function capital(p, t) {
  if (t === 0) return p.m
  const a = coefficient(p),
    b = 1 - p.gamma
  if (Math.abs(b) < 1e-10) return p.m * Math.exp((a - p.mu) * t)
  if (t >= singularTime(p)) return Infinity
  const u0 = p.m ** b
  const u = u0 + (a - p.mu * u0) * (p.mu === 0 ? b * t : -Math.expm1(-b * p.mu * t) / p.mu)
  return u <= 0 ? Infinity : Math.exp(Math.log(u) / b)
}
export function runEI(seed, weights) {
  let sum = 0
  return [0, ...weights].map((w, i) => {
    sum += w
    if (Math.abs(sum) < 1e-10) sum = 0
    const factor = Math.exp(sum)
    return { i, w, sum, factor, value: seed * factor }
  })
}
export const standard = [0.1, 0.15, 0.35, 0.4, 0.3, 0.45]
export const stopped = standard.map((v, i) => (i < 3 ? v : 0))
export const failed = stopped.map((v, i) => (i === 3 ? -0.4 : v))
export function displayM(m) {
  if (!Number.isFinite(m)) return '已发散'
  if (m > 9999 || (m < 0.01 && m > 0)) return m.toExponential(2).replace('e+', 'e')
  return m.toFixed(2)
}
export const signed = (v, d = 2) => (v > 0 ? '+' : '') + v.toFixed(d)
export const fieldDefs = {
  gamma: ['γ', '递归指数', 0, 1.4, 0.01, '已有资产对新资产生成的影响'],
  mu: ['μ', '耗散系数', 0, 0.65, 0.01, '规则过时、经验失效的连续速率，按季度计'],
  m: ['M₀', '初始资产', 0.3, 3, 0.1, '第 0 季的可复用资产指数'],
  lambda: ['λ', '生成效率', 0.05, 0.55, 0.01, '把输入转成资产的基础效率'],
  rho: ['ρ', '关系密度', 0.1, 1, 0.01, '与场景、专家和验证渠道的连接'],
  c: ['C', '资源投入', 0.5, 2.5, 0.05, '算力、数据等投入的相对量'],
  alpha: ['α', '资源弹性', 0.1, 1, 0.01, '生成项对资源变化的敏感性'],
  h: ['H', '本体能力', 1, 2, 0.05, '模型或智能内核的相对能力'],
  beta: ['β', '能力弹性', 0.1, 1, 0.01, '能力能在流程里发挥多少']
}
export const high = { m: 1, lambda: 0.4, rho: 1, c: 1, alpha: 0.56, h: 1, beta: 0.72, gamma: 1.1, mu: 0.3 }
export const low = { ...high, lambda: 0.2, rho: 0.5, mu: 0.18 }
