// Shared by the cold HTML response and every rendering of the interactive cover.
import { head, ico, rail } from '../ui.js'
import { imprint } from '../imprint.js'
export const coverTitle = (letters) =>
  `<svg aria-hidden="true" viewBox="-2 -1 ${letters.w + 4} ${letters.h + 3}" fill="currentColor">${letters.outline}</svg>`
export function cover(latest, { state, title, proof, seal, autograph, site }) {
  const resume = state.last > 0 && state.visited.length < 8
  const two = latest?.partner
  const entry = two ? `#leaf/duet/${latest.id}/${two.id}` : '#leaf'
  const label = two ? '叠读这两页' : latest ? '回到我的续页' : '翻到第 124 页'
  return `<div class="cover-view press-cover">${head(true, true, site)}
 <div class="press-arrival" aria-hidden="true"><div>${ico('Mail', 38, 1.15)}<b>读一封来信</b><span>松开预览　·　由你决定是否夹入</span></div></div>
 <main id="main" class="frontispiece">
 <div class="press-title">
 <div class="press-rubric"><i></i>AI 原生时代的商业创新课 <span>檀林 主讲</span></div>
 <h1 tabindex="-1"><span class="visually-silent">缘起经济学</span>${title}</h1>
 <div class="press-subtitle" lang="en">Dependent Origination Economics</div>
 <div class="press-epigraph">${two ? `第 ${latest.from} 页和第 ${latest.to} 页之间，<br>留下了两种不同的判断。` : latest ? `${latest.kind === 'lab' || latest.demo ? '试过的那一笔，留在了书里。' : latest.received ? '书里有一页来信。' : '有一页，来自你。'}<br>它牵起了第 ${latest.from} 页和第 ${latest.to} 页。` : `讲义写到第 <em>123</em> 页。<br>下一页，发生在你这里。`}</div>
 <div class="press-actions"><a href="${entry}" class="primary">${label}${ico('ArrowRight', 21, 1.4)}</a>
 <a href="#${resume ? state.last : 1}" class="begin-book">${ico('BookOpen', 19, 1.45)}${resume ? '继续阅读' : '从头读起'}</a></div>
 ${imprint(seal, autograph)}
 </div>
 <div class="press-sculpture">
  <div class="paper-show" role="group" aria-label="翻动立体书，点纸面查看讲义，点红色书签进入续页。也可用下方页标翻页。">
   <div class="cast" aria-hidden="true"></div>
   <img class="first-proof" decoding="sync" draggable="false" src="${proof}" alt="一百二十三页原稿，墨青和纸白交叠成双环，一条朱色书签从交点伸出。">
   <canvas class="mobiletype" aria-hidden="true"></canvas>
   <svg class="held" viewBox="0 0 1000 800" aria-hidden="true"></svg>
   <div class="leaf-callout" hidden></div>
  </div>
  <div class="browse-slot">
    <div class="page-title-bar"><button class="browse-previous" title="前一页" aria-label="前一页">${ico('ChevronLeft', 16)}</button>
    <button class="browse-open" aria-label="拖动翻页 点开原稿，打开第 1 页"><span>拖动翻页</span><i></i>点开原稿</button>
    <button class="browse-next" title="后一页" aria-label="后一页">${ico('ChevronRight', 16)}</button></div>
    <div class="page-comb"><div aria-hidden="true"></div><input class="scrub" type="range" min="1" max="124" step="1" value="1" aria-label="翻动书页，回车打开" aria-valuetext="第 1 页"></div>
  </div>
 </div>
 </main>
 ${rail(0)}
 </div>`
}
