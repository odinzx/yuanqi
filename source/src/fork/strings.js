// P.91 in a deliberately balanced, dimensionless teaching example.
// M(8+) is reset once. Time t below is measured from that reset in quarters.
import { capital, derivative, coefficient } from '../math.js'
export const gammas = [0.5, 1, 1.3]
export const calibration = [
  [0.3, 1],
  [0.5, 0.6]
]
export const quarterMax = 8
export const pitchHz = (m) => 293.6647679174 * m
export function constants(gamma, delta = 0, side = 0) {
  if (!gammas.includes(gamma) || !Number.isFinite(delta) || Math.abs(delta) > 20 || ![0, 1].includes(side))
    throw RangeError('请核对实验条件')
  const [lambda, rho] = calibration[side]
  return { m: 1 + delta / 100, gamma, mu: 0.3, c: 1, h: 1, alpha: 0.56, beta: 0.72, lambda, rho }
}
export function value(gamma, delta, t, side = 0) {
  const p = constants(gamma, delta, side)
  if (!Number.isFinite(t) || t < 0 || t > quarterMax) throw RangeError('只画八个季度')
  return capital(p, t)
}
export function meter(delta, t = quarterMax, side = 0) {
  return gammas.map((gamma) => {
    const p = constants(gamma, delta, side)
    const end = value(gamma, delta, t, side)
    const retained = delta && t ? ((end - 1) * 100) / delta : delta ? 1 : null
    return { gamma, start: p.m, slope: derivative(p), a: coefficient(p), end, retained, hz: pitchHz(end) }
  })
}

export const interventions = ['维持原样', '各降两成', '都调到 0.60']
export function rewire(side, mode, delta) {
  if (![0, 1, 2].includes(mode)) throw RangeError('关系调整无效')
  const p = constants(1, delta, side)
  if (mode === 1) p.rho = side === 0 ? 0.8 : 0.48
  if (mode === 2) p.rho = 0.6
  return p
}
export function pairs(delta, mode, t = 8) {
  if (!Number.isFinite(t) || t < 0 || t > 8) throw RangeError('只画八个季度')
  return calibration.map((_, side) => {
    const p = rewire(side, mode, delta)
    const end = capital(p, t)
    return { ...p, start: p.m, slope: derivative(p), a: coefficient(p), end, hz: pitchHz(end) }
  })
}
export function roll(isSecond, delta, mode) {
  return isSecond
    ? calibration.map((_, side) => rewire(side, mode, delta))
    : gammas.map((gamma) => constants(gamma, delta))
}
export const sampleTrace = (p, t) => capital(p, t)
export const lastQuarter = (split, d, mode) => (split ? pairs(d, mode) : meter(d))
