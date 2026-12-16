// The seal and optical-size signature are the two original marks from 《鲸渡》.
export function imprint(seal, wordmark) {
  return `<div class="maker-line" role="img" aria-label="Made by Karma 郑 · Powered by GPT-6.3 Astra">
  <span class="maker-stamp"><span><img alt="" width="579" height="528" src="${seal}" draggable="false"></span></span>
  <span class="maker-by" lang="en">Made by</span>
  <img class="maker-name" alt="Karma 郑" width="2048" height="505" src="${wordmark.replaceAll('"', '%22')}" draggable="false">
  <span class="maker-tech" lang="en"><span>Powered by</span> <b>GPT-6.3 Astra</b></span>
</div>`
}
