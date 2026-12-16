import {
  canvas,
  w,
  h,
  c,
  audit,
  checks,
  mount,
  place,
  images,
  fleck,
  box,
  beat,
  milk,
  ink,
  dark,
  withInk,
  shadow,
  path,
  paper,
  layer,
  text,
  micro
} from './ink.js'
import { poster, finalShot } from './credit.js'
import { phone, transfer, signature, switchboard, inquiry } from './night.js'
import { release, renew, receipt, reverse } from './day.js'
const init = async ({ arts, type, hi = 1, check = false }) => {
  await mount(arts, type)
  audit(check)
  canvas.width = w * hi
  canvas.height = h * hi
  c.scale(hi, hi)
  c.imageSmoothingEnabled = true
  c.imageSmoothingQuality = 'high'
  await Promise.all(
    [
      '475 48px Book',
      '520 63px Book',
      '400 31px Plex',
      '459 23px Job',
      '500 61px Old',
      '500 48px Poet',
      '509 42px Job',
      '561 44px Book'
    ].map((f) => document.fonts.load(f))
  )
  await document.fonts.ready
  return { size: [canvas.width, canvas.height], fonts: [...document.fonts].map((f) => [f.family, f.status]) }
}
let lastImage, key
const decode = async (data, name) => {
  if (key === name && lastImage) return lastImage
  const a = new Image()
  a.src = data
  await a.decode()
  key = name
  lastImage = a
  return a
}
const render = async (t, cam, id, png = false) => {
  const im = id ? await decode(cam, id) : null
  checks.length = 0
  c.globalCompositeOperation = 'source-over'
  c.globalAlpha = 1
  c.lineCap = 'butt'
  c.lineJoin = 'round'
  c.save()
  if (t < 0) poster(t === -2)
  else if (t < 10) phone(t, im)
  else if (t < 15) transfer(t)
  else if (t < 25.5) signature(t)
  else if (t < 40) switchboard(t)
  else if (t < 55) inquiry(t)
  else if (t < 71) release(t)
  else if (t < 80) renew(t)
  else if (t < 96) receipt(t)
  else if (t < 113) reverse(t)
  else finalShot(t, im)
  c.restore()
  if (t >= 10 && t < 113)
    fleck(t < 15 || (t >= 40 && t < 55) || (t >= 71 && t < 80) || (t >= 96 && t < 113) ? 0.14 : 0.057)
  if (t < 0) fleck(0.075)
  return { img: canvas.toDataURL(png ? 'image/png' : 'image/jpeg', 0.993).split(',')[1], flags: checks }
}
Object.assign(window, { init, render })
