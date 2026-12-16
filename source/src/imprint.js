// The vector seal contains its warm ground. Keep its angle independent from the game.
export function imprint(seal, wordmark) {
  return `<div class="maker-line" role="group" aria-label="Made by Karma 郑 · Powered by GPT-6.3 Astra">
  <button type="button" class="maker-stamp k-seal" aria-label="点亮 Karma 郑的朱印"><span aria-hidden="true" class="k-rest"></span><span aria-hidden="true" class="k-point"></span><span aria-hidden="true" class="k-light"></span><span aria-hidden="true" class="k-body"><img alt="" src="${seal.replaceAll('"', '%22')}" width="1000" height="1000" draggable="false"><span class="k-gold"><span class="k-silk"></span></span></span></button>
  <span class="maker-by" lang="en">Made by</span>
  <img class="maker-name" alt="Karma 郑" width="2048" height="505" src="${wordmark.replaceAll('"', '%22')}" draggable="false">
  <span class="maker-tech" lang="en"><span>Powered by</span> <b>GPT-6.3 Astra</b></span>
</div>`
}
