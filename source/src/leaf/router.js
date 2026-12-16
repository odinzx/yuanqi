import { fifth } from '../rack/story.js'
import { tonePage } from '../fork/console.js'
import { datePage } from '../time/index.js'
import { callPlay } from '../bell/theatre.js'
import { changeOfShift } from './shift.js'
import { loomPage } from './loom.js'
import { wagerView, mountWager, isTrial } from './lab.js'
import { writeView, mountWriter } from './write.js'
import { folioView, mountFolio, archiveView, mountArchive, receiveView, mountInbox } from './folio.js'
import { duetPage } from './duet.js'
import { find, active, entries } from './binding.js'

export const inLeaf = () => /^#leaf(?:\/|$)/.test(location.hash)
export function route() {
  const parts = location.hash.slice(1).split('/')
  const mode = parts[1]
  if (isTrial()) return { body: wagerView(), start: mountWager, title: '一批订单的两本账', night: true }
  if (mode === 'fifth') return fifth(parts)
  if (mode === 'tone') return tonePage(parts)
  if (mode === 'time') return datePage(parts)
  if (mode === 'call') return callPlay(parts)
  if (mode === 'shift') return changeOfShift(parts)
  if (mode === 'map') return loomPage(parts)
  if (mode === 'duet') return duetPage(parts)
  if (mode === 'receive') return { body: receiveView(), start: mountInbox, title: '收一页' }
  if (mode === 'write' || mode === 'reply' || mode === 'workshop' || mode === 'chapter')
    return { body: writeView(parts), start: mountWriter, title: '写给下一次' }
  const slot = mode === 'folio' ? find(parts[2]) : !mode ? active()[0] || entries()[0] : null
  if (slot) return { body: folioView(slot), start: () => mountFolio(slot), title: '我的续页' }
  return { body: archiveView(), start: mountArchive, title: '续页夹' }
}
