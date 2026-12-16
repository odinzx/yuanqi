const strokes = {
  ne: 'M5 19 19 5 M6 5h13v13',
  next: 'M3 12h18 m-7-7 7 7-7 7',
  left: 'M21 12H3m7-7-7 7 7 7',
  save: 'M12 3v13m-5-5 5 5 5-5M4 16v5h16v-5',
  down: 'M12 3v18M5 14l7 7 7-7',
  up: 'M12 21V3M5 10l7-7 7 7',
  rack: 'M4 5h16M4 12h16M4 19h16',
  plus: 'M12 3v18M3 12h18',
  ink: 'M4 20l1.6-6.3L17 2.1l4.6 4.4-11.5 12L4 20Zm1.6-6.3 4.5 4.8 M14 5.2l4.6 4.5M14 21h7',
  close: 'M5 5l14 14M19 5 5 19',
  infinity: 'M40 20C52 5 57 3 63 3C85 3 83 37 63 37C49 37 34 3 17 3C-3 3-3 37 17 37C25 37 32 30 40 20Z',
  play: 'M6 3L21 12 6 21Z'
}
export const icon = (k) =>
  `<svg aria-hidden="true" width="${k === 'infinity' ? 54 : 19}" height="${k === 'infinity' ? 27 : 19}" viewBox="${k === 'infinity' ? '0 0 80 40' : '0 0 24 24'}" fill="${k === 'play' ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="${k === 'infinity' ? 2.5 : 1.62}" stroke-linecap="round" stroke-linejoin="round"><path d="${strokes[k]}"/></svg>`
export const get = (q) => document.querySelector(q)
export const many = (q) => Array.from(document.querySelectorAll(q))
export const directory = '缘起经济学·第124页.html'
export const z = (n) => String(n).padStart(2, '0')
export const clock = (t) => z(Math.floor(t / 60)) + ':' + z(Math.floor(t) % 60)
export const art = () => JSON.parse(get('#art').textContent)
