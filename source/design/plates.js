import { $, $$, two, clamp, asPng, download, setChecked } from './common.js'
import { typeStudy } from './type.js'
import lettering from '../src/atelier/letters.json'
import { proofMark } from '../src/leaf/engrave.js'
import { chronos } from '../src/leaf/chronos.js'
import { proof } from '../src/leaf/counter.js'
import { choices, textile } from '../src/leaf/swatches.js'
import { pose, stage } from '../src/atelier/illumination.js'

function readPrints() {
  const trial = $$('#rack button'),
    img = $('#single-print')
  const labels = [
    '折线　看纸沿不同的曲线立起，哪一张还认得出双环？',
    '分色　让深墨与素纸交替，试着把视线从一个环送往另一个。',
    '交点　改动纸页的扭角，让两道纸脊相交时仍能看清前后。',
    '转面　逐次挪动开口和红线，让左下角的纸边彼此分开。',
    '定稿　两环留一线空白。书签出现在交点，给读者一处落笔的地方。'
  ]
  function change(n) {
    const family = n < 8 ? 0 : n < 17 ? 1 : n < 26 ? 2 : n < 35 ? 3 : 4
    const isFinal = n === 35
    const url = isFinal ? $('.cover-photo img').src : $('img', trial[n]).src
    img.src = url
    img.alt = '第 ' + (n + 1) + ' 张，' + labels[family].split('　')[0]
    img.classList.toggle('unbound', !isFinal)
    $('#proof-name').innerHTML = `<i>${two(n + 1)}</i><span>${labels[family]}</span>`
    setChecked('#rack button', trial[n])
  }
  trial.forEach((b, n) => {
    b.onclick = () => change(n)
    b.onkeydown = (e) => {
      const jump = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -6, ArrowDown: 6 }[e.key]
      if (jump !== undefined) {
        e.preventDefault()
        const next = clamp(n + jump, 0, 35)
        trial[next].focus()
        change(next)
      }
    }
  })
  change(35)
}
function optics() {
  const {
    title: { ink, outline }
  } = lettering
  const guides = ink
    .map(({ optical: [x, y, r, b], before, wght }, i) => {
      const center = x - before / 2
      return `<g stroke="#6c8179" stroke-width="2.4" fill="none" stroke-opacity=".8"><rect x="${x}" y="${y}" width="${r - x}" height="${b - y}"/><path d="M${x} -93V1000M${r} -93V1000" stroke-dasharray="12 16"/></g>
   ${i ? `<path stroke="#b13823" fill="none" stroke-width="5" d="M${x - before} -99v79 M${x} -99v79 M${x - before} -61h${before}"/><text x="${center}" y="-111" font-size="79">${before}</text>` : ''}
   <text x="${(x + r) / 2}" y="1092" font-size="67" fill="#425956">${wght}</text>`
    })
    .join('')
  const svg = $('#ink-line')
  svg.setAttribute('viewBox', '-18 -205 5091 1345')
  svg.innerHTML = `<g fill="#102f32">${outline}</g><g class="rulings" fill="#ac351f" text-anchor="middle" font-family="Plex,monospace">${guides}</g>`
  $('#overlay-grid').onclick = (e) => {
    const hidden = svg.classList.toggle('no-grid')
    e.currentTarget.setAttribute('aria-pressed', String(!hidden))
    e.currentTarget.textContent = hidden ? '加上标线' : '隐去标线'
  }
}

async function motion() {
  const el = $('#movement'),
    handle = $('#beat'),
    btn = $('#again')
  $('.pace-still').src = $('.cover-photo img').src
  let scene = null,
    raf = 0
  try {
    scene = await stage(el)
  } catch {
    scene = null
  }
  const box = $('.pace-art')
  const stop = () => {
    cancelAnimationFrame(raf)
    raf = 0
    btn.innerHTML = '重放一次 <i>↗</i>'
  }
  if (!scene) {
    handle.disabled = true
    btn.disabled = true
    btn.textContent = '静止稿'
    $('#pace-caption').textContent = '当前环境显示静止稿。纸页停下时，书签正好落在交点下方。'
    return
  }
  box.classList.add('is-three')
  const draw = (ms) => {
    const n = ms / 2250,
      progress = 1 - (1 - n) ** 3
    const m = pose(-0.185 * (1 - progress), 0.103 * (1 - progress), -0.047 * (1 - progress))
    scene.draw(m, {
      open: Math.sin(Math.PI * n),
      wave: n * 1.32 - 0.16,
      t: Math.PI * n,
      shine: progress * 0.7
    })
    $('#clock-value').textContent = (ms / 1000).toFixed(2)
    $('#pace-state').textContent = ms === 2250 ? '落定' : ms < 600 ? '起势' : ms <= 1500 ? '翻过书脊' : '收势'
    handle.value = ms
    fillTrack(handle)
    handle.setAttribute('aria-valuetext', ms + ' 毫秒')
  }
  const recordTime = () => {
    const strip = $('.animation-proof')
    if (strip.childElementCount) return
    for (const [n, caption] of [
      [0, '起势'],
      [750, '翻过书脊'],
      [1500, '收势'],
      [2250, '落定']
    ]) {
      draw(n)
      const t = document.createElement('canvas')
      t.width = 360
      t.height = 288
      t.getContext('2d').drawImage(el, 0, 0, 360, 288)
      strip.insertAdjacentHTML(
        'beforeend',
        `<div><img alt="" src="${t.toDataURL('image/png')}"><span>${(n / 1000).toFixed(2)} s</span>${caption}</div>`
      )
    }
  }
  draw(2250)
  let restore = null
  window.addEventListener('afterprint', () => {
    if (restore !== null) {
      draw(restore)
      restore = null
    }
  })
  const produce = () => {
    stop()
    if (restore === null) restore = +handle.value
    recordTime()
    draw(2250)
  }
  window.addEventListener('beforeprint', produce)
  window.addEventListener('proofPrint', produce)
  let start
  const render = (t) => {
    if (!start) start = t - Number(handle.value)
    const ms = clamp(Math.round(t - start), 0, 2250)
    draw(ms)
    if (ms < 2250) raf = requestAnimationFrame(render)
    else stop()
  }
  btn.onclick = () => {
    if (raf) {
      stop()
      return
    }
    if (+handle.value >= 2250) handle.value = 0
    start = null
    btn.innerHTML = '停在这里　Ⅱ'
    raf = requestAnimationFrame(render)
  }
  handle.oninput = () => {
    stop()
    draw(+handle.value)
  }
  el.addEventListener('webglcontextlost', () => {
    box.classList.remove('is-three')
    stop()
    handle.disabled = true
    btn.disabled = true
    btn.textContent = '静止稿'
  })
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && raf) stop()
  })
}
function hands() {
  const [A, , , B] = proof(1),
    gauge = $('#gauge')
  let reveal = false
  const explain = (i) => {
    if (i < 0) {
      $('#dial-line').textContent = reveal ? '少退 19 单，多用 36 分钟。' : '外圈 20 单，内圈 1 单。'
      $('#dial-tip').textContent = reveal
        ? '204 分钟与 240 分钟。少返工，仍要计入复核和写用例的时间。'
        : '先猜哪一圈更快。点击任一根针，可读这一笔的明细。'
      return
    }
    const [a, b] = [A.steps[i], B.steps[i]]
    $('#dial-line').textContent = two(i + 1) + '　·　' + a.title
    const why = (t) => (reveal ? t.time + ' 分钟' : t.miss ? '退回' : '通过')
    $('#dial-tip').textContent = '外圈' + why(a) + '，内圈' + why(b) + '。点击表心，回到整批读数。'
  }
  const clock = chronos(gauge, explain)
  const flip = (n, fast = false) => {
    reveal = n === 1
    setChecked('[data-dial]', $$('[data-dial]')[n])
    clock.update(A, B, !reveal, fast)
    explain(-1)
  }
  $$('[data-dial]').forEach((b) => (b.onclick = () => flip(+b.dataset.dial)))
  flip(0, true)
  let prior = null
  const proofDial = () => {
    if (prior === null) prior = reveal
    flip(1, true)
    $('#dial-page').src = gauge.toDataURL('image/png')
  }
  window.addEventListener('afterprint', () => {
    if (prior !== null) {
      flip(+prior, true)
      prior = null
    }
  })
  window.addEventListener('beforeprint', proofDial)
  window.addEventListener('proofPrint', proofDial)
}
function cloth() {
  const slider = $('#bound')
  const option = ['only', 'now', 'again', 'both']
  const update = () => {
    const { ink, totals } = textile(+slider.value)
    $('#ink-cloth').innerHTML = ink
    $('output[for=bound]').value = slider.value + ' 分钟'
    $('#cloth-count').textContent = '306 格里，有 ' + totals[0] + ' 格选择只人审。'
    $('.cloth-key').innerHTML = totals
      .map((n, i) => `<span><b class="${option[i]}"></b>${choices[i]} <em>${n}</em></span>`)
      .join('')
  }
  slider.oninput = update
  update()
}
function mark() {
  const cv = $('#engraving')
  const a = $('#enter-page'),
    b = $('#exit-page')
  let x = +a.value,
    y = +b.value
  const update = (el) => {
    if (a.value === b.value) {
      if (el === a) b.value = x
      else a.value = y
    }
    x = +a.value
    y = +b.value
    $('output[for=enter-page]').value = twoOrLong(x)
    $('output[for=exit-page]').value = twoOrLong(y)
    const c = cv.getContext('2d')
    c.clearRect(0, 0, cv.width, cv.height)
    proofMark(c, 0, 0, cv.width, cv.height, x, y, 'wait')
    cv.setAttribute('aria-label', '第 ' + x + ' 页与第 ' + y + ' 页的版纹')
  }
  const twoOrLong = (v) => String(v).padStart(2, '0')
  a.oninput = () => update(a)
  b.oninput = () => update(b)
  document.fonts.ready.then(() => update(a))
  $('#keep-mark').onclick = async () => {
    const file = `版纹 · ${x}与${y}.png`
    download(await asPng(cv), file, 'image/png')
  }
}
function nav() {
  const navs = $$('#colophon a'),
    plates = $$('.plate')
  const small = matchMedia('(max-width:880px)')
  const panel = $('#colophon')
  const call = $('.open-index')
  const close = () => {
    panel.classList.remove('on')
    call.setAttribute('aria-expanded', 'false')
  }
  call.setAttribute('aria-expanded', 'false')
  call.setAttribute('aria-controls', 'colophon')
  call.onclick = () => {
    if (panel.classList.contains('on')) {
      close()
      return
    }
    panel.classList.add('on')
    call.setAttribute('aria-expanded', 'true')
    $('#close-index').focus()
  }
  $('#close-index').onclick = () => {
    close()
    call.focus()
  }
  navs.forEach((a) => (a.onclick = close))
  document.addEventListener('click', (e) => {
    if (small.matches && !e.target.closest('.open-index,#colophon')) close()
  })
  panel.addEventListener('focusout', (e) => {
    if (small.matches && e.relatedTarget && !panel.contains(e.relatedTarget) && e.relatedTarget !== call)
      close()
  })
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && panel.classList.contains('on')) {
      close()
      call.focus()
    }
  })
  const observe = () => {
    let best = 0
    for (const [i, plate] of plates.entries()) {
      if (plate.getBoundingClientRect().top < innerHeight * 0.43) best = i
    }
    document.body.dataset.page = String(best + 1)
    navs.forEach((a, i) => {
      if (i === best) a.setAttribute('aria-current', 'location')
      else a.removeAttribute('aria-current')
    })
  }
  observe()
  window.addEventListener('scroll', observe, { passive: true })
  window.addEventListener('resize', observe)
  $('#keep-check').onclick = () => {
    const questions = $$('.check-sheet li')
      .map(
        (el, i) =>
          `## ${two(i + 1)}  ${el.querySelector('b').textContent}\n\n${el.querySelector('span').textContent}\n\n- [ ] 我的判断与核对依据\n\n`
      )
      .join('')
    download(
      '# 收笔之前，再看一遍\n\n作品名　　　　版本　　　　时间\n\n' +
        questions +
        '把最想保留的一处拿掉。读者会少懂什么？\n\n---\n装帧手记  ·  第 124 页\n',
      '装帧手记 · 交稿前六问.md',
      'text/markdown;charset=utf-8'
    )
  }
  $('#credits').onclick = () => $('#license').showModal()
  $('#close-credit').onclick = () => $('#license').close()
}
function fillTrack(el) {
  if (el.matches('input[type=range]'))
    el.style.setProperty('--value', (100 * (+el.value - +el.min)) / (+el.max - +el.min) + '%')
}
nav()
readPrints()
optics()
hands()
cloth()
mark()
typeStudy()
$$('input[type=range]').forEach(fillTrack)
document.addEventListener('input', (e) => fillTrack(e.target))

motion().then(() => {
  document.documentElement.dataset.print = 'ready'
})
