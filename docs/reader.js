(()=>{function dd(e){let t=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,n=new WeakMap,i="cubic-bezier(.2,.73,.25,1)",r="cubic-bezier(.21,.55,.25,1)";function s(c,l=.5,f=.5,u=!1){let d=L=>c.querySelector(L),h=d(".k-body"),p=d(".k-light"),m=d(".k-point"),x=d(".k-silk"),g=n.get(c);g&&(g.release=null,g.list.forEach(L=>L.cancel()));let T=[],b=(L,D,U,F={})=>{if(!L.animate)return;let N=L.animate(D,{duration:U,...F});return T.push(N),N},w=+getComputedStyle(c).getPropertyValue("--bloom")||.7,y={list:T};if(n.set(c,y),t()){b(p,[{opacity:.18*w},{opacity:0}],150);return}let A=(l-.5)*100,v=(f-.5)*100,k=L=>"translate("+A*L/2.22+"%,"+v*L/2.22+"%)",I=.966,S=b(h,[{transform:"scale(1)",easing:i},{transform:"scale("+I+")"}],96,{fill:"forwards"}),C=()=>{if(n.get(c)!==y||!S)return;let L=Math.max(0,96-(S.currentTime||0)),D=b(h,[{transform:"scale("+I+")",easing:"cubic-bezier(.2,.82,.26,1)"},{transform:"scale(1.005)",offset:.56,easing:"cubic-bezier(.35,0,.25,1)"},{transform:"scale(1)"}],410,{delay:L,fill:"forwards"});D&&(D.onfinish=()=>{S.cancel(),D.cancel()})};u?y.release=C:C(),b(p,[{opacity:0,transform:"scale(.96)",easing:"cubic-bezier(.2,.54,.4,1)"},{opacity:.54*w,transform:"scale(1.012)",offset:.25,easing:r},{opacity:0,transform:"scale(1.075)"}],1100),b(m,[{opacity:0,transform:k(.92)+" scale(.35)",easing:i},{opacity:.72*w,transform:k(.78)+" scale(.66)",offset:.18,easing:r},{opacity:0,transform:k(.21)+" scale(1.17)"}],965),x.style.left=100*l+"%",x.style.top=100*f+"%";let P=.8+Math.hypot(l-.5,f-.5)*.92,R="translate(-50%,-50%) scale(";b(x,[{opacity:.15,transform:R+".07)",easing:"cubic-bezier(.23,.39,.63,.96)"},{opacity:.98,transform:R+P*.38+")",offset:.235,easing:"cubic-bezier(.22,.49,.62,.96)"},{opacity:.83,transform:R+P*.86+")",offset:.56,easing:r},{opacity:0,transform:R+P*1.25+")"}],980)}function a(c){let l=n.get(c);if(l&&l.release){let f=l.release;l.release=null,f()}}let o=c=>c.target.closest?.(".k-seal");e.addEventListener("pointerdown",c=>{let l=o(c);if(!l||c.button!==0||!c.isPrimary)return;let f=l.getBoundingClientRect(),u=d=>Math.min(.99,Math.max(.01,d));if(l.setPointerCapture)try{l.setPointerCapture(c.pointerId)}catch{}s(l,u((c.clientX-f.left)/f.width),u((c.clientY-f.top)/f.height),!0)});for(let c of["pointerup","pointercancel","lostpointercapture","focusout"])e.addEventListener(c,l=>{let f=o(l);f&&a(f)});return e.addEventListener("click",c=>{let l=o(c);l&&c.detail===0&&s(l)}),s}var Al=[["rect",{width:"20",height:"5",x:"2",y:"3",rx:"1"}],["path",{d:"M4 8v11a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8"}],["path",{d:"M10 12h4"}]];var Tl=[["path",{d:"M12 5v14"}],["path",{d:"m19 12-7 7-7-7"}]];var El=[["path",{d:"m12 19-7-7 7-7"}],["path",{d:"M19 12H5"}]];var Cl=[["path",{d:"M5 12h14"}],["path",{d:"m12 5 7 7-7 7"}]];var Rl=[["path",{d:"M7 7h10v10"}],["path",{d:"M7 17 17 7"}]];var Pl=[["path",{d:"m5 12 7-7 7 7"}],["path",{d:"M12 19V5"}]];var kl=[["path",{d:"M12 5v16"}],["path",{d:"M16 13h2"}],["path",{d:"M16 9h2"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}],["path",{d:"M6 13h2"}],["path",{d:"M6 9h2"}]];var Il=[["path",{d:"M12 5v16"}],["path",{d:"M20.001 19A2 2 0 0 0 22 17V5a2 2 0 0 0-1.999-2L16 3.002A5 5 0 0 0 12 5a5 5 0 0 0-4-2H4a2 2 0 0 0-2 2v12a2 2 0 0 0 1.999 2H8a5 5 0 0 1 4 2 5 5 0 0 1 4-2z"}]];var Ll=[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z"}]];var os=[["path",{d:"M10 12H8"}],["path",{d:"M16 12h-2"}],["path",{d:"M22 12h-2"}],["path",{d:"M4 12H2"}],["path",{d:"M7.298 20.288A1 1 0 0 0 8 22h8a1 1 0 0 0 .703-1.712l-3.991-3.99a1 1 0 0 0-1.424-.001z"}],["path",{d:"M7.298 3.712A1 1 0 0 1 8 2h8a1 1 0 0 1 .703 1.712l-3.991 3.99a1 1 0 0 1-1.424.001z"}]];var Dl=[["path",{d:"M20 6 9 17l-5-5"}]];var $l=[["path",{d:"m6 9 6 6 6-6"}]];var Ul=[["path",{d:"m15 18-6-6 6-6"}]];var Fl=[["path",{d:"m9 18 6-6-6-6"}]];var Nl=[["path",{d:"m18 15-6-6-6 6"}]];var Ra=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"m16 9-5.5 5.5L8 12"}]];var Ol=[["circle",{cx:"12",cy:"12",r:"1"}],["circle",{cx:"12",cy:"12",r:"10"}]];var Bl=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2"}]];var zl=[["path",{d:"M12 15V3"}],["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"}],["path",{d:"m7 10 5 5 5-5"}]];var Hl=[["path",{d:"m15 15 6 6"}],["path",{d:"m15 9 6-6"}],["path",{d:"M21 16v5h-5"}],["path",{d:"M21 8V3h-5"}],["path",{d:"M3 16v5h5"}],["path",{d:"m3 21 6-6"}],["path",{d:"M3 8V3h5"}],["path",{d:"M9 9 3 3"}]];var Vl=[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5"}],["path",{d:"M10 9H8"}],["path",{d:"M16 13H8"}],["path",{d:"M16 17H8"}]];var Pa=[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"}]];var Gl=[["circle",{cx:"12",cy:"12",r:"10"}],["path",{d:"M12 16v-4"}],["path",{d:"M12 8h.01"}]];var Wl=[["path",{d:"M3 5h.01"}],["path",{d:"M3 12h.01"}],["path",{d:"M3 19h.01"}],["path",{d:"M8 5h13"}],["path",{d:"M8 12h13"}],["path",{d:"M8 19h13"}]];var ql=[["path",{d:"m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7"}],["rect",{x:"2",y:"4",width:"20",height:"16",rx:"2"}]];var Xl=[["path",{d:"M4 5h16"}],["path",{d:"M4 12h16"}],["path",{d:"M4 19h16"}]];var Ql=[["path",{d:"M5 12h14"}]];var Yl=[["path",{d:"m18 8 4 4-4 4"}],["path",{d:"M2 12h20"}]];var Zl=[["rect",{x:"16",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"2",y:"16",width:"6",height:"6",rx:"1"}],["rect",{x:"9",y:"2",width:"6",height:"6",rx:"1"}],["path",{d:"M5 16v-3a1 1 0 0 1 1-1h12a1 1 0 0 1 1 1v3"}],["path",{d:"M12 12V8"}]];var jl=[["path",{d:"M13.4 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7.4"}],["path",{d:"M2 6h4"}],["path",{d:"M2 10h4"}],["path",{d:"M2 14h4"}],["path",{d:"M2 18h4"}],["path",{d:"M21.378 5.626a1 1 0 1 0-3.004-3.004l-5.01 5.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z"}]];var Jl=[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1"}]];var ka=[["path",{d:"M13 21h8"}],["path",{d:"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z"}]];var Kl=[["path",{d:"M13 2a9 9 0 0 1 9 9"}],["path",{d:"M13 6a5 5 0 0 1 5 5"}],["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]];var tc=[["path",{d:"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384"}]];var ec=[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z"}]];var nc=[["path",{d:"M5 12h14"}],["path",{d:"M12 5v14"}]];var ic=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"}],["path",{d:"M3 3v5h5"}]];var rc=[["path",{d:"m21 21-4.34-4.34"}],["circle",{cx:"11",cy:"11",r:"8"}]];var sc=[["path",{d:"m18 14 4 4-4 4"}],["path",{d:"m18 2 4 4-4 4"}],["path",{d:"M2 18h1.973a4 4 0 0 0 3.3-1.7l5.454-8.6a4 4 0 0 1 3.3-1.7H22"}],["path",{d:"M2 6h1.972a4 4 0 0 1 3.6 2.2"}],["path",{d:"M22 18h-6.041a4 4 0 0 1-3.3-1.8l-.359-.45"}]];var ac=[["path",{d:"M10 5H3"}],["path",{d:"M12 19H3"}],["path",{d:"M14 3v4"}],["path",{d:"M16 17v4"}],["path",{d:"M21 12h-9"}],["path",{d:"M21 19h-5"}],["path",{d:"M21 5h-7"}],["path",{d:"M8 10v4"}],["path",{d:"M8 12H3"}]];var oc=[["path",{d:"M9 14 4 9l5-5"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11"}]];var lc=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z"}],["path",{d:"M16 9a5 5 0 0 1 0 6"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728"}]];var cc=[["path",{d:"M18 6 6 18"}],["path",{d:"m6 6 12 12"}]];var Ex={ArrowRight:Cl,ArrowLeft:El,ArrowUpRight:Rl,ArrowUp:Pl,ArrowDown:Tl,Search:rc,NotebookPen:jl,BookOpen:Il,Menu:Xl,X:cc,ChevronLeft:Ul,ChevronRight:Fl,ChevronUp:Nl,ChevronDown:$l,RotateCcw:ic,Check:Dl,Plus:nc,Minus:Ql,Bookmark:Ll,Mail:ql,Download:zl,Play:ec,Pause:Jl,List:Wl,SlidersHorizontal:ac,MoveRight:Yl,Copy:Bl,PenLine:ka,FileText:Vl,CircleCheck:Ra,Expand:Hl,Home:Pa,Info:Gl,Network:Zl,CircleDot:Ol,FlipHorizontal2:os,Shuffle:sc,Phone:tc,PhoneCall:Kl,Undo2:oc,Volume2:lc,Archive:Al,BookOpenText:kl};function E(e,t=19,n=1.6){let i=Ex[e];if(!i)throw Error("Missing icon "+e);return'<svg xmlns="http://www.w3.org/2000/svg" width="'+t+'" height="'+t+'" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="'+n+'" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+i.map(([r,s])=>"<"+r+" "+Object.entries(s).map(([a,o])=>a+'="'+o+'"').join(" ")+"/>").join("")+"</svg>"}var _=(e,t=document)=>t.querySelector(e),q=(e,t=document)=>Array.from(t.querySelectorAll(e)),st=(e,t=0)=>new Intl.NumberFormat("zh-CN",{maximumFractionDigits:t,minimumFractionDigits:t}).format(e),H=e=>String(e??"").replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t]),O=e=>String(e).padStart(2,"0"),et=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,Ci='<svg class="mark" width="54" height="36" viewBox="0 0 57 39" fill="none" aria-hidden="true"><g transform="rotate(-14 28 20)" stroke="currentColor" stroke-width="1.9"><path d="M28 20C-3-16-5 55 26 22S58 54 30 22"/><path d="M26 22C-1 49-6-10 28 20S58-8 30 18" stroke-width="1.2"/><path d="M9 14C15 5 24 15 29 20S45 34 51 25" stroke-width="1"/></g><circle cx="29" cy="19" r="3.4" fill="#c54528" stroke="var(--paper)" stroke-width="1.5"/></svg>',_t=[["关系","价值从哪里来","03–17"],["生命","让经验回到下一次","18–30"],["判断","人要守住什么","31–46"],["闭环","能用，到有用","47–58"],["主权","谁在掌握方向","59–88"],["递归","资产如何生出资产","89–108"],["估值","验证如何改变估值","109–120"],["行动","写下你的试点","121–123"]],Et=(e,t,n,i="")=>'<button class="iconbtn" data-do="'+n+'" aria-label="'+H(t)+'" title="'+H(t)+'" '+i+">"+E(e)+"</button>";function or(e=!1,t=!1,n=!0){return`<header class="topbar">
<a class="brand" href="#home" aria-label="${e?"北大汇丰创新加速营":"缘起经济学"}，回到封面">${Ci}<span>${e?"北大汇丰创新加速营":"缘起经济学"}</span></a>
<nav class="tools" aria-label="全书工具">
${e&&t&&n?`<a class="launch screening" href="cinema.html" aria-label="看互动短片" title="看互动短片，取用随书物件">${E("Play",18,1.85)}<span>看短片</span></a>`:""}
${t?`<a class="launch press-mail" href="#leaf/receive" aria-label="收一页" title="收一页，也可以把续页原图拖到封面上">${E("Mail",18)}<span>收一页</span></a>`:e?`<a class="launch" href="#replay" aria-label="平行实验">${E("FlipHorizontal2",19)}<span>平行实验</span></a>`:""}
<button data-do="search" title="检索原稿 /" aria-label="原稿检索">${E("BookOpen",18)}<span>原稿检索</span></button>
<button data-do="notes" aria-label="我的手记">${E("NotebookPen",18)}<span>我的手记</span></button>
<i></i>
<button data-do="sound" aria-label="开启声音" title="开启声音">${Ri(!1)}</button>
<button data-do="menu" title="全书目录" aria-label="全书目录"><span class="bars"></span></button>
</nav>
</header>`}var Ri=e=>'<span class="soundwave '+(e?"on":"")+'" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>';function lr(e=0){return`<nav class="rail" aria-label="章节导航">${_t.map(([t,n],i)=>`<a href="#${i+1}" title="${n}" ${e==i+1?'aria-current="page"':""}><span>${O(i+1)}</span><b>${t}</b></a>`).join("")}</nav>`}var Ia=(e,t="#1")=>`<a class="primary" href="${t}">${e}${E("ArrowRight",21)}</a>`;var fc=[["leaf/call","来电","清晨五点，客人醒了",64,"Phone","lift","听"],["leaf/time","回单","到这一天，钱到了吗？",120,"Archive","proof","查"],["leaf/shift","换班","两个 007，写法一样吗？",40,"Shuffle","knot0","翻"],["leaf/trial","订单","少退一单，多花多久？",22,"CircleDot","dial","猜"],["leaf/duet","来信","两封来信，两种结论",43,"Mail","letters","叠"],["leaf/map","工时","试算 306 种情形",52,"SlidersHorizontal","woven","试"],["leaf/tone","拨弦","一条直线，几种可能？",91,"Volume2","broad","拨"],["7/receipt","收据","第六张，谁付了钱？",115,"FileText","receipt","验"]];var Cx=`智启未来 · 心驭 AI|课程从 AI 原生企业的转型路径讲到估值模型。2026 年 12 月 9 日，北京。|檀林 商业创新课
讲者 · 檀林|北大汇丰商学院创新创业中心实践导师，未来实验室创始人。|微软加速器 海创汇
缘起经济学|开篇的问题是 AI 时代如何理解价值。|价值范式
为什么放下头衔|课件以 Anthropic 的人才流动与初级岗位趋势设问。图中的延伸线是预测。|MTS CTO 诺奖 Tom Blomfield Karpathy
头衔与回路|当工程师的重心转向指挥和审查，参与了哪些反馈回路就值得追问。|Claude 80% CTO
三把旧尺子|同一份财报、同样的组织规模，可能掩盖了完全不同的学习能力。|财报 组织 估值
从拥有到参与|组织是条件的临时组合，人才在回路中发挥作用，价值在关系中出现。|涌现 无自性
把链路当作分析单位|公司、头衔和能力的作用随条件改变。这里的「空」仍允许具体分析。|性空 缘起 无自性
五项受挑战的假设|课件质疑以稀缺、静态均衡、理性人、边际成本递增、固定资产解释所有 AI 业务。|经济学
缘起的三个改写|把商业看作条件聚合，价值看作生成过程，企业看作关系网络。|Dependent Origination Economics 金刚经
AI 的四层空性|本体、资源、形态与意义分别依赖上下文、任务、流程和人的目标。|空性 能力 API 插件
因、缘、果|已有能力提供可能，场景和规则促成连接，结果要能被观察。|因缘果 第一因
四个核心概念|关系本体、递归生成、加速折旧、非线性涌现，构成四个观察角度。|Vi 折旧 耦合 密度
资产、流速、位置与递归|M 留下了什么，D 多快回来，P 连到哪里，r 能否复用。此页是直觉模型。|MDP M×D×P (1+r)^t
工业时代的四个隐含假设|把公司看成过程，人才看成网络位置，资本看成回路，价值看成涌现。|资产 实体 存量
两种观察立场|比较公司、人才、价值与资本在两种框架下的含义。|自性 空性 Token
认知重构|从竞争、价值、企业与护城河四个方面比较实体和关系两种视角。|网络韧性
机器、网络与生命系统|企业形态的三次变化分别强调标准化、连接和持续演化。|工业 互联网
生命的三个判据|用持续感知、学习、演化去检验「企业像生命」这个比喻。|持续 进化
企业生命环|感知、行动、记忆、学习、演化，对应智能体、工作流、知识、模型与演化系统。|Enterprise Life Loop Sense Act Memory Learn Evolve EOS LLM
从数据到经验|课件借 David Silver 的研究讨论如何从交互中生成经验。|经验型企业 Experience Enterprise 经验时代
经验复利|一次试错经过反馈、提炼和复用，才有机会成为组织资产。|Experience Compound
Mercor 与专家网络|借专家匹配、模型评估和反馈，追问专家网络为何能够复用。|人才 RLHF 估值 100亿
嵌套的 S 曲线|课件把标注、AI 招聘、专家即服务画成同一网络衍生的多段业务。|Mercor EAAS S曲线
人天、座席与结果|只卖时间或席位可能难以积累模式。要看交付能否沉淀判断并降低下一单的成本。|SaaS AaaS Pattern Capital 认知本体
科学发现的回路|课件以 Discovery Loop 为例，提出科研判断能否缩短下一轮探索。|Jeff Dean AI for science
跨越数字与物理|课件以 Pragmatik Labs 引出早期团队与下一代智能体的价值问题。|林俊旸 语用科技
递归自我改进|课件通过 Recursive 追问，产品问世前资本究竟在押注什么。|融资 估值
五条关系命题|人才、流程、战略位置、AI 与协同质量被放在同一套系统视角里。|五大定律 核心竞争力 文明竞争
经营连接|用链路、流速、网络、驱动与耦合，复述前一页的五条命题。|头衔 护城河
最小自主智能体单元与主权 AI|第二部分从人的工作变迁，走向可独立核算的智能体单元。|MAAU
工作经验的再定价|从招聘变化讨论经验、隐性知识与复杂协调的价值。|学历 能力 裁员 Harvard Deloitte
Anthropic 的岗位变化|课件展示初级员工占比、智能体时长与代码提交量。指标变化本身不能证明因果。|Junior 6x 5x
人将成为什么|技术能力改变时，人的责任和判断权也需要重新安排。|工具 主体
重新定义初级工作|分离重复认知劳动与创造性判断。自动处理仍然需要核验。|结构化工作流 数据处理
把岗位拆成任务|区分录入、标准排版等规则任务与需要共情、战略判断的任务。|原子化 人机
从界面到意图|让智能体调度能力接口，重写客户、价格与产品三张表。|任务路由 机器验收
意图架构师|清楚地说出意图，识别意外模式，并判断哪些结果值得放大。|校准 感知 管理者
组织液化|对照层级制与围绕项目重新组合的团队，讨论中间协调层的变化。|好莱坞 倒T
不能外包的三项权力|定义任务、授权行动、验收结果。Agent OS 负责串起任务、状态、权限和审计。|控制平面 任务定义权 行动授权权 结果验收权
进入客户现场|FDE 把模型与真实场景连接起来，让业务过程能够回传反馈。|Palantir 前沿部署工程师 集成
四项管理指标|有效智力投入、验收通过率、专家改判率、经验复用率，分别回答不同问题。|Token 智能体群 组织记忆
五步与三本账|拆解、并行、对抗、裁决、入库。成果、成本、资产需要分开记。|任务架构师 验收负责人 经验资产馆长
组织与个体|课件推演了创始人与可独立闭合业务的个体这两种角色。|超级个体 大解绑
智能体经济价值|用自主程度、决策质量和协调效率的乘积，除以人工监督成本作概念比较。|数字员工 Agent Coordinator
Token ROI|业务价值产出除以 Token 消耗成本。衡量整个业务还需补上复核与返工。|单位任务成本 经营指标 ARR NRR
业务的最小单元|区分产品载体、价值闭环与自主运转闭环的主体。|MVP MVL MAAU
可用与有价值|一次成功演示没有回答效果能否重复，也没有回答谁来改进。|MVP 验证
MVP、MVL、MAAU|鱼竿、捕鱼方法、会改进方法的渔夫，对应物、环与主体。|最小可行产品 最小可验证闭环 最小自主智能体单元
价值闭环的四环|感知要有触发信号，行动要可控，产出可观察，验证要有对照。|MVL Perception Action Output Verification
产品与闭环坐标系|横轴看 MVL 是否成立，纵轴看产品化程度。先手工证明价值，再考虑产品化。|精益创业 MVP MAAU
三种未知|先判断问题出在哪里，再选择定义、验证或连接的循环。|Define Validate Connect 设计思维
MVL 七步构建法|假设、感知、动作、度量、终止、试运行、迭代分流。先人工跑通。|最小可验证闭环
什么算自治主体|独立目标、完整反馈、交互与组合能力，让自治单元区别于一次调用。|MAAU Minimal Autonomous Agent Unit
八项判别与三单核查|小范围试点要能独立核算、分工、留存资产、隔离、学习并停止。|发票 合同 验收单 MAAU
行动边界|身份、数据、工具、预算、时间、日志构成沙箱边界。通过、拒绝、异常分别处理。|Sandbox 转人工 证据
三层嵌套|MAAU 是主体，MVL 是它持续运转的规则，MVP 是它调用或改造的工具。|大统一
先验证价值|分清能不能交付与值不值得做，组织可以看成许多闭环的交织。|MVL MVP MAAU
公司成为一串回路|判断、轨迹、数据的流动方式，比静态组织图更能说明业务如何运作。|Loop
指令、智能体、组织|从一次调用到个人记忆，再到可以跨岗位复用的组织回路。|Prompt Agent Loop K
从个人到战略|个人、职能、业务单元层层反馈，必要时触发商业模式重审。|级联 CEO
让一次示范留下来|卡住、求援、示范、记录判断、再次独立运转。把隐性知识写成可检查的规则。|人机协作 ΔK
人的三个位置|在断点接入判断，在饱和处补入新条件，在方向分岔处选择目标。|接缘 注缘 择缘
客服在网络中的位置|一个 Bug 来电可能同时改变产品、增长和服务。重新看一线的连接密度。|价值拓扑 工单
技能依赖环境|技能作为过去的沉淀会折旧，人还可以创造新连接、带入新判断。|人力资本 K ρ
一个人与智能体群|课件把小团队的规模化与一人独角兽的预测放在一起，后者仍属预测。|OPC Midjourney Base44 Agent Swarms
个人杠杆的案例|以 Mithril Medicine 的课件案例讨论一个人如何保留关键判断，组织多条工作流。|OPC Claude
会重组的组织|组织图从固定层级向动态单元移动，可沿经营目标拆成并行任务。|神经网络
管弦乐团|人的工作包括拆解高层意图、安排并行协作、控制风险与质量。|AI 指挥家
个人的主权闭环|禀赋和品味进入执行，作品接受市场反馈，经验回到下一轮。|一人企业 OPC
人把守最后的判断|在生成、监控与训练的循环里，高阶判断决定哪些结果值得接纳。|Human Gate 合成数据
能所反转|当系统在卡点请求人的判断，专家的作用随所处位置改变。|MTS 编排
Harness 经济学|课件强调编排工具、上下文、记忆和验证环境的价值。|炼丹 织布 系统层
发散与收敛|候选方案可以很多，选择方向需要专业判断与品味。|收敛者红利
认知主权|保留人类初稿与否决权，明确什么值得相信。|无AI时间 Human Judgment
主权智能的引子|课件以演讲画面引入技术栈的控制权。|Towards Sovereign Intelligence
开放权重|讨论自有数据、后训练、Harness 和持续学习如何共同发挥作用。|Sonya Huang Sequoia
公共条件与自有条件|比较智能形态、数据边界和运行成本。场景不同，选择也会不同。|主权 AI 公有 私有
教师与学生模型|用蒸馏示意常驻模型与按需调用的大模型如何分工。|蒸馏 混合架构
本地权重自托管|自托管可能改变付费方式，硬件、电力与维护仍须计入成本。|AMD AI BOX
主权智能的四项要求|检查算力控制、响应延迟、持续运行成本及数据边界。|呼吸成本 数据主权
常驻与会诊|高频窄任务与开放难题分流。7B–13B 是课件示例，实际适配要测试。|垂直小模型 公有大模型
主权智能的四组场景|从个人家庭、企业业务、边缘设备到基础设施，列出十二个例子。|NHI 雷达图
个人与家庭|私人生活管家、多模态设备中枢、个人研究助理与知识库。|私有化
企业内网|部门业务班组、法务与风控、研发辅助、生产供应链。|本地客服
产业与边缘|工业设备、车载座舱、医疗终端，都涉及离线可用性与责任边界。|断网自治
基础设施与数字孪生|用独立机器身份和资产映射区分智能体与个人账户。|NHI 非人类身份 物联网
混合智能架构|垂直小模型常驻，困难问题按需会诊，敏感信息受边界约束。|7B 13B 公有大模型
递归资本动力学|第三部分追问 AI 原生企业如何估值。|商业物理学
三种度量误区|任务吞吐、资产存量、资源投入分别遗漏了反馈、派生和转化效率。|PS PE DCF
递归资本方程|可复用资产的净变化等于生成项减去耗散项。可到第六章修改参数。|dM/dt λ ρ C α H β M γ μ gamma mu
两条商业路径|课件用智谱与 MiniMax 对比政企项目、模型服务和消费产品的结构。|MaaS Talkie 海螺
从想象到验证|课件对市场变化作出解释。图中的价格和未来事件并非本书实时行情。|智谱 MiniMax 2026
智谱 · 内生耗散|考察定制资产能否迁移、接口能否复用，跟踪从项目向平台迁移的证据。|智谱 GLM API
MiniMax · 外生耗散|课件对比消费端传播速度、海外依赖与平台环境变化。|Talkie 尾部风险
对照观察表|观察续约、收入结构、再融资、增长和政策变化，分开记录证据与推测。|智谱 MiniMax NRR ARR
三种财务盲区|财务快照可能漏掉验证时点、乘法关系和未单列的经验资产。|人力密集 回灌
任务执行与资产回灌|同样产生输出，只有一条路径把可复用部分送回下一次输入。|Agent MAAU
MAAU 的五个要素|智能内核、资源、自迭代闭环、递归资本池与耗散。|H C γ M μ
交付物与递归资本|投研报告完成了这一单，尽调流程、分析方法和可测试的决策规则能支持下一单。|投决 上会 投资
递归指数的三个区间|依次观察无内生派生、次线性积累，以及可能跨过门槛的超线性派生。|gamma γ M* 强递归 普通MAAU
八季度仿真|课件对比存量和净增长率两种曲线。完整参数未给出。|工具型 服务即软件 自营机构
三种商业形态|对照工具、服务即软件、自营机构的回流权与风险。课件标注为 YC 39 家样本。|Y Combinator Fenrock DiligenceSquared Panta
什么会打断回路|组织摩擦、耗散失控、低效投入都可能让实验室的表现无法延续。|α β μ 算力
耗散的三类冲击|模型变化、市场漂移与核心人员流失都能让规则失效。25% 是课件警戒值。|μ 0.25 gamma
先投哪一项|课件建议先打通回流，再减摩擦、提高能力，最后扩充算力与数据。|战略仿真 优先级
90 天试点|确定基线、运行隔离试验、根据日志校准。大修率与资本耗散率是不同量。|MAAU 路线图 25% 30 60 90
管理者的三项检查|是否形成可复用资产，是否隔离试错，是否持续管理耗散。|C-Suite 三大铁律
把初创企业视作一个单元|从零到一阶段，首次付费、闭环打通等事件可能比均匀时间更有解释力。|MAAU 0→1 脉冲
快照与脉冲|财务时点之间，正向验证、探索停顿和失败都可能发生。|估值 积分
从连续复利到事件积分|把恒定增长率替换为随时间变化的 EI，累积后再取指数。|Vseed EI(s)
缘起估值方程|初始锚点乘以累计事件贡献的指数。EI 在这里表示事件对增长的贡献。|Event Index 指数积分 Vseed
事件的正、零、负|验证通过、缺少新证据和原假设被推翻，分别对应正值、零值与负值。|EI(s) 减损
六个月的创业案例|从需求访谈、种子用户到首单、复购、获客与口碑。起点设为 500 万元。|SaaS 500万
六次事件的数值表|课件给定六个增量，合计 1.75。用未舍入的指数计算，结果约 2,877 万元。|EI 2877 SaaS 表格
一步步复算|第三个月约 911 万元，后三次验证把累计贡献推至 1.75。|积分 2877 911
乘法链|付费证明需求存在，复购追问持续性，获客与口碑检验可扩张性。|复利链
敏感性分析|对比第三个月后停止验证与继续验证的两条路径。|3.2倍 EI 911 2877
估值的观察对象|把资产、现金流的传统视角与网络位置、反馈速度和递归深度并读。|网络本体 DCF
运行与估值的双环|运行产生知识、信任和金融条件。验证影响资源获取，资源再投入运行。|K T F M dM/dt EI 大统一
FDE 共创工作坊|诊断、定义单元、验证闭环、连接系统、影子并行、迭代扩展。|北大汇丰 未来实验室 六阶段 2–6月
互动讨论|原课件的测评入口。交互读本另设基于本课的离线辨析题。|随堂测试
尾声|课程结束。回到一件能在下一轮接受检验的小事。|未来超过你想象`,Rx=[2,17,30,46,58,88,108,120,123],K=Cx.split(`
`).map((e,t)=>{let[n,i,r=""]=e.split("|");return{id:t+1,c:Rx.findIndex(s=>s>t),title:n,note:i,kw:r}});if(K.length!==123)throw Error("Check page index: "+K.length);var at=(e,t,n)=>Math.min(n,Math.max(t,e)),gd=(e,t,n)=>100*(e-t)/(n-t),Pi=JSON.parse(_("#yqEdition").textContent||"{}"),fs=Pi.version===1&&/^[\da-f]{32}$/.test(Pi.id),uc="yuanqi.local.2026.v2"+(fs?"."+Pi.id:"");if(fs&&!location.hash&&Pi.start)try{history.replaceState(null,"",Pi.start)}catch{location.hash=Pi.start}var Zn={normal:{m:1,lambda:.28,rho:1,c:1,alpha:.56,h:1.3,beta:.72,gamma:.68,mu:.16},cycle:{m:1,lambda:.28,rho:1,c:1,alpha:.56,h:1.3,beta:.72,gamma:1.18,mu:.16},tool:{m:1,lambda:.28,rho:1,c:1,alpha:.56,h:1.3,beta:.72,gamma:0,mu:.16}},ki=[["需求验证","20 家目标客户中，12 家确认痛点。",.1],["MVP 上线","50 名种子用户开始使用产品。",.15],["首次付费","第一位客户愿意为结果付费。",.35],["复购验证","同一批客户复购率达到 60%。",.4],["获客成本","客户终身价值与获客成本之比超过 3。",.3],["口碑反馈","净推荐值 NPS 超过 50，开始出现自发推荐。",.45]],Px={visited:[],last:0,notes:{},margins:{},bookmarks:[],decisions:{},net:0,life:0,rule:-1,layer:1,invoice:0,perm:[!0,!0,!0,!0,!0,!0],route:0,routes:[-1,-1,-1,-1],token:[500,80,180,55,20],params:{...Zn.cycle},base:{...Zn.normal},seed:500,ei:ki.map(e=>e[2]),event:3,plan:{},drafts:{},quiz:{},leaves:[],ink:null,wager:null,kit:0},M=JSON.parse(JSON.stringify(Px)),Pt=!0;fs&&Object.assign(M,Pi.content);var Ii=()=>Array.from(new Set([...M.bookmarks,...Object.keys(M.margins).map(Number).filter(e=>M.margins[e]?.trim())]));function xd(e,t){t.trim()?M.margins[e]=t:delete M.margins[e],lt()}try{let e=JSON.parse(localStorage.getItem(uc)||"null");e&&typeof e=="object"&&Object.assign(M,e),localStorage.setItem(uc,JSON.stringify(M))}catch{Pt=!1}function lt(){try{localStorage.setItem(uc,JSON.stringify(M)),Pt=!0}catch{Pt=!1}}function Xt(e,t){M.decisions[e]=t,lt();let n=_('[data-reflect="'+e+'"]');n&&(n.textContent=t)}var cr=new Map;function $(e,t){if(cr.has(e))throw Error("Repeated action "+e);cr.set(e,t)}function ye(e,t,n){if(!e)return;if(cr.has(e))return cr.get(e)(t,n);let[i,...r]=e.split(":");cr.has(i)?cr.get(i)(...r,t,n):console.warn("Missing action",i)}function us(){return at(Number((location.hash.match(/^#([1-8])(?:\/|$)/)||[])[1])||0,0,8)}var Z=_("#overlay"),ls=null;function ot(e,t,n=!0){Z.open||(ls=document.activeElement),Z.className=e,Z.innerHTML=t,Z.open||Z.showModal(),document.documentElement.classList.add("sheet-open"),Z.scrollTop=0,Z.setAttribute("aria-label",_("h2",Z)?.textContent||"阅读工具"),n&&(_("[autofocus]",Z)||_("button",Z))?.focus({preventScroll:!0})}function Dt(){Z.open&&Z.close(),Z.innerHTML="",document.documentElement.classList.remove("sheet-open"),ls&&ls.isConnected&&ls.focus({preventScroll:!0}),ls=null}var dc;function vd(){clearTimeout(dc);let e=_("#live");e.classList.remove("active"),e.textContent=""}function Ct(e){let t=_("#live");t.textContent=e,t.classList.add("active"),clearTimeout(dc),dc=setTimeout(()=>t.classList.remove("active"),2550)}var Tn=()=>Et("X","关闭","close");function ht(e,t="",n=""){return`<div class="sheet-top">${n?Et("ArrowLeft","返回",n):""}<div><small>${t}</small><h2>${e}</h2></div>${Tn()}</div>`}var Te=e=>'<aside class="note">'+E("Info",16)+"<p>"+e+"</p></aside>",rt=(...e)=>'<span class="refs">'+e.map(t=>`<button data-do="page:${t}" title="原稿第 ${t} 页 · ${K[t-1].title}" aria-label="P.${O(t)}　${K[t-1].title}，查看原稿">P.${O(t)}</button>`).join("")+"</span>",it=(e,t,n="ArrowUpRight")=>`<button class="alink" data-do="${t}">${e} ${E(n,17)}</button>`,St=(e,t,n="ArrowRight",i="")=>`<button class="primary" data-do="${t}" ${i}>${e} ${n?E(n,19):""}</button>`,fr=(e,t,n=!1,i="")=>`<button class="tag" data-do="${t}" aria-pressed="${n}" ${i}>${e}</button>`,Qt=(e,t,n,i="切换视图")=>`<div class="switcher" role="group" aria-label="${i}">${e.map((r,s)=>fr(r,n+":"+s,s==t)).join("")}</div>`,ds=(e,t,n)=>`<div class="choices">${e.map(([i,r],s)=>`<button data-do="${n}:${s}" aria-pressed="${t==s}"><span class="radio"></span><span><b>${i}</b>${r?"<small>"+r+"</small>":""}</span>${E("ArrowRight",15)}</button>`).join("")}</div>`;function En(e,t,n,i,r,s=.01,a="",o="",c="",l=2){let f=Number(n).toFixed(l);return`<label class="range"><span><span>${t}</span><output for="${e}" data-val="${e}">${a}${f}${o}</output></span><input id="${e}" type="range" min="${i}" max="${r}" value="${n}" step="${s}" data-range="${e}" style="--fill:${gd(n,i,r)}%" aria-label="${c||t.replace(/<[^>]+>/g,"")}" data-pre="${a}" data-suf="${o}" data-digits="${l}"></label>`}function _d(e){e.style.setProperty("--fill",gd(+e.value,+e.min,+e.max)+"%");let t=_('[data-val="'+e.id+'"]');t&&(t.textContent=e.dataset.pre+Number(e.value).toFixed(+e.dataset.digits)+e.dataset.suf)}function Y(e,t){if(typeof e=="string"&&(e=_(e)),!e)return;let n=e.contains(document.activeElement)?document.activeElement:null,i=n?.dataset.do,r=n?.id;e.innerHTML=t,(i||r)&&(r?_("#"+r,e):q("[data-do]",e).find(s=>s.dataset.do===i))?.focus({preventScroll:!0})}var kt=(e,t=!1)=>{let n=typeof e=="string"?document.getElementById(e):e;n&&n.scrollIntoView({behavior:et()||t?"instant":"smooth",block:"start"})};$("scroll",e=>kt(e));$("close",Dt);$("go",e=>{Dt(),us()==+e&&location.hash!=="#replay"?kt("app"):location.hash=+e||"home"});$("special",e=>{["leaf",...fc.map(t=>t[0]),"leaf/call/test/5","leaf/time","leaf/time/mine","7/double-loop","leaf/write/98/120","replay","threads"].includes(e)&&(Dt(),location.hash==="#"+e?kt("app"):location.hash=e)});$("tocScroll",e=>{let t=e==="stories"?_("#story-title",Z):_(".toc-home",Z);if(t){let n=_(".sheet-top",Z),i=e==="stories"?t.offsetTop-(getComputedStyle(n).position==="sticky"?n.offsetHeight:0):0;Z.scrollTo({top:i,behavior:et()?"instant":"smooth"}),t.focus({preventScroll:!0})}});$("menu",()=>ot("contents",ht("全书目录","CONTENTS")+`
<button data-do="atlas" class="atlas-entry">${E("Network",18)}<b>全书脉络</b><small>七个问题，跨章节读</small>${E("ArrowUpRight",16)}</button>
<button data-do="bridge" class="bridge-launch">${E("BookOpenText",18)}<b>两页之间</b><small>任选两页，沿线对读</small>${E("ArrowUpRight",16)}</button>
<div class="toc-body"><div class="toc-open"><a class="toc-home" href="#home">${E("Home",16)} 封面</a><button data-do="tocScroll:stories">按故事读　八场实验 ${E("ArrowDown",15)}</button></div>
${_t.map(([e,t,n],i)=>`<a class="toc-link" href="#${i+1}" ${us()==i+1?'aria-current="page"':""}>
<small>${O(i+1)}</small><b>${e}</b><span>${t}</span><em>${n}</em>${E("ArrowUpRight",16)}</a>`).join("")}
<button class="toc-link special-entry" data-do="special:leaf"><small>124</small><b>续页</b><span>把你的观察带回书里</span><em>读者</em>${E("ArrowUpRight",16)}</button>
<div class="part-break"><h3 id="story-title" tabindex="-1">八场实验</h3><button data-do="tocScroll:chapters">按章节读 ${E("ArrowUp",15)}</button></div>
${fc.map(([e,t,n,i,r])=>`<button class="toc-link special-entry story-slot" data-do="special:${e}"><small>${E(r,18)}</small><b>${t}</b><span>${n}</span><em>P.${i}</em>${E("ArrowUpRight",16)}</button>`).join("")}
${`<a class="toc-link special-entry" href="cinema.html"><small>${E("Play",18)}</small><b>短片</b><span>清晨五点 · 两封信</span><em>放映厅</em>${E("ArrowUpRight",16)}</a>`}
<h3 class="early-print">初版选读</h3>
<button class="toc-link special-entry" data-do="special:threads"><small>${E("CircleDot",18)}</small><b>丝线</b><span>初版封面，读因缘果</span><em>初版</em>${E("ArrowUpRight",16)}</button>
<button class="toc-link special-entry" data-do="special:replay"><small>${E("FlipHorizontal2",19)}</small><b>实验</b><span>同一批订单，跑两遍</span><em>24 单</em>${E("ArrowUpRight",16)}</button>
</div><div class="toc-foot">${it("原稿检索","search","Search")}${it("笔记与导出","notes","NotebookPen")}${it("双面共读纸","workshop","Download")}${it("关于本书","about","Info")}</div>
<p class="keys">← → 切换章节　 / 检索　 Esc 关闭</p>`));var kx=[["https://storage.googleapis.com/deepmind-media/Era-of-Experience%20/The%20Era%20of%20Experience%20Paper.pdf","Silver & Sutton · Welcome to the Era of Experience","从环境经验中学习的研究设想，参读第 21 页。"],["https://www.mercor.com/blog/series-c/","Mercor · Series C","2025 年 10 月的企业公告，可核对第 23 页的融资事件。"],["https://www.anthropic.com/engineering/building-effective-agents","Anthropic · Building effective agents","工作流、智能体、环境反馈和人工检查点。"],["https://mathworld.wolfram.com/BernoulliDifferentialEquation.html","Wolfram MathWorld · Bernoulli Differential Equation","第六章方程的变量代换方法。"],["https://www.dear-data.com/theproject","Giorgia Lupi & Stefanie Posavec · Dear Data","用一张往来的信件记录日常观察。"],["https://worrydream.com/ExplorableExplanations/","Bret Victor · Explorable Explanations","把改变前提的机会放回读者手里。"],["https://ncase.me/loopy/","Nicky Case · LOOPY","用可操纵的模型讨论系统行为。"],["https://www.tylerxhobbs.com/words/flow-fields","Tyler Hobbs · Flow Fields","用连续曲线描绘流动的视觉启发。"]];$("about",()=>ot("about",ht("关于本书","COLOPHON","menu")+`
<div class="about-main">
<h3>缘起经济学</h3><p>交互书实验 · Demo v1.0<br>Made by Karma 郑　·　Powered by GPT-6.3 Astra</p>
<p>根据檀林《智启未来 · 心驭 AI》重构。原课副题为「AI 原生企业的转型路径和估值模型」，北京，2026 年 12 月 9 日。123 页课件的页序保留，八章标题与导读为本版编排。</p>
<div class="flexwrap">${rt(1,2,3,120,121)}</div>
${`<div class="flexwrap"><a class="alink" href="cinema.html">两部互动短片 ${E("ArrowUpRight",16)}</a><a class="alink" href="cinema.html#objects">随书物件 ${E("ArrowUpRight",16)}</a><a class="alink" download="缘起经济学·第124页.html" href="files/book.html">下载空白离线版 ${E("Download",16)}</a></div>`}
<h4>如何阅读</h4>
<p>拖动封面纸雕或移动页标，点纸面读相应原稿。朱色书签连向读者续页。初版封面保留在目录的「丝线」里。进入章节后，先做一次选择，再往下读解说。朱色页码打开原稿。「全书脉络」提供七条从问题出发的跨章路径。「两页之间」让你任选两页并排对读。「平行实验」把同一批订单按两套规则重放。「换班」用十二张单子试验交接时要保留哪些查表条件。「来电」把第 64 页的报错电话写成一则短篇。可以在目录里找到这三篇。我的手记会收录章节判断、实验结果与第八章的行动书。</p>
<h4>和同伴一起读，18 分钟</h4>
<p>先各自预测，再打开「平行实验」核对。双面共读纸正面留给你们填写，背面有三笔工时账、两种证据和一份 90 天试点提纲。请用 A4 纸双面打印，沿长边翻转。文件不含私人记录。</p>
${it("下载双面共读纸 · PDF","workshop","Download")}
<h4>两页之间的连线从哪里来？</h4>
<p>本版为 123 页原稿编写了 269 条两两之间的导读。任选两页，程序按连接步数最少、页码往返距离最短的次序找一条路径。开场和收尾的四张页图只作起终点。点页码可以逐段对照，选择绕开某一页，看同一对起终点还能怎样读。导读可以双向阅读，连线表示阅读联系，不代表统计关联或因果证明。</p>
<h4>第 124 页</h4>
<p>课程止于第 123 页。第 124 页是本版为读者留下的位置，可以写很多次。夹进来的一页，会在两页间加入一条可双向阅读的连接，改变「两页之间」的路径选择。原有 269 条导读保留。关掉「续页读法」可作对照。取下某张续页，它就不再影响路径、章节和封面。若这两张原页本来已经相连，补充的只是读法，步数不会减少。</p>
<p>纸雕以第 120 页的双环为形。墨青纸是第 1 至 58 页，纸白从第 59 页组织网络展开直到结尾。朱色书签通向续页。封面标出最近夹入的一对原页。有不同判读时，封面多一根线，点「叠读这两页」可以并排看。遇到代价或反例时用虚线提示。续页纸的横轴从左到右对应 123 页，两个朱点标出所选位置。线纹由页码与判读生成，只是印记。</p>
<p>封面的「收一页」里有两封样信，可直接叠读。在图上比较写入时机、出现次数和单条工时。演算里的代码、计时和订单是编者设定。读者案例及来信都是尚待核对的陈述。PNG 原件含单页记录，可在「收一页」读回。私人副本包含所有草稿、续页、已取下的记录和手记，未加密。</p>
<h4>八场实验</h4>
<p>可以从一通来电读起。508 房为何响铃，下一次发布用上了什么？翻到回单，补齐七件事，再顺着引用倒查。换班时让两个相同的 007 分开写，再用订单、来信和工时试一试，留下来的经验什么时候能抵掉记录的成本。最后在拨弦和收据里，核对两条方程各自能回答到哪一步。目录里的页码指向编者选取的讲义出处。</p>
<h4>原稿与推演的边界</h4>
<p>带页码的内容为课件观点或转述。编号丢零的客服工单、可选路径、离线辨析题和操作结果是本书编写的教学情境。所有互动由本地规则与公式驱动，没有连接真实业务系统。课件企业数据、估值倍数与预测保留其课堂语境。数值示范不构成投资建议。</p>
<p>第六章使用原方程和新设的无量纲参数。第七章复算课件原例。两个模型各自回答一个问题，没有把资产指数换算成企业市值的系数。</p>
<h4>资料与延伸阅读</h4>
${kx.map(([e,t,n])=>`<a class="ext" href="${e}" rel="noreferrer noopener" target="_blank"><b>${t} ${E("ArrowUpRight",15)}</b><small>${n}</small></a>`).join("")}
<h4>使用与署名</h4>
<p>课件及其中图像的权利归各自权利人。本书为独立创作的学习体验实验，未经原作者审订。阅读时可对照课件原页。延伸阅读会打开外部网站。手记、续页和页边批注保存在当前浏览器，本站不上传这些内容。私人副本会包含保存那一刻的文字和操作，未加密，请妥善保管。之后的修改仍只保存在浏览器，带走新修改时请再生成一份副本。</p>
<p>内嵌 Noto Serif SC 字体子集、Cormorant Garamond、IBM Plex Mono、Lucide 图标与 Three.js、D3、simplex-noise 的部分代码。生成式回路用曲线、噪声场与三角网现场绘制。</p>
<details><summary>开源组件许可</summary><pre>${H(_("#licenses").textContent)}</pre></details>
</div>`));var ve,cs,hd=0,gt=!1;function _e(e,t=0,n=1,i=.022,r="sine",s=0){if(!gt||!ve||document.hidden)return;let a=ve.createOscillator(),o=ve.createGain(),c=ve.currentTime+t;return a.type=r,a.frequency.setValueAtTime(e,c),a.connect(o),o.connect(cs),o.gain.setValueAtTime(1e-5,c),o.gain.exponentialRampToValueAtTime(i,c+Math.min(s?.034:.18,n*.11)),s&&o.gain.exponentialRampToValueAtTime(i*.78,c+n*s),o.gain.exponentialRampToValueAtTime(1e-5,c+n),a.start(c),a.stop(c+n+.07),a}var pd=[196,220,261.6256,293.6648,329.6276,392,440,523.2511];function Q(e=0){if(!gt)return;let t=pd[Math.abs(e)%pd.length];_e(t,0,1.7,.06),_e(t*2.006,.035,1.1,.022),_e(t*3.01,.08,.63,.012)}var Ix=0;function md(){if(_(".call-view,.fork-view"))return;let e=[196,146.83,130.813,110,98,146.83,110,130.813][Ix++%8];_e(e,.1,8,.028),_e(e*1.5,.72,7,.016),_e(2*e,.3,5,.012),_e(3*e,1.4,5,.004)}function La(){let e=_('[data-do="sound"]');e&&(e.innerHTML=Ri(gt),e.title=gt?"关闭声音":"开启声音",e.setAttribute("aria-label",e.title),e.setAttribute("aria-pressed",String(gt)))}$("sound",async()=>{try{ve||(ve=new(window.AudioContext||window.webkitAudioContext),cs=ve.createGain(),cs.connect(ve.destination)),gt?(gt=!1,clearInterval(hd),cs.gain.setTargetAtTime(0,ve.currentTime,.05)):(await ve.resume(),gt=!0,cs.gain.setTargetAtTime(.62,ve.currentTime,.04),_(".call-view")?document.dispatchEvent(new Event("call-unmute")):_(".fork-view")||Q(3),md(),hd=setInterval(md,5100)),La(),Ct(gt?"已开启声景":"已关闭声景")}catch{gt=!1,La(),Ct("当前浏览器无法播放声音")}});document.addEventListener("visibilitychange",()=>{gt&&ve&&(document.hidden?ve.suspend():ve.resume())});function Da(e,t,n,i="text/html;charset=UTF-8"){let r=URL.createObjectURL(new Blob([e],{type:i})),s=document.createElement("a");s.href=r,s.download=t,(Z.open?Z:document.body).appendChild(s),s.click(),s.remove(),_("#export-hint")?_("#export-hint").textContent=n:Ct(n),setTimeout(()=>URL.revokeObjectURL(r),6e4)}function yd(e,t,n){{let s=document.createElement("a");s.href=e==="#yqPaper"?"files/worksheet.pdf":"files/handover.pdf",s.download=t,s.target="_blank",s.rel="noopener",(Z.open?Z:document.body).appendChild(s),s.click(),s.remove();return}let i=atob(_(e).textContent),r=new Uint8Array(i.length);for(let s=0;s<i.length;s++)r[s]=i.charCodeAt(s);Da(r,t,n,"application/pdf")}$("workshop",()=>yd("#yqPaper","缘起经济学·双面共读纸.pdf","双面共读纸已生成。建议用 A4 纸长边翻转打印。"));$("shiftPages",()=>yd("#yqShift","换班·双人纸上实验.pdf","四张纸已备好。A4 单面，同一比例打印。"));function Lx(){let e=Array.from(crypto.getRandomValues(new Uint8Array(16)),i=>i.toString(16).padStart(2,"0")).join(""),t=/^#(home|threads|leaf(\/[a-z0-9-]+){0,3}|replay|[1-8](\/[a-z0-9-]+)?)$/.test(location.hash)?location.hash:"#home";return JSON.stringify({id:e,start:t,version:1,content:M}).replaceAll("<","\\u003c").replaceAll(">","\\u003e").replaceAll("&","\\u0026")}var hc=!1;async function Dx(e){let t=_("#yqEdition"),n=await fetch(t.dataset.book,{mode:"same-origin",credentials:"omit",referrerPolicy:"no-referrer",integrity:t.dataset.integrity});if(!n.ok)throw Error("Offline book did not load");let i=await n.text(),r='<script id="yqEdition" type="application/json">{}<\/script>';if(!i.includes(r)||i.indexOf(r)!==i.lastIndexOf(r))throw Error("Unexpected edition template");return i.replace("<title>缘起经济学 · 第 124 页</title>","<title>缘起经济学 · 私人副本</title>").replace(r,()=>'<script id="yqEdition" type="application/json">'+e+"<\/script>")}function pc(e){let t=_("#export-hint");t?t.textContent=e:Ct(e)}$("carry",async()=>{let e=new Date,t=e.getFullYear()+O(e.getMonth()+1)+O(e.getDate());if(hc)return pc("正在取回空白读本，请稍候。");let n=Lx();hc=!0;try{pc("正在下载约 31 MB 的空白读本。手记只在本机写入副本。");let i=await Dx(n);Da(i,"缘起经济学·私人副本-"+t+".html","已生成一份可继续编辑的私人副本。请妥善保管。")}catch{pc("未能生成副本。你的手记仍在这里，请检查网络后重试，或先点「导出手记」保存文字。")}finally{hc=!1}});var $x=`
1 2 从讲者的工作经历辨认这堂课从哪里出发。经历交代了观察角度，具体论断仍要逐项验证。
1 3 课程把企业转型和估值放在同一个题目里。贯穿两者的问题是，价值究竟在什么条件下出现？
1 6 财报、人数与估值倍数是出发点。为什么还要给 AI 原生企业换一种观察方法？
2 4 先读一段带有职衔的履历，再看开篇对头衔的质疑。仅凭职位，能判断一个人在新团队里的贡献吗？
2 5 履历能列出一个人到过哪些组织。要理解他在其中做了什么，还需要看到哪些判断经他改变。
3 7 换一个提问方式。除了企业拥有什么，还要看这些资源有机会进入哪些工作，产生怎样的结果。
3 10 把「缘起」放进商业分析，要分别改写对企业、业务和价值的理解。三者都需要说清具体条件。
4 5 人员变动和头衔变化提供了提问的线索。追踪一个人现在审查什么、能改变什么，才能看到工作如何变化。
4 32 两处都把初级岗位的变化当作入口。把过去的招聘记录和向未来延伸的预测分开，再问经验怎样形成。
4 33 用员工构成、运行时长和提交量交叉检查人才叙事。几条曲线同时变化，仍缺少一条因果解释。
5 7 一位工程师的价值可能从亲手写代码转向设定方向、审查结果。看他参与的过程，才看得见这种迁移。
5 35 当机器承担更多重复认知劳动，初级同事从哪里获得练习核验、纠错和判断的机会？
5 71 从「写了多少」改问「放行了什么」。判断工作的质量，要观察人能否识别错误、改进验收标准。
6 7 相同的资产和人数，可以接入不同的反馈来源。比较两家公司时，补问谁更早看到下一次错误。
6 9 一把尺子背后有一组假设。用资产规模解释增长前，先检查投入是否稀缺、能力是否稳定、产出能否线性外推。
6 90 财报和人数没有直接度量学习。即使换成调用量、投入与库存，仍可能看不到经验是否改变下一次行动。
6 119 静态指标留下一个时间切片。把网络位置、反馈速度和经验复用补进来，才能比较切片之间发生了什么。
7 8 一个人换到另一个组织，技能还在，能调动的资源和触达的客户却变了。这是观察「依条件而显现」的入口。
7 15 用过程、位置、回路和涌现重读公司、人才、资本与价值，逐一辨认原先被当成固定属性的东西。
8 10 一种能力没有脱离环境的固定作用。具体分析时，可以列出必要条件，再描述它们在何时相遇。
8 11 把抽象的「无自性」拆成四次移除实验。分别拿走上下文、资源用途、流程和人的目标，结果还成立吗？
8 65 技能可以储存，也可能过时。人在新情境中建立联系、补进判断的能力，怎样与旧技能的价值分开观察？
9 10 若均衡、稀缺等前提只在部分场景成立，动态的条件组合能解释哪些原来难以描述的变化？
9 15 一组假设谈资源和市场，另一组谈公司和人才。要挑战旧结论，先标明究竟变了哪一条前提。
9 46 单次调用便宜，整项任务仍可能很贵。用返工、审查与工具费用检验「边际成本很低」的适用范围。
10 11 把企业看成关系网络之后，可以追问模型的能力、资源和产品形态，分别依赖哪些具体连接。
10 12 条件聚合如何产生一次结果？把可能性、促成它的相遇和可以观察的变化，分三步写出来。
10 16 选择一家公司，分别从所有权和参与的关系来描述它。两种描述各能预测什么，又各自遗漏了什么？
11 12 给同一模型换一个上下文，结果可能改变。把模型放在「因」的位置，补出让能力显现的「缘」。
11 37 同一组技术接口可以被编排成不同产品。客户意图和业务流程变了，能力出现的形式也会变。
11 78 公共模型和自有部署各有什么价值，取决于数据边界、任务频率和可接受的成本。先定条件，再谈形态。
12 13 一次相遇产生结果。若结果能回到下一次，才有递归可谈。时间拉长之后，还要扣掉失效的条件。
12 20 把一次因缘果放进连续工作。结果经记忆和学习改写下一次行动，它就成了新一轮的条件。
12 64 一线客服已有经验，客户报错让它遇到一个具体问题。哪条通向产品组的连接，能让下一版发生变化？
13 14 用资产、流速、位置与递归追问四个概念如何被观察。符号提供线索，仍要定义可测量的口径。
13 17 一条能持续接收反馈的关系，可能比短期功能优势更难复制。也要问什么变化会让它失效。
13 91 递归生成与加速折旧指向相反的方向。存量方程把它们写成生成项和减项，净变化取决于两项的大小。
14 30 看回路时，分别问传回来什么、传得多快、经谁改判、改判能保留多久。把符号翻译成可观察的问题。
14 91 两页都写到资产 M。先分清描述价值的直觉表达与刻画存量变化的微分方程，两组参数没有现成换算表。
14 119 网络位置、反馈速度和递归深度需要各自的观测口径。给估值增加这些维度之前，先说明证据来自哪里。
15 16 用相同对象作两次描述，能看出企业的边界如何从所有权延伸到客户、专家和协作者的关系。
16 17 按资产比较时，护城河可能是独占资源。按关系比较时，还要检查对手重建同一反馈网络的难度。
16 29 把对公司的两种理解带到岗位、流程和竞争中。哪种解释能指出下一处真正值得修复的连接？
17 18 标准化、连接、持续演化，对应三种组织能力。能把反馈写回流程，才可能让竞争优势延续下去。
17 24 一张专家网络如果能支持多段业务，复制单个应用就未必能复制整套能力。关键在不同业务共享了什么。
18 19 生命系统是课件的组织比喻。可以检验的部分，是企业是否持续感知外部变化、学习并改写行为。
18 59 从机器到网络再到生命系统，观察组织的办法也要变。沿判断、数据和执行轨迹走一遍，检查反馈能否回来。
19 20 把持续感知、学习、演化拆到具体流程里。行动产生什么结果，记忆又保存了哪些能影响未来的内容？
19 21 若交互经验能成为学习材料，先要有能返回结果的环境。哪类反馈能让系统判断自己上次做得好不好？
20 21 经验从哪里来？系统先行动，环境给出后果，再把这对记录带回学习过程。这里还需要明确验收标准。
20 22 从行动走到记忆只是半圈。失败要被识别、修正和复测，才可能降低下一次处理同类问题的成本。
20 50 企业生命环强调持续学习，价值闭环强调本次验收。先有可判好坏的结果，才知道该把什么经验带回去。
20 98 把记忆接回执行是一处关键分岔。同样完成一单，一条路只留下输出，另一条路改变了下一轮输入。
21 22 从环境中取得的记录，经过筛选和核验才可能成为经验。下一轮行为真的变好，是更有力的证据。
21 26 科研实验提供了一个具体环境。研究假设、实验后果和修订理由，能否帮助下一轮缩小搜索范围？
21 28 对话记录、工作流改进与模型自我改进是不同层次。分别查清下一轮的输入、策略或模型参数，究竟改了什么。
22 23 专家标出一次错误，留下的评判依据可以用于筛选下一位专家或评估下一份输出。两次用途都需要复核。
22 62 把高手的一次纠正留成经验，要同时记住输入、错误、正确结果和适用条件。再换一个样本试一次。
22 100 把经验复用落实到投研。交付报告之后，分析方法和决策规则能否在下一个项目上重新运行？
23 24 两次业务用到同一批专家，还要追问有没有复用筛选标准、评测记录和合作信任。共享名单只是第一步。
23 32 当模型能生成候选结果，能辨认专业错误的人就成了重要反馈来源。新手怎样成长为这种判断者？
24 25 用业务扩张检验网络复用。若每个新场景仍从头购买人时，曲线增长还不能说明边际工作量下降。
24 103 一张专家网可以支持工具、代办服务或直接运营。交付方式变化，也会改变反馈能否回来以及谁承担错误。
25 43 从按人天、席位收费转向交付结果时，务必分开记成果、全成本和可复用资产，避免把三者算成一笔收益。
25 46 一个高产出费用比能说明调用效率。若想证明交付模式可持续，还要计算客户验收、人工监督与返工。
25 103 谁按结果收款，谁拿得到结果反馈，谁承担错误损失？把这三件事写进同一份业务模式比较。
26 27 科研实验和跨场景智能体都需要外部结果来纠错。两种场景里，反馈的速度和可信度有什么不同？
26 28 一轮科研实验改善下一轮设计，与一个系统改善自身能力，分别需要哪些可复现的过程证据？
26 50 从研究假设到实验读数，也可以按触发、行动、产出和对照来检查。结果若无法复现，闭环缺在哪里？
27 28 面对还没有成熟产品的团队，先把创始人经历、已有实验和未来能力设想分开，再问资金要验证哪一项。
27 86 智能体跨到物理环境，模型的一次输出可能触发设备行为。延迟、断网和人工接管需要提前写进验收条件。
28 109 资本可能在第一笔收入前进入。对尚在探索的团队，什么事件能让原先的能力假设更可信？
29 30 把人才、流程、位置、智能体与竞争的五条命题，逐一落到能观察的反馈路径上。
29 39 如果团队能随任务重组，负责传递信息的人可能变化。最后谁能取得真实反馈，谁能修改工作方式？
29 64 同一个客服，从职级看处在一线，从信息流看却能连接产品、客户与增长。两个位置解释了不同的贡献。
30 42 把流动和协作写成可以记录的指标。处理量、验收通过、专家改判和复用各描述回路的不同部分。
30 31 从企业层面的五条命题转到一项具体工作。多小的业务单元，才有可能独立接收反馈并改进自身？
`,Ux=`
31 32 新的业务单元得有人定义目标和承担责任。经验与隐性判断会在哪些任务里重新变得重要？
31 47 沿着产品、可验证的流程和独立运行的主体三层往下找，才能说清团队究竟把什么工作交给了智能体。
31 76 把业务交给能持续行动的主体，就要追问运行环境、数据与停机权在谁手里。组织问题由此延伸到技术安排。
32 33 对照经验需求的叙事与岗位、提交量等指标。样本来自哪类公司和哪个时期，能不能外推到整个行业？
32 62 资深同事的隐性经验什么时候能被别人复用？挑一次具体改判，把当时看见而新手遗漏的条件记录下来。
33 34 提交量上升和初级岗位变化，只能说明部分工作出现迁移。接下来需要逐项确认，谁开始承担审查责任。
33 42 工作量和验收质量是两种读数。智能体可以连续运行更久，还要看通过率、改判率和后续复用。
34 35 先把重复执行与创造性判断分开。任务转移给机器以后，定义标准、验收和纠错仍各需责任人。
34 38 当生成候选方案更便宜，人的工作更多落在说明意图、识别意外和决定哪些结果值得继续追踪。
34 40 把「人还负责什么」写成三项具体权力。谁定目标、谁准许行动、谁可以拒收？
35 36 用任务替代岗位作为观察单位。一个初级岗位里，录入、排版和应对一位焦虑的客户，自动化条件并不相同。
35 71 如果初级执行机会减少，学习判断就要另找练习场。让新手先独立审查，再与专家的改判理由对照。
36 37 拆开业务动作以后，才能判断哪些可以交给接口调度，哪些仍要回到客户意图和例外判断。
36 55 把宽泛岗位拆成窄任务，只解决了边界问题。再检查谁验收、如何核算，以及什么情况下必须停下。
37 38 客户只说想达到的结果，系统还得知道不能做什么。把意图译成可执行任务时，一并写下验收标准。
37 73 意图要经过工具调用、上下文管理、记忆和核验，才能落实到客户的一张表。哪一层最容易丢失原意？
38 40 一个方向只有落到目标、权限和验收，才足以指导行动。把模糊的「做好一点」换成一条可拒收的标准。
38 69 意图拆成并行分工时，各支任务要共享同一个验收目标。谁负责发现局部最优之间的冲突？
38 74 看见意料之外的答案以后，要不要放大它？把提出更多候选与挑选下一步方向分开，品味才有用武之地。
39 40 团队可以围绕项目重新组合。任务归谁、谁能改权限、交付由谁签收，仍要有连续记录。
39 68 层级减少会把哪些协调交给系统，哪些仍靠人？用一次跨职能项目检验新的组织图是否真的更快。
40 41 进入客户现场的工程师要弄清三件事。客户要解决什么，允许系统动什么，由谁确认已经解决？
40 56 把授权落实到身份、数据、工具、预算、时限与日志。即使验收通过，也不能自行越过原定权限。
40 75 组织保留验收权，个人保留否决权。两者都要求在看到机器建议之前，先有自己的判断标准。
41 42 驻场的意义要靠业务结果检验。模型演示以外，记录几次验收、几次改判、几次真正用到了旧经验。
41 64 从真实现场取得的问题，能不能走到有权修改系统的人手里？客服和驻场工程师处在不同的连接位置。
41 121 把驻场工作放进时间表。诊断、共同设计、并行试验和后续修订，各应留下什么交付证据？
42 43 验收率解释交付质量，改判记录暴露监督成本，复用记录支持资产判断。试着把它们分到三本账里。
42 45 自主程度提高之后，要同时看到质量、协同与监督成本的变化。专家改判记录能帮助暴露隐藏的工作量。
42 107 把管理指标放进九十天试点。第一阶段先登记分母、样本和版本，后面才有可比较的改判率。
43 45 协调效率和判断质量改善，可能仍抵不过人工监督成本。把每次复核的时间放回成本账里。
43 46 Token 费用只占成本账的一行。把返工、复核、工具一起算入，就能检验模型调用效率能否转成单案收益。
43 98 同样一单工作，交付物可以完全相同。资产账只登记真正能回到下一次执行的规则、样本和方法。
43 100 用一份研究报告练习分账。客户收到的是报告，团队花费的是人时和工具，留下的可能是可复查的方法。
44 45 一个人能够统筹更多工作，仍要看他需要监督多少例外。把协调节省和监督支出放在一起比较。
44 66 创业者与独立业务负责人都可能调度许多智能体。能协作的数量，与能持续交付并承担风险的规模，是两个问题。
44 70 个人能否独立完成一轮业务，要追踪他的判断如何变成作品、得到外部反馈，再改变下一轮选择。
45 55 要核算自治带来的价值，先划清单元。否则一个团队节约的时间，可能只是移到了另一个团队的复核台。
46 80 按调用付费和自有算力的成本结构不同。比较同一批验收通过的任务，摊入设备、维护、空闲和能源费用。
47 48 一个产品演示成功，说明某项功能可以交付。闭环还要证明效果能重复，主体还要能应对新问题。
47 49 给产品、方法和主体各找一个位置。鱼竿可以交付，捕鱼方法要经结果检验，渔夫能据此修订做法。
48 50 要从演示走向验证，先补上触发条件、可控动作、可观察结果，再拿同口径对照检查净改善。
48 51 把演示成熟度和价值证据标在两个方向上。做得精致但没人再用，和纯手工却有人持续购买，会落在不同位置。
49 51 决定是否打磨鱼竿之前，先看捕鱼方法在什么水域、什么条件下能够反复奏效。
49 57 工具、闭环、主体是三种不同的分析对象。主体可以换工具、修订流程，仍需对业务结果负责。
50 53 触发、动作、产出与验证给出闭环骨架。实践时还要补上假设、停止条件和下一轮怎样分流。
50 114 六个商业事件各自验证什么？从访谈到付费，每一步都应预先说明要观察的结果与判定门槛。
51 52 产品没人买，可能是问题定义错了、方法无效，或流程根本没有接通。先定位未知，再决定下一场试验。
51 58 一条手工闭环也可能有价值。先证明值得重复，再决定产品化能否降低成本、减少错误或扩大覆盖。
52 53 若问题、方法和连接的未知不同，试验假设也应不同。把这次要排除的可能性写在第一行。
52 63 有时需要补一次示范，有时要换一组输入，有时必须重选目标。先找出系统到底卡在哪里。
53 55 把一次手工验证交给可独立运行的单元前，逐项核对任务边界、授权、核算、复用和停止条件。
53 107 七步回答一轮试验怎样做，九十天计划回答各阶段何时留下什么证据。两种尺度共用同一份基线。
54 55 独立目标和完整反馈怎样落地？用三单核查逐项检查，哪些结果能自行交付，哪些例外必须有人接手。
54 57 主体要能接收反馈、与其他单元协作。工具即使很多，仍要说明到底谁负责让价值闭环持续运行。
54 99 从可独立行动的主体再往里看。它调用哪些资源，积累什么经验，又如何防止这些经验失效？
55 56 「能独立做」必须有边界。拿一份金额不符的发票试一次，系统应该留证、转给谁、在哪里停下？
55 107 把八项条件放进三段试点。先划边界，再做隔离试跑，最后用日志核对资产是否入库、是否被复用。
56 87 智能体需要可辨认的身份，才能追查它在什么授权下调用了什么工具、处理了哪份材料。
56 88 即使引入外部模型会诊，原有的数据和权限边界仍然有效。先确认允许发送什么，结果回来后由谁复核。
57 58 单个闭环如何变成组织？沿着一个单元的交付往下看，是否还有另一个单元把它当成输入。
57 99 从产品、闭环、主体三层走到智能单元内部，具体检查资源、能力、经验积累和耗散由谁管理。
58 59 一个单元的结果能不能进入下一个单元，比画在组织图上相邻更重要。沿真实数据与判断轨迹检查连接。
59 60 从一次指令走到跨岗位的组织记忆，中间至少要留下可迁移记录，并给下一个岗位使用它的权限。
59 68 把一次跨部门决策画成路径。固定部门图和临时协作图里，哪张更能解释任务实际如何推进？
60 61 个人保存的经验，只有能跨岗位验证与复用，才有机会改变业务单元，甚至引发战略重审。
60 62 个人记得一次纠错，和另一个人能独立照做，之间隔着一次清楚的示范、记录与复测。
61 64 多次客服来电指向同一个麻烦时，可以把问题从「怎样修功能」上移到「客户为什么必须用这个功能」。
61 68 分散任务能并行，目标冲突却要向上反馈。哪一级有权根据一线证据重新定义经营目标？
62 63 在流程断点接入专家，是人参与的一种方式。如果多次示范仍无改善，检查是否要补新条件或重选目标。
62 72 让系统在拿不准时主动求助。人给出的示范要包含理由和边界，才有机会在下一次减少同类求助。
62 98 专家这次纠正了系统。查看下次执行日志，确认纠正结果有没有进入输入、改变动作并通过验收。
63 64 谁能尽早发现重复投诉，谁能带入没见过的客户，谁能重定目标？这三件事常常分布在不同岗位。
63 74 增加新条件可以打开发散空间。但到了选择方向的时候，候选再多也需要一条收敛标准。
64 65 同样的客服技能，换到能影响发布测试的位置，作用会改变。把历史经验与今天能够促成的连接分开看。
65 105 个人经验会被新情境淘汰，团队也会因关键成员离开而丢失知识。哪些判断已经能由第二个人复现？
66 67 一个具体小团队案例可以说明协作方法，无法单独证明未来企业的规模分布。把案例与预测分栏记录。
66 68 用更少的人完成更大规模的工作，需要把高层目标拆成可并行、可验收、可接管的任务。
67 69 看一个人组织多条工作流的例子。哪些任务可以独立推进，哪次风险判断必须等负责人回来？
67 70 把一人企业的案例放入个人闭环，逐项定位原始判断、执行分工、外部验证与经验留存。
68 69 组织结构可以随项目移动，协作仍像合奏一样需要节拍。谁来拆谱、确定入口并检查各部分是否合得上？
69 71 并行放大了产出，也放大了验收压力。先决定哪些结果必须由人审查，再安排谁负责监控与纠正。
70 71 品味进入执行，市场给出反馈。系统接下来该接受哪条反馈，又有哪些意见必须由负责人拒绝？
70 75 保留个人判断的最早证据，可以从写一份初稿开始。再记录哪些外部建议改变了它，以及为什么。
71 72 当系统主动提问，人从持续发指令转为判断关键例外。试着找出上一次不得不停下求助的时刻。
71 74 生成、监控和训练都能产生候选。判断力体现在选中什么、拒绝什么，以及是否能解释选择标准。
72 73 如何让系统知道何时求助？把工具、记忆、验收条件和人的接管入口写入同一个运行环境。
73 77 即使能取得模型权重，也需要上下文、工具、评测和维护机制，才能把模型变成自己的持续工作能力。
73 99 智能内核负责部分判断，周围的工具和反馈路径决定它从哪里拿到资源、更新什么、如何发现失效。
74 75 在展开更多可能性之前，先留下人的原始判断。最后比较意见时，哪些分歧值得保留？
75 76 认知主权追问谁能否决，技术主权追问谁能控制运行条件。两个问题都要回答，才知道决定权是否真能行使。
75 81 保有独立判断还需要可以执行决定的条件。能否停止调用、限制数据流向、换一套系统继续工作？
76 77 技术栈的控制权可以逐层检查。权重能否获取，数据能否保留，工具和学习记录能否迁移？
76 81 把主权问题从口号拆到现场。谁控制算力，网络中断时怎么办，长期费用和数据责任由谁承担？
77 78 权重是否开放，与谁能访问数据、谁为长期运行付费，是几项需要分别核对的决定。
77 79 后训练或蒸馏可以尝试迁移能力。要证明学生模型接得住任务，仍需要本地样本和独立评测。
78 80 模型可以放在不同地方运行。把一次调用成本与长期持有成本分开，再带入同一批任务比较。
78 81 决定部署位置之前，同时列出数据边界、延迟、可用算力与可承受的总费用。
79 82 教师模型能做的事，学生未必都学会。让常驻模型先处理通过本地评测的窄任务，难题保留会诊路径。
79 88 能力迁移和运行时分流是两件事。分别写清模型怎样获得能力，实际请求又怎样决定去向。
80 81 自托管把部分成本变成持有成本。只有把闲置、电力和维护一起摊入，才能比较持续运行的代价。
80 106 增加本地算力之前，确认反馈渠道、流程摩擦和任务质量是否已经得到处理。否则新增资源未必能留下资产。
81 83 把四个检查问题带到十二个场景，同一条延迟或隐私要求，在家庭、内网与设备现场会有不同分量。
82 88 高频任务常驻运行，长尾难题按需会诊。二者之间需要清楚的分流规则、信息边界和结果复核。
82 85 在企业内网中选一项稳定高频的工作，再挑一个真正需要会诊的例外。两者允许离开内网的信息相同吗？
83 84 从个人与家庭切入，区分长期保留的记忆、设备需要的即时响应，以及偶尔需要扩展的研究能力。
83 85 换到企业，使用者和数据所有者可能不同。部门班组、风控与研发的授权范围要分别说明。
83 86 边缘现场把延迟和断网问题推到前面。逐一检查本地判断失灵时，什么功能可以停、谁来接手。
83 87 从个人助理走到基础设施，设备和智能体可能拥有自己的运行身份。哪几条记录能把动作追溯到责任人？
84 85 比较个人研究助理与部门知识库。一个人可以同意保存的记忆，换到多人协作时需要谁授权？
84 100 研究助理保存一篇报告，也可以保存可复现的检查步骤。换一家公司后，哪一部分还能独立使用？
85 88 内网常驻系统需要外部会诊时，先在本地筛掉不能出域的信息。无法合法分离的部分由内部人员处理。
86 87 设备在现场自主行动，要知道谁在控制哪台设备。身份与日志让异常发生后的接管有迹可查。
86 88 如果网络中断，哪些判断必须在现场完成？预先规定本地能力不足时的安全停止或转交方式。
87 88 一次请求经过常驻与外部服务时，身份、信息范围和授权要能一起追踪。外部建议回来后仍需本地验收。
`,Fx=`
88 99 在智能单元内部，区分外部借来的能力与团队能持续控制的资源和经验。换掉会诊服务后，还剩下什么？
89 90 要给 AI 原生企业定价，先检查常用的代理指标。调用次数、收入和投入各自看不见哪些未来变化？
89 109 成熟业务可以观察多年财务数据，初创团队往往只有零散验证。两类企业应该用相同的时间刻度吗？
89 119 估值讨论有两类观察对象。先盘点已经拥有的资源，再追踪企业更新这些资源的能力。
90 91 任务量不等于资产净增量。生成项看投入能转成多少新资产，耗散项看已有经验正在失去多少。
90 97 统计完成量和财务快照都有盲区。它们能记录本期做了什么，却未必能解释学习结果如何影响下一期。
90 98 两支团队交付同样多的任务。若只有一支留下可复用的规则，下一单所需的投入会从哪里开始分化？
91 94 用政企项目理解耗散项。每次基座变化后，原有部署、接口与规则中有多少必须重做？
91 95 外部市场和平台变化也会让经验失效。什么证据能区分渠道冲击与内部流程本身的退化？
91 99 把方程放回单元内部。算力与数据、智能内核、回流关系、已有存量与耗散，各自怎样进入工作？
91 101 保持其他条件不变，改变已有存量的指数。再比较当前生成量与损耗，才能判断下一刻到底增长还是下降。
91 102 存量曲线看已经积累多少，增长率曲线看下一刻多快。复算前必须给出起点、参数和时间单位。
91 105 耗散按已有存量发生。版本变化、市场漂移或关键人离开，分别可能让哪些规则失效？大修率只能提供线索。
91 120 先看运行一侧能否留下资产，再找商业验证。存量 M 可以支持新试验，但不会自动兑换成估值增量。
92 93 比较两条商业路径时，把经营结构和市场反应分开记录。短期价格变化本身无法判定哪条路更可持续。
92 94 沿智谱的课堂案例看定制交付。项目结束后，哪些接口和流程仍能带到下一家客户？
92 95 沿 MiniMax 的课堂案例看消费端增长。外部渠道和用户习惯变化时，原有传播优势能留下多少？
92 103 模型能力接近的企业，也可以处在不同商业位置。比较它们各自掌握的结果反馈与承担的交付责任。
93 96 把课件对市场变化的解释改写成观察清单。下一次披露哪些数据，才足以支持或推翻原有判断？
93 110 价格本身会变化，业务证据也会变化。先给验证事件标时间，再核对市场表现，不把先后顺序直接当成因果。
94 95 对照两类损耗。技术迭代可能淘汰内部定制，外部平台变化也可能打断分发。两者需要不同的应对证据。
94 96 从项目交付转向平台复用的叙事，需要检查续约、标准模块复用与收入结构有没有一同变化。
94 105 基座升级后大批定制需要返工，是一种值得跟踪的耗散信号。统计时要保留具体版本和失败原因。
95 96 对消费产品的传播假设，可以用留存、付费结构、地区分布和平台环境的连续记录来检验。
95 105 即使模型没有更新，客户需求与分发条件也可能改变。如何识别旧策略已不再适用？
96 113 给观察项预先写好三种解释。哪些数字支持原判断，哪些只是尚未有数据，哪些构成明确反证？
97 98 财务记录可能已经确认本次交付，却没有单列刚形成的一套可复用规则。去下一次任务的输入里寻找它。
97 110 财务报表按时点呈现。两张表之间，客户访谈、首次付费或失败试验可能已经改变了对未来的判断。
97 119 把现金流、资产和经营风险留在表内，再补记验证发生的时间和复用能力。两组信息解决不同的盲区。
98 99 从一条具体回流路径辨认单元结构。结果放在哪里，谁来筛选，下次哪个环节会读取它？
98 100 报告可以交给客户，尽调流程却能回到下一轮。打开下个项目的工作底稿，检查是否真的复用了它。
98 106 若结果不能回到输入，单纯扩大调用规模主要增加交付量。先修补回路的建议，可以用同样投入作对照。
98 120 一条反馈把工作经验带回运行，另一条反馈把市场验证带回资源配置。找出两者接触的那次真实交付。
99 100 用一项投研工作给智能单元填入具体内容。资源、智能内核和可复用方法各指什么，分别由谁维护？
99 104 一个单元即使具备工具和知识储备，也可能因组织摩擦、知识失效或低效投入而无法持续改进。
100 101 复用一份模板，和利用旧方法发现新规则，是两种不同的积累。要估计派生程度，还需要多轮运行记录。
100 103 同一套投研方法，做成工具、交付研究结果或自营使用，回流的反馈和承担的风险各有什么变化？
101 102 把不同递归指数代入同一组初始条件，再读八季曲线。区分图中可见的趋势与尚未给出的完整参数。
101 103 业务位置会影响可取得的反馈。仅凭「工具」或「自营」这样的名称，无法确定递归指数有多大。
101 104 即使已有资产能够派生新资产，组织摩擦和耗散仍可能抵消新增量。当前是否跨过门槛，要实际计算。
102 107 把八季度模拟与九十天试点并读。短试点先检查口径和可观测性，不能凭少量数据断言两年真实走势。
103 104 同一技术能力搬到另一种商业模式，审批、反馈权限和客户协作可能都变了。哪些摩擦会改写结果？
104 105 从一次运行中断追溯原因。流程太慢、经验过期、投入用错地方，需要分别留证。
104 106 面对增长停滞，先定位故障。反馈缺失、转换摩擦和资源不足分别对应不同的投入顺序。
105 107 试点日志里单独记录人工大修、资产入库和资产废弃。用改判比例直接替代方程里的耗散系数会混淆口径。
105 108 管理耗散需要一次次复核。哪些规则即将过期、谁能宣布停用、哪个样本会触发复查？
106 107 要检验投入次序，可以先固定样本和算力，只改反馈通道，再看同口径任务的复用与返工有何变化。
106 108 在追加资源前，用三个问题检查基础条件。资产是否真的形成，试错是否隔离，失效是否有人处理？
107 108 把三项管理问题放到九十天日历上。设定基线、隔离运行和复核去留时，各要留下哪份证据？
107 121 九十天试点是测量节奏，共创工作坊是协作安排。把两份日历对齐，明确每次现场工作要验证什么。
108 109 小企业形成了可复用资产，还要证明它能带来外部结果。下一次付款或续约会验证哪条关键假设？
109 110 在从零到一的阶段，时间可能平静很久，某次验证却会突然改变预期。把事件时间和报表日期分开。
109 114 从早期团队的关键未知出发，按需求、上线、首单、复购、获客和口碑，给每个阶段配一条可检查的证据。
110 111 要保留验证发生的时点，可以把固定增长率改成随时间变化的贡献，再累计这些贡献。
110 113 在事件轴上标三类时刻。取得新证据、没有新证据与收到反证，不能共用同一个符号。
111 112 从连续复利走到事件积分，核心是把固定的相对增长率换成随时间变化的 EI，再对累计值取指数。
111 116 案例把连续时间切成六个月。每月数字代表该段对数增量，把它们加起来后再取指数。
112 113 EI 的符号描述本次证据改变判断的方向。没有进展和假设被推翻，分别对应零与负值。
112 115 把六个对数增量加到 1.75。用起点 500 万元乘以 exp(1.75)，读数约为 2,877 万元。
112 120 估值环记录新证据如何改变预期。只有资源真的获得、投入、形成新交付，这条线才会回到运行环。
113 114 将同一验证设计成三种结果。复购达到预期、还没拿到数据、客户明确不再购买，会支持同一个方向吗？
113 118 停在首单意味着后续增量为零。如果出现明确的复购失败证据，还应另试一个负值情境。
114 115 逐项核对事件和数值。课件给了每个事件的示范权重，仍需另外解释为什么本企业的证据值这么多。
114 117 付费、复购、获客和口碑提供不同层次的证据。确认需求存在之后，继续检查能否重复与扩张。
115 116 从表格取未舍入增量，分别重算第三个月的 0.60 和第六个月的 1.75。这样能避免逐月舍入造成偏差。
115 118 把后三项增量清零，保留前三项。两条路径的终值相差 exp(1.15) 倍，约为 3.16 倍。
116 117 用表格检查乘法链。一次验证改变了下一次使用的基数，相加的是对数增量，连乘的是增长倍数。
117 118 拿掉后三次验证，就能看见从付费到持续购买再到可扩张性，对这个示例的累计影响。
117 120 一次复购是市场给出的证据。要让验证回到企业运行，还得追踪由此获得的资源究竟投向了哪里。
118 119 在同样的六个月里，验证速度不同，示范模型给出的终值就不同。再用现金流和风险检验这种判断。
119 120 把反馈速度、网络位置和递归深度放在运行环里观察，再从验证环寻找它们能否支持价值判断的证据。
120 121 双环怎样落到业务现场？选一笔可验收的交付，记录它留下的经验、引发的客户反应和后续投入。
121 122 一场共创之后，团队能独立重做哪一步？让每位参与者用自己的案例回答，比只核对术语更有用。
121 123 课程结束时，给现场共创留一个具体入口。下周选哪一单、由谁验收、怎样知道它改变了下一次？
122 123 课件在尾声安排了测评。合上课件，把最难回答的一题变成下一轮要追踪的问题。
122 75 一次测评也可以练习独立判断。先写自己的答案，再打开解释，看哪条证据改变了原有看法。
123 108 把课堂收尾变成一次经营检查。这次工作留下了什么，下一次怎样试错，什么时候应停用旧经验？
`,$a=new Map,ur=Array.from({length:124},()=>[]),Cn=(e,t)=>Math.min(e,t)*128+Math.max(e,t),Ua=(e,t)=>$a.get(Cn(e,t));for(let e of[$x,Ux,Fx].join(`
`).split(`
`).filter(Boolean)){let[t,n,i,r]=e.match(/^(\d+) (\d+) (.+)$/),s=+n,a=+i,o=Cn(s,a);if(s<1||a<1||s>123||a>123||s===a||$a.has(o))throw Error("Invalid reading link "+s+"/"+a);$a.set(o,r),ur[s].push(a),ur[a].push(s)}var bd=$a.size;function dr(e,t,n=0,i=null){let r=Math.min(e,t),s=Math.max(e,t);if(!ur[r]||!ur[s]||!r||r===n||s===n)return[];let a=new Uint16Array(124).fill(65535),o=new Uint16Array(124).fill(65535),c=new Uint8Array(124),l=[r];a[r]=0,o[r]=0;for(let u=0;u<l.length;u++){let d=l[u];if(a[d]>=a[s])break;if(d!==r&&(d<=2||d>=122))continue;let h=i?.get(d);for(let p of h?[...ur[d],...h]:ur[d]){if(p===n||n===-1&&d===r&&p===s)continue;let m=a[d]+1,x=o[d]+Math.abs(d-p);(m<a[p]||m===a[p]&&x<o[p])&&(a[p]===65535&&l.push(p),c[p]=d,a[p]=m,o[p]=x)}}if(!c[s]&&r!==s)return[];let f=[s];for(;f.at(-1)!==r;)f.push(c[f.at(-1)]);return r===e?f.reverse():f}var hr=Array.from({length:12},(e,t)=>501+t),mc=[502,505,508,511],Na=e=>Number.isInteger(e)&&e>=0&&e<=7,gc=[{bit:1,label:"客人取消",off:"没有",on:"四间"},{bit:2,label:"前台补漏",off:"不介入",on:"逐间核对"},{bit:4,label:"整层线路",off:"断开",on:"接通"}],xc=[{label:"该响的呢？",entry:"漏响 0 次",find:e=>e.missed===0,bit:1},{label:"有人取消吗？",entry:"4 间取消",find:e=>e.revoked===4,bit:2},{label:"有人补漏吗？",entry:"无人复核",find:e=>!e.clerk,bit:4}];function Md(e,t){if(!Na(e)||typeof t!="boolean")throw Error("请指定夜班条件和版本。");let n=!!(e&2),i=!!(e&4),r=hr.map(a=>{let o=!!(e&1)&&mc.includes(a),c=t&&o,l=n&&o&&!c,f=!(c||l),u=f&&i;return{room:a,stop:o,removed:c,fixed:l,pending:f,ring:u,failed:u===o}}),s=a=>r.filter(a).length;return{m:e,sync:t,clerk:n,line:i,trace:r,revoked:s(a=>a.stop),wanted:s(a=>!a.stop),manual:s(a=>a.fixed),wrong:s(a=>a.stop&&a.ring),missed:s(a=>!a.stop&&!a.ring),rang:s(a=>a.ring)}}function an(e){let t=Md(e,!1),n=Md(e,!0),i=t.trace.filter((r,s)=>n.trace[s].ring!==r.ring).map(r=>r.room);return{m:e,old:t,fresh:n,heard:i,distinct:!!i.length}}var hs=[0,2,4,6,1,3,7,5].map(an);function Fa(e,t){if(!Na(e))throw Error("记录栏有误。");return t.wrong===0&&xc.every(n=>!(n.bit&e)||n.find(t))}function wd(e){let t=hs.map(i=>i.old).filter(i=>Fa(e,i)),n=hs.map(i=>i.fresh).filter(i=>Fa(e,i));return{left:t,right:n,total:t.length+n.length}}function Nx(e){return[e&1?"四间取消":"无人取消",e&2?"前台逐间复核":"前台不介入",e&4?"线路接通":"整层断线"].join("，")}function Sd(e){let{old:t,distinct:n}=an(e),i=[];return t.line||i.push("接通整层线路"),t.revoked||i.push("加入四次取消"),t.clerk&&i.push("让前台暂不介入"),{distinct:n,waiting:i}}function vc(e){let{old:t,fresh:n,distinct:i}=an(e);return i?["这一次，能听出区别。","四间取消，旧版照响，新版安静。其余八间，两版都响。这个测试能抓到旧故障。"]:t.line?t.revoked?["前台替旧版补了漏。","旧版要人划掉 "+t.manual+" 间，新版要划掉 "+n.manual+" 间。客房听到的一样，夜班做的事不同。"]:["没人试过取消。","十二间都该响，也都响了。没有一间提出取消，无从检验取消能不能传到总机。"]:["整层都没响。","两套都漏了 "+t.missed+" 间。总机即使拨出，断掉的线路也送不到客房。零误响掩盖了整层失约。"]}function Ad(e){let{old:t,fresh:n,distinct:i}=an(e),[r]=vc(e),s=a=>"误响 "+a.wrong+" 次，漏响 "+a.missed+" 次，人工删 "+a.manual+" 间";return{demo:"call",kind:"story",first:!1,event:i?"saw":"miss",name:"清晨五点 · "+(i?"听出了区别":"听不出区别"),bet:"同一批十二间房，"+Nx(e)+"。旧版只在前台登记取消，新版同时撤掉总机任务。只听铃响，就能分辨版本。",proof:"旧版"+s(t)+"。新版"+s(n)+"。"+r,doubt:i?"若下次更新又漏掉取消，谁会在放行之前叫停？":"把这次的条件改到两套总机能被听出区别，最少要动哪几处？",outcome:r,summary:i?"四间客房响得不同。":"十二间客房听到的都一样。"}}var ee="123456789ABC",pr=ee+"D",on=mc.map(e=>ee[hr.indexOf(e)]).join(""),mr=[...ee].filter(e=>!on.includes(e)).join(""),Rn=e=>500+parseInt(e,16),ms=(e,t="、")=>[...e].map(Rn).join(t)||"无",ps=Array.from({length:272},(e,t)=>t),Jn=6,Ox=e=>typeof e=="string"&&/^[1-9A-D]{1,13}$/.test(e)&&new Set(e).size===e.length,gs=e=>Array.isArray(e)&&e.length>=1&&e.length<=Jn&&Array.from(e).every(Ox),yc=e=>e.slice(1)+e.slice(0,1);function Td(e){return[...mr].filter((t,n)=>e&1<<n).join("")}function gr(e){return e===0?"所有取消都生效":e<256?ms(Td(e))+" 室取消无效":e<264?"只受理前 "+(e-252)+" 次取消":"只漏掉第 "+(e-259)+" 次取消"}var Bx=e=>e===0?0:e<256?1:e<264?2:3,Ed=Object.fromEntries([...pr].map((e,t)=>[e,1<<t])),bc=e=>[...e].reduce((t,n)=>t|Ed[n],0),zx=ps.slice(0,256).map(e=>bc(Td(e)));function Kn(e,t){return e<256?[...t].filter(n=>zx[e]&Ed[n]).join(""):e<264?t.slice(e-252):t[e-260]||""}function Cd(e){return 2**[...mr].filter(t=>!e.includes(t)).length}function _c(e,t){return t.map(n=>bc(Kn(e,n))).join(".")}function xr(e,t){let n=ps.filter(r=>_c(e,t)===_c(r,t)),i=[0,0,0,0];for(let r of n)i[Bx(r)]++;return{matches:n,kinds:i}}function Mc(e){let t=new Map;for(let r of ps){let s=_c(r,e);t.has(s)||t.set(s,[]),t.get(s).push(r)}let n=[...t.values()],i=n.filter(r=>r.length>1);return{caught:ps.length-n[0].length,groups:t.size,calls:e.reduce((r,s)=>r+s.length,0),shared:i,single:t.size-i.length,clear:t.size===ps.length}}var jn=["1346258B79ADC","79A"];function Rd(e,t){if(e.length<2)return"";let n=t?pr:ee,i="",r=e.length,s=[...mr,n,...t?jn:[jn[0].replace("D",""),jn[1]]],a=[...n].reverse().join("");for(let o=0;o<n.length;o++)s.push(a,n.slice(0,o+1)),a=yc(a);for(let o of new Set(s)){let c=new Map;for(let f of e){let u=bc(Kn(f,o));c.set(u,(c.get(u)||0)+1)}let l=Math.max(...c.values());(l<r||l===r&&i&&o.length<i.length)&&(i=o,r=l)}return i}function Hx(e=ee){let t=[];for(let n=0;n<e.length;n++)for(let i=n+1;i<e.length;i++)for(let r=i+1;r<e.length;r++)for(let s=r+1;s<e.length;s++)t.push(e[n]+e[i]+e[r]+e[s]);return t}var Pd=Hx().filter(e=>!Kn(256,e)).length;function kd(e){let{calls:t,caught:n,clear:i,groups:r}=Mc(e),s=i?"都能分清。":n===271?"还分不清。":"还会漏检。";return{demo:"rack",kind:"story",first:!1,event:i?"saw":"miss",name:"第五间 · "+t+" 次取消",bet:"在约定的 272 种总机里，只凭这张试验单上每轮的误响房号，能认出任意一台。",proof:e.length+" 轮，"+t+" 次取消。检出 "+n+" 种故障，分出 "+r+" 组。",doubt:i?"换成晚到的取消，或同一间连续取消两次，这张单还管用吗？":"能不能让两台原先听起来一样的总机，下一次听起来不同？",outcome:s,summary:r+" 组响铃记录，"+(i?"每组只有一台。":"有些总机的记录完全相同。")}}var xs=[{bit:1,key:"field",title:"栏目",examples:"货号 / 件数"},{bit:2,key:"to",title:"去向",examples:"吊牌 / 台账"},{bit:4,key:"who",title:"班次",examples:"早班 / 晚班"}],Dd=[0,1,2,4,3,5,6,7],Sc=e=>Number.isInteger(e)&&e>=0&&e<8,vs=e=>xs.filter(t=>e&t.bit),Ac=e=>["原值",...vs(e).map(t=>t.title)].join("、");function wc(e=!1){return["007","012","021"].flatMap((t,n)=>[["件数","吊牌"],["件数","台账"],["货号","台账"],["货号","吊牌"]].map(([i,r],s)=>{let a=i==="件数"&&r==="台账",o=r==="台账"&&i==="货号"===e?"晚班":"早班";return{id:4*n+s,field:i,to:r,original:t,who:o,need:a?"sum":"label"}}))}var Oa=(e,t=e.need)=>t==="sum"?"数字 "+Number(e.original):"文本 "+e.original,$d=(e,t)=>[t.original,...vs(e).map(n=>t[n.key])].join("·");function Id(e,t=wc()){if(!Sc(e))throw Error("请选择有效的交接栏。");let n=new Map;for(let s of t){let a=$d(e,s);n.has(a)||n.set(a,{key:a,labels:0,sums:0,sources:[]});let o=n.get(a);o.sources.push(s),o[s.need==="sum"?"sums":"labels"]++}let i=0,r=0;for(let s of n.values()){let{sums:a,labels:o,sources:c}=s;s.floor=Math.min(a,o),s.decision=s.floor?null:a?"sum":"label",s.floor&&(r+=c.length),i+=s.floor}return{result:n,ambiguous:r,floor:i,ready:t.length-r}}function Ld(e,t,n){let i={correct:0,wrong:0,missing:0,conflict:0};return{results:n.map(s=>{let a=$d(e,s),o=t.get(a),c=o?o.decision?s.need===o.decision?"correct":"wrong":"conflict":"missing";return i[c]++,{key:a,row:s,group:o,status:c}}),...i,review:i.conflict+i.missing}}function Ba(e){let t=wc(),n=wc(!0),i=Id(e,t);return{mask:e,old:t,after:n,before:i,practice:Ld(e,i.result,t),fresh:Ld(e,i.result,n),refit:Id(e,n)}}function Ud(e){let{before:t,fresh:n}=Ba(e),{correct:i,wrong:r,review:s}=n,a=i===12,o=e?vs(e).map(c=>c.title).join("与"):"原值";return{demo:"shift",kind:"story",first:!1,event:a?"saw":"miss",name:"换班之后 · "+(e===0?"只看":"留下")+o,bet:"以"+Ac(e)+"查旧表，验收结果一致才照写。调换台账的早晚班后，十二张单子还能全由程序写对吗？",proof:"原班自动写对 "+t.ready+" 张。只换排班，栏目和去向不变。旧表写对 "+i+" 张，写错 "+r+" 张，"+(s?s+" 张交人复核，其中 "+n.missing+" 张查不到旧例。":"没有转交人工。"),doubt:e===7?"去掉班次后，再看看找不到旧例的六张单子。":e===3?"若台账的验收规则改了，谁会停用旧表？":"哪一栏说明了用途，哪一栏只记录那天谁在值班？",outcome:a?"十二张都写对了。":r===6?"写错了六张。":r===3?"三张错，三张待审。":s===12?"全都要问人。":"六张要问人。",summary:"写对 "+i+" 张　·　写错 "+r+" 张　·　待审 "+s+" 张"}}var _s=["重复业务","多为新业务","中途改版"],za=["全转数字","全存文本","按字段分流"],Vx={O:"订单号",Q:"商品数量",B:"批次码",C:"渠道码",D:"站点码"},Fd=["OOQCBQODCQOBCQBDOCQOBCOQ","OQXXXXXXXQXXXXXQXXXOXXQX","OOQCBQODCQOBCQBDOCQOBCOQ"],Gx=["库位","地区","路线","分拨","供应商","仓区","托盘","站台","包装","货架","货箱","承运","车队","班次","服务点","分组","门店","码头"],ln={learn:!1,guard:!1,policy:0,build:8};function Tc(e){let t=0;return[...Fd[e]].map((n,i)=>{let r=i+1,s=n==="X",a=s?"k"+r:n,o=e===2&&r>=13&&"CB".includes(n),c=n==="Q"||o,l="OQ".includes(n),f=s?Gx[t++]+"码":Vx[n],u=i===0?"00127":i===1&&n==="O"?"00038":n==="Q"?"007":String((i*73+217)%639+1).padStart(5,"0");return{id:r,field:a,title:f,raw:u,expected:c?Number(u):u,version:o?2:1,known:l,notice:e===2&&r===13}})}function ys(e,t,n=Tc(e)){let i=new Map,r=new Map,s=new Map,a=new Set,o=0,c=0,l=0,f=0,u=0,d=0;return n.map(h=>{let{field:p,id:m,expected:x,raw:g,known:T,version:b,notice:w}=h;if(w)for(let V of["B","C"])i.has(V)&&(r.set(V,i.get(V)),i.delete(V),d++);let y=i.get(p),A=r.has(p),v=!!y&&y.version===b,k=!v&&(A||!T&&t.guard),I=t.policy===1||t.policy===2&&p==="O",S=v?y.useText?g:Number(g):k?null:I?g:Number(g),C=!k&&S!==x,P=p+":"+b,R=!t.defer||T||a.has(P);a.add(P);let L=t.learn&&R&&(C||k),D=y?.id||r.get(p)?.id||0,U=1+(C?9:0)+(k?3:0)+(L?t.build:0)+(v?1:0);C&&c++,k&&l++,v&&f++,L&&(u++,i.set(p,{id:m,version:b,useText:typeof x=="string"}),r.delete(p)),o+=U;let N={...h,first:S,miss:C,valid:v,useHuman:k,learn:L,kind:C?"miss":A?"renew":k?"review":v?"reuse":"pass",blocked:A,origin:D,from:s.get(p)||0,time:U,minutes:o,escaped:c,manual:l,reused:f,learned:u,retired:d,held:i.size,assets:[...i.keys()]};return(v||L)&&s.set(p,m),N})}var Nd=Fd.map((e,t)=>ys(t,ln)),vr=(e,t)=>({a:Nd[e],b:ys(e,t)}),Li={miss:"客户退回",pass:"直接通过",reuse:"用例复用",review:"先交人审",renew:"版本复核"},_r=(e,t)=>{let n=e.minutes-t.minutes,i=e.escaped-t.escaped;return(i===0?"退回数相同":(i>0?"少":"多")+"退回 "+Math.abs(i)+" 单")+"，"+(n===0?"总用时相同":(n>0?"节省 ":"多用 ")+Math.abs(n)+" 分钟")},Ha=e=>"基础 1"+(e.valid?" ＋ 回测 1":"")+(e.miss?" ＋ 退回补救 9":"")+(e.useHuman?" ＋ 人审 3":"")+(e.learn?" ＋ 建用例 "+(e.time-1-(e.miss?9:3)):"");function Od(e,t,n=24){let i=Nd[e][n-1],r=ys(e,{...t,build:0})[n-1];return r.learned?(i.minutes-r.minutes)/r.learned:null}var Ec=[["只补救","所有字段转数字。被退回才改，不建用例。"],["先人审","陌生字段先交人核对，不把结果写成用例。"],["只写用例","不设人审。收到退回才记成用例，下次先测。"],["人审并写","陌生字段先人审。退回和人工确认都写成用例。"],["再来才写","已知字段有错即记。陌生字段先人审，第二次遇到再记。"]],Wx=(e=1)=>{if(!Number.isInteger(e)||e<1||e>18)throw Error("续页试验的重复次数应为 1 至 18。");let t=0;return Tc(1).map(n=>!n.known&&++t<=e?{...n,field:"k3",title:"库位码"}:n)};function Di(e=1,t=ln.build){let n=Wx(e);return Ec.map(([i,r],s)=>{let a=ys(1,{...ln,build:t,guard:s===1||s>=3,learn:s>=2,defer:s===4},n),{minutes:o,escaped:c,manual:l,learned:f,reused:u}=a.at(-1);return{label:i,rule:r,steps:a,minutes:o,escaped:c,manual:l,learned:f,reused:u}})}var Va=(e=3,t=1)=>{for(let n=1;n<=18;n++){let i=Di(n);if(i[e].minutes<i[t].minutes)return n}return null};function Ga(e,t,n="分钟"){let i=Math.round((t-e)*100)/100;return i?(i<0?"少":"多")+" "+Math.abs(i)+" "+n:"一样多"}var bs=["更快","一样久","更慢"];function Bd(e){let{k:t,policy:n}=e,i=Di(t),r=i[1],s=i[n],a=s.minutes-r.minutes;return{name:n===3?"每次核对，都值得留成用例吗？":"再遇一次才写，能省下时间吗？",bet:`两组都先人审。只给后一组加用例，${n===3?"首次核对就写":"陌生字段第二次出现才写"}。`,proof:`18 单涉及陌生字段，库位码出现 ${t} 次。共建 ${s.learned} 条用例，复用 ${s.reused} 次。`,doubt:"下一批还会遇见几次？少退一单，值得多花多少分钟？",first:!1,count:24,aim:"time",oldTime:r.minutes,newTime:s.minutes,oldFails:r.escaped,newFails:s.escaped,learned:s.learned,reused:s.reused,firstChoice:bs[e.guess],policy:n,k:t,time:a}}var be="YQ-leaf-1",Wa=(e,t)=>t.includes(e),$i=(e,t,n)=>Number.isInteger(e)&&e>=t&&e<=n,Pn=e=>typeof e=="string"&&/^[0-9a-f]{24}$/.test(e);function Yt(e=new Date){return[e.getFullYear(),e.getMonth()+1,e.getDate()].map(t=>String(t).padStart(2,"0")).join("-")}function cn(){return Array.from(crypto.getRandomValues(new Uint8Array(12)),e=>e.toString(16).padStart(2,"0")).join("")}var zd=e=>typeof e=="string"&&/^\d{4}-\d\d-\d\d$/.test(e)&&!isNaN(Date.parse(e))&&new Date(e).toISOString().slice(0,10)===e,Hd=e=>typeof e=="number"&&e>=0&&e<=999999&&Math.round(e*10)/10===e,qx=/[\u0000-\u001f\u007f-\u009f\u202a-\u202e\u2066-\u2069\ud800-\udfff]/u,qa=(e,t,n=!0)=>typeof e=="string"&&e.trim()===e&&(!n||e.length>0)&&e.length<=t&&!qx.test(e);function Me(e){return String(e||"").replace(/\s+/gu," ").trim()}var yr="v id parent when from to kind".split(" "),Vd="name bet first since proof doubt".split(" "),qd={rack:[...yr,"tests"],call:[...yr,"mask"],shift:[...yr,"mask"],lab:[...yr,"guess","k","policy"],pair:[...yr,...Vd,"aim","count","oldTime","newTime","oldFails","newFails"],story:[...yr,...Vd,"event"]},le={name:32,bet:76,proof:106,doubt:60};function kn(e){if(!e||typeof e!="object"||Array.isArray(e)||e.v!==be||!Wa(e.kind,["lab","pair","story","shift","call","rack"]))return"这页的格式或版本无法识别。";let t=qd[e.kind];if(Object.keys(e).length!==t.length||t.some(n=>!Object.hasOwn(e,n)))return"文件里的字段不完整或混入了别的内容。";if(!Pn(e.id)||e.parent!==""&&!Pn(e.parent)||e.id===e.parent||!zd(e.when))return"页号、日期或回信关系无效。";if(!$i(e.from,1,123)||!$i(e.to,1,123)||e.from===e.to)return"请关联两张不同的讲义原页。";if(e.kind==="rack")return e.from===50&&e.to===75&&gs(e.tests)&&!e.parent?"":"房号、次序或试验轮数不符合本版题设。";if(e.kind==="call")return e.from===50&&e.to===64&&Na(e.mask)&&!e.parent?"":"来电的题设或值班条件有误。";if(e.kind==="shift")return e.from===40&&e.to===62&&Sc(e.mask)&&!e.parent?"":"换班的题设或交接栏有误。";if(e.kind==="lab")return e.from!==22||e.to!==98||!$i(e.guess,0,2)||!$i(e.k,1,18)||!Wa(e.policy,[3,4])||e.parent?"试算条件超出了本版演算范围。":"";if(!qa(e.name,le.name)||!qa(e.bet,le.bet))return"写下题目和一个能核验的判断，去掉多余空格或控制字符。";if(!qa(e.proof,le.proof)||!qa(e.doubt,le.doubt,!1))return"请写下自己能核对的事实，并检查字数和特殊字符。";if(typeof e.first!="boolean"||!zd(e.since)||e.since>e.when)return"落笔时间或记录顺序无效。";if(e.kind==="pair"){if(!Wa(e.aim,["time","fails"]))return"请选定首要目标。";if(!$i(e.count,1,99999))return"两次请用同一批任务，单量填 1 到 99999 的整数。";if(!Hd(e.oldTime)||!Hd(e.newTime))return"总工时填 0 到 999999 的分钟数，至多一位小数。";if(!$i(e.oldFails,0,e.count)||!$i(e.newFails,0,e.count))return"退回单数填整数，不能多于这批任务的总数。"}else if(!Wa(e.event,["saw","miss","unknown"]))return"请标明预期中的事是否发生。";return""}var Le=e=>{let t=kn(e);if(t)throw new Error(t);return JSON.stringify(Object.fromEntries(qd[e.kind].map(n=>[n,e[n]])))},Xx={yes:"符合预期",no:"出现反例",trade:"有代价",wait:"尚难判断"},In={time:"总工时下降，退回不增加",fails:"退回减少，总工时不增加"},ei={saw:"如预期发生",miss:"和预期相反",unknown:"现有证据还不够"},Ln=e=>["lab","shift","call","rack"].includes(e.kind)||["call","shift","rack"].includes(e.demo),fn=({record:e,received:t})=>Ln(e)?t?"收到的演算":"教学演算":t?"来信 · 未核实":e.first?"事前写下":"事后回看",Qx=(e,t)=>Math.round((t-e)*10)/10,Gd=(e,t)=>e===0?"持平":(e>0?"多 ":"少 ")+Math.abs(e)+" "+t,ti=e=>Cn(e.from,e.to);function xt(e){let t=e.kind==="lab"?{...e,...Bd(e)}:e.kind==="shift"?{...e,...Ud(e.mask)}:e.kind==="call"?{...e,...Ad(e.mask)}:e.kind==="rack"?{...e,...kd(e.tests)}:e,n,i;if(t.kind==="story")n={saw:"yes",miss:"no",unknown:"wait"}[t.event],i=t.summary||ei[t.event];else{let r=Qx(t.oldTime,t.newTime),s=t.newFails-t.oldFails,[a,o]=t.aim==="time"?[r,s]:[s,r];n=r*s<0?"trade":a<0&&o<=0?"yes":a>0||o>0?"no":"wait",i="工时"+Gd(r,"分钟")+"，退回"+Gd(s,"单")}return{...t,tone:n,reason:i,judgment:Xx[n],opposed:n==="no"||n==="trade"}}function br(e){return e.filter(t=>t.on&&t.record&&!kn(t.record))}function Ms(e,t){return br(e).filter(n=>ti(n.record)===ti(t))}function Cc(e){let t=new Map;for(let{record:{from:n,to:i}}of br(e))for(let[r,s]of[[n,i],[i,n]])t.has(r)||t.set(r,new Set),t.get(r).add(s);return t}function Wd(e,t,n,i=0){return dr(t,n,i,Cc(e))}function Xd(e,t){let n=dr(t.from,t.to),i=Wd(e.filter(s=>s.record.id!==t.id),t.from,t.to),r=Wd([{on:!0,record:t},...e],t.from,t.to);return{original:n,without:i,withLeaf:r}}var Yx=[["结果里有谁的贡献",64,42,"把一个重复来电转给能改产品的人，会发生什么？"],["经验能否复用",22,98,"把上次的错误编成用例，下次会更省时吗？"],["人的判断值多少",74,43,"一位专家多审一轮，能减少返工吗？"],["旧规则还有效吗",62,105,"上月教给同事的判断，在这次改版后还成立吗？"],["运行与估值",98,115,"内部流程提速以后，客户出现了新的付费行为吗？"]],Mr=Yx.map(([e,t,n,i])=>({label:e,from:t,to:n,question:i})),Zx={12:"列出没变的能力、真正改变的条件和可核对的结果。试着只撤掉一个条件。",20:"沿着感知、行动、记忆、学习、演化回看，在哪一处停了下来？",22:"找一项此前确实出现过的错误。下一次它还会到达客户吗？",40:"找出谁定义任务，谁能放行，谁能拒收。三种责任都落到了人身上吗？",42:"分别记通过、改判和复用。谁改了哪一步，不能只从最后的通过率倒推。",43:"把交付、工时和留下的资产分开记。少一次退回，最多愿意多付多少工夫？",50:"把模糊的好转写成一个能被验收人拒绝的结果，再用相同口径重做。",52:"把不知道的部分写出来。这次缺的是需求、实现条件，还是验证证据？",55:"边界、代价、记录、停止条件，哪一项在现场还找不到责任人？",62:"请另一位同事只凭记录独立做一遍。在哪一步又需要你出现？",64:"让这条消息抵达有权修改流程的人。谁能决定下次的做法？",71:"藏起建议，先让人独立判断一次。看到建议后，他在哪一步改了主意？",74:"把机器给的多个方向摆出来，请验收人指出拒绝其他方向的具体理由。",75:"你会在哪种情况下拒绝放行？先写下自己的理由，再看其他人的判断。",81:"换一个模型或运行环境，核对资料、记忆、权限和停止权能否带走。",90:"一次交付产生了哪些可继续用的东西？哪些工时只服务了这一次？",98:"下一批人能调用这次留下的东西吗？指定一个复用位置，去看调用记录。",104:"把输入质量、组织摩擦和规则过期逐个分开，下一次只动一项。",105:"假设下周换人、换模型或换版本。谁会发现旧做法失效，谁负责退役？",113:"在下一个事件发生前，写下什么算负面证据。没发生的付款不要算作验证。",114:"沿着时间表找一次付费或复购，核对谁做出了能被旁人观察的承诺。",119:"回到被验证的对象。内部提速、客户愿意使用、愿意再付一次钱，分别有什么证据？",120:"运行记录和外部验证能相互影响。两者之间，能找到一项可追溯的事件吗？",121:"把下一轮缩到一次小范围并行试跑，找一个不用先说服你也能叫停它的人。"};function ni(e,t=[]){let n=xt(e),r=Ms(t,e).filter(c=>c.record.id!==e.id).find(c=>{let l=xt(c.record);return l.tone!=="wait"&&n.tone!=="wait"&&l.tone!==n.tone}),s=Math.max(K[e.from-1].c,K[e.to-1].c),o=[...r?[52,104,50]:e.kind==="call"?n.tone==="yes"?[98,120]:[42,52]:n.tone==="wait"?[50,42,52]:n.tone==="trade"?[43,42,40]:n.tone==="no"?[[12,50],[12,64],[20,62],[40,42],[55,50],[71,81],[104,90],[119,113],[121,50]][s]:[[50,12],[64,20],[62,98],[74,71],[55,40],[81,105],[105,62],[113,120],[121,104]][s],105,50,42,20].find(c=>c!==e.from&&c!==e.to);return{id:o,text:Zx[o],contrary:r?.record.id||"",why:r?"同一对原页下有不同判读。先核对任务和条件能否相比。":n.judgment}}var wr=()=>br(M.leaves||[]),jx=(e,t)=>e.from===t||e.to===t,Qd=e=>wr().filter(t=>jx(t.record,e));function ws(e,t){return wr().filter(n=>ti(n.record)===Cn(e,t))}var Rc=(e,t=45)=>{let n=Array.from(e);return n.length<=t?e:n.slice(0,t-1).join("")+"…"};function Yd(e){let t=e[0],n=xt(t.record);return`<button class="leaf-cross-text" data-do="leafRead:${n.id}">${H(fn(t))}　·　${H(Rc(n.name,18))}　${n.judgment} ${E("ArrowUpRight",14)}</button>`}function Pc({from:e,to:t},n,i){let r=wr(),s=r.length,a=ws(e,t),o=i.slice(1).flatMap((u,d)=>ws(i[d],u)),c=o.length?`${o.length} 张续页接在这条路上`:"这条路径沿用书中导读",l=n?c:"只看 269 条导读",f=a.length?`<button data-do="relatedPair:${e}:${t}">两端的续页 · ${a.length} ${E("ArrowUpRight",14)}</button>`:"";return`<div class="joins-bar">
 ${s?`<button id="compare-layer" data-do="inkPath" aria-pressed="${n}"><i></i>续页读法${n?"已开":"已关"}</button><span>${l}</span>${f}`:"<span>连线供对读，不表示因果。你可以在两页之间加一张自己的记录。</span>"}
 <button class="stitch-action" data-do="leafNew:${e}:${t}">${E("PenLine",16)} 在两页间落笔</button></div>`}function Zd(e){return e.map(t=>{let n=xt(t.record);return`<button class="margin-entry" data-do="leafRead:${n.id}"><span>${fn(t)}　·　P.${n.from} ↔ P.${n.to}</span>
  <b>${H(n.name)} ${E("ArrowUpRight",16)}</b><small>${n.judgment}　·　${H(Rc(n.reason,40))}</small></button>`}).join("")}$("relatedPair",(e,t)=>{let n=ws(+e,+t);ot("leaf-help",ht("这两页间的来信","P. "+e+"　/　P. "+t,"bridge")+Zd(n))});function Xa(e){let t=Qd(e);if(!t.length)return"";let n=xt(t[0].record);return`<button class="ink-margin" data-do="margins:${e}">${E("PenLine",15)} <span>此页牵着 ${t.length} 张续页</span> <b>${H(Rc(n.name,19))}</b> ${E("ArrowUpRight",14)}</button>`}function jd(e){return`<button class="reader-ink" data-do="margins:${e}" title="从这页写起" aria-label="写一页，查看此处的续页或从这里写起">${E("PenLine",16)} <span>写一页</span></button>`}$("margins",e=>{let t=Number(e),n=t===98?22:98;ot("leaf-help",ht("这一页的旁证","P. "+O(e)+"　·　"+K[t-1].title,"page:"+t)+`<div class="fold-text"><p>原稿与每位读者的记录分开保管。可以先选另一张原页，把它们一起带进你的观察。</p>${St("从这页写起","leafNew:"+e+":"+n,"PenLine")}</div>${Zd(Qd(t))}`)});function Jd(e){let t=wr(),n=t.filter(s=>{let a=s.record;return[a.from,a.to,ni(a,t).id].some(o=>K[o-1].c===e)}),i="";if(n.length){let s=n[0].record,a=ni(s,t),o=xt(s);i=`<div class="chapter-note"><span>${fn(n[0])}　/　第 124 页</span>
    <button data-do="leafRead:${s.id}">${H(o.name)} ${E("ArrowUpRight",16)}</button>
    <p>${o.judgment}。${a.text}</p><button data-do="page:${a.id}">接着读 P.${O(a.id)}　${H(K[a.id-1].title)}</button></div>`}let r=e===8?"#leaf/workshop":"#leaf/chapter/"+e;return`${i}<div class="leaf-to"><a href="${r}">${E("PenLine",16)} ${e===8?"从这份试点写第 124 页":"把本章的判断写成续页"} ${E("ArrowUpRight",14)}</a>${e===8||e===2||e===6?' <a href="#leaf/trial">核对 24 单的两本账</a>':""}</div>`}function Kd(e){let t=wr();if(!t.length)return"";let n=new Set,i="";for(let{record:r}of t){let s=ti(r);if(n.has(s))continue;n.add(s);let[a,o]=e(r.from,272),[c,l]=e(r.to,272),f=.35,u=340+((a+c)/2-340)*f,d=340+((o+l)/2-340)*f,h=xt(r);i+=`<path d="M${a},${o} Q${u},${d} ${c},${l}" fill="none" stroke="#bd4026" stroke-width="2" opacity=".54" ${h.opposed?'stroke-dasharray="4 4"':""}/><circle cx="${a}" cy="${o}" r="4" fill="#bd4026"/><circle cx="${c}" cy="${l}" r="4" fill="#bd4026"/>`}return`<g data-ink-count="${n.size}" pointer-events="none">${i}</g>`}function th(){let e=wr();return e.length?e.map(t=>{let n=t.record,i=xt(n),r=ni(n,e);return`<div class="trace-group"><h3>${H(i.name)}</h3>
    <p class="small">${fn(t)}　/　${i.when}　/　P.${i.from} → P.${i.to}</p>
    <p>${H(i.bet)}</p>${i.kind==="lab"?" <p>首轮在只补救和人审加用例之间，猜乙会"+i.firstChoice+"。</p>":""}
    <p>${H(i.proof)}</p>
    <p>${i.kind==="story"?"":i.count+" 单同批对照。首要判断为「"+In[i.aim]+"」。工时 "+i.oldTime+" → "+i.newTime+" 分钟，退回 "+i.oldFails+" → "+i.newFails+" 单。"}${i.judgment}。${H(i.doubt)}</p>
    <p class="small">再读 P.${r.id}　${H(r.text)}</p></div>`}).join(""):""}var Sr=[["RELATIONS","关系","一张工单，<br>能改变什么？","从条件看企业","如果只看岗位，会遗漏哪一条有价值的联系？"],["LIFE LOOP","生命","第二次，<br>它还会犯错吗？","从数据到经验","哪一次失败，值得成为下一轮必须通过的测试？"],["JUDGMENT","判断","有些零，<br>不能删。","管理者的三项权力","团队必须保留哪一项最终判断权？"],["VERIFICATION","闭环","能用以后，<br>怎样证明有用？","一组真实的业务约束","什么结果可以证明一次行动真的值得重复？"],["SOVEREIGNTY","主权","谁能看见，<br>谁能决定？","从组织到技术主权","什么可以交给机器，什么必须留在自己手里？"],["RECURSION","递归","昨天的资产，<br>还能生出什么？","拆解递归资本方程","哪一种资产在派生新资产？什么让它加速失效？"],["VALUATION","估值","一次验证，<br>值多少钱？","从脉冲到指数积分","下一项值得验证的假设是什么？什么证据会推翻它？"],["FIELDWORK","行动","下一次，<br>从哪里开始？","设计你的验证路径","九十天后，凭什么继续、缩小范围或停止？"]];function ut(e,t,n,i,r="",s=""){return`<section class="essay ${r}" ${s?'id="'+s+'"':""}>
 <div class="essay-head"><div class="cap">${e}</div><h2>${t}</h2>${rt(...n)}</div>
 <div class="essay-body">${i}</div></section>`}var eh=(e,t=[])=>`<blockquote class="wide-quote"><span class="qin">“</span><p>${e}</p>${t.length?rt(...t):""}</blockquote>`,we=(e,t=!0)=>`<div class="items ${t?"numbered":""}">${e.map(([n,i,r],s)=>`<div>${t?"<em>"+O(s+1)+"</em>":""}<h3>${n}</h3><p>${i}${r?" "+rt(...Array.isArray(r)?r:[r]):""}</p></div>`).join("")}</div>`;function Zt(e,t=0){return'<div class="folds">'+e.map(([n,i,r],s)=>`<details ${t===s?"open":""}><summary><em>${O(s+1)}</em><b>${n}</b>${E("Plus",20)}</summary><div>${i.startsWith("<")?i:"<p>"+i+"</p>"}${r?rt(...Array.isArray(r)?r:[r]):""}</div></details>`).join("")+"</div>"}var ce=(e,t="",n="")=>`<div class="figure-label"><span>${n?E(n,16):""}${e}</span><small>${t}</small></div>`,zt=(e,t,n="")=>`<div class="result ${n}" role="status"><b>${e}</b><p>${t}</p></div>`,jt=(e,t)=>`<p class="caption"><b>${e}</b> ${t}</p>`,Ss=e=>e===8?"#home":"#"+(e+1),Ya=e=>e===1?"#home":"#"+(e-1),Qa=e=>e===8?"回到封面":_t[e][0],kc=e=>e===1?"封面":_t[e-2][0];function fe(e){let[t,n,i]=Sr[e-1];return`<div class="chapter-label"><span class="num">${O(e)}</span><i></i><b>${n}</b><span class="roman">${t}</span></div><h1 tabindex="-1">${i}</h1>`}function ue(e,t,n){let[,i,,r,s]=Sr[e-1];return`<div class="book ch${e}">
 <div class="book-header">${or()}<div class="chap-nav" role="navigation" aria-label="前后章节"><a href="${Ya(e)}" title="上一章 · ${kc(e)}" aria-label="上一章 · ${kc(e)}">${E("ChevronLeft",18)}</a><button data-do="menu"><span>${O(e)} / 08</span> ${i}</button><a href="${Ss(e)}" title="下一章 · ${Qa(e)}" aria-label="下一章 · ${Qa(e)}">${E("ChevronRight",18)}</a></div>
 <div class="progress" aria-hidden="true"><i></i></div></div>
 <main id="main">
 <section class="opener"><div id="play" class="play">${t}</div>
 <div class="lip"><button data-do="scroll:essay">${E("ArrowDown",19)}<span>继续阅读</span> ${r}</button>
 <a href="${Ss(e)}">${e===8?"":"下一章 · "}${Qa(e)} ${E("ArrowRight",19)}</a></div></section>
 <div class="reading" id="essay">${n}</div>
 <section class="reflect">
 <div class="essay-head"><div class="cap">NOTE · ${O(e)}</div><h2>留下一次判断</h2><p>${s}</p></div>
 <div class="reflection">
 <div class="thought"><span>本章记录</span><span data-reflect="${e}">${H(M.decisions[e]||"你可以在上面的实验里做一次选择。")}</span></div>
 <textarea placeholder="写下自己的答案…" data-note="${e}" rows="3" aria-label="第 ${e} 章手记" maxlength="2400">${H(M.notes[e])}</textarea>
 <div class="flexwrap"><span class="savehint"></span>${it("查看手记","notes","NotebookPen")}</div>${Jd(e)}</div></section>
 <div class="chapter-end"><a href="${Ya(e)}">${E("ArrowLeft",20)} ${kc(e)}</a>
 ${e===8?St("导出我的手记","export","Download"):Ia("下一章 · "+Qa(e),Ss(e))}</div>
 </main>${lr(e)}
 </div>`}function ne(e,t,n,i=""){return`<svg class="diagram ${i}" role="img" aria-label="${H(t)}" viewBox="0 0 ${e}" xmlns="http://www.w3.org/2000/svg">${n}</svg>`}var De=(e,t,n,i)=>[e+Math.cos(i)*n,t+Math.sin(i)*n];function Ic(e,t,n,i,r,s=22,a="var(--ink)",o=1){let c="";for(let l=0;l<s;l++){let f=l/s,u=f-.5,d=Array.from({length:155},(h,p)=>{let m=i+(r-i)*p/154,x=2*Math.PI*2*f,g=o*(u*(.12+.067*Math.sin(3*m+.2))+.036*Math.sin(2*m+x+.4)+.025*Math.sin(4*m+x*.43+.22));return De(e,t,n*(1+g),m).map(T=>T.toFixed(1))});c+='<path d="M'+d.join("L")+'" stroke-width="'+(.34+l%4*.2)+'" opacity="'+(.2+l%3*.12)+'"/>'}return'<g fill="none" stroke="'+a+'">'+c+"</g>"}var Ar=(e,t,n,i="var(--ink)",r=10)=>Ic(e,t,n,-Math.PI,Math.PI,r,i,1.4);function Dn(e,t,n="var(--red)",i=3,r=2){return`<g class="beam"><path id="${t}" fill="none" d="${e}" stroke="${n}" stroke-width="1.7" opacity=".85"/>${Array.from({length:r},(s,a)=>`<circle r="3.7" fill="${n}" stroke="var(--paper)" stroke-width="1.4"><animateMotion begin="-${a*i/r}s" dur="${i}s" repeatCount="indefinite" path="${e}"/></circle>`).join("")}</g>`}var yt=(e,t,n,i,r="")=>`<circle cx="${e}" cy="${t}" r="${n}" fill="${i}" ${r}/>`;function Bt(e,t,n,i="",r="middle",s=0){return`<text x="${e}" y="${t}" class="${i}" ${s?'transform="rotate('+s+" "+e+" "+t+')"':""} text-anchor="${r}">${n}</text>`}var Jt=(e,t,n,i,r="var(--line)",s=1,a="")=>`<line x1="${e}" y1="${t}" x2="${n}" y2="${i}" stroke="${r}" stroke-width="${s}" ${a?'stroke-dasharray="'+a+'"':""}/>`;function $n(e,t,n,i,r,s="",a=""){return`<button class="artbtn ${s}" style="left:${e}%;top:${t}%" data-do="${i}" aria-pressed="${r}">${n}${a}</button>`}var Ee=[["边界","窄任务边界","写得出何时触发、处理什么，以及哪些情形不在范围内。"],["交付","端到端闭环","从输入到可验收的交付物可以完整跑通，结果有对照。"],["分工","人机分工","机器能做什么、什么必须转人、谁来验收，都有明确约定。"],["核算","独立核算","一单的工具、模型、人工、返工和失败损失可以分开核算。"],["资产","递归资产","每次都记录可用的规则、样本或失败证据，标明版本和来源。"],["学习","学习闭环","上次的反馈能进入下一次执行，并能检验新行为是否更好。"],["隔离","隔离边界","身份、数据、工具、预算、时限与日志都有限制或安排。"],["停止","停止条件","遇到异常能停止、留证、降级或交给具体的人接手。"]],Ui=[["name","试点名称","一项能重做的小任务"],["owner","验收人","岗位或代号"],["input","哪一个信号触发这件事？","写清对象、触发时点和排除条件。"],["action","人和机器各做哪一步？","限定使用的数据、工具、时间与单案预算。何时需要人介入？"],["output","交给谁，凭什么验收？","把交付物和成功条件写在一起。"],["evidence","怎样与原流程公平比较？","同口径样本、观察周期、质量与单案全成本。"],["reuse","这次学到什么，下次怎样用？","列出要留存的经验、具体复用位置与复查方法。"],["stop","什么情况必须停下？","怎样隔离、留证，谁能叫停，如何退回原流程？"]],$e=["工单回测","三单核查","行业研究","自拟试点"],nh=[["订单号导出回测","结算负责人","导出组件更新时，重放脱敏的历史错例。只查订单号的前导零，不处理金额。","在只读样本库里逐字比对，限时 60 秒、每批 5 元。未登记字段转给结算负责人。","提交差异清单和原始对照。已知编号逐字一致，未知字段全部转人，由结算负责人签收。","新旧流程各跑同批 100 个样本。比较错配数、返工分钟与每单费用，计入模型、工具、复核、返工和误判损失。","给 00127 加上预期输出、反例和版本号。每次更新都重跑，再用未见过的编号检验规则。","只在副本上试跑。发生错配、超限或尝试写回立即停止，留存日志，由结算负责人切回人工核验。"],["三单金额异常核查","财务复核岗","同一项目的合同、发票、验收单齐备。只比对项目码和金额，缺件交回经办人。","只读脱敏副本，使用比对和留痕工具，60 秒、2 元封顶。金额超过 10 万元或规则冲突一律转人。","提交异常清单、取值出处和处理建议。财务复核岗逐项核验，不触发付款。","同批历史样本盲测，对照人工裁定，比较漏报、误报和每单耗时。合计模型、工具、复核、返工与漏判损失。","把人工改判编成异常规则、供应商词典和评测集。下轮先在保留样本上复核，再更新版本。","任何一次漏掉重大异常或申请写入主系统即停。保留证据链，撤回试验版本，由财务岗接管。"],["行业周报的证据核对","研究负责人","周报出稿后，在已获准的公开资料快照中核对每个行业规模数字，不给出交易意见。","只读快照并提取原句，限时 10 分钟、每份 15 元。来源矛盾或口径不同由研究员裁定。","交付逐条证据卡，附日期、口径和原文位置。研究负责人能按卡片独立复核。","对同一组过往周报进行盲测。按口径错误数、遗漏数和单份全成本对照，计入检索、模型、人工、返工与误判。","沉淀口径词典、反例和溯源清单。在下一周的新材料上回测，淘汰过期条目。","隔离草稿与发布系统。发现虚构来源、访问越界或超限，马上留痕停用，研究负责人改为人工核对。"],Array(Ui.length).fill("")],As=[["0–30 天","留住基线","圈定一个独立单元，列出预期留下的资产。用一批固定样本把原流程再跑一次，记下资源 C、能力 H、资产 M 的口径、版本和起点。","基线与日期","谁在何时，按什么口径量了哪一批样本？"],["30–60 天","隔离试跑","在副本上和现有流程并行，不影响主干审批。记录所有失败、人工大修、生成与废弃的候选资产。","失败与改判记录","哪次改判改变了规则？新规则能在另一个样本上成立吗？"],["60–90 天","校准与去留","用运行日志检查派生、摩擦与耗散。数据足够时再尝试估计 γ、β、μ。样本不足或输入缺少变化时，诚实地写下还无法识别的部分。","决定与下一条反证","继续、缩小范围，还是停止？哪一条反证会改变这个决定？"]],Fi=[["total","试跑单数"],["rewrite","大修单数"],["keep","资产入库数"],["discard","资产废弃数"]];function Za(e){let t=Fi.map(([c])=>String(e[c]??"").trim());if(t.some(c=>c&&!/^\d{1,8}$/.test(c)))return["检查输入","请填写不超过八位的非负整数。"];if(t.some(c=>c===""))return["等待记录","填完四个数就能比较大修率与资产留存。没有发生的项填 0，尚未统计的留空。"];let[n,i,r,s]=t.map(Number);if(n===0||i>n)return["检查输入","试跑至少一单，大修单数不能超过试跑单数。"];let a=(c,l)=>(c/l*100).toLocaleString("zh-CN",{maximumFractionDigits:2})+"%",o="大修率 "+a(i,n)+(i/n<.25?"，低于课件参考线。":"，还未低于课件参考线。")+(r+s?"候选资产中，入库 "+a(r,r+s)+"，废弃 "+a(s,r+s)+"。":"没有候选资产，留存比例无定义。");return[i/n<.25?"核对复用":"先查改判",o+(n<20?" 样本很少，先查看每一单的原因。":"")]}var un=[["客户指出一个编号错误。按缘起的视角，最值得继续追问什么？",["谁的岗位级别最高？","这条反馈到达了哪次发布前的验证？","客服一天回复了多少条？"],1,"位置的意义取决于它连到了哪里。反馈进入下一轮验证，才有可能改变后续结果。",[12,64]],["错误记录已经归档。要证明企业确实从中学习了，还需要什么？",["下一版用它拦下同类错误，并留有复测结果。","把归档文件扩充到十万条。","换一个更大的模型。"],0,"记忆只是生命环的一站。需要看到经验改变行动，再由结果检验变化。",[20,22,62]],["输出价值 500 元，Token 费用 50 元，其他可归属成本合计 470 元。能得出什么？",["单案净赚 450 元。","Token ROI 是 10，足以证明盈利。","Token ROI 是 10，单案差额为 −20 元。"],2,"产出除以 Token 费用得到 10。再把复核、返工等算上，500 − 50 − 470 = −20。",[43,46]],["团队手工跑通了有对照、有净收益的流程，尚无独立产品。最直接的进展是什么？",["已实现完整自治。","获得了支持 MVL 的证据。","应当立刻扩大产品投放。"],1,"验证价值可以从手工开始。是否有产品、是否能自治，都需要额外证据。",[49,51,53]],["常驻模型遇到一项超出授权的例外，最合理的下一步是什么？",["把完整材料发送给外部大模型。","只要置信度够高就自动执行。","停止越界动作，由有权的人判断并记录理由。"],2,"更强的模型不会自动获得行动权。人保留授权与否决，示范经过审查才能进入下一轮。",[40,71,75,88]],["γ 大于 1，是否足以保证资产马上增长？",["还要比较当前生成项与耗散项。","只要时间够长，资产必然上升。","只看算力预算即可。"],0,"起点的方向由净变化决定。即使 γ 大于 1，低于临界存量也可能继续下降。",[91,101,105]],["在课件的事件模型中，接下来三个月没有任何新验证，也没有反证。估值如何变化？",["每月按旧速度继续增长。","EI 取零时，读数停留在上次验证处。","没有进展等于负面证据，必须下跌。"],1,"在这道题的假设下，累计事件贡献保持不变。反证则可以让贡献为负。",[113,118]],["试点的大修率降到 20%，但一旦越界就无法停止。下一步怎么办？",["把 20% 当作耗散系数，直接放大。","先接入审批系统看真实后果。","缩小范围并补足隔离、停止和回退机制。"],2,"停止条件是独立判据。大修率仅对应人工重写的频率，不能直接推出 μ，也不能代替授权。",[55,56,107]]];function Tr(e){let t=un.filter((i,r)=>e[r]!=null).length,n=un.filter((i,r)=>e[r]===i[2]).length;return"已答 "+t+" / 8 题"+(t?"，当前答对 "+n+" 题":"")}var ii=0,dn=Math.max(0,un.findIndex((e,t)=>M.quiz[t]==null)),Ja=-1;function Un(e=M.kit){return M.drafts?.[e]||{}}function Ts(e=M.kit){let t=Un(e);return{...Object.fromEntries(Ui.map(([n],i)=>[n,nh[e][i]])),...t}}var Se=(e=M.kit)=>Un(e).checked||[],Jx=()=>M.decisions[8]=$e[M.kit]+" · 已确认 "+Se().length+" / 8 项。"+(Se().length===8?"下一步在隔离环境中核对证据。":"尚需核对"+Ee.filter((e,t)=>!Se().includes(t)).map(e=>e[0]).join("、")+"。"),Lc=()=>Xt(8,Jx());function ih(e,t){M.drafts??={},M.drafts[M.kit]??={},M.drafts[M.kit][e]=t}var ja=(e,t=242)=>De(307,285,t,e*Math.PI/4-Math.PI/2),Er=(e,t)=>De(0,0,e,t-Math.PI*.5).map(n=>n.toFixed(1)).join(" ");function Kx(e,t){let n=e/31,i=t?1.06:1,r=Er(46,-.52+.78*n),s=Er((216-42*n+7*Math.sin(2*Math.PI*n))*i,.21-.47*n),a=Er(142+n*82,-1.09+.89*n),o=Er((264-101*n)*i,.26-.69*n),c=Er((259-30*n)*i,.7-.37*n),l=Er(108+121*n,-.44+1.44*n);return`<path d="M${r} C${a} ${o} ${s} C${c} ${l} ${r}Z" stroke-width="${e%9===0?1.68:e%4===2?1.06:.69}" opacity="${(.31+.14*Math.cos(7.5*n)+(t?.09:0)).toFixed(2)}"/>`}var tv=[!1,!0].map(e=>Array.from({length:32},(t,n)=>Kx(n,e)).join(""));function ev(e){let t="",n="",i="";for(let s=0;s<144;s++){let a=s*Math.PI/72,o=s%3===0;n+=Jt(...De(307,285,223,a),...De(307,285,o?231:226,a),"#5d817b",o?1.2:.7)}for(let s=0;s<8;s++){let a=e.includes(s),o=a?"#c74a28":"#204b4d",c=ja(s),l=ja(s,209);t+=`<g transform="translate(307 285) rotate(${s*45})" fill="none" stroke="${o}"><g data-petal="${s}" class="petal ${a?"inked":""}">${tv[+a]}
  <path d="M-36 -48 Q-92 -152 0 -220 Q95 -156 32 -42Z" fill="transparent" stroke="none"/></g></g>`,i+=Jt(...l,...c,o,1)+yt(...c,a?9:4.2,o)+yt(...ja(s,80),6,o,'stroke="#f8f6ef" stroke-width="2"')}return`<g fill="none" stroke="#40615e" opacity=".74"><circle cx="307" cy="285" r="241" stroke-dasharray="1 5"/><circle cx="307" cy="285" r="187" opacity=".26"/><circle cx="307" cy="285" r="147" stroke-dasharray="1 3"/></g>
 <g opacity=".62">${n}</g>${t}<circle cx="307" cy="285" r="80" stroke="#4b6e68" fill="none" stroke-width=".8"/>${i}
 ${yt(307,285,69,"#f8f6ef",'stroke="#eeeae0" stroke-width="2"')}
 <circle cx="307" cy="285" r="64" stroke="#b74a32" fill="none" stroke-width="1"/>
 <text x="307" y="293" class="flower-count" text-anchor="middle">${e.length} <tspan>/ 8</tspan></text><text x="307" y="319" text-anchor="middle" class="flower-name">已确认</text>`}function Es(e=Se(),t=!1){let n="八项判别，已确认 "+e.length+" 项"+(e.length?"，包括"+e.map(r=>Ee[r][0]).join("、"):""),i=ne("614 570",n,ev(e),"blossom");return t?i:`<div class="artbox flower">${i}${Ee.map(([r,s,a],o)=>{let[c,l]=ja(o);return $n(c/6.14,l/5.7,r,"petal:"+o,e.includes(o),"flower-button").replace("<button ",`<button title="${s} · ${a}" aria-label="${s}，${a}" `)}).join("")}</div>`}function nv(){let e=Ja>=0?Ja:Math.max(0,Ee.findIndex((t,n)=>!Se().includes(n)));return`<div class="flower-tip" aria-live="polite"><b>${Ee[e][1]}</b><span>${Ee[e][2]}</span></div>`}var Dc=()=>Es()+nv(),$c=()=>Qt($e,M.kit,"kit","选择试点");function iv(){return`<div class="intro">${fe(8)}
 <p>选一件下周还会发生的事。点亮你已经能做到的条件，再给最不确定的一项设计一次试验。</p>
 <div class="kit-picker">${$c()}</div>
 <div class="flexwrap field-links">${St("编写试点","scroll:draft","PenLine")}${it("逐项检查","scroll:checklist","ArrowDown")}</div>
 <small>三份可改写的示例，一份空白页。每份单独保存。</small></div>
 <figure class="field-figure">${ce("最小自主智能体单元","八项判别　/　点选花瓣确认")}<div id="flower">${Dc()}</div></figure>`}function rv(e){M.kit=+e,Ja=-1,Lc(),q(".kit-picker").forEach(t=>Y(t,$c())),Y("#flower",Dc()),Y("#trial",rh()),Y("#eightparts",Uc()),Y("#ninety",Nc()),Q(3+Number(e))}$("kit",rv);function rh(){let e=Ts();return`<div class="trial">
 ${Ui.map(([t,n,i],r)=>`<label class="field"><span>${n}</span>${r<2?`<input data-draft="${t}" maxlength="90" type="text" placeholder="${H(i)}" value="${H(e[t])}">`:`<textarea data-draft="${t}" maxlength="700" rows="3" placeholder="${H(i)}">${H(e[t])}</textarea>`}</label>`).join("")}
 </div><div class="flexwrap draft-foot"><span class="savehint">${Pt?"已保存到本机浏览器":"仅本次会话有效，请导出留存"}</span>${it("检查八项条件","scroll:checklist","ArrowDown")}</div>`}function Uc(){let e=Se(),t=Ee.findIndex((n,i)=>!e.includes(i));return`<div class="check-head"><b>${$e[M.kit]}</b><span>已确认　${e.length} / 8</span></div>
 <div class="checklist">${Ee.map(([n,i,r],s)=>`<button data-do="check:${s}" aria-pressed="${e.includes(s)}"><i>${e.includes(s)?E("Check",16):O(s+1)}</i><span><b>${i}</b><small>${r}</small></span></button>`).join("")}</div>
 ${t<0?zt("已逐项确认","带着证据请相应负责人复核。勾选只是一份自查记录，上线和扩大范围都需要再次授权。","good"):zt("先看「"+Ee[t][0]+"」",Ee[t][2]+" 还没有把握时，先缩小试点范围。")}
 <div class="flexwrap">${it("回到图上","scroll:play","ArrowUp")}${it("填写试跑记录","scroll:timeline","ArrowDown")}</div>`}function Fc(e){let t=+e,n=Se();ih("checked",n.includes(t)?n.filter(i=>i!==t):[...n,t].sort((i,r)=>i-r)),Ja=t,Lc(),Y("#flower",Dc()),Y("#eightparts",Uc()),Q(Se().includes(t)?t:0)}$("petal",Fc);$("check",Fc);document.addEventListener("click",e=>{let t=e.target.closest("#flower [data-petal]");t&&Fc(t.dataset.petal)});function sh(){let[e,t]=Za(Un());return zt(e,t,e==="核对复用"?"good":"")}function Nc(){let[,e,t,n,i]=As[ii],r=Un(),s="log"+ii;return`<div class="trial-timeline">
 ${Qt(As.map(a=>a[0]),ii,"period","试点阶段")}
 <div class="check-head"><b>${e}</b><span>${$e[M.kit]}</span></div><p>${t}</p>
 ${ii===1?`<div class="trial-counts">${Fi.map(([a,o])=>`<label class="field"><span>${o}</span><input data-draft="${a}" type="text" inputmode="numeric" maxlength="8" placeholder="—" value="${H(r[a])}"></label>`).join("")}</div>
 <div id="trial-stats">${sh()}</div>
 <p class="micro">大修率按大修单数除以试跑单数计算，课件的参考目标是低于 25%。这里假设候选资产都已判定入库或废弃，两者之和为留存比例的分母。两种比例都不能直接当作资产耗散系数 μ。</p>`:""}
 ${ii===2?`<div class="trial-paths">${Zt([["有持续的派生证据","课件把 γ ≥ 1 且耗散受控列为加码候选。先检验实际净增长、责任边界和最坏损失。放大以后，继续保留随时叫停的能力。"],["能复用，派生仍然有限","0 < γ < 1 时，可以查接口、反馈延迟和人的改判成本。稳定的小回路也可能有经营价值。"],["经验没有改变后续行动","只见产量上涨，旧规则没有被调用，反复依赖人工重写。缩小范围或暂停，先核对回流是否真实发生。"]],-1)}</div>`:""}
 <label class="field"><span>${n}</span><textarea data-draft="${s}" rows="3" maxlength="700" placeholder="${i}">${H(r[s])}</textarea></label>
 <div class="flexwrap draft-foot"><span class="savehint">${Pt?"已保存到本机浏览器":"本次会话有效，请导出留存"}</span>${ii<2?it("下一阶段","period:"+(ii+1),"ArrowRight"):it("导出试点与手记","export","Download")}</div>
 </div>`}$("period",e=>{ii=+e,Y("#ninety",Nc()),Q(+e+2),_("#ninety").getBoundingClientRect().top<70&&kt("ninety",!0)});document.addEventListener("input",e=>{let t=e.target,n=t.dataset.draft;n&&(ih(n,t.value),Lc(),Fi.some(([i])=>i===n)&&Y("#trial-stats",sh()),q(".savehint").forEach(i=>i.textContent=Pt?"已保存到本机浏览器":"本次会话有效，请导出留存"))});function Oc(){let[e,t,n,i,r]=un[dn],s=M.quiz[dn],a=s!=null;return`<div class="question-nav" role="group" aria-label="选择题目">${un.map((o,c)=>`<button data-do="ask:${c}" title="${_t[c][0]}" aria-label="${O(c+1)} 题，${_t[c][0]}" class="${M.quiz[c]==null?"":M.quiz[c]===o[2]?"correct":"incorrect"}" aria-pressed="${dn===c}">${O(c+1)}</button>`).join("")}</div>
 <div class="question-body"><span class="cap">${_t[dn][0]}　/　${O(dn+1)}</span><h3>${e}</h3>
 <div class="choices">${t.map((o,c)=>`<button data-do="answer:${c}" aria-pressed="${c===s}"><span class="radio"></span><span><b>${o}</b></span>${c===s?E(c===n?"Check":"X",17):""}</button>`).join("")}</div>
 ${a?zt(s===n?"答对了":"再想一步",i+" "+rt(...r),n===s?"good":""):""}
 </div><div class="flexwrap draft-foot"><span class="micro" role="status">${Tr(M.quiz)}</span>
 ${dn<7?it("下一题","ask:"+(dn+1),"ArrowRight"):Object.keys(M.quiz).length<8?it("回到未答题","ask:"+un.findIndex((o,c)=>M.quiz[c]==null),"ArrowRight"):it("查看手记","notes","NotebookPen")}</div>`}$("ask",e=>{dn=+e,Y("#quiz",Oc()),_("#quiz").getBoundingClientRect().top<65&&kt("quiz",!0)});$("answer",e=>{M.quiz[dn]=+e,lt(),Y("#quiz",Oc()),Q(+e===un[dn][2]?6:0)});function ah(){return ue(8,iv(),ut("08 / 01　·　试点草案","一页纸，<br>一件反复发生的事",[50,53,55,56],`
 <p>明天，如果有另一张工单进来，哪一条规则会先醒来？试着把过去要靠人记住的那个瞬间，写成能触发、能验收、能停下的动作。</p>
 <div class="kit-picker">${$c()}</div>
 <p class="micro">前三份为本书拟写的示例，限额为演练假设。内容保留在当前浏览器，导出时请注意保护业务信息。</p>
 <div id="trial">${rh()}</div>`,"","draft")+ut("08 / 02　·　成立条件","这件事，<br>能独立运行吗？",[54,55,56],`
 <p>用证据逐项自查。第 55 页提出，缺一项就先缩小范围。这里的每一项都可以单独撤回。</p>
 <div id="eightparts">${Uc()}</div>`,"","checklist")+ut("08 / 03　·　九十天","把检验放到<br>真实时间里",[101,105,107,108],`
 <p>每个阶段都只记录已经观察到的事情。没有实测数据时，先留下要取得的证据和日期。</p>
 <div id="ninety">${Nc()}</div>`,"","timeline")+ut("08 / 04　·　共创工作坊","谁跟着问题，<br>走到现场？",[41,121],`
 <p>课件最后一张工作图给出另一种节奏。前沿部署工程师（FDE）和业务负责人一起进入现场，直到第一轮反馈真的回来了。以下六步可以和前面的九十天试点对读。</p>
 ${Zt([["诊断现状，约定目标","先跟一单业务走完全程。记录最慢、最难判断、最容易丢失反馈的地方，选定要验证的业务结果。"],["定义最小自主单元","把目标写成一个窄任务，确认交付物、核算、资产和停止条件。"],["检验 MVL 与 Harness","手工验证价值，再检查工具、上下文、记忆、权限和评测环境是否支持这条流程。"],["验证内部系统连接","对照数据来源、字段含义和接口责任。列出只读、必须转人、绝不写回的操作。"],["在真实节奏中并行测量","让试验流程在旁路生成建议，原审批流照常运作。留下两者的差异和人工改判依据。"],["纠正目标漂移，再决定扩大范围","若处理变快却增加了客户返工，回到最初目标。只复制已经有证据支持的部分。"]])}
 ${jt("课件安排","第 1 周用 2 天推演讨论、3 天共创设计。第 2 周用 2 天开发与校验原型。第 2 至 6 月由三类 FDE 角色持续支持，每月现场 3 天，其余时间远程协作。")}`)+ut("08 / 05　·　离线自测","八个判断，<br>再走一圈",[122],`
 <p>这组题为本书另编，可以反复选择。每次作答后，沿着页码回到原稿核对理由。</p>
 <div id="quiz">${Oc()}</div>`,"","review")+`<div class="wide-quote ending"><span class="qin">∞</span><p>今天留下的哪一个结果，<br>会成为明天的条件？</p>${rt(12,120,123)}</div>`)}var hn=e=>e.lambda*e.rho*e.c**e.alpha*e.h**e.beta,ri=(e,t=e.m)=>hn(e)*t**e.gamma-e.mu*t;function Bc(e){let t=e.gamma-1,n=hn(e);if(t<=0||n<=0)return 1/0;let i=e.m**-t/n;return i*e.mu>=1-1e-13?1/0:e.mu===0?i/t:-Math.log1p(-e.mu*i)/(t*e.mu)}function $t(e,t){if(t===0)return e.m;let n=hn(e),i=1-e.gamma;if(Math.abs(i)<1e-10)return e.m*Math.exp((n-e.mu)*t);if(t>=Bc(e))return 1/0;let r=e.m**i,s=r+(n-e.mu*r)*(e.mu===0?i*t:-Math.expm1(-i*e.mu*t)/e.mu);return s<=0?1/0:Math.exp(Math.log(s)/i)}function si(e,t){let n=0;return[0,...t].map((i,r)=>{n+=i,Math.abs(n)<1e-10&&(n=0);let s=Math.exp(n);return{i:r,w:i,sum:n,factor:s,value:e*s}})}var Fn=[.1,.15,.35,.4,.3,.45],Ka=Fn.map((e,t)=>t<3?e:0),oh=Ka.map((e,t)=>t===3?-.4:e);function Ue(e){return Number.isFinite(e)?e>9999||e<.01&&e>0?e.toExponential(2).replace("e+","e"):e.toFixed(2):"已发散"}var pn=(e,t=2)=>(e>0?"+":"")+e.toFixed(t),mn={gamma:["γ","递归指数",0,1.4,.01,"已有资产对新资产生成的影响"],mu:["μ","耗散系数",0,.65,.01,"规则过时、经验失效的连续速率，按季度计"],m:["M₀","初始资产",.3,3,.1,"第 0 季的可复用资产指数"],lambda:["λ","生成效率",.05,.55,.01,"把输入转成资产的基础效率"],rho:["ρ","关系密度",.1,1,.01,"与场景、专家和验证渠道的连接"],c:["C","资源投入",.5,2.5,.05,"算力、数据等投入的相对量"],alpha:["α","资源弹性",.1,1,.01,"生成项对资源变化的敏感性"],h:["H","本体能力",1,2,.05,"模型或智能内核的相对能力"],beta:["β","能力弹性",.1,1,.01,"能力能在流程里发挥多少"]},zc={m:1,lambda:.4,rho:1,c:1,alpha:.56,h:1,beta:.72,gamma:1.1,mu:.3},lh={...zc,lambda:.2,rho:.5,mu:.18};var Hc=[.5,1,1.3],Vc=[[.3,1],[.5,.6]],ch=8,to=e=>293.6647679174*e;function eo(e,t=0,n=0){if(!Hc.includes(e)||!Number.isFinite(t)||Math.abs(t)>20||![0,1].includes(n))throw RangeError("请核对实验条件");let[i,r]=Vc[n];return{m:1+t/100,gamma:e,mu:.3,c:1,h:1,alpha:.56,beta:.72,lambda:i,rho:r}}function sv(e,t,n,i=0){let r=eo(e,t,i);if(!Number.isFinite(n)||n<0||n>ch)throw RangeError("只画八个季度");return $t(r,n)}function Gc(e,t=ch,n=0){return Hc.map(i=>{let r=eo(i,e,n),s=sv(i,e,t,n),a=e&&t?(s-1)*100/e:e?1:null;return{gamma:i,start:r.m,slope:ri(r),a:hn(r),end:s,retained:a,hz:to(s)}})}var Cs=["维持原样","各降两成","都调到 0.60"];function fh(e,t,n){if(![0,1,2].includes(t))throw RangeError("关系调整无效");let i=eo(1,n,e);return t===1&&(i.rho=e===0?.8:.48),t===2&&(i.rho=.6),i}function Wc(e,t,n=8){if(!Number.isFinite(n)||n<0||n>8)throw RangeError("只画八个季度");return Vc.map((i,r)=>{let s=fh(r,t,e),a=$t(s,n);return{...s,start:s.m,slope:ri(s),a:hn(s),end:a,hz:to(a)}})}function no(e,t,n){return e?Vc.map((i,r)=>fh(r,n,t)):Hc.map(i=>eo(i,t))}var ai=(e,t)=>$t(e,t),Rs=(e,t,n)=>e?Wc(t,n):Gc(t);var uh=an(5),li=[["留样","留下能重放的检查了吗？","检查编号与输入、预期输出","留下一条可重放的用例","检查记录"],["再用","下一次真用上了吗？","下次运行的日志","运行过程中调用了上次的检查","运行日志"],["改动","因此改了哪一步？","发布决定或操作单","复用的结果改变了一次决定","变更记录"],["续约","客户为什么留下？","客户给出的依据","客户用行动作出选择","业务记录"],["估值","谁改了判断？","新的判断及理由","有人调整了对价值的判断","估值记录"],["到账","钱到了吗？","来自这笔融资的到账凭据","一笔外部资金已到账","到账记录"],["再试","钱用到哪儿了？","支出与实做的记录","用资源完成下一轮验证","使用记录"]],ci=["留样","再用","改动","客户","估值","到账","再试"],oi=(e,t,n,i)=>({day:"2026-"+e,received:"2026-"+t,record:n,tie:i}),Ps=[oi("04-04","04-04",`总机软件商把 508 房的投诉制成检查 C17。重放四间取消、无人补漏、线路通。旧版误响 ${uh.old.wrong} 次，新版 ${uh.fresh.wrong} 次。`,""),oi("04-11","04-18","第 42 版试运行。四位已取消的客人中，又有一间会响。测试机拦下了这次发布。","运行日志列出了 C17 的编号、输入和失败结果。"),oi("04-12","04-12","修复后，发布负责人签字放行。四间取消的全静，八间要叫醒的全响。","放行单附有第 42 版复测结果，注明了上次失败的运行编号。"),oi("05-02","05-08","旅店续约一年。住客在意能否安心睡觉，签约的采购部还看服务响应和价格。","采购评议提到了第 42 版的修复与放行单，也列了价格和响应速度。"),oi("05-19","05-19","一位出资人提高了对软件商的估值。信中还考虑了其他旅店的续约和成本变化。","出资人的备忘录引用了这家旅店的续约编号。"),oi("05-27","06-04","这笔融资已记入软件商账户。项目组拿到回单，才看清真正到账的日子。",""),oi("06-10","06-20","软件商用这笔钱租了两台异地总机，完成跨店撤单测试。客房仍在模拟环境里。","项目支出单追溯到这笔入账，附租用单和跨店测试日志。")],ks=oi("05-21","05-21","两名同事各用一小时，在自有设备上先演练过一次跨店撤单。","");var Is="2026-05-30",Ls=e=>e.slice(5).replace("-","."),qc=e=>+e.slice(5,7)+" 月 "+ +e.slice(8)+" 日",Ni=e=>typeof e=="string"&&/^[1-9]\d{3}-\d\d-\d\d$/.test(e)&&Number.isFinite(Date.parse(e))&&new Date(e).toISOString().slice(0,10)===e,Fe=e=>Math.floor(Date.parse(e)/864e5),io=e=>new Date(e*864e5).toISOString().slice(0,10),Xc=e=>Object.fromEntries(Object.entries({day:10,received:10,record:120,tie:90}).map(([t,n])=>[t,typeof e?.[t]=="string"?e[t].trim().slice(0,n):""])),ro=e=>li.map((t,n)=>Xc(e?.[n])),Rr=e=>!!(e.day||e.received||e.record||e.tie);function Oi(e){return Ni(e.day)?Ni(e.received)?e.received<e.day?"收件日早于发生日。请核对两栏。":e.record.trim()?"":"记下这件事的凭据。":"尚无收件日，先留空缺。":"先补一处有效的发生日。"}var Cr=e=>!Oi(e),dh=(e,t,n)=>{let i=e.filter(Cr).flatMap(a=>[a.day,a.received]);t?i.push(n):i.push(Is,ks.day);let r=Array.from(new Set(i)).sort(),s=Math.max(Fe("1000-01-01"),Fe(r[0])-1);return{start:s,end:Fe(r.at(-1)),stops:Array.from(new Set([io(s),...r]))}},hh={open:"缺原件",backwards:"次序相反",same:"同日待核",loose:"未见引用",traced:"有引用"},av=(e,t)=>!e||!t?"open":t.day<e.day?"backwards":t.day===e.day?"same":t.tie.trim()?"traced":"loose";function Qc(e,t,n){if(!Ni(t))throw Error("卷宗截止日无效");let i=e.map(l=>Cr(l)&&l.received<=t),r=e.map(l=>Cr(l)&&l.day<=t),s=n?r:i,a=e.map((l,f)=>s[f]?l:null),o=a.slice(1).map((l,f)=>av(a[f],l)),c=l=>l.filter(Boolean).length;return{then:c(i),after:c(r),seen:c(s),received:i,rows:a,chain:o,links:c(o.map(l=>l==="traced"))}}function so(e,t,n){return e==="traced"?"后一份凭据明确引用前一件事。引用能帮你追查，仍然可能有别的原因。":e==="open"?"两份凭据还没齐。能单独看见的那一份，照样留在书里。":e==="backwards"?t===5?"用钱早于这笔入账。先查那次验证用了哪笔资源。":"后一步的发生日更早。请核对这两件事是否属于同一轮。":e==="same"?"发生在同一天。只有日期，分不清谁先谁后。请再查时刻。":!n&&t===4?"回单只记了钱从谁那里来。还少一份材料，能交代这笔投资按哪份估值谈成。":"时间排得上，后一份材料里还没有可追查到前一步的出处。"}function ph(e,t){let n=[],i=t;if(!Number.isInteger(i)||i<0||i>6||!e.rows[i])return{order:n,reason:"open",at:null,rows:Array(7).fill(null)};for(n.push(i);i>0&&e.chain[i-1]==="traced";)n.push(--i);let r=e.rows.map((s,a)=>n.includes(a)?s:null);return{order:n,reason:i===0?"end":e.chain[i-1],at:i,rows:r}}var mh=[["全转为数字","所有数字串都按数值导出。"],["全保留为文本","所有字段都保持输入时的样子。"],["按字段分流","编号保留原文，数量按数字，未知字段转人工。"]],gh=[["编号被改写","订单号 00127 和 127 可能是两个不同的标识。去掉前导零后，原来的关系无法恢复。未知字段也被擅自解释了。"],["看起来都对","数量 007 被保留为文字，无法通过这套系统的数值校验。尚未定义的字段仍被自动处理，超出了本次授权。"],["通过，保留例外","订单号逐字保留，数量可以求和。「渠道码」先转人工，等业务负责人确认含义后，才新增规则和测试。"]],ov=[["订单号","00127","string"],["商品数量","007","number"],["渠道码","0031","review"]];function lv(e){return ov.map(([t,n,i])=>{let r=e===0?"number":e===1?"string":e===2?i:null,s=r==="review"?"转人工":r==="number"?Number(n):r==="string"?n:"—";return{name:t,src:n,type:i,target:r,val:s,pass:i===r}})}function cv(){let e=M.rule,t=lv(e),n=t.filter(i=>i.pass).length;return`<div class="proof">
 <div class="proof-head"><span class="code">№ 00127 / B</span><span>导出前验收</span><span class="seal ${e===2?"good":""}">${e<0?"待  判":e===2?"通  过":"退  回"}</span></div>
 <div class="test-grid">
 <div class="test-head"><span>字段</span><span>原值</span><span>实际写入</span><span>检查</span></div>
 ${t.map(i=>`<div><span>${i.name}</span><span class="code">${i.src}</span><span><b class="code">${i.val}</b><small>${i.target?{number:"数字",string:"文本",review:"暂不写入"}[i.target]:"待选择"}</small></span><span class="${e<0?"waiting":i.pass?"ok":"bad"}">${e<0?"—":i.pass?E("Check",21):E("X",21)}<i>${e<0?"":i.pass?"通过":"失败"}</i></span></div>`).join("")}
 </div>
 <div class="proof-count"><span>${e<0?"请先给出你的判断":"验收测试通过"}</span><strong>${e<0?"—":n} <i>/ 3</i></strong></div></div>
 ${zt(...gh[e]||["验收约定","编号必须完全一致，数量必须能直接求和，未知字段不可擅自写入。你会授权哪一条规则？"],e===2?"good":"")}`}function xh(){return`<div class="intro">${fe(3)}
 <p>订单号里的零不能少，数量里的零可以省。如果把上一单的经验推广到所有数字串，会发生什么？</p>
 ${ds(mh,M.rule,"rule")}
 <small>选择一条规则，立刻在三个字段上试运行。</small>
 <a class="shift-link" href="#leaf/shift">两个 007，写法一样吗？　翻纸签 ${E("ArrowUpRight",15)}</a></div>
 <figure>${cv()}</figure>`}$("rule",e=>{M.rule=+e,Xt(3,mh[e][0]+"。"+gh[e][1]),Y("#play",xh()),Q(+e==2?6:1)});function Yc(e){let[t,n,i,r,s]=e,a=n+i+r+s;return{cost:a,token:t/n,net:t-a,multiple:t/a}}var vh=[["单次验收产出",1e3,10],["Token 成本",400,5],["人工复核",600,0],["返工与失败损失",450,0],["其他工具成本",300,0]];function _h(){let e=Yc(M.token),[t,n,i,r,s]=M.token,a=Math.max(t,e.cost),o=[n,i,r,s],c=["Token","复核","返工","工具"];return`<div class="numbers"><span><small>Token ROI</small><b>${st(e.token,2)}<i>×</i></b></span>
 <span><small>单次总成本</small><b>${st(e.cost)} <i>元</i></b></span>
 <span><small>产出扣除成本</small><b class="${e.net<0?"loss":"positive"}">${e.net>0?"+":""}${st(e.net)} <i>元</i></b></span></div>
 <div class="ruler"><span>产出</span><div><i style="width:${t*100/a}%;background:var(--accent)"></i></div></div>
 <div class="ruler"><span>成本</span><div>${o.map((l,f)=>`<i style="width:${l*100/a}%" title="${c[f]} ${l} 元"></i>`).join("")}</div></div>
 <div class="cost-key">${c.map((l,f)=>`<span><i></i>${l} ${o[f]}</span>`).join("")}</div>
 <p class="micro">每花 1 元 Token 费用，对应 ${st(e.token,2)} 元产出。把其余成本算上，每 1 元总投入对应 ${st(e.multiple,2)} 元产出。${e.net<0?"这个任务尚未覆盖全部成本。":""}</p>`}function yh(){return`<div class="token-calc"><div id="cost-output" aria-live="polite">${_h()}</div>
 <div class="cost-ranges">${vh.map(([e,t,n],i)=>En("cost"+i,e,M.token[i],n,t,5,""," 元","",0)).join("")}
 <div class="flexwrap">${it("恢复示例","resetCost","RotateCcw")}</div></div>`}for(let e=0;e<vh.length;e++)$("range:cost"+e,t=>{M.token[e]=Number(t.value),Y("#cost-output",_h()),lt()});$("resetCost",()=>{M.token=[500,80,180,55,20],lt(),Y("#token",yh())});function bh(){return ue(3,xh(),ut("03 / 01　·　工作重构","把岗位拆到<br>可以验收的大小",[31,32,33,34,35,36,37],`
 <p>「导出数据」听上去是一件事。细看至少有三件。先识别字段的含义，再执行格式转换，最后核对用户能否继续对账。重复转换容易交给机器，字段含义发生争议时仍需要业务判断。</p>
 <p>课件引用招聘结构和代码提交量的变化，提出一个问题。初级同事过去在重复任务里学会判断，如果把这些任务全部自动化，新的同事到哪里练习？</p>
 <p>可以让新人先独立审一批边界案例，再对照专家如何改判。工单既是服务记录，也可以成为下一位同事的训练材料。</p>
 ${jt("延伸辨析","岗位占比、代码量与员工能力是不同指标。图上的相关变化无法单独证明谁会被替代。")}`)+ut("03 / 02　·　意图与授权","把「做好它」<br>说得更清楚",[38,39,40,41],`
 <p>传统流程从人点开软件开始。改为由智能体调度工具，入口就变成一段意图。管理者要把目标、约束、完成标准和责任人一起说清楚。</p>
 ${we([["任务定义权","把含糊的「优化导出」写成可检验的承诺。所有编号原样保留，数量能直接参与计算。"],["行动授权权","允许读取已脱敏的测试样本并运行导出。禁止修改真实订单，未登记字段必须停下来。"],["结果验收权","由业务负责人确认标准，测试记录随版本保存。争议和高风险例外交给人裁决。"]])}
 <p>课件的 Agent OS 把任务、状态、权限和审计放在一起。驻场工程师（FDE）需要跟着一条真实反馈走完全程，才能找到接口和判断断开的位置。</p>
 ${Zt([["董事会要重看哪三张表？","客户表记录谁理解意图、偏好和反馈。价格表区分席位、调用和可验收的结果。产品表列出谁能发现并调用哪些能力。",37],["一个人如何协调多个智能体？","先把任务拆小，让多个候选并行，安排独立检查者寻找反例。人裁决高风险分歧，最后把改判写成以后可用的测试。",43],["如何判断「组织液化」？","观察团队能否围绕具体项目快速组合，项目结束后能否保留经验、责任与授权记录。课件的倒 T 形与好莱坞模式是组织设想。",[39,44]]],-1)}`)+ut("03 / 03　·　单案核算","便宜的是哪一步？",[42,43,45,46],`
 <p>你正在审核一项智能体服务。先把人工复核费用调高，再看 Token ROI 有没有改变。以下输入均为演示数值，产出按每件已验收结果计价。</p>
 <div id="token">${yh()}</div>
 ${Te("课件第 46 页定义 Token ROI = 业务价值产出 ÷ Token 消耗成本。这里另算复核、工具和失败损失，几项成本互不重复。产出扣除这些成本得到单案差额，未计固定费用。")}
 <p>另一个概念式把自主程度、决策质量、协调效率相乘，再除以人工监督成本。它强调监督代价，但没有规定三个分数的量表。实际经营时，可以先记下面三本账。</p>
 ${we([["成果账","记录交付周期、验收通过率、返工与例外占比。"],["成本账","记录每次有效投入的模型、上下文、工具、人工复核以及失败损失。"],["资产账","记录专家在哪些地方改判，新增了哪些规则和测试，后来真正复用了几次。"]])}`))}var Mh=`:root {
  --paper: #f9f7f0;
  --ink: #173538;
  --red: #ab412d;
  --line: #cdd3c9;
  --gray: #536762;
  --s: "Songti SC", STSong, "Noto Serif CJK SC", SimSun, serif;
  color: var(--ink);
  font:
    16px/1.75 "PingFang SC",
    "Microsoft YaHei",
    sans-serif;
  background: #eeece4;
}
* {
  box-sizing: border-box;
}
body,
p,
h1,
h2,
h3,
dl,
figure,
dd {
  margin: 0;
}
body,
main {
  overflow-wrap: anywhere;
}
.controls,
main {
  width: min(100%, 920px);
  margin: auto;
}
.controls,
.row,
.heading,
.imprint,
header,
footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.controls {
  font-size: 14px;
  color: var(--gray);
  padding: 22px 0;
}
button {
  font: inherit;
  border: 0;
  background: var(--ink);
  color: white;
  border-radius: 35px;
  padding: 9px 18px;
  cursor: pointer;
}
button:hover {
  background: var(--red);
}
main {
  background: var(--paper);
  padding: 38px min(7vw, 72px) 70px;
  margin-bottom: 60px;
  box-shadow: 0 3px 44px #283e3812;
}
.imprint {
  justify-content: flex-start;
  gap: 12px;
  font-family: var(--s);
  font-weight: bold;
  letter-spacing: 0.14em;
}
.imprint svg {
  width: 46px;
}
header {
  border-bottom: 1.5px solid var(--ink);
  padding-bottom: 26px;
  gap: 13px;
}
header p {
  font-size: 15px;
  margin-top: 6px;
}
h1,
h2,
h3 {
  font-family: var(--s);
  font-weight: 600;
  letter-spacing: 0.045em;
  line-height: 1.5;
}
h1 {
  font-size: clamp(26px, 5.3vw, 49px);
  margin: 18px 0 9px;
}
figure {
  width: 32%;
  text-align: center;
  color: var(--gray);
  font-size: 12px;
}
.blossom {
  display: block;
  width: 100%;
  margin: auto;
}
.flower-count {
  font:
    48px Georgia,
    serif;
  fill: var(--ink);
}
.flower-count tspan {
  font-size: 26px;
}
.flower-name {
  font: 19px var(--s);
  fill: var(--red);
}
h2 {
  font-size: 27px;
}
h3 {
  font-size: 18px;
  margin: 0 0 5px;
}
.heading {
  flex-direction: row-reverse;
  gap: 12px;
  padding: 35px 0 16px;
  border-bottom: 1px solid var(--ink);
  align-items: baseline;
}
.caps {
  color: var(--red);
  font-size: 13px;
  letter-spacing: 0.06em;
}
.pair,
.entry {
  display: grid;
  grid-template-columns: 1fr 2.6fr;
  gap: 22px;
  border-bottom: 1px solid var(--line);
  padding: 14px 0;
  align-items: baseline;
}
.pair dt,
.small,
.placeholder,
i,
.row span,
.record {
  font-size: 14px;
  color: var(--gray);
  font-style: normal;
}
dd,
.words {
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.words {
  margin-top: 6px;
}
dt small {
  margin-left: 7px;
  color: var(--red);
  display: inline-block;
}
.row b,
.quiz b,
.condition.yes b {
  color: var(--red);
  font-weight: 500;
}
.row {
  gap: 3px;
  align-items: baseline;
  flex-wrap: wrap;
}
.condition b {
  font-size: 0.92em;
  font-family: serif;
}
.conditions,
.phases,
.ledger .keep,
.quiz {
  padding: 18px 0 0;
}
.phases h3 {
  margin: 0;
}
.checks {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 5px 14px;
  padding: 8px 0 13px;
  font-size: 0.94em;
}
.counts {
  font-size: 14px;
  margin: 8px 0;
  color: var(--gray);
}
.entry .pair {
  padding-block: 6px;
  border: 0;
  grid-template-columns: 6em 1fr;
  gap: 8px;
}
.entry .pair dt {
  color: var(--red);
}
.eq {
  font-family: Georgia, var(--s);
  font-size: 1.15em;
}
table {
  width: 100%;
  border-collapse: collapse;
  margin: 12px 0;
  font:
    14px/1.6 "Menlo",
    monospace;
}
td,
th {
  text-align: right;
  padding: 5px 8px;
  border-bottom: 1px solid var(--line);
  font-weight: 400;
}
td:first-child,
th:first-child {
  text-align: left;
  color: var(--red);
}
th {
  border-top: 1px solid var(--gray);
  color: var(--gray);
}
footer {
  align-items: baseline;
  gap: 45px;
  font-size: 13px;
  color: var(--gray);
  border-top: 1px solid var(--ink);
  padding-top: 20px;
  margin-top: 38px;
}
footer span {
  white-space: nowrap;
}
@media (max-width: 940px) {
  .controls {
    padding-inline: 5vw;
  }
}
@media screen and (max-width: 620px) {
  :root {
    font-size: 15px;
  }
  .controls {
    font-size: 13px;
  }
  .controls button {
    padding: 8px 12px;
  }
  main {
    padding: 26px 5vw 40px;
    margin: 0;
  }
  .pair,
  .entry {
    grid-template-columns: 1fr;
    gap: 5px;
  }
  h2 {
    font-size: 20px;
  }
  h3 {
    font-size: 17px;
  }
  .heading {
    flex-direction: column;
    gap: 4px;
  }
  .imprint {
    font-size: 14px;
  }
  .imprint svg {
    width: 34px;
  }
  header p,
  header .small {
    font-size: 12px;
  }
  header figure {
    width: 31%;
    flex: none;
  }
  header figure figcaption {
    font-size: 10px;
  }
  .checks {
    grid-template-columns: 1fr 1fr;
  }
  table {
    font-size: 12px;
  }
  td,
  th {
    padding-inline: 3px;
  }
  footer {
    flex-direction: column;
    gap: 11px;
  }
}
@page {
  size: A4;
  margin: 17mm 17mm;
}
@media print {
  :root {
    font-size: 10.4pt;
    background: #fff;
    line-height: 1.6;
    print-color-adjust: exact;
    -webkit-print-color-adjust: exact;
  }
  main {
    width: 100%;
    background: none;
    padding: 0;
    box-shadow: none;
    margin: 0;
  }
  .controls {
    display: none;
  }
  header {
    padding-bottom: 4mm;
  }
  header figure {
    width: 40mm;
  }
  h1 {
    font-size: 25pt;
    margin: 2mm 0;
  }
  h2 {
    font-size: 15pt;
  }
  h3 {
    font-size: 11pt;
  }
  header p,
  .small,
  .placeholder,
  i,
  .row span,
  .record,
  .pair dt,
  .caps,
  .counts,
  footer {
    font-size: 9pt;
  }
  .pair,
  .entry {
    padding: 2.2mm 0;
    gap: 4mm;
  }
  .heading {
    padding: 5mm 0 2mm;
  }
  .checks {
    padding: 1mm 0 2mm;
  }
  .conditions,
  .phases,
  .ledger .keep,
  .quiz {
    padding: 3.75mm 0 0;
  }
  table {
    font-size: 9pt;
    margin: 2mm 0;
  }
  td,
  th {
    padding: 1mm 2mm;
  }
  .heading,
  h3 {
    break-after: avoid;
  }
  .conditions,
  .pair,
  .entry,
  .keep,
  footer,
  header,
  tr,
  .counts {
    break-inside: avoid;
  }
  .entry:has(.words),
  .entry:has(dl) {
    display: block;
  }
  .entry:has(.words) .row,
  .entry:has(dl) .row {
    margin-bottom: 2mm;
  }
  .reflections,
  .ledger,
  .pilot + .pilot {
    break-before: page;
  }
  .reflections:first-of-type {
    break-before: auto;
  }
  footer {
    margin-top: 5mm;
    padding-top: 4mm;
  }
}
.trace-group {
  padding: 18px 0 12px;
}
.trace-group > h3 {
  color: var(--red);
}
.trace-group > p {
  break-after: avoid;
}
@media print {
  .trace {
    break-before: page;
  }
  .trace-group {
    padding: 3.2mm 0 1.6mm;
  }
  .trace .entry {
    grid-template-columns: 29mm 1fr;
    gap: 4mm;
    padding: 1.55mm 0;
    font-size: 9.7pt;
    line-height: 1.5;
  }
  .trace .entry h3 {
    font-size: 10.4pt;
    margin: 0 0 0.65mm;
    line-height: 1.4;
  }
  .trace .entry .row {
    font-size: 9pt;
    font-variant-numeric: tabular-nums;
  }
  .trace .small {
    font-size: 8.8pt;
  }
  .trace > div:last-child {
    margin-bottom: 2mm;
  }
}
`;var ao=(e,t="待填写")=>String(e||"").trim()?H(e):"<i>"+t+"</i>",uv=e=>'<span class="caps">'+e+"</span>",gn=(e,t,n,i="")=>`<section class="${i}"><div class="heading">${uv(e)}<h2>${t}</h2></div>${n}</section>`,oo=(e,t,n="")=>`<div class="pair"><dt>${e}${n}</dt><dd>${ao(t)}</dd></div>`,Ds=()=>[M.kit,...$e.map((e,t)=>t).filter(e=>e!==M.kit&&Object.keys(Un(e)).length)],Zc=e=>e===3?"自拟":Ui.some(([t])=>Object.hasOwn(Un(e),t))?"据示例改写":"教学示例",wh=e=>Object.entries(mn).map(([t,[n]])=>n+" "+e[t].toFixed(2)).join("　"),dv=e=>e.map(t=>"P."+O(t)).join(" / ");function hv(e){let t=Ts(e),n=Se(e),i=Fi.some(([a])=>t[a]),r=Ee.map(([a,o,c],l)=>`<div class="condition ${n.includes(l)?"yes":""}"><b>${n.includes(l)?"●":"○"}</b> ${o}</div>`).join(""),s=Ui.map(([a,o],c)=>oo(o,t[a],e<3&&Un(e)[a]==null?"<small>示例</small>":"")).join("");return gn("试点　/　"+$e[e]+"　·　"+Zc(e),"试点行动书",`<dl>${s}</dl>
 <div class="conditions"><h3>八项判别　·　${n.length} / 8</h3><div class="checks">${r}</div><p class="small">实心标记为自行确认。第 55 页建议缺项时先缩小范围。此记录不代表业务授权。</p></div>
 <div class="phases"><h3>九十天的验证　·　P.107</h3><dl>${As.map(([a,o],c)=>oo(a+"　"+o,t["log"+c])+(c===1&&i?`<div class="counts"><p>${Fi.map(([l,f])=>f+" "+H(t[l]||"—")).join("　")}</p><p>${Za(t)[1]}</p></div>`:"")).join("")}</dl></div>`,"pilot")}function pv(){let e=_t.map(([t,n,i],r)=>{let s=M.decisions[r+1],a=M.notes[r+1],o=M.plan,c=M.visited.includes(r+1);return`<div class="entry">
   <div class="row"><b>${O(r+1)}　${t}</b><span>P.${i}</span></div>
   <div><h3>${Sr[r][4]}</h3>
   ${s?'<p class="record">'+H(s)+"</p>":""}
   ${a&&a.trim()?'<p class="words">'+H(a)+"</p>":""}
   ${r===4&&(o.first||o.final)?"<dl>"+oo("人类初稿",o.first)+oo("最终判断",o.final)+"</dl>":""}
   ${!s&&!a?.trim()?'<p class="placeholder">'+(c?"留待补记":"尚未翻阅")+"</p>":""}
   </div></div>`}).join("");return gn("思考　/　01 — 08","八次判断",e,"reflections")}var lo=(e,t)=>`<table><thead><tr>${e.map(n=>"<th>"+n+"</th>").join("")}</tr></thead><tbody>${t.map(n=>"<tr>"+n.map(i=>"<td>"+i+"</td>").join("")+"</tr>").join("")}</tbody></table>`;function mv(){let[e,t,n,i,r]=M.token,s=Yc(M.token),a=M.params,o=M.base,c=si(M.seed,M.ei),l=lo(["季度","当前 M","对照 M"],Array.from({length:9},(u,d)=>["Q"+d,Ue($t(a,d)),Ue($t(o,d))])),f=lo(["月份","事件","EI","累计","万元"],c.map(({i:u,w:d,sum:h,value:p})=>["M"+u,u?ki[u-1][0]:"种子",u?pn(d):"—",h.toFixed(2),st(p,2)]));return gn("推演　/　按导出时的参数计算","三笔账",`<div class="keep"><h3>单案成本　·　P.43 / P.46</h3>
 <p>产出 ${e} 元，Token ${t} 元，复核 ${n} 元，返工和失败 ${i} 元，其他工具 ${r} 元。</p>
 <p>Token ROI 为 ${st(s.token,2)} 倍。计入列示成本共 ${s.cost} 元，单案差额为 ${s.net} 元，未计固定费用。</p></div>
 <div class="keep"><h3>资产存量　·　P.91 / P.101 / P.102</h3>
 <p class="eq">dM / dt = λρ C<sup>α</sup> H<sup>β</sup> M<sup>γ</sup> − μM</p>
 <p class="small">当前　${wh(a)}<br>对照　${wh(o)}</p>${l}
 <p class="small">本版采用自设的无量纲资产指数与恒定参数。发散是方程的数学行为，实际系统另有约束。</p></div>
 <div class="keep"><h3>事件积分　·　P.112 / P.115 / P.118</h3>
 <p class="eq">V₆ = ${st(M.seed)} × exp(${c[6].sum.toFixed(2)}) ≈ ${st(c[6].value,2)} 万元</p>
 ${f}<p class="small">每月 EI 表示该月的积分贡献。两种模型之间没有预设换算关系。示例数值用于教学，不构成投资建议。</p></div>`,"ledger")}function jc(){let{model:e,work:t}=M.parallel,n=vr(t,e);return _s[t]+" · "+_r(n.a[23],n.b[23])+"。"}function gv(){if(!M.parallel)return"";let{model:e}=M.parallel;return gn("平行实验　/　24 单","改变一件事的代价",`<div class="keep">
 <p>${za[e.policy]}，${e.learn?"纠正后写入用例，每条用 "+e.build+" 分钟":"关闭用例入库"}，${e.guard?"陌生字段先转人":"陌生字段依默认规则处理"}。</p>
 <p>当前实验　${jc()}</p>
 ${lo(["情境","A 退回","B 退回","A 用时","B 用时","B 复用"],_s.map((t,n)=>{let i=vr(n,e),r=i.a[23],s=i.b[23];return[t,r.escaped,s.escaped,r.minutes,s.minutes,s.reused]}))}
 <p class="small">固定当前处理方式，换三批虚构输入比较。A 转数字后逐单补救，B 按所选流程。每单基础 1 分钟，退回补救加 9 分钟，事前复核加 3 分钟，已有用例回测加 1 分钟。退回按单、复用按次、工时按分钟。参读 P.20 / P.43 / P.62 / P.98。</p></div>`,"comparison")}function xv(){let e=M.quiz;return Object.keys(e).length?gn("辨析　/　"+Tr(e),"重看理由",un.map(([t,n,i,r,s],a)=>e[a]==null?"":`<div class="quiz keep"><h3>${O(a+1)}　${t}</h3><p>所选　${n[e[a]]}　<b>${e[a]===i?"答对":"待复看"}</b></p>${e[a]!==i?"<p>参考　"+n[i]+"</p>":""}<p class="small">${r}　${dv(s)}</p></div>`).join("")):""}function vv(){return M.lines?.length?gn("导读　/　"+M.lines.length+" 条对读路径","两页之间",M.lines.map(({from:e,to:t,omit:n,nodes:i,ink:r})=>`
 <div class="trace-group"><h3>${K[e-1].title}　→　${K[t-1].title}</h3>
 <p class="small">P.${i.map(O).join(" → P.")}${n>0?"　·　绕开第 "+n+" 页":n<0?"　·　绕过直接联系":""}</p>
 ${i.slice(1).map((s,a)=>{let o=i[a];return`<div class="entry"><div class="row"><b>P.${O(o)} → P.${O(s)}</b></div><div><h3>${K[o-1].title}　·　${K[s-1].title}</h3><p>${r?.[a+1]?"记录路径时，读者在这两页间夹了一张续页。此处只保留当时的阅读顺序。":Ua(o,s)||"保留的阅读连接。"}</p></div></div>`}).join("")}</div>`).join("")+'<p class="small">这些联系是本版编写的对读建议。连线不表示已证实的因果关系。</p>',"trace"):""}function _v(){return Ii().length?gn("索引　/　"+Ii().length+" 页","收藏与批注",Ii().map(e=>{let t=K[e-1];return`<div class="entry"><div class="row"><b>P.${O(t.id)}</b></div><div><h3>${t.title}</h3><p>${t.note}</p>${M.margins[e]?'<p class="words">批注　'+H(M.margins[e])+"</p>":""}</div></div>`}).join("")):""}function yv(){let e=ro(M.dates);return e.some(Rr)?gn("我的卷宗　/　P.98 与 P.120","一件事，两行日期",e.map((t,n)=>Rr(t)?`<div class="entry"><div class="row"><b>${O(n+1)}　${ci[n]}</b></div><div><h3>发生　${ao(t.day)}　／　收到　${ao(t.received)}</h3>
 <p class="words">${ao(t.record)}</p>${t.tie?`<p class="words">引用上一步　${H(t.tie)}</p>`:""}${Oi(t)?`<p class="small">尚未入卷　${Oi(t)}</p>`:""}</div></div>`:"").join("")+'<p class="small">以上内容由读者填写，含未齐的凭据。日期顺序和引用关系均不能独立证明因果。</p>',"trace"):""}function bv(){let e=M.tones?.one,t=M.tones?.two;if(!e&&!t)return"";let n=(i,r)=>{if(!i)return"";let{d:s,o:a,m:o}=i,c=Rs(r,s,o);return`<div class="keep"><h3>${r?"第二问　同样的连接吗？":"第一问　一条线，几种可能？"}</h3>
    <p>${a?"第八季末一次调至 "+(1+s/100).toFixed(2)+"。":"保持原位，尚未翻看后八季。"}${r?"递归指数 γ 固定为 1。密度 ρ "+Cs[o]+"。":"λ = 0.30，ρ = 1。"}</p>
    ${a?lo(["条件","λ × ρ","第 16 季 M"],c.map((l,f)=>[r?["甲","乙"][f]:"γ = "+l.gamma.toFixed(2),l.a.toFixed(2),l.end.toFixed(4)])):""}</div>`};return gn("教学试验　/　P.91、101、102","拨动一条直线","<p>起点 M = 1，C = H = 1，μ = 0.30，前八季保持平衡。使用编者设置的条件，不对应实际公司。</p>"+n(e,!1)+n(t,!0),"ledger")}function Sh(){let e=new Intl.DateTimeFormat("zh-CN",{year:"numeric",month:"long",day:"numeric"}).format(new Date),t=M.visited.includes(8)||Ds().some(i=>Object.keys(Un(i)).length),n=`<header><div><div class="imprint">${Ci} 缘起经济学</div><h1>我的研习手记</h1><p>檀林　·　北大汇丰创新加速营</p>
 <p class="small">${e}　/　翻阅 ${M.visited.length} 章　/　收藏 ${M.bookmarks.length} 页</p></div>
 <figure>${Es(Se(),!0)}<figcaption>${$e[M.kit]}　·　八项判别</figcaption></figure></header>`;return`<!doctype html><html lang="zh-Hans"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>我的研习手记 · 缘起经济学</title><style>${Mh}</style></head>
 <body><div class="controls"><span>个人记录　·　仅供研习</span><button type="button" onclick="window.print()">打印 / 存为 PDF</button></div><main>${n}
 ${t?Ds().map(hv).join(""):""}
 ${pv()}${gv()}${mv()}${bv()}${xv()}${M.leaves.some(i=>i.on)?gn("续页　/　当下的读法","第 124 页",th(),"trace"):""}${vv()}${yv()}${_v()}
 <footer><span>缘起经济学　/　交互读本</span><p>据檀林《智启未来 · 心驭 AI》课程重构。页码对应 123 页原稿。手记保留导出时的选择与文字，未调整的模型沿用教学初值。案例演练与离线辨析题由本书另编。</p></footer></main></body></html>`}function Mv(){return _t.map(([e,t,n],i)=>{let r=i+1,s=M.notes[r],a=M.decisions[r],o=M.visited.includes(r);return`<div class="memo-entry" id="memo-${r}"><div class="memo-title"><em>${O(r)}</em>
  <button data-do="go:${r}"><b>${e}</b><span>${t}</span>${E("ArrowUpRight",16)}</button></div>
  <p class="prompt">${Sr[i][4]}</p>
  ${a?`<p class="choice-note">${H(a)}</p>`:""}
  <textarea data-note="${r}" rows="2" aria-label="第 ${r} 章手记" maxlength="2400" placeholder="${o?"补记这一章的想法…":"写下初步判断…"}">${H(s)}</textarea>
  ${r===5&&(M.plan.first||M.plan.final)?`<details class="memo-before"><summary>初稿与最终判断</summary><p>${H(M.plan.first||"尚未记录初稿")}</p><p>${H(M.plan.final||"尚未记录最终判断")}</p></details>`:""}
  </div>`}).join("")}function wv(){let e=Ii();return`<div class="memo-bookmarks"><h3>收藏与批注 <small>${e.length} 页</small></h3>${e.length?e.map(t=>`<div class="margin-item"><button data-do="notedPage:${t}"><span>P.${O(t)}</span><b>${K[t-1].title}${M.bookmarks.includes(t)?E("Bookmark",13):""}</b>${E("ArrowUpRight",16)}</button>${M.margins[t]?"<p>"+H(M.margins[t])+"</p>":""}</div>`).join(""):""}
 ${e.length?"":'<p class="micro">翻到原稿任意一页，点右上角的笔写批注，点书签收藏。</p>'}${it("翻阅原稿","search","BookOpen")}</div>`}function Sv(){let e=M.lines||[];return e.length?`<section class="connect-list">
 <button class="memo-connections" data-do="bridge">两页之间<small>${e.length} 条对读路径</small></button>
 ${e.map(({from:t,to:n,nodes:i,woven:r},s)=>`<button class="line-book" data-do="memoLine:${s}"><span><b>${K[t-1].title}　→　${K[n-1].title}</b><small>${i.map(O).join("　→　")}${r?"　·　含续页，重开按现状计算":""}</small></span>${E("ArrowUpRight",17)}</button>`).join("")}</section>`:""}function Av(){let e=Object.values(M.notes).filter(n=>n.trim()).length,t=Ts();ot("notes",ht("我的手记",fs?"PRIVATE EDITION":"FIELD NOTES")+`
 <div class="memo-actions"><div class="flexwrap">
 ${St("导出手记","export","Download")}<button class="alink" data-do="jumpBookmarks">收藏与批注 (${Ii().length}) ${E("ArrowDown",15)}</button></div>
 <p class="micro"><span class="savehint">${Pt?"已保存到本机浏览器":"仅本次会话有效，请导出留存"}</span>。下载的 HTML 可独立阅读、打印或另存为 PDF。包含个人文字、试点、凭据卷宗、计算参数和已夹入的续页。</p>
 <details class="carry"><summary>${E("Archive",16)} 在另一台设备上继续编辑 ${E("ChevronDown",16)}</summary><div><p>下载含全部原页的完整交互书。手记、批注、试点、凭据卷宗、模型参数、续页和草稿会写进文件。内容未加密，请仅供自己使用。</p><p>副本保存的是此刻的进度。若有新修改，请再次另存。</p>${St("另存私人副本","carry","Download")}</div></details>
 <p class="micro" id="export-hint" role="status"></p></div>
 <a class="memo-leaf" href="#leaf/archive"><b>第 124 页</b><span>续页夹　·　${M.leaves.length} 张　${E("ArrowUpRight",15)}</span></a>
 <a class="memo-pilot"  href="#8/draft">
 <figure>${Es(Se(),!0)}</figure>
 <div><small>行动书　/　${Zc(M.kit)}</small><h3>${H(t.name||"写下自己的试点")}</h3><p>${$e[M.kit]} · 已确认 ${Se().length} / 8 项</p><span>编辑试点 ${E("ArrowUpRight",15)}</span></div></a>
 ${Ds().length>1?`<p class="micro">导出时还会收录${Ds().slice(1).map(n=>$e[n]).join("、")}。</p>`:""}
 <div class="memo-index">
 <div class="memo-stats"><b>八次判断</b><small>读过 ${M.visited.length} 章　·　<span id="memo-n">${e}</span> 篇手记</small></div>
 <div class="memo-jump">${_t.map((n,i)=>`<button data-do="jumpMemo:${i+1}" class="${M.notes[i+1]?.trim()?"noted":""}" aria-label="${O(i+1)} 跳到${n[0]}手记">${O(i+1)}</button>`).join("")}</div>
 </div>
 ${M.parallel?`<button class="memo-scores again" data-do="memoParallel"><b>平行实验</b><span>24 单　${jc()}</span>${E("ArrowUpRight",17)}</button>`:""}
 ${Sv()}
 ${Mv()}
 <button class="memo-scores" data-do="memoReview"><b>离线自测</b><span>${Tr(M.quiz)}</span>${E("ArrowUpRight",17)}</button>
 ${wv()}
 <div class="memo-bottom">${St("导出手记","export","Download")}${it("回到顶部","topMemo","ArrowUp")}</div>`)}$("notes",Av);$("memoParallel",()=>{Dt(),location.hash==="#replay"?kt("app"):location.hash="replay"});$("memoReview",()=>{Dt(),location.hash==="#8/review"?kt("review"):location.hash="8/review"});function Ah(e){let t=e.getBoundingClientRect().top+Z.scrollTop-_(".sheet-top",Z).offsetHeight-4;Z.scrollTop=t}$("jumpBookmarks",()=>Ah(_(".memo-bookmarks")));$("jumpMemo",e=>{let t=_("#memo-"+e);Ah(t),_("textarea",t).focus({preventScroll:!0})});$("topMemo",()=>Z.scrollTop=0);document.addEventListener("input",e=>{if(e.target.dataset.note&&_("#memo-n")){let t=q(".memo-entry textarea").map(n=>!!n.value.trim());q(".memo-jump button").forEach((n,i)=>n.classList.toggle("noted",t[i])),_("#memo-n").textContent=t.filter(Boolean).length}});$("export",()=>Da(Sh(),"缘起经济学·我的手记.html","已生成手记，打开下载的 HTML 即可阅读或打印。"));var bt=()=>M.leaves||[],$s=()=>br(bt()),Jc=()=>{let e=$s()[0];if(!e)return null;let t=ni(e.record,bt()).contrary,n=t?Rt(t)?.record:null;return{...xt(e.record),received:e.received,partner:n?xt(n):null}},Rt=e=>bt().find(t=>t.record.id===e),Ht=e=>"#leaf/folio/"+e;function Ut(e){Dt(),location.hash===e?window.dispatchEvent(new Event("hashchange")):location.hash=e}var Bi=(e,t=!1)=>`<button class="source-mark" data-do="page:${e}"><span>P. ${O(e)}</span>${t?"":H(K[e-1].title)}${E("ArrowUpRight",14)}</button>`;function Ne(e,t=!1){let n=kn(e);if(n)return Ct(n),!1;let i=Rt(e.id);return i?Le(e)!==Le(i.record)?(Ct("页号相同，内容有差异。保留了现有版本。"),!1):(Ut(Ht(e.id)),Ct("已在续页夹中，没有重复收录。"),!0):Rt(e.parent)?.record.parent===e.id?(Ct("两页的回信顺序有误，未收录。"),!1):(M.leaves.unshift({record:JSON.parse(Le(e)),received:t,on:!0}),!t&&(e.kind==="story"||e.kind==="pair")&&(M.ink=null),lt(),Ut(Ht(e.id)),Q(4),Pt||Ct("当前只能在本次会话使用，请带走这一页。"),!0)}var Ft=e=>{let t=["#leaf/trial","#leaf/write","#leaf/receive","#leaf/archive"],n=["试一批订单",M.ink?"接着写":"自己写一页","收一页","续页夹"],i=["CircleDot","PenLine","Download","BookOpen"];return`<header class="leaf-mast">
 <a class="leaf-wordmark" href="#home" aria-label="缘起经济学 124，回到封面">${Ci}<span>缘起经济学</span><i></i><em>124</em></a>
 <nav aria-label="续页工具">
 ${t.map((r,s)=>`<a href="${r}" title="${n[s]}" aria-label="${n[s]}${s===3&&bt().length?" "+bt().length:""}" ${e===s?'aria-current="page"':""}>${E(i[s],17)}<span>${n[s]}${s===3&&bt().length?" "+bt().length:""}</span></a>`).join("")}
 <i></i><button title="开启声音" data-do="sound" aria-label="开启声音">${Ri(!1)}</button>
 ${Et("X","回到封面","leafHome")}
 </nav>
 </header>`};$("leafHome",()=>Ut("#home"));$("leafRead",e=>{Pn(e)&&Rt(e)&&Ut(Ht(e))});$("leafGo",()=>Ut("#leaf"));$("leafNew",(e,t)=>{let n="#leaf/write";K[Number(e)-1]&&K[Number(t)-1]&&e!==t&&(n+="/"+Number(e)+"/"+Number(t)),Ut(n)});var xn=()=>`<footer class="leaf-tail"><a href="#home">${E("ArrowLeft",16)} 回到封面</a><span>读者续页　·　独立于 123 页讲义</span><button data-do="notes">手记与私人副本 ${E("ArrowUpRight",16)}</button></footer>`;var tf=1600,ef=2240,co=12*1024*1024,Th=[137,80,78,71,13,10,26,10],Kc=new TextEncoder,Us=Kc.encode("Yuanqi-124\0\0\0\0\0"),Tv=Uint32Array.from({length:256},(e,t)=>{let n=t;for(let i=0;i<8;i++)n=n&1?n>>>1^3988292384:n>>>1;return n});function Eh(e){let t=4294967295;for(let n=0;n<e.length;n++)t=t>>>8^Tv[(t^e[n])&255];return(t^4294967295)>>>0}var Ch=(e,t)=>t.every((n,i)=>e[i]===n),de=e=>{throw Error(e)},Pr="请选择从「第 124 页」带走的原始 PNG 文件。截图和转存的图片没有可读回的续页。";function Rh(e,t){(!(e instanceof Uint8Array)||e.length>co||e.length<58||!Ch(e,Th))&&de(Pr);let n=new DataView(e.buffer,e.byteOffset,e.byteLength),i=8,r=!1,s=!1,a=!1,o=0;for(;i+12<=e.length&&++o<=4096;){let c=n.getUint32(i),l=i+c+12;l>e.length&&de("图片不完整，请重新选择导出的原件。");let f=String.fromCharCode(...e.subarray(i+4,i+8));Eh(e.subarray(i+4,l-4))!==n.getUint32(l-4)&&de("图片的校验没有通过。请重新取得完整原件。"),f==="IHDR"&&((s||i!==8||c!==13||n.getUint32(i+8)!==tf||n.getUint32(i+12)!==ef)&&de(Pr),s=!0),s||de(Pr),f==="IDAT"&&c>0&&(r=!0),f==="IEND"&&((!r||c||l!==e.length)&&de(Pr),a=!0),t(f,e.subarray(i+8,l-4),i,l),i=l}(!a||i!==e.length)&&de(Pr)}function Ev(e,t){let n=Kc.encode(Le(t)),i=Us.length+n.length,r=new Uint8Array(i+12),s=new DataView(r.buffer);s.setUint32(0,i),r.set(Kc.encode("iTXt"),4),r.set(Us,8),r.set(n,8+Us.length),s.setUint32(i+8,Eh(r.subarray(4,i+8)));let a=[Uint8Array.from(Th)];Rh(e,(l,f,u,d)=>{["IHDR","PLTE","IDAT","IEND","sRGB","gAMA","cHRM","tRNS","pHYs"].includes(l)&&a.push(e.subarray(u,d)),l==="IHDR"&&a.push(r)});let o=new Uint8Array(a.reduce((l,f)=>l+f.length,0)),c=0;for(let l of a)o.set(l,c),c+=l.length;return o.byteLength>co&&de("图像超出本书可收取的大小。"),o}function nf(e){let t=null;return Rh(e,(n,i)=>{if(n!=="iTXt"||!Ch(i,Us))return;(t||i.length>8192)&&de("一张续页只能有一条规定格式的记录。");let r;try{r=new TextDecoder("utf-8",{fatal:!0}).decode(i.subarray(Us.length)),t=JSON.parse(r)}catch{de("图片里的一页无法完整读出。")}let s=kn(t);s&&de(s),Le(t)!==r&&de("续页记录格式不一致，未收取。")}),t||de(Pr),t}async function Ph(e,t){let n=await new Promise(r=>e.toBlob(r,"image/png"));n||de("这次没能生成图片。请在浏览器中重试。");let i=Ev(new Uint8Array(await n.arrayBuffer()),t);return Le(nf(i))!==Le(t)&&de("未通过带出前的读回校验。"),new Blob([i],{type:"image/png"})}var Lh=Math.sqrt(3),Dh=Math.sqrt(5),Cv=.5*(Lh-1),Fs=(3-Lh)/6,$T=1/3,UT=1/6,FT=(Dh-1)/4,NT=(5-Dh)/20,kh=e=>Math.floor(e)|0,Ih=new Float64Array([1,1,-1,1,1,-1,-1,-1,1,0,-1,0,1,0,-1,0,0,1,0,-1,0,1,0,-1]);function $h(e=Math.random){let t=Rv(e),n=new Float64Array(t).map(r=>Ih[r%12*2]),i=new Float64Array(t).map(r=>Ih[r%12*2+1]);return function(s,a){let o=0,c=0,l=0,f=(s+a)*Cv,u=kh(s+f),d=kh(a+f),h=(u+d)*Fs,p=u-h,m=d-h,x=s-p,g=a-m,T,b;x>g?(T=1,b=0):(T=0,b=1);let w=x-T+Fs,y=g-b+Fs,A=x-1+2*Fs,v=g-1+2*Fs,k=u&255,I=d&255,S=.5-x*x-g*g;if(S>=0){let R=k+t[I],L=n[R],D=i[R];S*=S,o=S*S*(L*x+D*g)}let C=.5-w*w-y*y;if(C>=0){let R=k+T+t[I+b],L=n[R],D=i[R];C*=C,c=C*C*(L*w+D*y)}let P=.5-A*A-v*v;if(P>=0){let R=k+1+t[I+1],L=n[R],D=i[R];P*=P,l=P*P*(L*A+D*v)}return 70*(o+c+l)}}function Rv(e){let n=new Uint8Array(512);for(let i=0;i<512/2;i++)n[i]=i;for(let i=0;i<512/2-1;i++){let r=i+~~(e()*(256-i)),s=n[i];n[i]=n[r],n[r]=s}for(let i=256;i<512;i++)n[i]=n[i-256];return n}var On=11102230246251565e-32,ie=134217729,Pv=(3+8*On)*On;function rf(e,t,n,i,r){let s,a,o,c,l=t[0],f=i[0],u=0,d=0;f>l==f>-l?(s=l,l=t[++u]):(s=f,f=i[++d]);let h=0;if(u<e&&d<n)for(f>l==f>-l?(a=l+s,o=s-(a-l),l=t[++u]):(a=f+s,o=s-(a-f),f=i[++d]),s=a,o!==0&&(r[h++]=o);u<e&&d<n;)f>l==f>-l?(a=s+l,c=a-s,o=s-(a-c)+(l-c),l=t[++u]):(a=s+f,c=a-s,o=s-(a-c)+(f-c),f=i[++d]),s=a,o!==0&&(r[h++]=o);for(;u<e;)a=s+l,c=a-s,o=s-(a-c)+(l-c),l=t[++u],s=a,o!==0&&(r[h++]=o);for(;d<n;)a=s+f,c=a-s,o=s-(a-c)+(f-c),f=i[++d],s=a,o!==0&&(r[h++]=o);return(s!==0||h===0)&&(r[h++]=s),h}function kv(e,t){let n=t[0];for(let i=1;i<e;i++)n+=t[i];return n}function B(e){return new Float64Array(e)}var Iv=(3+16*On)*On,Lv=(2+12*On)*On,Dv=(9+64*On)*On*On,kr=B(4),Uh=B(8),Fh=B(12),Nh=B(16),he=B(4);function $v(e,t,n,i,r,s,a){let o,c,l,f,u,d,h,p,m,x,g,T,b,w,y,A,v,k,I=e-r,S=n-r,C=t-s,P=i-s;w=I*P,d=ie*I,h=d-(d-I),p=I-h,d=ie*P,m=d-(d-P),x=P-m,y=p*x-(w-h*m-p*m-h*x),A=C*S,d=ie*C,h=d-(d-C),p=C-h,d=ie*S,m=d-(d-S),x=S-m,v=p*x-(A-h*m-p*m-h*x),g=y-v,u=y-g,kr[0]=y-(g+u)+(u-v),T=w+g,u=T-w,b=w-(T-u)+(g-u),g=b-A,u=b-g,kr[1]=b-(g+u)+(u-A),k=T+g,u=k-T,kr[2]=T-(k-u)+(g-u),kr[3]=k;let R=kv(4,kr),L=Lv*a;if(R>=L||-R>=L||(u=e-I,o=e-(I+u)+(u-r),u=n-S,l=n-(S+u)+(u-r),u=t-C,c=t-(C+u)+(u-s),u=i-P,f=i-(P+u)+(u-s),o===0&&c===0&&l===0&&f===0)||(L=Dv*a+Pv*Math.abs(R),R+=I*f+P*o-(C*l+S*c),R>=L||-R>=L))return R;w=o*P,d=ie*o,h=d-(d-o),p=o-h,d=ie*P,m=d-(d-P),x=P-m,y=p*x-(w-h*m-p*m-h*x),A=c*S,d=ie*c,h=d-(d-c),p=c-h,d=ie*S,m=d-(d-S),x=S-m,v=p*x-(A-h*m-p*m-h*x),g=y-v,u=y-g,he[0]=y-(g+u)+(u-v),T=w+g,u=T-w,b=w-(T-u)+(g-u),g=b-A,u=b-g,he[1]=b-(g+u)+(u-A),k=T+g,u=k-T,he[2]=T-(k-u)+(g-u),he[3]=k;let D=rf(4,kr,4,he,Uh);w=I*f,d=ie*I,h=d-(d-I),p=I-h,d=ie*f,m=d-(d-f),x=f-m,y=p*x-(w-h*m-p*m-h*x),A=C*l,d=ie*C,h=d-(d-C),p=C-h,d=ie*l,m=d-(d-l),x=l-m,v=p*x-(A-h*m-p*m-h*x),g=y-v,u=y-g,he[0]=y-(g+u)+(u-v),T=w+g,u=T-w,b=w-(T-u)+(g-u),g=b-A,u=b-g,he[1]=b-(g+u)+(u-A),k=T+g,u=k-T,he[2]=T-(k-u)+(g-u),he[3]=k;let U=rf(D,Uh,4,he,Fh);w=o*f,d=ie*o,h=d-(d-o),p=o-h,d=ie*f,m=d-(d-f),x=f-m,y=p*x-(w-h*m-p*m-h*x),A=c*l,d=ie*c,h=d-(d-c),p=c-h,d=ie*l,m=d-(d-l),x=l-m,v=p*x-(A-h*m-p*m-h*x),g=y-v,u=y-g,he[0]=y-(g+u)+(u-v),T=w+g,u=T-w,b=w-(T-u)+(g-u),g=b-A,u=b-g,he[1]=b-(g+u)+(u-A),k=T+g,u=k-T,he[2]=T-(k-u)+(g-u),he[3]=k;let F=rf(U,Fh,4,he,Nh);return Nh[F-1]}function fo(e,t,n,i,r,s){let a=(t-s)*(n-r),o=(e-r)*(i-s),c=a-o,l=Math.abs(a+o);return Math.abs(c)>=Iv*l?c:-$v(e,t,n,i,r,s,l)}B(4);B(4);B(4);B(4);B(4);B(4);B(4);B(4);B(4);B(8);B(8);B(8);B(4);B(8);B(8);B(16);B(12);B(192);B(192);B(4);B(4);B(4);B(4);B(4);B(4);B(4);B(4);B(8);B(8);B(8);B(8);B(8);B(8);B(8);B(8);B(8);B(4);B(4);B(4);B(8);B(16);B(16);B(16);B(32);B(32);B(48);B(64);B(1152);B(1152);B(4);B(4);B(4);B(4);B(4);B(4);B(4);B(4);B(4);B(4);B(24);B(24);B(24);B(24);B(24);B(24);B(24);B(24);B(24);B(24);B(1152);B(1152);B(1152);B(1152);B(1152);B(2304);B(2304);B(3456);B(5760);B(8);B(8);B(8);B(16);B(24);B(48);B(48);B(96);B(192);B(384);B(384);B(384);B(768);B(96);B(96);B(96);B(1152);var Oh=Math.pow(2,-52),uo=new Uint32Array(512),ho=class e{static from(t,n=Bv,i=zv){let r=t.length,s=new Float64Array(r*2);for(let a=0;a<r;a++){let o=t[a];s[2*a]=n(o),s[2*a+1]=i(o)}return new e(s)}constructor(t){let n=t.length>>1;if(n>0&&typeof t[0]!="number")throw new Error("Expected coords to contain numbers.");this.coords=t;let i=Math.max(2*n-5,0);this._triangles=new Uint32Array(i*3),this._halfedges=new Int32Array(i*3),this._hashSize=Math.ceil(Math.sqrt(n)),this._hullPrev=new Uint32Array(n),this._hullNext=new Uint32Array(n),this._hullTri=new Uint32Array(n),this._hullHash=new Int32Array(this._hashSize),this._ids=new Uint32Array(n),this._dists=new Float64Array(n),this.trianglesLen=0,this._cx=0,this._cy=0,this._hullStart=0,this.hull=this._triangles,this.triangles=this._triangles,this.halfedges=this._halfedges,this.update()}update(){let{coords:t,_hullPrev:n,_hullNext:i,_hullTri:r,_hullHash:s}=this,a=t.length>>1,o=1/0,c=1/0,l=-1/0,f=-1/0;for(let I=0;I<a;I++){let S=t[2*I],C=t[2*I+1];S<o&&(o=S),C<c&&(c=C),S>l&&(l=S),C>f&&(f=C),this._ids[I]=I}let u=(o+l)/2,d=(c+f)/2,h=0,p=0,m=0;for(let I=0,S=1/0;I<a;I++){let C=sf(u,d,t[2*I],t[2*I+1]);C<S&&(h=I,S=C)}let x=t[2*h],g=t[2*h+1];for(let I=0,S=1/0;I<a;I++){if(I===h)continue;let C=sf(x,g,t[2*I],t[2*I+1]);C<S&&C>0&&(p=I,S=C)}let T=t[2*p],b=t[2*p+1],w=1/0;for(let I=0;I<a;I++){if(I===h||I===p)continue;let S=Nv(x,g,T,b,t[2*I],t[2*I+1]);S<w&&(m=I,w=S)}let y=t[2*m],A=t[2*m+1];if(w===1/0){for(let C=0;C<a;C++)this._dists[C]=t[2*C]-t[0]||t[2*C+1]-t[1];Lr(this._ids,this._dists,0,a-1);let I=new Uint32Array(a),S=0;for(let C=0,P=-1/0;C<a;C++){let R=this._ids[C],L=this._dists[R];L>P&&(I[S++]=R,P=L)}this.hull=I.subarray(0,S),this.triangles=new Uint32Array(0),this.halfedges=new Int32Array(0);return}if(fo(x,g,T,b,y,A)<0){let I=p,S=T,C=b;p=m,T=y,b=A,m=I,y=S,A=C}let v=Ov(x,g,T,b,y,A);this._cx=v.x,this._cy=v.y;for(let I=0;I<a;I++)this._dists[I]=sf(t[2*I],t[2*I+1],v.x,v.y);Lr(this._ids,this._dists,0,a-1),this._hullStart=h;let k=3;i[h]=n[m]=p,i[p]=n[h]=m,i[m]=n[p]=h,r[h]=0,r[p]=1,r[m]=2,s.fill(-1),s[this._hashKey(x,g)]=h,s[this._hashKey(T,b)]=p,s[this._hashKey(y,A)]=m,this.trianglesLen=0,this._addTriangle(h,p,m,-1,-1,-1);for(let I=0,S=0,C=0;I<this._ids.length;I++){let P=this._ids[I],R=t[2*P],L=t[2*P+1];if(I>0&&Math.abs(R-S)<=Oh&&Math.abs(L-C)<=Oh||(S=R,C=L,P===h||P===p||P===m))continue;let D=0;for(let G=0,J=this._hashKey(R,L);G<this._hashSize&&(D=s[(J+G)%this._hashSize],!(D!==-1&&D!==i[D]));G++);D=n[D];let U=D,F;for(;F=i[U],fo(R,L,t[2*U],t[2*U+1],t[2*F],t[2*F+1])>=0;)if(U=F,U===D){U=-1;break}if(U===-1)continue;let N=this._addTriangle(U,P,i[U],-1,-1,r[U]);r[P]=this._legalize(N+2),r[U]=N,k++;let V=i[U];for(;F=i[V],fo(R,L,t[2*V],t[2*V+1],t[2*F],t[2*F+1])<0;)N=this._addTriangle(V,P,F,r[P],-1,r[V]),r[P]=this._legalize(N+2),i[V]=V,k--,V=F;if(U===D)for(;F=n[U],fo(R,L,t[2*F],t[2*F+1],t[2*U],t[2*U+1])<0;)N=this._addTriangle(F,P,U,-1,r[U],r[F]),this._legalize(N+2),r[F]=N,i[U]=U,k--,U=F;this._hullStart=n[P]=U,i[U]=n[V]=P,i[P]=V,s[this._hashKey(R,L)]=P,s[this._hashKey(t[2*U],t[2*U+1])]=U}this.hull=new Uint32Array(k);for(let I=0,S=this._hullStart;I<k;I++)this.hull[I]=S,S=i[S];this.triangles=this._triangles.subarray(0,this.trianglesLen),this.halfedges=this._halfedges.subarray(0,this.trianglesLen)}_hashKey(t,n){return Math.floor(Uv(t-this._cx,n-this._cy)*this._hashSize)%this._hashSize}_legalize(t){let{_triangles:n,_halfedges:i,coords:r}=this,s=0,a=0;for(;;){let o=i[t],c=t-t%3;if(a=c+(t+2)%3,o===-1){if(s===0)break;t=uo[--s];continue}let l=o-o%3,f=c+(t+1)%3,u=l+(o+2)%3,d=n[a],h=n[t],p=n[f],m=n[u];if(Fv(r[2*d],r[2*d+1],r[2*h],r[2*h+1],r[2*p],r[2*p+1],r[2*m],r[2*m+1])){n[t]=m,n[o]=d;let g=i[u];if(g===-1){let b=this._hullStart;do{if(this._hullTri[b]===u){this._hullTri[b]=t;break}b=this._hullPrev[b]}while(b!==this._hullStart)}this._link(t,g),this._link(o,i[a]),this._link(a,u);let T=l+(o+1)%3;s<uo.length&&(uo[s++]=T)}else{if(s===0)break;t=uo[--s]}}return a}_link(t,n){this._halfedges[t]=n,n!==-1&&(this._halfedges[n]=t)}_addTriangle(t,n,i,r,s,a){let o=this.trianglesLen;return this._triangles[o]=t,this._triangles[o+1]=n,this._triangles[o+2]=i,this._link(o,r),this._link(o+1,s),this._link(o+2,a),this.trianglesLen+=3,o}};function Uv(e,t){let n=e/(Math.abs(e)+Math.abs(t));return(t>0?3-n:1+n)/4}function sf(e,t,n,i){let r=e-n,s=t-i;return r*r+s*s}function Fv(e,t,n,i,r,s,a,o){let c=e-a,l=t-o,f=n-a,u=i-o,d=r-a,h=s-o,p=c*c+l*l,m=f*f+u*u,x=d*d+h*h;return c*(u*x-m*h)-l*(f*x-m*d)+p*(f*h-u*d)<0}function Nv(e,t,n,i,r,s){let a=n-e,o=i-t,c=r-e,l=s-t,f=a*a+o*o,u=c*c+l*l,d=.5/(a*l-o*c),h=(l*f-o*u)*d,p=(a*u-c*f)*d;return h*h+p*p}function Ov(e,t,n,i,r,s){let a=n-e,o=i-t,c=r-e,l=s-t,f=a*a+o*o,u=c*c+l*l,d=.5/(a*l-o*c),h=e+(l*f-o*u)*d,p=t+(a*u-c*f)*d;return{x:h,y:p}}function Lr(e,t,n,i){if(i-n<=20)for(let r=n+1;r<=i;r++){let s=e[r],a=t[s],o=r-1;for(;o>=n&&t[e[o]]>a;)e[o+1]=e[o--];e[o+1]=s}else{let r=n+i>>1,s=n+1,a=i;Ns(e,r,s),t[e[n]]>t[e[i]]&&Ns(e,n,i),t[e[s]]>t[e[i]]&&Ns(e,s,i),t[e[n]]>t[e[s]]&&Ns(e,n,s);let o=e[s],c=t[o];for(;;){do s++;while(t[e[s]]<c);do a--;while(t[e[a]]>c);if(a<s)break;Ns(e,s,a)}e[n+1]=e[a],e[a]=o,i-s+1>=a-n?(Lr(e,t,s,i),Lr(e,t,n,a-1)):(Lr(e,t,n,a-1),Lr(e,t,s,i))}}function Ns(e,t,n){let i=e[t];e[t]=e[n],e[n]=i}function Bv(e){return e[0]}function zv(e){return e[1]}var Bh=1e-6,Nn=class{constructor(){this._x0=this._y0=this._x1=this._y1=null,this._=""}moveTo(t,n){this._+=`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._+="Z")}lineTo(t,n){this._+=`L${this._x1=+t},${this._y1=+n}`}arc(t,n,i){t=+t,n=+n,i=+i;let r=t+i,s=n;if(i<0)throw new Error("negative radius");this._x1===null?this._+=`M${r},${s}`:(Math.abs(this._x1-r)>Bh||Math.abs(this._y1-s)>Bh)&&(this._+="L"+r+","+s),i&&(this._+=`A${i},${i},0,1,1,${t-i},${n}A${i},${i},0,1,1,${this._x1=r},${this._y1=s}`)}rect(t,n,i,r){this._+=`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}h${+i}v${+r}h${-i}Z`}value(){return this._||null}},Os=class{constructor(){this._=[]}moveTo(t,n){this._.push([t,n])}closePath(){this._.push(this._[0].slice())}lineTo(t,n){this._.push([t,n])}value(){return this._.length?this._:null}},af=class{constructor(t,[n,i,r,s]=[0,0,960,500]){if(!((r=+r)>=(n=+n))||!((s=+s)>=(i=+i)))throw new Error("invalid bounds");this.delaunay=t,this._circumcenters=new Float64Array(t.points.length*2),this.vectors=new Float64Array(t.points.length*2),this.xmax=r,this.xmin=n,this.ymax=s,this.ymin=i,this._init()}update(){return this.delaunay.update(),this._init(),this}_init(){let{delaunay:{points:t,hull:n,triangles:i},vectors:r}=this,s,a,o=this.circumcenters=this._circumcenters.subarray(0,i.length/3*2);for(let m=0,x=0,g=i.length,T,b;m<g;m+=3,x+=2){let w=i[m]*2,y=i[m+1]*2,A=i[m+2]*2,v=t[w],k=t[w+1],I=t[y],S=t[y+1],C=t[A],P=t[A+1],R=I-v,L=S-k,D=C-v,U=P-k,F=(R*U-L*D)*2;if(Math.abs(F)<1e-9){if(s===void 0){s=a=0;for(let V of n)s+=t[V*2],a+=t[V*2+1];s/=n.length,a/=n.length}let N=1e9*Math.sign((s-v)*U-(a-k)*D);T=(v+C)/2-N*U,b=(k+P)/2+N*D}else{let N=1/F,V=R*R+L*L,G=D*D+U*U;T=v+(U*V-L*G)*N,b=k+(R*G-D*V)*N}o[x]=T,o[x+1]=b}let c=n[n.length-1],l,f=c*4,u,d=t[2*c],h,p=t[2*c+1];r.fill(0);for(let m=0;m<n.length;++m)c=n[m],l=f,u=d,h=p,f=c*4,d=t[2*c],p=t[2*c+1],r[l+2]=r[f]=h-p,r[l+3]=r[f+1]=d-u}render(t){let n=t==null?t=new Nn:void 0,{delaunay:{halfedges:i,inedges:r,hull:s},circumcenters:a,vectors:o}=this;if(s.length<=1)return null;for(let f=0,u=i.length;f<u;++f){let d=i[f];if(d<f)continue;let h=Math.floor(f/3)*2,p=Math.floor(d/3)*2,m=a[h],x=a[h+1],g=a[p],T=a[p+1];this._renderSegment(m,x,g,T,t)}let c,l=s[s.length-1];for(let f=0;f<s.length;++f){c=l,l=s[f];let u=Math.floor(r[l]/3)*2,d=a[u],h=a[u+1],p=c*4,m=this._project(d,h,o[p+2],o[p+3]);m&&this._renderSegment(d,h,m[0],m[1],t)}return n&&n.value()}renderBounds(t){let n=t==null?t=new Nn:void 0;return t.rect(this.xmin,this.ymin,this.xmax-this.xmin,this.ymax-this.ymin),n&&n.value()}renderCell(t,n){let i=n==null?n=new Nn:void 0,r=this._clip(t);if(r===null||!r.length)return;n.moveTo(r[0],r[1]);let s=r.length;for(;r[0]===r[s-2]&&r[1]===r[s-1]&&s>1;)s-=2;for(let a=2;a<s;a+=2)(r[a]!==r[a-2]||r[a+1]!==r[a-1])&&n.lineTo(r[a],r[a+1]);return n.closePath(),i&&i.value()}*cellPolygons(){let{delaunay:{points:t}}=this;for(let n=0,i=t.length/2;n<i;++n){let r=this.cellPolygon(n);r&&(r.index=n,yield r)}}cellPolygon(t){let n=new Os;return this.renderCell(t,n),n.value()}_renderSegment(t,n,i,r,s){let a,o=this._regioncode(t,n),c=this._regioncode(i,r);o===0&&c===0?(s.moveTo(t,n),s.lineTo(i,r)):(a=this._clipSegment(t,n,i,r,o,c))&&(s.moveTo(a[0],a[1]),s.lineTo(a[2],a[3]))}contains(t,n,i){return n=+n,n!==n||(i=+i,i!==i)?!1:this.delaunay._step(t,n,i)===t}*neighbors(t){let n=this._clip(t);if(n)for(let i of this.delaunay.neighbors(t)){let r=this._clip(i);if(r){t:for(let s=0,a=n.length;s<a;s+=2)for(let o=0,c=r.length;o<c;o+=2)if(n[s]===r[o]&&n[s+1]===r[o+1]&&n[(s+2)%a]===r[(o+c-2)%c]&&n[(s+3)%a]===r[(o+c-1)%c]){yield i;break t}}}}_cell(t){let{circumcenters:n,delaunay:{inedges:i,halfedges:r,triangles:s}}=this,a=i[t];if(a===-1)return null;let o=[],c=a;do{let l=Math.floor(c/3);if(o.push(n[l*2],n[l*2+1]),c=c%3===2?c-2:c+1,s[c]!==t)break;c=r[c]}while(c!==a&&c!==-1);return o}_clip(t){if(t===0&&this.delaunay.hull.length===1)return[this.xmax,this.ymin,this.xmax,this.ymax,this.xmin,this.ymax,this.xmin,this.ymin];let n=this._cell(t);if(n===null)return null;let{vectors:i}=this,r=t*4;return this._simplify(i[r]||i[r+1]?this._clipInfinite(t,n,i[r],i[r+1],i[r+2],i[r+3]):this._clipFinite(t,n))}_clipFinite(t,n){let i=n.length,r=null,s,a,o=n[i-2],c=n[i-1],l,f=this._regioncode(o,c),u,d=0;for(let h=0;h<i;h+=2)if(s=o,a=c,o=n[h],c=n[h+1],l=f,f=this._regioncode(o,c),l===0&&f===0)u=d,d=0,r?r.push(o,c):r=[o,c];else{let p,m,x,g,T;if(l===0){if((p=this._clipSegment(s,a,o,c,l,f))===null)continue;[m,x,g,T]=p}else{if((p=this._clipSegment(o,c,s,a,f,l))===null)continue;[g,T,m,x]=p,u=d,d=this._edgecode(m,x),u&&d&&this._edge(t,u,d,r,r.length),r?r.push(m,x):r=[m,x]}u=d,d=this._edgecode(g,T),u&&d&&this._edge(t,u,d,r,r.length),r?r.push(g,T):r=[g,T]}if(r)u=d,d=this._edgecode(r[0],r[1]),u&&d&&this._edge(t,u,d,r,r.length);else if(this.contains(t,(this.xmin+this.xmax)/2,(this.ymin+this.ymax)/2))return[this.xmax,this.ymin,this.xmax,this.ymax,this.xmin,this.ymax,this.xmin,this.ymin];return r}_clipSegment(t,n,i,r,s,a){let o=s<a;for(o&&([t,n,i,r,s,a]=[i,r,t,n,a,s]);;){if(s===0&&a===0)return o?[i,r,t,n]:[t,n,i,r];if(s&a)return null;let c,l,f=s||a;f&8?(c=t+(i-t)*(this.ymax-n)/(r-n),l=this.ymax):f&4?(c=t+(i-t)*(this.ymin-n)/(r-n),l=this.ymin):f&2?(l=n+(r-n)*(this.xmax-t)/(i-t),c=this.xmax):(l=n+(r-n)*(this.xmin-t)/(i-t),c=this.xmin),s?(t=c,n=l,s=this._regioncode(t,n)):(i=c,r=l,a=this._regioncode(i,r))}}_clipInfinite(t,n,i,r,s,a){let o=Array.from(n),c;if((c=this._project(o[0],o[1],i,r))&&o.unshift(c[0],c[1]),(c=this._project(o[o.length-2],o[o.length-1],s,a))&&o.push(c[0],c[1]),o=this._clipFinite(t,o))for(let l=0,f=o.length,u,d=this._edgecode(o[f-2],o[f-1]);l<f;l+=2)u=d,d=this._edgecode(o[l],o[l+1]),u&&d&&(l=this._edge(t,u,d,o,l),f=o.length);else this.contains(t,(this.xmin+this.xmax)/2,(this.ymin+this.ymax)/2)&&(o=[this.xmin,this.ymin,this.xmax,this.ymin,this.xmax,this.ymax,this.xmin,this.ymax]);return o}_edge(t,n,i,r,s){for(;n!==i;){let a,o;switch(n){case 5:n=4;continue;case 4:n=6,a=this.xmax,o=this.ymin;break;case 6:n=2;continue;case 2:n=10,a=this.xmax,o=this.ymax;break;case 10:n=8;continue;case 8:n=9,a=this.xmin,o=this.ymax;break;case 9:n=1;continue;case 1:n=5,a=this.xmin,o=this.ymin;break}(r[s]!==a||r[s+1]!==o)&&this.contains(t,a,o)&&(r.splice(s,0,a,o),s+=2)}return s}_project(t,n,i,r){let s=1/0,a,o,c;if(r<0){if(n<=this.ymin)return null;(a=(this.ymin-n)/r)<s&&(c=this.ymin,o=t+(s=a)*i)}else if(r>0){if(n>=this.ymax)return null;(a=(this.ymax-n)/r)<s&&(c=this.ymax,o=t+(s=a)*i)}if(i>0){if(t>=this.xmax)return null;(a=(this.xmax-t)/i)<s&&(o=this.xmax,c=n+(s=a)*r)}else if(i<0){if(t<=this.xmin)return null;(a=(this.xmin-t)/i)<s&&(o=this.xmin,c=n+(s=a)*r)}return[o,c]}_edgecode(t,n){return(t===this.xmin?1:t===this.xmax?2:0)|(n===this.ymin?4:n===this.ymax?8:0)}_regioncode(t,n){return(t<this.xmin?1:t>this.xmax?2:0)|(n<this.ymin?4:n>this.ymax?8:0)}_simplify(t){if(t&&t.length>4){for(let n=0;n<t.length;n+=2){let i=(n+2)%t.length,r=(n+4)%t.length;(t[n]===t[i]&&t[i]===t[r]||t[n+1]===t[i+1]&&t[i+1]===t[r+1])&&(t.splice(i,2),n-=2)}t.length||(t=null)}return t}},Hv=2*Math.PI,Ir=Math.pow;function Vv(e){return e[0]}function Gv(e){return e[1]}function Wv(e){let{triangles:t,coords:n}=e;for(let i=0;i<t.length;i+=3){let r=2*t[i],s=2*t[i+1],a=2*t[i+2];if((n[a]-n[r])*(n[s+1]-n[r+1])-(n[s]-n[r])*(n[a+1]-n[r+1])>1e-10)return!1}return!0}function qv(e,t,n){return[e+Math.sin(e+t)*n,t+Math.cos(e-t)*n]}var po=class e{static from(t,n=Vv,i=Gv,r){return new e("length"in t?Xv(t,n,i,r):Float64Array.from(Qv(t,n,i,r)))}constructor(t){this._delaunator=new ho(t),this.inedges=new Int32Array(t.length/2),this._hullIndex=new Int32Array(t.length/2),this.points=this._delaunator.coords,this._init()}update(){return this._delaunator.update(),this._init(),this}_init(){let t=this._delaunator,n=this.points;if(t.hull&&t.hull.length>2&&Wv(t)){this.collinear=Int32Array.from({length:n.length/2},(d,h)=>h).sort((d,h)=>n[2*d]-n[2*h]||n[2*d+1]-n[2*h+1]);let c=this.collinear[0],l=this.collinear[this.collinear.length-1],f=[n[2*c],n[2*c+1],n[2*l],n[2*l+1]],u=1e-8*Math.hypot(f[3]-f[1],f[2]-f[0]);for(let d=0,h=n.length/2;d<h;++d){let p=qv(n[2*d],n[2*d+1],u);n[2*d]=p[0],n[2*d+1]=p[1]}this._delaunator=new ho(n)}else delete this.collinear;let i=this.halfedges=this._delaunator.halfedges,r=this.hull=this._delaunator.hull,s=this.triangles=this._delaunator.triangles,a=this.inedges.fill(-1),o=this._hullIndex.fill(-1);for(let c=0,l=i.length;c<l;++c){let f=s[c%3===2?c-2:c+1];(i[c]===-1||a[f]===-1)&&(a[f]=c)}for(let c=0,l=r.length;c<l;++c)o[r[c]]=c;r.length<=2&&r.length>0&&(this.triangles=new Int32Array(3).fill(-1),this.halfedges=new Int32Array(3).fill(-1),this.triangles[0]=r[0],a[r[0]]=1,r.length===2&&(a[r[1]]=0,this.triangles[1]=r[1],this.triangles[2]=r[1]))}voronoi(t){return new af(this,t)}*neighbors(t){let{inedges:n,hull:i,_hullIndex:r,halfedges:s,triangles:a,collinear:o}=this;if(o){let u=o.indexOf(t);u>0&&(yield o[u-1]),u<o.length-1&&(yield o[u+1]);return}let c=n[t];if(c===-1)return;let l=c,f=-1;do{if(yield f=a[l],l=l%3===2?l-2:l+1,a[l]!==t)return;if(l=s[l],l===-1){let u=i[(r[t]+1)%i.length];u!==f&&(yield u);return}}while(l!==c)}find(t,n,i=0){if(t=+t,t!==t||(n=+n,n!==n))return-1;let r=i,s;for(;(s=this._step(i,t,n))>=0&&s!==i&&s!==r;)i=s;return s}_step(t,n,i){let{inedges:r,hull:s,_hullIndex:a,halfedges:o,triangles:c,points:l}=this;if(l.length<2)return-1;if(r[t]===-1)return(t+1)%(l.length>>1);let f=t,u=Ir(n-l[t*2],2)+Ir(i-l[t*2+1],2),d=r[t],h=d;do{let p=c[h],m=Ir(n-l[p*2],2)+Ir(i-l[p*2+1],2);if(m<u&&(u=m,f=p),h=h%3===2?h-2:h+1,c[h]!==t)break;if(h=o[h],h===-1){if(h=s[(a[t]+1)%s.length],h!==p&&Ir(n-l[h*2],2)+Ir(i-l[h*2+1],2)<u)return h;break}}while(h!==d);return f}render(t){let n=t==null?t=new Nn:void 0,{points:i,halfedges:r,triangles:s}=this;for(let a=0,o=r.length;a<o;++a){let c=r[a];if(c<a)continue;let l=s[a]*2,f=s[c]*2;t.moveTo(i[l],i[l+1]),t.lineTo(i[f],i[f+1])}return this.renderHull(t),n&&n.value()}renderPoints(t,n){n===void 0&&(!t||typeof t.moveTo!="function")&&(n=t,t=null),n=n==null?2:+n;let i=t==null?t=new Nn:void 0,{points:r}=this;for(let s=0,a=r.length&-2;s<a;s+=2){let o=r[s],c=r[s+1];t.moveTo(o+n,c),t.arc(o,c,n,0,Hv)}return i&&i.value()}renderHull(t){let n=t==null?t=new Nn:void 0,{hull:i,points:r}=this,s=i[0]*2,a=i.length;t.moveTo(r[s],r[s+1]);for(let o=1;o<a;++o){let c=2*i[o];t.lineTo(r[c],r[c+1])}return t.closePath(),n&&n.value()}hullPolygon(){let t=new Os;return this.renderHull(t),t.value()}renderTriangle(t,n){let i=n==null?n=new Nn:void 0,{points:r,triangles:s}=this,a=s[t*=3]*2,o=s[t+1]*2,c=s[t+2]*2;return n.moveTo(r[a],r[a+1]),n.lineTo(r[o],r[o+1]),n.lineTo(r[c],r[c+1]),n.closePath(),i&&i.value()}*trianglePolygons(){let{triangles:t}=this;for(let n=0,i=t.length/3;n<i;++n)yield this.trianglePolygon(n)}trianglePolygon(t){let n=new Os;return this.renderTriangle(t,n),n.value()}};function Xv(e,t,n,i){let r=e.length,s=new Float64Array(r*2);for(let a=0;a<r;++a){let o=e[a];s[a*2]=t.call(i,o,a,e),s[a*2+1]=n.call(i,o,a,e)}return s}function*Qv(e,t,n,i){let r=0;for(let s of e)yield t.call(i,s,r,e),yield n.call(i,s,r,e),++r}var{PI:Yv,cos:Be,sin:pe,abs:Zv,sqrt:zh,hypot:go,min:$r,max:xo,exp:jv}=Math,Ce=Yv*2;function re(e=17){return()=>(e=Math.imul(e,1664525)+1013904223>>>0,e/4294967296)}var Dr=$h(re(47)),Jv=e=>$r(1,xo(0,e));function Vh(){let e=document.createElement("canvas");e.width=e.height=184;let t=e.getContext("2d"),n=t.createImageData(184,184),i=re();for(let r=0;r<n.data.length;r+=4){let s=(i()+i())*.5*255;n.data[r]=s,n.data[r+1]=s,n.data[r+2]=s*.9,n.data[r+3]=190}t.putImageData(n,0,0),document.documentElement.style.setProperty("--grain","url("+e.toDataURL()+")")}function fi(e,t=0,n=0,i=0){let r=Be(e),s=pe(e),a=Be(2*e),o=pe(2*e),c=pe(3*e+.5),l=343*r+8*a+11*s,f=163*o-97*r+14*s+9*c,u=-343*s-16*o+11*r,d=326*a+97*s+14*r+27*Be(3*e+.5),h=go(u,d),p=-d/h,m=u/h,x=1.08-.22*Be(3*e-.9)+.18*pe(2*e-.3),g=72+17*pe(e*3+.56)+9*Be(5*e),T=e*2-1.29+.28*pe(3*e)+i,b=(pe(T)*t+.19*Be(T)*n)*g*x,w=(Be(T)*t+.26*pe(T)*n)*x,y=Dr(1.55*r+t*.62,1.55*s+n*.32);return b+=2.3*y+1.2*Dr(3.6*r+t,3.6*s+n*.15),[l+p*b+w*15+3*y,f+m*b-w*27+3*y]}function He(e,t,n,i,r,s=1){e.globalAlpha=s,e.fillStyle=r,e.beginPath(),e.arc(t,n,xo(.01,i),0,Ce),e.fill()}function Bn(e,t,n,i,r,s,a,o=1,c=.65,l=0,f=Ce){e.strokeStyle=a,e.lineWidth=c,e.globalAlpha=o,e.beginPath(),e.ellipse(t,n,i,r,s,l,f),e.stroke()}function zn(e,t,n,i,r){e.globalAlpha=n,e.strokeStyle=t,e.lineWidth=i,e.beginPath();for(let s=0;s<r.length;s++)s?e.lineTo(...r[s]):e.moveTo(...r[s]);e.stroke()}var Oe="#142f37",ze="#c34125",Hh="#577476",mo="#9f7851",zi="#f7f5ee";function Kv(e,t){let n=re(153),i=()=>zh(-2*Math.log(xo(1e-4,n())))*Be(Ce*n()),{s:r,w:s,x:a}=t;e.save(),Bn(e,26,-8,432,225,-.34,Oe,.28,.6),Bn(e,22,8,397,200,.16,Oe,.24,.5),e.setLineDash([1,5]),Bn(e,0,-12,470,222,-.48,Oe,.45,.85),Bn(e,211,-110,210,210,0,Oe,.4,.66),Bn(e,-208,109,212,212,0,Oe,.33,.65),e.setLineDash([]),Bn(e,211,-110,186,186,0,mo,.4,.65),Bn(e,-208,109,176,176,0,mo,.34,.65),Bn(e,30,0,530,156,-.57,ze,.42,.58,.3,3.44),e.restore();for(let[g,T]of[[-371,-128],[28,-286],[211,131],[-178,316],[437,28],[-112,-145]])zn(e,Oe,.43,.65,[[g-5,T],[g+5,T]]),zn(e,Oe,.43,.65,[[g,T-5],[g,T+5]]);let o=-a/r-60,c=(s-a)/r+60;for(let g=0;g<86;g++){let T=g/86,b=[];for(let w=0;w<=250;w++){let y=w/250,A=o+(c-o)*y,v=280-80*Math.cos((A+80)/212)-.042*A+44*pe(A/163+.2+T*1.13)-62*pe((A+200)/248)+T*65;v+=35*Dr(A/325,2+T*.51)+3*Dr(A/85,T*.5);let k=310+64*T+24*pe(A/154);b.push([A,k-15*Math.log1p(Math.exp((k-v)/15))])}zn(e,g===76?ze:Hh,g===76?.3:.07+n()*.09,g===76?.76:.38+n()*.32,b)}let l=180,f=-116,u=82,d=e.createLinearGradient(l,f-u,l+u*.5,f+u);d.addColorStop(0,"#bd3521"),d.addColorStop(.52,"#db4c2b"),d.addColorStop(1,"#ed7444"),He(e,l,f,u,d);for(let g=0;g<6800;g++){let T=Ce*n(),b=zh(n())*u;He(e,l+Be(T)*b,f+pe(T)*b,.14+n()*.85,n()>.4?"#842a14":"#ffeaca",n()*.22)}let h=[];for(let g=0;g<205;g++){let T=n()*Ce,[b,w]=fi(T,i()*.9,i());h.push([b+67*i(),w+58*i()])}let p=po.from(h);for(let g=0;g<h.length;g++){let T=h[g],b=go(T[0]-l,T[1]-f)<u;for(let w of p.neighbors(g))if(w>g){let y=h[w],A=go(y[0]-T[0],y[1]-T[1]);A<105&&zn(e,b?zi:Oe,.23*(1-A/125),.52,[T,y])}He(e,...T,.4+n()**4*2.1,b?zi:Oe,.22+n()*.46)}for(let g=0;g<6400;g++){let T=Ce*n(),b=i()*.96,[w,y]=fi(T,b,i(),.12),A=15+n()**4*70;He(e,w+i()*A,y+i()*A,.12+n()**3*.9+(n()>.989?n()*2.3:0),n()>.946?ze:Oe,.1+n()*.65)}let m=(g,T,b,w,y,A=0)=>{let v=Math.ceil((T-g)*94),k=[],I=n()*45;for(let S=0;S<=v;S++){let C=g+(T-g)*S/v,P=fi(C,b,w,y);A&&(P[0]+=Dr(I+Be(C)*6,pe(C)*6)*A,P[1]+=Dr(Be(C)*7,I+pe(C)*7)*A),k.push(P)}return k},x=e.createLinearGradient(-340,180,280,-185);x.addColorStop(0,"#0a2834"),x.addColorStop(.25,"#142f35"),x.addColorStop(.44,"#326064"),x.addColorStop(.64,"#102a35"),x.addColorStop(1,"#14353a");for(let g=0;g<42;g++){let T=(n()>.5?1:-1)*(1.02+n()*.7),b=n()*Ce;zn(e,g%9===0?ze:Oe,.14+n()*.42,g%9===0?.95:.3+n()*.42,m(b,b+1+n()*3.9,T,i()*.53,.06,3.8))}for(let g=0;g<1;g++){let T=.17,b=Ce+.17;for(let w=0;w<285;w++){let y=-1+2*w/285,A=.49*pe(9*y)+i()*.32,v=1-Zv(y),k=w%22===0?mo:x;w>155&&w<168&&(k=Hh);let I=.19+n()*.5+v*.22;y<-.38&&(I*=.54),w%23===0&&(I*=.2),zn(e,k,I,.31+n()*.6+v*.28,m(T,b,y,A,0,.47))}for(let w=0;w<160;w++){let y=.06+.12*i(),A=T+n()*(b-T);zn(e,n()>.86?zi:Oe,.17+n()*.64,.25+n()*.76,m(A,$r(b,A+n()*1.62+.2),y,i()*.37,.16,1.6))}for(let w=0;w<139;w++){let y=T+n()*(b-T),A=i()*.74;zn(e,w%12===0?mo:zi,.33+n()*.58,.25+n()*.62,m(y,$r(b,y+.06+n()**2*1.23),A,0,.02,1.55))}}for(let g=0;g<6;g++)zn(e,ze,.89-g*.09,g===0?1.94:.48,m(0,Ce,.6+g*.027,1.23,-.64,.4));for(let g=0;g<1200;g++){let T=n()*Ce,[b,w]=fi(T,i()*.66,i()*.7);He(e,b,w,.2+n()**2*1.15,n()>.23?zi:"#d2a06c",.19+n()*.68)}for(let[g,T]of[[-372,86],[283,63],[73,-201],[-126,280],[-270,-87],[118,183]])He(e,g,T,2.2,ze),Bn(e,g,T,5,5,0,ze,.67,.52);e.globalAlpha=1}var t2=[[-293,-42],[21,28],[351,-144]];function Gh(e,{onTouch:t=()=>{},reduced:n=!1}={}){let i=e.querySelector(".print"),r=e.querySelector(".flow"),s=[...e.querySelectorAll(".knot")],a=i.getContext("2d"),o=r.getContext("2d"),c=re(9),l=Array.from({length:260},(C,P)=>({t:c()*Ce,u:(c()-.5)*2,v:c()*2-1,vx:.035+c()*.065,size:.4+c()**2*1.8,red:P%7===2,alpha:.22+c()*.75})),f={},u,d,h=0,p=performance.now(),m=!1,x=null,g=-1,T;function b(){let C=e.clientWidth,P=e.clientHeight;if(!C||!P)return;let R=matchMedia("(max-width: 800px)").matches;if(C===f.w&&P===f.h&&R===f.mobile)return;let L=C*(R?.496:.704),D=P*(R?.497:.552),U=R?$r(C/894,P/723):$r(C/1610,(P-28)/758);f={w:C,h:P,x:L,y:D,s:U,mobile:R};for(let F of[a,o]){let N=$r(F===a?2.5:1.65,xo(F===a?1.6:1,devicePixelRatio),4096/C);F.canvas.width=Math.round(C*N),F.canvas.height=Math.round(P*N),F.setTransform(N*U,0,0,N*U,N*L,N*D)}Kv(a,f),s.forEach((F,N)=>{let[V,G]=t2[N];F.style.left=L+V*U+"px",F.style.top=D+G*U+"px"}),y(performance.now(),!0)}let w=()=>{o.save(),o.setTransform(1,0,0,1,0,0),o.clearRect(0,0,r.width,r.height),o.restore()};function y(C,P=!1){if(P||(u=requestAnimationFrame(y)),!P&&(m||C-h<31||!f.s))return;h=C,w();let R=(C-p)*.001;T&&(x||(x=[...T]),x=x.map((L,D)=>L+(T[D]-L)*.1));for(let L=0;L<l.length;L++){let D=l[L],U=D.t+R*D.vx,[F,N]=fi(U,D.u,D.v),V=x?go(F-x[0],N-x[1]):1e3,G=jv(-V*V/13e3);x&&(F+=.37*G*(x[0]-F),N+=.37*G*(x[1]-N)),He(o,F,N,D.size+1.13*G,D.red?ze:zi,D.alpha*(.75+.25*Be(U*4+R*1.4)))}for(let L=0;L<3;L++){let D=R*.105+1.53+L*Ce/3,U=fi(D,.6,1.23,-.64);for(let F=0;F<36;F++){let N=fi(D-.005*F,.6,1.23,-.64);He(o,...N,1.2,ze,(1-F/36)*.8)}He(o,...U,5.5,zi),He(o,...U,3.7,ze)}if(g>=0&&C-g<2100){let L=(C-g)/2100;for(let D=0;D<4;D++){let U=Jv(L*1.38-.1*D),F=Ce*U+1.98,N=fi(F,.6,1.23,-.64);He(o,...N,13-D*2,ze,.2),He(o,...N,6-D,ze,.93)}}o.globalAlpha=1}let A=new ResizeObserver(()=>{clearTimeout(d),d=setTimeout(b,95)}),v=C=>{let P=e.getBoundingClientRect();T=[(C.clientX-P.left-f.x)/f.s,(C.clientY-P.top-f.y)/f.s]},k=()=>{T=null,x=null},I=C=>{g=performance.now(),t(C)},S=new IntersectionObserver(C=>m=!C[0].isIntersecting);return b(),A.observe(e),S.observe(e),e.addEventListener("pointermove",v),e.addEventListener("pointerleave",k),e.addEventListener("click",I),n||(u=requestAnimationFrame(y)),()=>{A.disconnect(),S.disconnect(),clearTimeout(d),cancelAnimationFrame(u),e.removeEventListener("pointermove",v),e.removeEventListener("pointerleave",k),e.removeEventListener("click",I)}}var{PI:Bs,sin:Mt,cos:vn,abs:e2,pow:n2,max:WT,min:qT}=Math,Hi=2*Bs;function ui(e,t,n,i,r,s,a,o,c=0){e.save(),e.translate(t,n),e.scale(i/1400,r/542);let l=re(s*311+a*389),f="#bb3a21",u="#11383a",d=(s-1)/122,h=(a-1)/122,p={wait:.14,no:-.17,yes:.37,trade:-.33}[o]||0,m=d*1.4-h*.3,x=h*1.2+.8,g=(v,k,I=0)=>{let S=v*Hi,C=Bs*2*k+m,P=Mt(C+2*v*Bs+.5*m),R=Math.pow(Math.abs(Mt(v*Math.PI)),.65),L=78+1244*v+14*R*Mt(2*S+m),D=258+87*Mt(S+m)*R-95*Mt(1.6*S+.8)*R+p*56*R,U=(18+86*R)*(1+.54*Mt(S*2+m)),F=S*(1.36+.22*h)+.44+d*.9,N=U*1.15*vn(C+.8*Mt(2*S)),V=U*(.68+.25*vn(S*3))*Mt(C+Mt(S));return[L+N*vn(F)-V*Mt(F)+R*I*N,D+.94*(N*Mt(F)+V*vn(F))+R*I*V,P]},T=(v,k,I=1,S=1,C=!1)=>{e.beginPath();for(let[P,R]of v)e.lineTo(P,R);C&&e.closePath(),e.globalAlpha=S,e.lineWidth=I,e.strokeStyle=k,e.stroke()},b=(v,k,I,S,C=1)=>{e.beginPath(),e.arc(v,k,I,0,Hi),e.fillStyle=S,e.globalAlpha=C,e.fill()};e.lineJoin="round",e.lineCap="round";let w=v=>78+1244*(v-1)/122;T([[28,258],[1372,258]],u,1,.22);for(let v=1;v<=123;v++){let k=w(v),I=v===s||v===a?15:v%10===0?8:3;T([[k,258-I],[k,258+I]],u,1.1,.37)}for(let v of[0,1]){let[k,I]=g(.27+v*.49,.63),S=i2(43+e2(s-a)*.27,43,86);e.beginPath(),e.arc(k,I,S,0,Hi),e.globalAlpha=.22,e.lineWidth=1.2,e.setLineDash([7,5]),e.strokeStyle=u,e.stroke(),e.setLineDash([])}let y=v=>71+1258*v;function A(v,k=!1){let I=[];for(let S=0;S<=290;S++){let C=S/290,P=C*Hi,R=2*Bs*v,L=0,D=0;if(c===1)[L,D]=g(C,v,0),D=264+(D-263)*.82;else{let U=C*2-1,F=.87+.12*Mt(2.6*P+h*8),N=Math.pow(Math.max(0,Mt(Bs*C)),.44),V=P*(1+.13*d)+p,G=R+.54*Mt(P*1.8-.4)+m,J=Mt(V+1.11*G)*21+40*vn(V*.5+1.3*G);L=y(C)+(95*Mt(2*V+m-.5*G)+72*vn(1.5*V+G))*N,D=256+N*(123*Mt(V+.06+(v-.5)*x)+98*vn(V*1.91-G+m)+J)*F,c===2&&(L=y(C)+N*109*vn(R+V*1.2),D=260+N*(123*Mt(V+Mt(R-.05)*.64)+89*vn(V*2.17+m+R)+J*.65)),c===3&&(L=y(C)+N*(89*Mt(R+2*P)+70*vn(R-P)),D=263+N*(127*Mt(V+.72*Mt(R))+85*Mt(R+V*2+m))+(v-.5)*54)}I.push([L,Math.max(52,Math.min(469,260+(D-260)*.872))])}return I}for(let v=0;v<20;v++){let k=l(),I=A(k),S=.82+l()*.34;T(I.map(([C,P])=>[C,(P-260)*S+271]),u,.78,.144)}for(let v=0;v<123;v++){let k=v/122,I=A(k),S=Math.abs(k-d)<.03||Math.abs(k-h)<.024,C=S?2:1.07+1.08*n2(Mt(k*Hi+.4),4);T(I,S?f:u,C,S?.7:.52-.13*Mt(k*Hi+2.75))}for(let v of[s,a])T(A((v-1)/122),f,2.3,.97);for(let v=0;v<460;v++){let k=l()*1344+32,I=l()-.5,S=(k-20)/1380,C=262+110*Mt(S*Hi)+I*283;b(k,C,l()*1.75,v%13===0?f:u,l()*.41)}for(let[v,k]of[[s,!1],[a,!0]]){let I=w(v),S=k?33:495;e.setLineDash([5,5]),T([[I,S],[I,258]],f,1.15,.75),e.setLineDash([]);let C=I>1200?-1:1;e.fillStyle="#f6f2e6",e.globalAlpha=.94,e.fillRect(C===1?I+11:I-119,S-16,110,32),b(I,258,13,"#fcf8e9"),b(I,258,9,f),b(I,S,6.4,f),e.fillStyle=f,e.globalAlpha=1,e.font="27px Plex,monospace",e.textBaseline="middle",e.textAlign=C===1?"left":"right",e.fillText("P. "+String(v).padStart(2,"0"),I+C*18,S)}e.restore()}var i2=(e,t,n)=>Math.min(n,Math.max(t,e));var vo={title:{ink:[{glyph:"缘",wght:529,optical:[0,15,935,943],before:0},{glyph:"起",wght:515,optical:[1021,45,1968,957],before:86},{glyph:"经",wght:520,optical:[2048,19,2992,888],before:80},{glyph:"济",wght:516,optical:[3087,8,4018,941],before:95},{glyph:"学",wght:535,optical:[4109,0,5055,937],before:91}],w:5055,h:957,outline:'<path d="M732.3 117V146.2H465.7V117ZM699.9 117 738.1 76.7 817.4 143.5Q807.6 153.7 781.8 155.5L722.2 367.6H639.7L710.3 117ZM527 425.7Q577.1 466.6 609.1 519.8Q641.1 573 657.8 630.3Q674.6 687.6 677.8 741.7Q681 795.8 673.2 838.6Q665.4 881.3 648.6 905.3Q635.8 924.9 607.8 934Q579.8 943.1 535.2 943.1Q534.2 909.8 515.5 894.4Q506.5 886.9 484.9 880.4Q463.2 873.9 438.1 869.3V853.5Q457.1 854.5 481.5 856Q505.9 857.5 528 858.5Q550.1 859.5 560.5 859.5Q570.1 859.5 576 858Q581.9 856.5 585.5 850.7Q594.9 834.1 599.8 799.3Q604.7 764.5 603.3 719.1Q601.9 673.8 592.7 623.8Q583.5 573.8 564.7 524.7Q545.8 475.6 514.9 435.1ZM705.5 522.6Q720.7 590.5 751.1 648.5Q781.5 706.5 827 748.3Q872.5 790.2 931.9 810.6L930.9 821.6Q907.6 828.6 890.9 848.2Q874.1 867.8 867.3 900.3Q811.7 864.1 776.9 811.9Q742 759.7 721.6 689.2Q701.3 618.6 689.5 527.4ZM595.9 538.9Q561.5 572.3 513.1 606.8Q464.7 641.2 410.3 671.9Q355.9 702.6 302.5 725.1L295.3 711Q342.5 682.2 389.4 641.7Q436.4 601.3 477.4 555.3Q518.4 509.3 544.5 465.1ZM633.5 662.9Q589.8 705.3 529.7 748.9Q469.6 792.6 400.5 830.4Q331.4 868.3 259.8 893.6L254 879.6Q321.2 843.6 386.5 792.9Q451.8 742.2 507.4 684Q562.9 625.8 601.1 569.4ZM881.4 472.4Q872.4 484.4 849.4 475.4Q825.6 490 787.1 510.5Q748.7 531.1 703.7 551.1Q658.7 571.2 615.2 584.9L608.3 575Q640.4 551.2 676.2 517.9Q712 484.7 743.6 452.5Q775.1 420.3 792.7 398.9ZM655.1 363.2Q601.3 434.2 511.1 485.3Q421 536.4 311.3 568.9L303.3 554.2Q381.2 516.4 443.9 462Q506.5 407.6 544.6 347.2H655.1ZM847.8 280.9Q847.8 280.9 856.6 288.4Q865.4 295.9 879 307.9Q892.6 319.9 907.6 334Q922.5 348 934.5 360.4Q930.9 376.4 908.1 376.4H317.9L309.9 347.2H799.5ZM572.5 34.2Q570.5 44.2 559.8 52Q549.1 59.8 526.1 57.6L539.1 39.8Q533.6 60 523.9 88.9Q514.2 117.8 503 149.9Q491.8 182 481.2 211.2Q470.6 240.4 462.1 262.2H467.6L442 288.1L368.5 240.4Q377.4 233.4 390.9 225.7Q404.4 217.9 415.4 215.1L386.9 244.2Q395.9 223.6 406.9 193.6Q417.9 163.6 428.9 130.6Q439.9 97.6 449 67Q458.1 36.4 463.3 15ZM712.6 233.6V262.8H440.6V233.6ZM365.3 254.1Q360.8 262.9 345.8 266.7Q330.9 270.5 307.1 260.5L335.6 253.3Q314.3 288.5 281.6 332.7Q248.9 376.9 209.5 422.6Q170.1 468.2 128.3 510.6Q86.4 553 46.6 584.5L45 573.1H89.1Q85.1 610.8 72.7 632.6Q60.3 654.3 45.3 660.3L4.2 559.7Q4.2 559.7 16.5 556.6Q28.8 553.5 34.4 549.3Q65 520.7 98.5 476.4Q132 432.2 163.9 381Q195.7 329.8 221.4 280.8Q247.1 231.8 261.5 194.4ZM268.8 63.6Q264.8 73 250.8 78.9Q236.8 84.8 211.6 76.4L240.5 68Q219.2 107.1 185.7 155.8Q152.1 204.5 113.9 250.6Q75.7 296.8 40.2 329.2L39.1 317.8H82.3Q78.8 355.1 66.8 376.4Q54.9 397.8 39.7 403.8L0 305.4Q0 305.4 10.4 302.3Q20.8 299.2 26 295.4Q44.4 274.2 64.3 239.7Q84.2 205.2 102.3 165.3Q120.4 125.4 134.8 87.1Q149.1 48.8 156.5 20.6ZM0.2 783.5Q29 773.9 77.9 755.8Q126.9 737.7 186.5 713.7Q246.1 689.7 307 663.7L311.8 676.3Q272.8 708.7 215.2 753.7Q157.6 798.7 78.7 852.2Q77.3 861.6 72.3 869.2Q67.3 876.8 59.5 880.2ZM19.4 562.5Q44.8 559.3 88.7 552.4Q132.5 545.5 186.6 535.6Q240.8 525.7 296.2 514.9L299 528.9Q262.2 547.4 195.8 579.4Q129.4 611.5 52.3 643.9ZM13.2 308Q36 307.6 73.4 305.9Q110.8 304.2 156.9 300.9Q202.9 297.5 249.9 293.7L250.9 308.3Q231.3 316.9 198.8 330.9Q166.3 344.8 126.6 360.2Q86.9 375.6 44.9 390.8Z"/><path d="M1526.7 116.2H1869.3V144.4H1535.7ZM1804.1 116.2H1793.7L1835.6 70.8L1926.5 138.7Q1921.5 145 1910.1 150.8Q1898.7 156.6 1883.5 159.6V435.7Q1883.5 438.6 1871.9 443.7Q1860.3 448.8 1845.1 453.2Q1829.9 457.6 1816.6 457.6H1804.1ZM1581.5 365.3H1853.9V393.5H1581.5ZM1546.8 365.3V330.5V328.5L1636.5 365.3H1623.7V670.5Q1623.7 681.6 1630.7 685.5Q1637.8 689.5 1664.2 689.5H1761Q1792 689.5 1815.7 689.2Q1839.4 688.8 1848.7 687.9Q1858.1 686.9 1862.3 684.7Q1866.6 682.6 1870 675.3Q1876.5 663.3 1885 628.7Q1893.5 594.2 1903.9 551.9H1916.8L1919.2 680Q1937.4 686.2 1943.3 693.6Q1949.3 701.1 1949.3 712.1Q1949.3 729.3 1933.9 740Q1918.5 750.7 1876.7 755.8Q1835 761 1756.2 761H1648.5Q1606.4 761 1584.4 754.3Q1562.5 747.7 1554.6 731.3Q1546.8 715 1546.8 686ZM1150.8 633.4Q1176 706.9 1209.3 750.9Q1242.6 795 1287.8 817.1Q1333.1 839.1 1394.2 846.4Q1455.3 853.7 1534.8 853.7Q1564.5 853.7 1607.6 853.7Q1650.7 853.7 1700.4 853.7Q1750.1 853.7 1800.1 853.3Q1850.1 852.8 1893.9 852.3Q1937.7 851.8 1967.8 850.8V863.8Q1943.8 868.5 1931.6 886.2Q1919.5 903.9 1917.9 927.8Q1886.5 927.8 1835.4 927.8Q1784.2 927.8 1727.4 927.8Q1670.5 927.8 1618.7 927.8Q1566.8 927.8 1532.5 927.8Q1448.5 927.8 1385.1 916.1Q1321.7 904.4 1274.9 874Q1228.1 843.5 1195 786.9Q1161.9 730.3 1137.8 640.3ZM1246 45 1359.9 55.8Q1358.9 65.2 1351 72.1Q1343.2 78.9 1325.5 81.9V395.8H1246ZM1071.7 196.7H1377.4L1424.2 136.2Q1424.2 136.2 1439.4 148.1Q1454.5 160.1 1475.3 177.2Q1496 194.3 1512.1 209.8Q1508.7 225.6 1486 225.6H1079.7ZM1033 378.8H1396.8L1445 315.6Q1445 315.6 1460.2 327.9Q1475.3 340.2 1496.3 357.7Q1517.2 375.2 1533.9 391.3Q1529.9 407.1 1507.1 407.1H1041ZM1295.1 593.3H1393.8L1441 528.7Q1441 528.7 1449.7 536.3Q1458.4 543.9 1472 555.6Q1485.6 567.3 1500.4 580.8Q1515.2 594.3 1527.1 606.4Q1523.5 622.2 1500.7 622.2H1295.1ZM1110 478.7 1224.3 497.3Q1222 508.2 1213 514.5Q1204 520.7 1187.2 522.3Q1183.8 577.8 1174.9 637.3Q1166 696.8 1149 754.7Q1132 812.5 1103.4 864.2Q1074.9 915.9 1031.1 956.5L1020.5 945.4Q1049 900.5 1067.3 844.1Q1085.5 787.8 1095.6 725.5Q1105.7 663.2 1108.8 600.2Q1111.9 537.1 1110 478.7ZM1264.1 413.4 1377.4 425.9Q1375.8 435.7 1367.8 442.8Q1359.8 449.9 1341 452.9V873.4L1264.1 832.8Z"/><path d="M2898.9 782.9Q2898.9 782.9 2908.2 790.3Q2917.5 797.7 2932.2 809.3Q2947 821 2963 834.3Q2979 847.6 2992.3 860.2Q2988.3 876.2 2965.5 876.2H2373.7L2365.7 847H2848ZM2664.8 309.1Q2755.8 316.8 2817.8 335.6Q2879.8 354.3 2917 378.2Q2954.2 402.1 2970.4 426.1Q2986.6 450.1 2985 469.1Q2983.4 488.1 2967.8 497.7Q2952.3 507.3 2926.9 501.9Q2905.4 480.4 2873.3 455.5Q2841.1 430.6 2803.4 405.3Q2765.7 380 2727.7 358.4Q2689.7 336.7 2657 321.1ZM2765.9 101.7 2822.1 50 2911.2 129.6Q2906 137.4 2896.5 139.8Q2887.1 142.2 2868 142.9Q2817.5 217.1 2742.6 287.1Q2667.8 357.1 2574.8 415.2Q2481.8 473.3 2375.4 514.8L2365.7 500.6Q2428.4 464.6 2489.7 418.6Q2551 372.6 2605.8 320Q2660.6 267.4 2704.5 211.9Q2748.5 156.4 2777.1 101.7ZM2824.6 101.7V131H2434.4L2425.3 101.7ZM2719.6 560.7V861.4L2634.8 861.3V560.7ZM2836.9 491.3Q2836.9 491.3 2852.9 503.6Q2868.9 515.9 2890.3 533.9Q2911.8 551.8 2929.6 568.1Q2925.6 584.1 2902.7 584.1H2451.9L2443.9 554.9H2787ZM2471.2 255.7Q2466.2 264.5 2450.6 267.5Q2435.1 270.4 2412.7 259L2442.1 252.6Q2416.5 288.2 2377.1 332.3Q2337.8 376.3 2289.7 422Q2241.6 467.7 2191.7 509.3Q2141.7 550.9 2094.7 582.5L2092.9 571.7H2139.7Q2135.7 612.2 2122.4 635Q2109.1 657.8 2092 664.5L2050 557Q2050 557 2063.1 553.9Q2076.2 550.8 2082.5 545.6Q2118.7 518.1 2159.9 473.7Q2201.1 429.3 2240.4 377.9Q2279.7 326.5 2311.5 276.7Q2343.2 226.8 2361.1 189.5ZM2367.6 74Q2363.6 83.4 2349.1 87.9Q2334.5 92.4 2310.3 83.2L2339.9 76.5Q2320.5 104.5 2291.9 138.4Q2263.3 172.2 2229.2 206.4Q2195.1 240.5 2159.7 271.5Q2124.4 302.5 2091.7 325.2L2090.5 314.2H2137.5Q2133.9 354.7 2121.2 378.2Q2108.5 401.7 2091.4 408.4L2047.8 301.1Q2047.8 301.1 2059.5 298Q2071.2 294.9 2077.1 290.8Q2101.1 270.7 2127.1 236.7Q2153.2 202.8 2177.6 163.5Q2202 124.2 2221.4 86Q2240.9 47.8 2251.5 19ZM2050.9 776.8Q2085.8 771.2 2146.5 759Q2207.1 746.8 2282.3 729.6Q2357.5 712.4 2434.4 693.4L2437.6 706.7Q2384.6 735.9 2306.7 775.8Q2228.8 815.6 2121.9 862.4Q2119.2 871.8 2112.4 878.6Q2105.6 885.4 2097.4 887.8ZM2062.9 563Q2093.8 560.8 2147.7 555.5Q2201.6 550.1 2269 542.4Q2336.4 534.8 2407.5 526.5L2409.3 540.6Q2363.6 558.5 2282.5 588.4Q2201.4 618.4 2102.4 648.4ZM2064.1 306.9Q2090.6 306.9 2136.8 305.8Q2183 304.7 2240.5 302.9Q2298 301.1 2357.6 298.5L2358.2 312.8Q2332.9 322.1 2292.7 335.7Q2252.4 349.4 2202.3 365.2Q2152.3 381 2097.3 396.8Z"/><path d="M3593.6 8Q3644 19.6 3672.6 38Q3701.3 56.4 3712.4 76.4Q3723.6 96.5 3721.5 114.7Q3719.5 132.8 3708 144.2Q3696.5 155.6 3679.6 156.2Q3662.7 156.7 3644.2 142.3Q3642.1 109.3 3624 73.2Q3605.8 37.2 3583.5 14.8ZM3875.3 158.8Q3816.3 312.8 3678.9 404.8Q3541.5 496.7 3334.6 540.7L3328.8 526.6Q3505.3 470.7 3618 379.1Q3730.8 287.5 3771.7 158.8ZM3610 515.8Q3608.3 525.2 3601.2 531.7Q3594 538.2 3576.3 540.5V641.2Q3575.3 682.4 3565.3 725.2Q3555.3 767.9 3529.2 807.9Q3503.2 847.9 3454.7 882.1Q3406.2 916.4 3327.8 941.4L3318.5 928.7Q3393.7 891.3 3431.9 843.7Q3470.2 796.2 3483.4 743.5Q3496.6 690.8 3496.6 639.2V504.2ZM3865.7 516.6Q3864.7 526.6 3856.6 533.7Q3848.4 540.9 3828.7 543.3V915Q3828.7 918.4 3818.9 924.2Q3809.1 930.1 3794 934.5Q3778.9 939 3762.6 939H3747.8V504.7ZM3512.1 162.9Q3541 230.2 3588.7 278.2Q3636.3 326.1 3701.1 357.7Q3765.8 389.3 3845.7 408Q3925.5 426.6 4018.1 435.5L4017.5 446.2Q3992.2 452.1 3975.7 471Q3959.3 489.9 3952.3 518.7Q3832.3 495.4 3742.9 454.7Q3653.4 413.9 3592.7 345.9Q3532 277.9 3496.4 172.1ZM3916.9 92.4Q3916.9 92.4 3926.4 100.1Q3935.8 107.8 3950.5 119.8Q3965.2 131.8 3981 145.4Q3996.9 159.1 4010.2 172Q4006.2 187.9 3983.5 187.9H3377.5L3369.5 158.8H3866ZM3148.9 651.6Q3158.4 651.6 3163 649.1Q3167.5 646.6 3175.3 631Q3181.1 620.6 3185.7 610.6Q3190.2 600.7 3199.4 579.9Q3208.6 559.1 3226.2 518.2Q3243.9 477.2 3274.2 405.9Q3304.5 334.6 3352.3 222.5L3370.4 226.7Q3359.3 261.1 3345.6 305.1Q3331.9 349.1 3317.3 395.4Q3302.7 441.7 3289.7 484.1Q3276.7 526.4 3267.2 557.8Q3257.7 589.2 3254.1 603.9Q3248.3 627 3244.3 649.7Q3240.3 672.4 3240.7 690.7Q3241 708.4 3246.1 726.4Q3251.1 744.4 3257.5 764.5Q3264 784.6 3268.3 809.2Q3272.6 833.9 3271 865.1Q3270 899.3 3252.5 919.3Q3235 939.3 3205.7 939.3Q3191 939.3 3180.3 926.8Q3169.6 914.3 3166.6 889.3Q3174.5 837.2 3175.2 794.4Q3176 751.5 3170.9 723Q3165.8 694.5 3154.4 687.1Q3144.4 679.7 3132.9 676.7Q3121.5 673.6 3105.5 672.6V651.6Q3105.5 651.6 3114 651.6Q3122.5 651.6 3133.2 651.6Q3143.9 651.6 3148.9 651.6ZM3096.2 253.9Q3153.5 259.3 3189 274Q3224.4 288.7 3241.3 308.5Q3258.1 328.2 3260.6 347.1Q3263 366 3253.8 379.8Q3244.6 393.6 3227.7 396.9Q3210.7 400.2 3190 388.2Q3183.1 365.2 3166.1 341.5Q3149.1 317.9 3128.4 297Q3107.6 276 3087.3 262ZM3174.6 30.9Q3235.5 38.3 3273 55Q3310.4 71.7 3328.2 92.9Q3346 114.2 3348.3 134.3Q3350.7 154.4 3341.4 168.7Q3332.2 182.9 3315 186.5Q3297.7 190 3276.6 177.6Q3268.1 152.6 3250.1 126.9Q3232 101.1 3209.5 78.4Q3186.9 55.6 3165.7 39.6Z"/><path d="M4284.1 359.1H4766V388.6H4293.3ZM4112.7 594H4883L4941.2 520.5Q4941.2 520.5 4951.9 528.9Q4962.5 537.4 4979.3 550.6Q4996 563.8 5013.9 578.8Q5031.9 593.7 5047 607.3Q5042.9 622.9 5018.9 622.9H4121.4ZM4534.7 487.2 4660.5 499.4Q4657.4 520.2 4625.7 525V817.9Q4625.7 850.8 4616.2 875.5Q4606.8 900.2 4576.7 915.2Q4546.7 930.3 4483 936.6Q4479.6 915.1 4473 899.1Q4466.5 883.1 4452.4 872.5Q4437 861.3 4411.9 853.3Q4386.7 845.3 4341.2 838.8V824.3Q4341.2 824.3 4355.7 825.3Q4370.1 826.3 4392.6 827.5Q4415.1 828.8 4439.1 830.3Q4463 831.8 4482.3 832.8Q4501.6 833.8 4509.2 833.8Q4524.4 833.8 4529.5 829.2Q4534.7 824.5 4534.7 812.7ZM4229.7 218.8H4963.9V248.2H4229.7ZM4212.1 148.5 4228.5 147.5Q4253 211.3 4252.1 260.5Q4251.2 309.7 4234.5 342.3Q4217.8 374.8 4194.9 390.4Q4172.7 405.8 4147.5 404.5Q4122.3 403.2 4112.9 382.1Q4104.5 361.7 4114.3 344.7Q4124.1 327.7 4142.7 317.5Q4173.7 298 4196.1 251.6Q4218.5 205.1 4212.1 148.5ZM4916 218.8H4904.8L4959.3 164.7L5054.8 255Q5049.3 261.4 5040 263.6Q5030.8 265.7 5014.7 266.7Q4996.8 283.7 4970.2 303.6Q4943.6 323.5 4914.9 341.9Q4886.2 360.3 4861.3 374L4850.8 366.6Q4862.5 346.6 4874.9 319.7Q4887.4 292.8 4898.5 265.7Q4909.6 238.5 4916 218.8ZM4271.9 15.7Q4331 32.9 4365.9 57.1Q4400.8 81.4 4416.3 106.5Q4431.9 131.7 4431.7 153.8Q4431.5 175.9 4420 190Q4408.5 204.2 4390.5 206.3Q4372.5 208.4 4351.7 192.4Q4347.4 163.7 4333.2 132.6Q4319 101.6 4300 72.8Q4280.9 44 4261.4 22.5ZM4501.3 0Q4558.5 21.3 4590.5 48Q4622.6 74.7 4634.8 101.1Q4647 127.6 4644.3 150Q4641.5 172.4 4628.4 185.7Q4615.2 199.1 4596.2 199.3Q4577.1 199.4 4557.2 181.6Q4557 151.7 4546.9 120.1Q4536.8 88.5 4521.8 58.7Q4506.7 28.9 4490.1 6.4ZM4810.1 2.4 4934.3 46.9Q4930.2 55.6 4920.9 60.3Q4911.5 65.1 4894.2 63.7Q4861.1 103.3 4810.6 151.2Q4760 199.1 4708.4 236H4684.6Q4707.3 203.4 4730.6 162.7Q4753.8 122 4774.8 79.6Q4795.7 37.3 4810.1 2.4ZM4736.7 359.1H4724.5L4778.4 308.9L4867.9 393.9Q4862.4 399.8 4852.8 401.7Q4843.3 403.7 4826 405.1Q4797.5 423.6 4756 445.5Q4714.5 467.4 4670.8 487.1Q4627 506.9 4591 521.3L4580.6 512.3Q4605.3 492.5 4635.6 465.1Q4665.8 437.7 4693.1 409Q4720.5 380.3 4736.7 359.1Z"/>'},leaf:{ink:[{glyph:"第",wght:490,optical:[0,18,927,940],before:0},{glyph:"页",wght:504,optical:[967,27,1881,950],before:40}],w:1881,h:950,outline:'<path d="M836.9 76.7Q836.9 76.7 846.1 83.9Q855.3 91.1 869.4 102.3Q883.5 113.6 899.1 126.6Q914.7 139.7 927.1 152.1Q923.1 168.1 901 168.1H546V138.8H787.5ZM406.6 83.4Q406.6 83.4 420.5 94.6Q434.4 105.9 453.2 122.3Q472 138.7 487.4 153.8Q483.4 169.8 461.7 169.8H154.7V140.5H362.3ZM639.8 152.1Q687.4 163 714.8 179.8Q742.3 196.7 752.9 215.4Q763.6 234.1 761.8 251.1Q760 268.2 749.7 278.5Q739.4 288.9 723.7 289.5Q708 290.1 690.9 276.7Q689 245.7 670.5 212.7Q652 179.7 629.8 159.1ZM665.1 57.1Q662.1 65.1 652.9 70.9Q643.7 76.8 627.4 75.8Q593.8 145.9 548.8 204.6Q503.7 263.3 453.4 301.6L439.5 291.6Q472.4 242.5 502.8 169.4Q533.2 96.4 552.1 19ZM233.6 153.1Q280.6 168 307.4 187.7Q334.1 207.4 344.3 227.3Q354.4 247.2 352 264.5Q349.5 281.7 338.7 291.9Q327.8 302.1 312.5 302Q297.1 301.9 281 287.8Q280.1 254.7 262.1 218.7Q244.2 182.7 223 159.7ZM274.1 56.3Q270.1 64.3 260.8 69.7Q251.5 75 235.1 74Q192.9 161.2 134.7 231Q76.6 300.8 12.6 346.1L0 335.5Q31.3 298.4 61.9 248.1Q92.4 197.9 118.9 138.8Q145.3 79.7 163.5 18ZM238.4 471.1H209.5L219.3 465.4Q215.3 488.4 208.1 522.4Q200.9 556.4 192.5 590.6Q184 624.7 177.3 649H186.3L151.8 686L72 628.9Q83 621.1 99.8 613.7Q116.7 606.3 130.1 604L104.2 639Q109.6 621 115.6 594.1Q121.6 567.2 127.9 536.9Q134.2 506.7 139.6 478Q144.9 449.3 147.6 428ZM493.5 637Q417.6 735.7 292.6 809Q167.6 882.4 13.7 927L5 910.4Q88.7 876.7 163 831.2Q237.2 785.6 297.7 731.7Q358.2 677.8 399.3 621H493.5ZM505.2 916.9Q504.8 921 487.1 930.6Q469.3 940.1 438.9 940.1H425.3V322.1H505.2ZM816.4 621V650.3H146L153.3 621ZM764.4 471.1V500.4H179.9L187.2 471.1ZM766.3 621 808.8 579 890.5 645.9Q885.8 651.6 876.1 655.1Q866.5 658.6 851.5 660.6Q844.1 744 826.3 795.7Q808.5 847.5 778.7 867.9Q760.6 879.6 735.3 886.4Q710.1 893.2 679.5 893.2Q679.8 876.7 676.5 862.5Q673.1 848.3 662.4 840.2Q652.4 832.1 630.4 825.1Q608.4 818 582 813.6L582.7 798.4Q600.7 799.4 624.5 801Q648.3 802.7 669.3 804Q690.3 805.3 699.3 805.3Q711.6 805.3 718.6 804Q725.5 802.7 731.5 798Q745.1 786.8 757.6 740.4Q770 694.1 776.3 621ZM769.9 322.1V351.4H97L88 322.1ZM717.1 322.1 756.5 280 841.9 344.2Q837.9 349.2 827.8 354.6Q817.6 359.9 804.3 362.2V532.3Q804.3 535.6 793.3 541.2Q782.3 546.7 767.4 551.4Q752.6 556.1 739 556.1H726.5V322.1Z"/><path d="M1504.1 386.5Q1502.7 396.6 1495 403.6Q1487.3 410.6 1470.3 412.6Q1468.3 481 1464.6 541.1Q1461 601.2 1447.9 652.7Q1434.9 704.3 1405.2 748.7Q1375.6 793.1 1321.8 829.8Q1268.1 866.4 1183.6 896.2Q1099.2 926 975.6 949.9L967.1 933.1Q1096.9 899.9 1177 859.7Q1257.2 819.6 1300.3 770.3Q1343.3 721 1361 661.7Q1378.7 602.4 1381.2 531.2Q1383.6 460 1384.3 375.3ZM1451.4 710.8Q1562.7 727.4 1638.8 752.4Q1714.9 777.3 1761.3 805.5Q1807.7 833.6 1829.5 860.4Q1851.3 887.1 1851.9 907.8Q1852.5 928.5 1837 938.8Q1821.4 949.2 1795 944.4Q1767.1 918.2 1724.7 888Q1682.3 857.8 1633.1 827.3Q1583.8 796.8 1534.9 769.8Q1485.9 742.7 1443.5 724ZM1203 711.9Q1203 715.7 1192.9 722.9Q1182.8 730.2 1166.9 735.4Q1151 740.6 1133 740.6H1119.9V275.8V237L1209.5 275.8H1675.6V305.1H1203ZM1639.4 275.8 1680.6 230.9 1768.1 298.5Q1764.1 303.5 1754.5 308.2Q1744.9 312.9 1731.6 315.2V696Q1731.6 699.4 1719.8 705.4Q1708 711.3 1692 716.1Q1676 720.9 1661.7 720.9H1648.4V275.8ZM1467.5 94.3Q1452.4 127 1432.7 164.7Q1413 202.3 1392.7 236.1Q1372.5 269.8 1354 294.1H1332.3Q1337.1 270.1 1341.6 234.7Q1346 199.2 1350.1 161.4Q1354.2 123.7 1356.8 94.3ZM1781.8 27Q1781.8 27 1791.8 34.8Q1801.9 42.7 1817.2 54.6Q1832.6 66.5 1849.6 80.4Q1866.6 94.4 1880.9 107.6Q1876.9 123.6 1853.4 123.6H989.7L981.1 94.3H1728.2Z"/>'}};var Ve='"YQSerif","Songti SC","Noto Serif CJK SC",serif',_n='"PingFang SC","Noto Sans CJK SC","Microsoft YaHei",sans-serif',Wh='"Garamond","Times New Roman",serif',di="#113336",Re="#385d59";var Vi="#ac341b",Gi;function s2(){if(Gi)return Gi;Gi=document.createElement("canvas"),Gi.width=256,Gi.height=256;let e=Gi.getContext("2d"),t=re(402),n=e.createImageData(256,256);for(let i=0;i<n.data.length;i+=4){let r=Math.round((t()+t()-.8)*2.9);n.data[i]=247-r,n.data[i+1]=243-r,n.data[i+2]=231-r,n.data[i+3]=255}return e.putImageData(n,0,0),Gi}function qh(e){return typeof Intl.Segmenter=="function"?Array.from(new Intl.Segmenter("zh-Hans",{granularity:"grapheme"}).segment(e),t=>t.segment):Array.from(e)}function of(e,t,n){let i=[],r="",s=/^[，。、；：！？」）》』】.,!?]/u,a=/[「（《『【]$/u,c=(t.match(/(?:[0-9]+(?:[.,:/-][0-9]+)*)(?: ?(?:元|单|次|分钟|小时|页|人|笔|个|条|%|％))?|[A-Za-z]+|[^A-Za-z0-9]+?(?=[A-Za-z0-9]|$)/gu)||[t]).flatMap(l=>/^[0-9A-Za-z]/.test(l)&&e.measureText(l).width<n?[l]:qh(l));for(let l of c)if(!(!r&&l===" "))if(r&&e.measureText(r+l).width>n){if(l===" "){i.push(r),r="";continue}if(s.test(l)&&e.measureText(r+l).width<=n+12){i.push(r+l),r="";continue}let f="";if(s.test(l)||a.test(r)){let u=qh(r);f=u.pop()||"",r=u.join("");let d=r.match(/(?:[0-9]+[.,:]?)+ ?(?:分|个|笔)?$/u);d&&(f=d[0]+f,r=r.slice(0,-d[0].length))}i.push(r),r=f+l}else r+=l;return r&&i.push(r),i}function lf(e){let t=xt(e),n=t.kind==="lab"?[["首轮预判","我猜乙会"+t.firstChoice+"。甲只补救，退回 20 单，用了 204 分钟。乙先人审再写用例，退回 1 单，用了 240 分钟。"],["换个对照",t.bet+t.proof]]:[[t.demo==="rack"?"验收目标":t.demo==="shift"?"查表规则":t.demo==="call"?"检验假设":"原先的判断",t.bet],[t.demo==="rack"?"试验单重放":t.demo==="shift"?"换班重放":t.demo==="call"?"清晨重放":"看到的证据",t.proof]],i=t.demo==="rack"?"交班试验单　·　收进读本可按原顺序重放":t.demo==="call"?"只按客房响铃分辨新旧总机":t.demo==="shift"?"交接目标　·　换班后十二张全部自动写对":t.kind==="story"?"对照这句话":t.count+" 单同批对照　·　"+In[t.aim];return{seq:n,mark:i,question:t.doubt}}async function _o(e,t,n=0){document.fonts&&await Promise.allSettled(["485 48px YQSerif","550 66px YQSerif","500 60px Garamond","italic 500 42px Garamond","26px Plex"].map(i=>document.fonts.load(i,"缘起经济学124"))),a2(e,t,n)}function a2(e,t,n=0){let i=xt(t),{seq:r,mark:s,question:a}=lf(t),o=tf,c=ef;e.width=o,e.height=c;let l=e.getContext("2d",{alpha:!1}),f=110,u=o-f,d=u-f;l.fillStyle=l.createPattern(s2(),"repeat"),l.fillRect(0,0,o,c),l.textBaseline="alphabetic";let h=(P,R,L,D,U=Ve,F="480",N=di,V="left",G=null)=>{l.font=F+" "+D+"px "+U,l.textAlign=V,l.fillStyle=N,G!==null?l.fillText(P,R,L,G):l.fillText(P,R,L)},p=(P,R=1,L=f,D=u,U="#7f9186")=>{l.beginPath(),l.moveTo(L,P),l.lineTo(D,P),l.strokeStyle=U,l.lineWidth=R,l.stroke()},m=(P,R,L,D)=>h(P,R,L,D,_n,"400",Re),x=(P,R,L,D)=>h(P,R,L,D,_n,"500",Vi);l.save(),l.translate(f,111),l.scale(.051,.051),l.fillStyle=di;for(let P of vo.title.outline.matchAll(/d="([^"]+)"/g))l.fill(new Path2D(P[1]));if(l.restore(),h("A Field Letter",f+294,156,43,Wh,"italic 500",Re),h(Ln(t)?"教学演算":"读者续页",u-202,156,35,Ve,"500",Re,"right"),h("124",u,166,114,Wh,"500",Vi,"right"),p(206,2),t.kind==="rack"){let P=t.tests.length,R=P>4?348:P>2?373:391,L=Math.min(123,(724-R)/P),D=Math.min(42,L*.55);m("五楼　/　逐间取消叫醒",f,277,34),h("每行一轮　·　从左至右",u,277,30,_n,"400",Re,"right");let U=N=>f+163+96*N,F="Plex,monospace";h("顺位",f,R-18,26,_n,"500",Vi);for(let N=0;N<13;N++)h(O(N+1),U(N),R-18,26,F,"400",Vi,"center");p(R,1.85),t.tests.forEach((N,V)=>{let G=R+(V+.5)*L;h("轮 "+O(V+1),f,G+10,29,_n,"500",Re);for(let J=0;J<13;J++){let mt=U(J);if(N[J]){let te=Math.min(L*.8,73),W=85;l.beginPath(),l.roundRect(mt-W/2,G-te/2,W,te,Math.min(19,te*.28)),l.fillStyle=N[J]==="D"?Vi:"#154745",l.fill(),h(String(Rn(N[J])),mt,G+D*.35,D,F,"400","#fff3db","center",W-10)}else p(G,1.6,mt-10,mt+10)}p(R+(V+1)*L,1.4)}),P<=2&&m("513 为借来的模拟房。每轮重新预约，误响按房号记。",f,720,28)}else ui(l,100,242,1400,500,t.from,t.to,i.tone,n);let g=P=>"P. "+O(P)+"　"+K[P-1].title;h(g(i.from),f,802,32,_n,"400",Re,"left",d*.445),h(g(i.to),u,802,32,_n,"400",Re,"right",d*.445),h("↔",o/2,804,38,Ve,"500",Vi,"center"),p(850,1.5);let T=Ln(t)?"模拟数据　·　独立于讲义":t.first?"事前写下　·　"+t.since:"事后回看　·　"+t.since;m(T,f,915,31),h(t.when.replaceAll("-"," . "),u,915,29,"Plex,monospace","400",Re,"right");let b=null;for(let P=0;P<16;P++){let R=74-P*1.85,L=41-P*.94;l.font="545 "+R+"px "+Ve;let D=of(l,i.name,d-8);l.font="455 "+L+"px "+Ve;let U=r.map(([V,G])=>[V,of(l,G,d-230)]);a&&U.push(["尚待追问",of(l,a,d-230)]);let F=U.reduce((V,[G,J])=>V+J.length,0),N=D.length*R*1.29+F*L*1.56+U.length*43+(i.kind==="story"?188:242)+92;if(b={h1:R,body:L,title:D,content:U,height:N},N<1080)break}let{h1:w,body:y,title:A,content:v,height:k}=b,I=Math.max(0,Math.min(56,(1080-k)/(v.length+3))),S=942+I*.66;A.forEach(P=>{S+=w*1.29,h(P,f,S,w,Ve,"545",di,"left",d)}),S+=35+I;for(let[P,[R,L]]of v.entries()){if(P===2)break;x(R,f,S+y*1.29,y*.91);for(let D of L)S+=y*1.49,h(D,f+230,S,y,Ve,"455",di,"left",d-230);S+=42+I}if(S+=10,p(S,1.6),m(s,f,S+61,31),h(i.judgment,u,S+63,36,Ve,"560",Vi,"right"),i.kind!=="story"?(h("工时",f,S+151,33,_n,"400",Re),h(i.oldTime+" → "+i.newTime+" 分钟",f+117,S+155,42,Ve,"570",di,"left",590),h("退回",f+770,S+151,33,_n,"400",Re),h(i.oldFails+" → "+i.newFails+" 单",f+890,S+155,42,Ve,"570",di,"left",480)):h(i.reason,f,S+150,46,Ve,"520",di),S+=206,p(S,1.6),a){S+=31+I,x(v[2][0],f,S+y*1.34,y*.91);for(let P of v[2][1])S+=y*1.5,h(P,f+230,S,y,Ve,"455",di,"left",d-230);S+=12}return p(2076,1.8),h("№ "+i.id,f,2133,25,"Plex,monospace","400",Re),i.parent&&h("↳ "+i.parent,f+458,2133,25,"Plex,monospace","400",Re),h("原图可在「收一页」中读回",u,2133,28,_n,"400",Re,"right"),e.dataset.inkEnd=Math.round(S),S}var o2=[[12,64,"谁有权让来电变少？","同一条报错，一次只记进工单，一次交给能改产品的人。下周再看，同一种来电还多吗？"],[22,98,"经验留给了谁？","请另一位同事接手，原作者不在场。只凭上次留下的记录，他能认出同类错误吗？"],[40,74,"署名的人做了判断吗？","请验收人先写下拒绝的理由，再看系统给出的推荐。两次判断相同吗？什么让他改了主意？"],[50,55,"谁在等这份产出？","挑一次没有按时交付的记录。谁最先来问，哪一步因此停了下来？如果没人等，先查谁真的在用。"],[71,81,"换掉助手，还能找回原判吗？","保留同样的数据权限，换一个助手。新接手的人能否复原上次否决的理由，指出哪条材料不能交出去？"],[91,105,"同样的损耗，都在缩水吗？","两个团队从同样的存量出发，耗散率也一样。只改变每期能留下的新经验，在哪一点上，一个开始增加，另一个还在减少？"],[98,115,"客户又作了一次选择吗？","流程提速后，核对两张收据。如果它们对应同一笔付款，我们还拿得出第二次选择的证据吗？"],[55,121,"什么时候肯叫停？","试跑前，写下一种足以叫停的结果和有权叫停的人。如果它真的出现，谁在什么时候按下了暂停？"]],zs=Object.fromEntries(o2.map(([e,t,n,i],r)=>[r+1,{from:e,to:t,label:n,question:i}]));function l2(e){let t=typeof Intl.Segmenter=="function"?new Intl.Segmenter("zh-Hans",{granularity:"sentence"}):null;return String(e||"").split(/\r?\n/u).flatMap(n=>t?Array.from(t.segment(n),i=>i.segment):n.split(new RegExp("(?<=[。！？])","u"))).map(Me).filter(Boolean)}function Xh(e,t){if(!e||!t?.trim())return"";let n=l2(t);return`<details class="quilt">
  <summary>从第 ${e} 章手记里选一句 ${E("ChevronDown",16)}</summary>
  <p class="ink-mini">先点一句，再确认。原手记留在本机，只有放进判断的文字会写进信里。</p>
  <div class="pluck" role="group" aria-label="选择一句手记">${n.map((i,r)=>`<button type="button" aria-pressed="false" data-line="${r}"><span>${String(r+1).padStart(2,"0")}</span><span>${H(i)}</span></button>`).join("")}</div>
  <div class="pluck-edit" hidden>
  <label class="ink-field"><span>这次想带走的话<small class="pluck-len"></small></span><textarea rows="2" autocomplete="off" id="pluck-words"></textarea></label>
  <div class="pluck-toolbar"><span role="status"></span><button type="button" data-keep>带入判断</button></div>
  </div></details>`}function Qh(){let e=_(".quilt");if(!e)return;let t=_(".pluck-edit"),n=_("#pluck-words"),i=_("#write-bet"),r=_("[data-keep]"),s=_(".pluck-toolbar span"),a=()=>{let o=Me(n.value);_(".pluck-len").textContent=o.length+" / "+le.bet;let c=o.length>le.bet,l=!!Me(i.value);r.disabled=c||!o,r.textContent=l?"替换已有判断":"带入判断",s.textContent=c?"请先精简到 "+le.bet+" 字以内。":o?l?"上面的判断已有内容。":"带入后还可以再改。":"请留下一句话。"};i.addEventListener("input",a),n.addEventListener("input",a),e.addEventListener("click",o=>{let c=o.target.closest("[data-line]");c&&(e.querySelectorAll("[data-line]").forEach(l=>l.setAttribute("aria-pressed",String(c===l))),n.value=c.lastElementChild.textContent,t.hidden=!1,a(),t.scrollIntoView({block:"nearest"}),(r.disabled?n:r).focus({preventScroll:!0}))}),r.addEventListener("click",()=>{a(),!r.disabled&&(i.value=Me(n.value),i.dispatchEvent(new Event("input",{bubbles:!0})),e.open=!1,i.focus({preventScroll:!0}),i.scrollIntoView({block:"nearest"}))})}var z=null,Hn=null,Gs=()=>M.waiting??=[],Ws=()=>[M.ink,...M.waiting||[]].filter(Boolean);function cf(e=22,t=98){return{id:cn(),parent:"",from:e,to:t,name:"",bet:"",kind:"story",aim:"time",first:!0,stage:1,since:Yt(),proof:"",doubt:"",event:"",count:"",oldTime:"",newTime:"",oldFails:"",newFails:""}}function c2(){M.ink&&M.ink.id!==z?.id&&(Gs().some(e=>e.id===M.ink.id)||Gs().unshift(M.ink))}function hi(){c2(),M.ink=z,lt(),q(".savehint").forEach(e=>e.textContent=Pt?"草稿仅保存在本机浏览器":"仅本次有效，可另存私人副本")}function f2(e){let[,t,n,i]=e,r=t==="reply"?Rt(n):null,s=t==="workshop"?8:t==="chapter"&&zs[+n]?+n:0,a=+n,o=+i;if(r){let f=xt(r.record);a=f.from,o=f.to}else s&&(a=zs[s].from,o=zs[s].to);let c=K[a-1]&&K[o-1]&&a!==o&&Number.isInteger(a)&&Number.isInteger(o);Hn=null;let l=Ws().find(f=>r?f.parent===r.record.id:s?f.lens===s:c?f.from===a&&f.to===o&&!f.parent&&!f.lens:!1);if(l)z=l,M.ink?.id!==z.id&&(M.waiting=Gs().filter(f=>f.id!==z.id),hi());else if(c){if(z=cf(a,o),s&&(z.lens=s),r){let f=xt(r.record);z.parent=f.id,z.name=f.kind==="lab"||f.demo?"":f.name,z.bet=f.kind==="lab"||f.demo?"":f.bet,z.kind=f.kind==="lab"?"pair":f.kind,z.aim=f.aim||"time"}if(t==="workshop"){let f=M.drafts?.[M.kit];Hn=Me(f?.name),Hn&&Hn.length<=le.name&&(z.name=Hn)}}else z=M.ink||cf()}var bo=(e,t,n,i=1)=>`<label class="ink-field"><span>${t}<small data-left="${e}">${z[e].length} / ${le[e]}</small></span>${i===1?`<input value="${H(z[e])}" type="text" data-ink="${e}" id="write-${e}" maxlength="${le[e]}" placeholder="${H(n)}" autocomplete="off">`:`<textarea id="write-${e}" data-ink="${e}" rows="${i}" maxlength="${le[e]}" placeholder="${H(n)}">${H(z[e])}</textarea>`}</label>`,Zh=(e,t,n,i)=>`<div class="leaf-choices" role="group" aria-label="${i}">${Object.entries(e).map(([r,s])=>`<button type="button" data-do="${n}:${r}" aria-pressed="${r===t}">${s}</button>`).join("")}</div>`;function Yh(e){let t=z[e],n=e==="from"?"起页":"接到",i=["开篇",..._t.map(r=>r[0])].map((r,s)=>`<optgroup label="${r}">${K.filter(a=>a.c===s).map(a=>`<option value="${a.id}" ${a.id===t?"selected":""}>${O(a.id)}　${H(a.title)}</option>`).join("")}</optgroup>`).join("");return`<div class="stitch-select"><button class="ink-number" data-do="page:${t}" aria-label="P. ${O(t)} 查看原页">P. ${O(t)} ${E("ArrowUpRight",14)}</button>
 <label><span>${H(K[t-1].title)}</span>${z.stage===1?`${E("ChevronDown",15)}<select data-ink="${e}" aria-label="${n}">${i}</select>`:""}</label></div>`}function jh(){let e=zs[z.lens],t=e&&e.from===z.from&&e.to===z.to,n=t?e:Mr.find(i=>i.from===z.from&&i.to===z.to);return`<div class="hint-join"><span>${n?.label||"把两页读到一起"}</span>${z.stage===1?`<button data-do="wNextPair">${E("Shuffle",15)} 换个问题</button>`:""}</div>
 ${Yh("from")+Yh("to")}
 <p class="pair-prompt">${t?'<span class="turn-page">编者追问</span>':""}${n?.question||"这两页放到同一件工作里，需要什么条件才能连得起来？"}</p>`}function Jh(){let e=Rt(z.parent);return`<div class="write-preface"><div class="quiet-index">读者续页　　${z.stage===1?"01　/　落笔":"02　/　回看"}</div>
 <h1 tabindex="-1">${z.stage===1?z.parent?"再试一遍。":"写给下一次。":"后来呢？"}</h1>
 ${z.parent?`<p class="reply-context">回应 ${e?`<a href="${Ht(z.parent)}">《${H(xt(e.record).name)}》${E("ArrowUpRight",14)}</a>`:"一页旧记录"}，保留前一页的原话。</p>`:""}
 ${Hn!==null?`<p class="reply-context">从第八章开始。${Hn&&Hn.length<=le.name?"只带入你写的试点名称。":"参考原有试点草案，自己提炼一句判断。"}试跑单数和大修数保留原口径。</p>`:""}
 <canvas class="ink-engraving" width="1232" height="476" aria-hidden="true"></canvas>
 <div class="ink-references">${jh()}</div>
 </div>`}function u2(){return`<div class="ink-head"><h2>先写下一个判断</h2><button data-do="inkDiscard" title="放弃本页">放弃草稿</button></div>
 <p class="ink-intro">写清谁在什么条件下做了什么，下次会看到什么变化。用代号，略去客户姓名和内部资料。</p>
 ${bo("name","这一页的题目","例如　当我不在场")}
 ${bo("bet","我以为……","例如　只凭上次的记录，另一位同事也能独立交付。",2)}
 ${Xh(z.lens,M.notes[z.lens])}
 <div class="type-of-proof"><span>准备用什么核对？</span>${Zh({story:"一件具体的事",pair:"同批任务跑两遍"},z.kind,"inkKind","观察方式")}</div>
 <div id="choose-aim">${Kh()}</div>
 <div class="ink-error" role="alert"></div>
 <div class="paper-actions">${St("封好判断","inkSeal:pre")}<button class="side-ink" data-do="inkSeal:post">我已经知道结果 ${E("ArrowRight",15)}</button></div>
 <p class="ink-mini">封好后，题目、判断和关联页会保留原样。已经知道结果的记录将标作「事后回看」。</p>`}function Kh(){return z.kind==="story"?'<p class="ink-mini">用一次可描述、能核实的观察回应这句话。可以如实写下「还不知道」。</p>':`<label class="ink-goal"><span>两种做法用同一批任务。先确定怎样算改善。</span><select aria-label="对照目标" data-ink="aim">${Object.entries(In).map(([e,t])=>`<option value="${e}" ${z.aim===e?"selected":""}>${t}</option>`).join("")}</select></label>`}var Hs=(e,t,n=!1)=>`<input type="text" autocomplete="off" inputmode="${n?"decimal":"numeric"}" data-ink="${e}" aria-label="${t}" id="write-${e}" value="${H(z[e])}" maxlength="${n?8:5}" placeholder="—">`;function d2(){return`<div class="time-slip">
  <label class="batch">同一批任务 ${Hs("count","同一批任务单数")} 单</label>
  <table><thead><tr><th>核对指标</th><th>原做法</th><th>新做法</th></tr></thead>
  <tbody><tr><th>总工时 <small>分钟</small></th><td>${Hs("oldTime","原做法的总工时，分钟",!0)}</td><td>${Hs("newTime","新做法的总工时，分钟",!0)}</td></tr>
  <tr><th>被退回 <small>单</small></th><td>${Hs("oldFails","原做法被退回的单数")}</td><td>${Hs("newFails","新做法被退回的单数")}</td></tr></tbody></table>
  <p class="ink-mini">把准备、复核和返工一并计入。每单最多计一次退回。没有发生填 0，尚未核实先留空。</p>
 </div>`}function tp(){let e=z.kind==="pair";return`<div class="ink-head"><h2>${H(z.name)}</h2><button data-do="inkDiscard">放弃草稿</button></div>
 <blockquote class="folded-bet">${H(z.bet)}<small>${z.first?"事前写下":"事后回看"}　·　${z.since}${e?"　·　"+In[z.aim]:""}</small></blockquote>
 ${e?d2():`<div class="type-of-proof"><span>事情如你所料吗？</span>${Zh(ei,z.event,"inkEvent","是否如预期发生")}</div>`}
 ${bo("proof","实际看到了什么？",e?"任务、时间、核对方法，以及还有什么条件同时变了。":"把可复查的事实写下来，例如哪一次交接、谁做了什么、出现了什么结果。",2)}
 ${bo("doubt","下次还要追问什么？（选填）","什么变化，会让今天的经验失效？")}
 <div class="ink-error" role="alert"></div>
 <div class="paper-actions">${St("把这一页夹进书里","inkCommit")}<button class="side-ink" data-do="inkLater">等结果再回来</button></div>
 <p class="ink-mini">写完后可以继续验证，前一轮会独立保留。你可以随时从阅读路径中取下这一页。</p>`}function ep(e){return f2(e),`<div class="leaf-frame paper-room">${Ft(1)}
 <main class="writing-desk" id="main"><section class="why-left">${Jh()}</section>
 <section class="write-paper">
 <div id="quill">${z.stage===1?u2():tp()}</div>
 <div class="sheet-saved"><span class="savehint"></span><button data-do="carry">另存私人副本 ${E("Download",14)}</button></div></section>
 </main>${xn()}</div>`}function Mo(){let e=_(".ink-engraving");if(!e)return;let t=e.getContext("2d");t.clearRect(0,0,e.width,e.height),ui(t,0,0,e.width,e.height,z.from,z.to,"wait",z.kind==="pair"?2:0)}function np(){_(".ink-references").innerHTML=jh(),Mo()}function ip(){Mo();let e=_(".writing-desk"),t=n=>{let i=n.target.dataset.ink;if(!i||z.stage!==1&&["from","to","name","bet","aim"].includes(i))return;let r=n.target.value;if(i==="from"||i==="to"){let s=i==="from"?"to":"from";Number(r)===z[s]&&(z[s]=z[i]),z[i]=+r,np(),_('.ink-references select[data-ink="'+i+'"]')?.focus({preventScroll:!0})}else{z[i]=r;let s=_('[data-left="'+i+'"]');s&&(s.textContent=r.length+" / "+le[i])}_(".ink-error").textContent="",hi()};return e.addEventListener("input",t),Qh(),e.addEventListener("change",n=>{n.target.tagName==="SELECT"&&String(z[n.target.dataset.ink])!==n.target.value&&t(n)}),()=>{z=null,Hn=null}}$("wNextPair",()=>{let e=(Mr.findIndex(t=>t.from===z.from&&t.to===z.to)+1)%Mr.length;z.from=Mr[e].from,z.to=Mr[e].to,np(),hi(),Q(e),_('[data-do="wNextPair"]').focus({preventScroll:!0})});function rp(e,t,n){z[t]=n,q('[data-do^="'+e+':"]').forEach(i=>i.setAttribute("aria-pressed",String(i.dataset.do===e+":"+n))),_(".ink-error").textContent="",hi()}$("inkKind",e=>{rp("inkKind","kind",e),_("#choose-aim").innerHTML=Kh(),Mo()});$("inkEvent",e=>rp("inkEvent","event",e));var yo=(e,t)=>{let n=_(".ink-error");n.textContent=e,(t?_("#write-"+t):n)?.focus({preventScroll:!0}),n.scrollIntoView({block:"nearest"})};$("inkSeal",e=>{if(!Me(z.name))return yo("请给这一页起个题目。","name");if(!Me(z.bet))return yo("请写下一个可以核对的判断。","bet");z.name=Me(z.name),z.bet=Me(z.bet);let t={v:be,id:z.id,parent:z.parent,kind:"story",name:z.name,bet:z.bet,since:Yt(),when:Yt(),first:e==="pre",from:z.from,to:z.to,proof:"检查",doubt:"",event:"unknown"},n=kn(t);if(n)return yo(n);z.since=t.since,z.first=t.first,z.stage=2,hi(),Q(4),_(".why-left").innerHTML=Jh(),Mo(),_("#quill").innerHTML=tp(),_(".writing-desk h1").focus({preventScroll:!0}),scrollTo({top:0,behavior:"instant"}),Ct(z.first?"判断已封好。可以现在记录，也可以以后回来。":"此页会标明事后回看。")});$("inkLater",()=>{hi(),Ut("#leaf/archive")});function Vs(e,t=!1){let n=Me(z[e]).replace(/[０-９]/g,i=>String(i.charCodeAt(0)-65296)).replace("．",".");return(t?/^\d{1,6}(?:\.\d)?$/:/^\d{1,5}$/).test(n)?Number(n):null}$("inkCommit",()=>{if(!z||z.stage!==2)return;let e={v:be,id:z.id,parent:z.parent,kind:z.kind,name:z.name,bet:z.bet,since:z.since,when:Yt(),first:z.first,from:z.from,to:z.to,proof:Me(z.proof),doubt:Me(z.doubt)};e.kind==="pair"?Object.assign(e,{aim:z.aim,count:Vs("count"),oldTime:Vs("oldTime",!0),newTime:Vs("newTime",!0),oldFails:Vs("oldFails"),newFails:Vs("newFails")}):e.event=z.event;let t=kn(e);if(t)return yo(t,e.proof?null:"proof");Ne(e)});$("inkDiscard",()=>ot("leaf-help",ht("放弃这一稿？","未完成的续页")+`<div class="fold-text"><p>只删除当前草稿。已夹进书里的记录和其他草稿都会保留。</p><div class="paper-actions">${St("继续写","close")}<button class="side-ink" data-do="inkAbandon">删除当前草稿</button></div></div>`));$("inkAbandon",()=>{M.ink?.id===z.id&&(M.ink=null),M.waiting=Gs().filter(e=>e.id!==z.id),lt(),Ut("#leaf/archive")});$("inkResume",e=>{let t=Ws().find(n=>n.id===e);t&&(z=t,M.waiting=Gs().filter(n=>n.id!==e),hi(),Ut("#leaf/write"))});$("inkFresh",()=>{z=cf(),hi(),Ut("#leaf/write")});var yn,wo=null,So=0,pi="",h2=e=>H(e),p2=e=>`<span class="leaf-origin">${fn(e)}　·　${e.record.when.replaceAll("-"," . ")}</span>`,m2=e=>"P. "+O(e.from)+" ↔ P. "+O(e.to);function g2(e){return e.demo==="rack"?"第五间，<br>"+H(e.outcome):e.demo==="call"?"清晨五点，<br>"+(e.event==="saw"?"四间房不同。":"两边听来一样。"):e.demo==="shift"?"换班之后，<br>"+H(e.outcome):e.kind==="lab"?e.time===0?"工时持平，少退了一单。":`少退了 <em>1</em> 单，<br>${e.time>0?"多花":"省下"} <em>${Math.abs(e.time)}</em> 分钟。`:h2(e.name)}function Ao(e){let t=xt(e),{seq:n,mark:i}=lf(e);return`<div class="leaf-words"><h2>${H(t.name)}</h2>
 <p class="src-line">${H(Ln(e)?"教学演算　·　模拟数据":t.first?"事前写下　·　"+t.since:"事后回看　·　"+t.since)}　／　${e.when}</p>
 <div class="duet">${Bi(t.from)}${Bi(t.to)}</div>
 <dl>${n.map(([r,s])=>`<dt>${H(r)}</dt><dd>${H(s)}</dd>`).join("")}
 ${e.kind==="rack"?e.tests.map((r,s)=>`<dt>第 ${s+1} 轮取消顺序</dt><dd>${ms(r)}</dd>`).join(""):""}
 <dt>${H(i)}</dt>
 <dd>${t.kind!=="story"?`工时 ${t.oldTime} → ${t.newTime} 分钟，退回 ${t.oldFails} → ${t.newFails} 单。`:ei[t.event]+"。"}${t.judgment}。</dd>
 ${t.doubt?`<dt>尚待追问</dt><dd>${H(t.doubt)}</dd>`:""}</dl>
 <p class="id-row">№ ${t.id}${t.parent?"　　↳ "+t.parent:""}</p></div>`}function x2(e){let{record:t,on:n}=e,{without:i,withLeaf:r}=Xd(bt(),t),s=Ms(bt(),t).filter(d=>d.record.id!==t.id),a=n?r:i,o=n?i:r,c=n?"取下此页":"夹回此页",f=`${n?"取下后":"夹回后"}　${(d=>d.map(h=>O(h)).join(" → "))(o)}`;i.length===2?f=s.length?"同一对原页还有 "+s.length+" 张续页。":"原书已有直连，续页补充了一种读法。":n||(f="夹回后，两端会多出一条直接的读者连线。");let u=d=>`<button data-do="page:${d}" title="${H(K[d-1].title)}" aria-label="P.${d} ${H(K[d-1].title)}">${O(d)}</button>`;return`<section class="route-panel">
  <div class="route-meta"><span>${n?"这张续页已接入书中":"已从书中取下，仍留在夹里"}</span><button data-do="unstitch:${t.id}" aria-pressed="${n}">${E(n?"Minus":"Plus",16)}${c}</button></div>
  <div class="pinned-path ${n?"":"is-loose"}">
  ${a.map((d,h)=>`${h?n?`<button class="link-bead" data-do="leafPaper:${t.id}">${Ln(t)?"演算续页":e.received?"收到的续页":"我的续页"}</button>`:"<i></i>":""}${u(d)}`).join("")}
  </div>
  <div class="route-meta tiny"><span>${f}</span><button data-do="leafCompare:${t.id}">打开两页之间 ${E("ArrowUpRight",15)}</button></div>
 </section>`}var v2=(e,t)=>`#leaf/duet/${e.id}/${t.id}`;function sp(e){let t=e.record,n=xt(t),i=ni(t,bt()),r=n.kind!=="story",s=i.contrary&&Rt(i.contrary)||Ms(bt(),t).find(a=>a.record.id!==t.id)||Rt(t.parent);return`<div class="reader-reply">
 <div class="reply-top">${p2(e)}<span>${n.judgment}</span></div>
 <h1 tabindex="-1">${g2(n)}</h1>
 <p class="reply-outcome">${t.kind==="lab"?`前一组只人审，后一组${n.policy===3?"人审后立即记用例":"对陌生字段等到第二次出现才写"}。库位码出现 ${n.k} 次，写了 ${n.learned} 条用例，复用 ${n.reused} 次。`:`${H(n.bet)}<br><b>${r?H(n.reason):H(ei[n.event])}</b>。${H(n.proof)}`}</p>
 ${t.kind==="lab"?'<p class="record-small">仅指本次模拟的 24 单，未来的复用和客户损失未计。</p>':""}
 ${t.kind==="shift"?`<a class="side-ink replay-shift" href="#leaf/shift/${t.mask}">按这页重放两班 ${E("ArrowUpRight",15)}</a>`:""}
 ${t.kind==="rack"?`<a class="side-ink replay-shift" href="#leaf/fifth/${t.id}">重放交班试验单 ${E("ArrowUpRight",15)}</a>`:""}
 ${t.kind==="call"?`<a class="side-ink replay-shift" href="#leaf/call/test/${t.mask}">把这天早上再过一遍 ${E("ArrowUpRight",15)}</a>　<a class="side-ink date-call" href="#leaf/time">尾声　迟到的回单 ${E("ArrowRight",15)}</a>`:""}
 ${x2(e)}
 <div class="answer-index">
 ${e.on?`<p class="answer-top">下一页，读什么？ ${s?`<a href="${v2(t,s.record)}" class="duet-open">把两页叠起来读 ${E("ArrowUpRight",15)}</a>`:""}</p>
 ${Bi(i.id)}
 <p>${i.contrary?i.why:""}${i.text}</p>`:"<p>此页暂停影响「两页之间」、原稿页边和封面上的连线。夹回后可以继续沿这条线读。</p>"}
 </div>
 <div class="paper-actions">${St("带走这一页","leafPack:"+t.id,"Download")}<button class="side-ink" data-do="leafAgain:${t.id}">${Ln(t)?"拿自己的事试":"再试一轮"} ${E("ArrowRight",16)}</button></div>
 </div>`}function _2(e,t="leafPaper:"+e.id){return`<figure class="present"><button class="letter-piece" data-do="${t}" aria-label="放大续页，阅读全部文字"><canvas class="paper-preview" width="1600" height="2240" aria-hidden="true"></canvas>${E("Expand",17)}</button>
 <figcaption>点纸面放大 <i></i> 线纹按两张原页和本次结果绘制</figcaption></figure>`}function ap(e){let t=e.record,n=bt().filter(r=>r.record.id===t.parent||t.id===r.record.parent),i=Ms(bt(),t).filter(r=>r.record.id!==t.id&&!n.includes(r));return`<div class="leaf-frame paper-room has-letter">${Ft(-1)}
 <main class="single-folio" id="main">
 <div class="show-print">${_2(t)}${sp(e)}</div>
 <div class="letter-detail">
 <details><summary>核对这页的文字和判读方法 ${E("ChevronDown",17)}</summary>${Ao(t)}
 <p class="record-small">${t.kind==="rack"?"试验单交给 272 台总机副本，按每轮误响房号分组。每台都能分清才符合预期。所有数字都来自题设。":t.kind==="call"?"两套总机共用一份叫醒单。至少一间房的响铃结果不同，就能按本题条件区分两个版本。两边相同，只能说明这次测试分不出来。":t.kind==="shift"?"十二张都由旧表自动写对才算符合预期。转人工保留了把关机会，也意味着未能全自动交付。程序依据交接栏重新运行两次演算。":t.kind==="story"?"是否符合预期由落笔人自己报告。事实描述、反例与无法判断都会保留。":"首要指标须严格改善，另一项不变差。一个改善、另一个变差时列为「有代价」。首要指标持平且另一项未变差，记为「尚难判断」。"} 这是对本次记录的说明，不能单凭一页判断因果。续页在两张原页间添加一条可撤回的阅读连接，连线本身不证明主张。下一处建议阅读按判读、关联章节和其他续页选择。</p></details>
 <button class="erase-letter" data-do="leafErase:${t.id}">删除这一页</button>
 </div>
 ${n.length||i.length?`<div class="letters-related"><h2>同这张续页一起读</h2>
 ${n.map(r=>uf(r,r.record.id===t.parent?"上一轮":"回应本页")).join("")}
 ${i.map(r=>uf(r,"同一对原页")).join("")}</div>`:""}
 </main>${xn()}</div>`}function op(e){let t=_(".paper-preview");_o(t,e.record).catch(()=>{t.isConnected&&(t.closest(".present").hidden=!0,_(".letter-detail details").open=!0)});let n=_(".pinned-path");return n&&!et()&&n.animate([{opacity:0,transform:"scaleX(.87)"},{opacity:1,transform:"none"}],{duration:500,easing:"cubic-bezier(.19,.85,.2,1)"}),()=>{}}function uf(e,t=""){let n=e.record,i=xt(n);return`<div class="letter-list-row ${e.on?"":"is-away"}">
 <a href="${Ht(n.id)}"><span>${t||fn(e)}<em>${n.when}</em></span>
 <b>${H(i.name)}</b><span class="list-number">${m2(i)}</span><span class="list-type">${e.on?i.judgment:"已取下"}</span>${E("ArrowUpRight",19)}</a>
 </div>`}function lp(){let e=bt(),t=Ws();return`<div class="leaf-frame paper-room">${Ft(3)}
 <main class="letter-case" id="main">
 <div class="case-top"><div><div class="quiet-index">第 124 页　/　读者自存</div>
 <h1 tabindex="-1">续页夹<em>${e.length}</em></h1>
 <p>书里接着 ${$s().length} 张续页。待写的草稿有 ${t.length} 份。<br>每一轮都保留原来的判断，取下后仍能找回。</p>
 <div class="paper-actions">${St("另写一页","inkFresh","PenLine")}<a href="#leaf/receive" class="side-ink">收一页 ${E("ArrowRight",16)}</a></div></div>
 <canvas class="case-ink" width="1200" height="490" aria-hidden="true"></canvas></div>
 ${t.length?`<section class="case-body"><h2>等下一次</h2>
 ${t.map(n=>`<button class="unfinished" data-do="inkResume:${n.id}"><span>${n.stage===1?"在写判断":n.first?"已封好，等结果":"在记一次回看"}</span><b>${H(n.name||"未题名")}</b><span>接着写 ${E("ArrowRight",17)}</span></button>`).join("")}</section>`:""}
 <section class="case-body"><h2>放进来的一页页</h2>
 ${e.length?e.map(n=>uf(n)).join(""):`<div class="case-empty"><p>记录一次小试验，或先看同一批订单的两本账。</p><a href="#leaf/trial" class="side-ink">进入演算 ${E("ArrowUpRight",17)}</a></div>`}
 </section><div class="keep-notice"><span class="savehint"></span><span>私人副本包含手记、草稿和全部续页，未加密。</span><button data-do="carry" class="side-ink">保存私人副本 ${E("Download",16)}</button></div>
 </main>${xn()}</div>`}function cp(){let e=_(".case-ink"),t=e.getContext("2d"),n=bt(),i=n.length?xt(n[0].record):{from:12,to:120,tone:"wait"};return ui(t,0,0,e.width,e.height,i.from,i.to,i.tone,2),()=>{}}function y2(){pi&&(URL.revokeObjectURL(pi),pi="")}function To(e,t=!1){ot("read-letter",`<header><h2>${t?"样信":"读这一页"}</h2>${t?`<button id="take-sample">带走样信 ${E("Download",15)}</button>`:""}<button data-do="plainInk">读纯文字 ${E("BookOpenText",15)}</button>${Tn()}</header>
 <div class="glass"><canvas width="1600" height="2240" aria-label="一页印本，文字版可在上方切换"></canvas></div>
 <section class="plain-letter" hidden>${Ao(e)}</section>`),t&&(_("#take-sample").onclick=()=>fp(e));let n=_(".glass canvas");n.onclick=()=>n.classList.toggle("magnify"),_o(n,e).catch(()=>{n.isConnected&&(_(".glass").hidden=!0,_(".plain-letter").hidden=!1)})}$("plainInk",e=>{let t=_(".plain-letter");t.hidden=!t.hidden,_(".glass").hidden=!t.hidden,e.innerHTML=t.hidden?"读纯文字 "+E("BookOpenText",15):"看印本 "+E("FileText",15),Z.scrollTop=0});$("leafPaper",e=>{let t=Rt(e);t&&To(t.record)});$("leafAgain",e=>{Rt(e)&&Ut("#leaf/reply/"+e)});$("unstitch",e=>{let t=Rt(e);if(!t)return;t.on=!t.on,lt();let n=document.activeElement?.dataset.do==="unstitch:"+e;_(".route-panel")?.classList.add("changed");let i=_(".reader-reply");i.outerHTML=sp(t),n&&_('[data-do="unstitch:'+e+'"]').focus({preventScroll:!0}),et()||_(".pinned-path")?.animate([{transform:"scaleX(.7)",opacity:.2},{transform:"none",opacity:1}],{duration:470,easing:"cubic-bezier(.18,.86,.24,1)"}),Ct(Pt?t.on?"这一页已夹回书里。":"已从阅读路径取下，仍留在续页夹。":"本次会话有效。请保存私人副本。"),Q(t.on?4:0)});$("leafErase",e=>{Rt(e)&&ot("leaf-help",ht("永久删除此页？","续页夹")+`<div class="fold-text"><p>本机当前读本内的这一页会被删除，其他轮次和已经带走的文件不受影响。只想临时取下，可以回到上一页。</p><div class="paper-actions">${St("保留","close")}<button class="side-ink" data-do="leafRemove:${e}">永久删除此页</button></div></div>`)});$("leafRemove",e=>{Rt(e)&&(M.leaves=bt().filter(t=>t.record.id!==e),lt(),Ut("#leaf/archive"))});$("leafPack",async e=>{let t=Rt(e);t&&await fp(t.record)});async function fp(e){y2(),ot("letter-export",ht("带走这一页","只含单页　·　未加密")+`<div class="fold-text">
 <p>你将带走一张可阅读的 PNG。图内附有下方同一页的文字、数字、页号和日期。只包含这张续页，其他手记和原稿不会跟着走。</p>
 <p>先核对内容，尤其是你写下的事实。保留 PNG 原文件，另一份读本就能用「收一页」读回。聊天软件压缩、截图或重新保存可能移除记录。</p>
 <div id="pack-down" role="status">正在印制并读回检查……</div>
 ${Ao(e)}
 </div>`);let t=_("#pack-down");try{let n=document.createElement("canvas");await _o(n,e);let i=await Ph(n,e);if(!t.isConnected)return;pi=URL.createObjectURL(i);let r=`缘起经济学-续页-${e.when}-${e.id.slice(0,6)}.png`;t.innerHTML=`<a class="primary" download="${r}" href="${pi}">保存 PNG 原件 ${E("Download",18)}</a><small>已读回核对　·　${(i.size/1048576).toFixed(1)} MB</small>`;let s=pi,a=new MutationObserver(()=>{t.isConnected||(a.disconnect(),s===pi&&(pi="",setTimeout(()=>URL.revokeObjectURL(s),6e4)))});a.observe(Z,{childList:!0})}catch{t.textContent="本次没有印好。可先保存私人副本，再用浏览器重试。"}}function up(){return`<div class="leaf-frame paper-room">${Ft(2)}
 <main class="letter-in" id="main"><div class="mail-intro">
 <div class="quiet-index">第 124 页　/　读一封来信</div>
 <h1 tabindex="-1">收一页。</h1>
 <p>一张原图就能把一条新线接回这本书。<br>先读，再决定要不要夹进来。</p>
 <p class="mail-rule">只读本书带出的 PNG 记录。本地重排图文并复算，不上传，不执行原文件。校验可以发现文件损坏，无法证明来信身份和事实。</p>
 <label class="choose-file">${E("Download",18)} 选取 PNG 原件<input type="file" accept=".png,image/png" aria-label="选取一张续页原图"></label>
 <a class="duet-example" href="#leaf/duet">先读两封样信 ${E("ArrowUpRight",15)}</a>
 <p class="inbox-status" role="status"></p></div>
 <section class="mail-tray" aria-label="来信预览"><div class="envelope"><div class="paper-notch"></div><div><span class="envelope-icon">${E("FileText",31,1.1)}</span><b>把一页拖到这里</b><small>原图 PNG　/　最大 12 MB</small></div></div></section></main>
 ${xn()}</div>`}async function ff(e){if(!e)return;let t=++So;yn=null;let n=_(".mail-tray"),i=_(".inbox-status");n.classList.remove("hovering"),n.replaceChildren(),i.textContent="正在检查原件……";try{if(e.size>co)throw Error("文件太大，请选择本书导出的单张原图。");let r=nf(new Uint8Array(await e.arrayBuffer()));if(t!==So||!n.isConnected)return;if(Ws().some(o=>o.id===r.id))throw Error("这个页号还在本机的草稿中，先保留原稿。");let s=Rt(r.id);if(s&&Le(s.record)!==Le(r))throw Error("此页号与夹里一页相同，但文字或数字有差异。原记录已保留。");yn=r;let a=xt(r);i.textContent=s?"这页已经在续页夹里。":Ln(r)?"这是模拟数据，已按本地规则复算。":"这是一位读者提供的记录，尚未核实。",n.innerHTML=`<div class="mail-confirm"><div class="reply-top"><button class="side-ink" data-do="readIncoming">看重排印本 ${E("Expand",15)}</button><span>${a.judgment}</span></div>
  ${Ao(r)}
  <div class="paper-actions">${s?`<a class="primary" href="${Ht(r.id)}">打开已有的这页 ${E("ArrowRight",17)}</a>`:St("夹进这本书","receiveInk")}<button class="side-ink" data-do="returnMail">不收这页</button></div>
  <p class="ink-mini">收录后两张原页间会出现一条来信连线。可随时取下。</p></div>`,innerWidth<861&&n.scrollIntoView({block:"start"})}catch(r){if(t!==So||!i.isConnected)return;i.textContent=r.message||"无法读出续页。请重新选择导出的原件。",n.innerHTML=`<div class="envelope problem"><div>${E("FileText",36)}<b>未收取</b><small>请确认发来的是原件</small></div></div>`}}function dp(){yn=null;let e=_(".choose-file input"),t=_(".mail-tray"),n=_(".letter-in");e.onchange=()=>{let r=e.files[0];e.value="",ff(r)};let i=r=>{if(r.preventDefault(),r.type==="drop"){if(t.classList.remove("hovering"),r.dataTransfer.files.length!==1){_(".inbox-status").textContent="请一次选择一张续页。";return}ff(r.dataTransfer.files[0])}};if(n.ondragover=r=>{r.preventDefault(),t.classList.add("hovering")},n.ondragleave=r=>{n.contains(r.relatedTarget)||t.classList.remove("hovering")},window.addEventListener("dragover",i),window.addEventListener("drop",i),wo){let r=wo;wo=null,ff(r)}return()=>{So++,yn=null,window.removeEventListener("dragover",i),window.removeEventListener("drop",i)}}$("readIncoming",()=>{yn&&To(yn)});$("receiveInk",()=>{yn&&!Rt(yn.id)&&Ne(yn,!0)});$("returnMail",()=>{yn=null,Ut("#leaf/receive")});function hp(){let e=()=>_(".press-cover")?.classList.remove("has-mail"),t=n=>{if(!n.dataTransfer||!Array.from(n.dataTransfer.types).includes("Files")||(n.preventDefault(),Z.open||_(".letter-in")))return;let i=_(".press-cover");if(!(!i&&!_(".has-letter")&&!_(".letter-case"))){if(n.type!=="drop"){n.dataTransfer.dropEffect="copy",i?.classList.add("has-mail");return}if(e(),n.dataTransfer.files.length!==1){Ct("请一次带来一张续页原图。");return}wo=n.dataTransfer.files[0],Ut("#leaf/receive")}};window.addEventListener("dragover",t),window.addEventListener("dragenter",t),window.addEventListener("drop",t),window.addEventListener("dragleave",n=>{n.relatedTarget||e()}),window.addEventListener("dragend",e),window.addEventListener("blur",e)}var Eo=new Set;function qs(...e){let t=_e(...e);t&&(Eo.add(t),t.onended=()=>Eo.delete(t))}function bn(){for(let e of Eo)try{e.stop()}catch{}Eo.clear()}function Wi(e=0){if(gt)for(let t=0;t<6;t++){let n=e+t*.075,i=t%2?893:762;for(let[r,s,a]of[[1,.55,.025],[1.029,.59,.014],[1.824,.389,.014],[2.388,.269,.009],[3.61,.14,.005],[5.05,.039,.005]])qs(r*i,n,s,a*(t<1?.73:t===5?.82:1));qs(235,n,.064,.006,"triangle")}}function Je(e,t=0){qs(e?503:453,t,.044,.035,"triangle"),qs(e?243:203,t+.052,.085,.031,"triangle"),qs(1440,t+.045,.078,.01)}function pp(e,t){Je(!0),e&&Wi(.085),Je(!1,1.08),t&&Wi(1.165)}var mp="art/50fd8e092f60665019.webp";var gp="art/e4a288fe3ea26c0e43.webp";var xp="art/ce0ffb390e824561e7.webp";var df=Array.from(ee,(e,t)=>[5.12+(t%4-1.5)*2.23,3.89+(Math.floor(t/4)-1)*2.088]),b2=e=>"--x:"+df[e][0]/10.24*100+"%;--y:"+df[e][1]/7.68*100+"%",vp=`<div class="room-cabinet" role="group" aria-label="按选择顺序申请取消叫醒。再按一次可撤回">
  <img src="${mp}" draggable="false" alt="">
  <canvas aria-hidden="true"></canvas>
  ${[...ee].map((e,t)=>`<button data-tag="${e}" style="${b2(t)}" aria-pressed="false" aria-label="${Rn(e)} 室"><i></i><span>${Rn(e)}</span></button>`).join("")}
</div>`;function _p(e){let t=_("canvas",e),n=t.getContext("2d"),i=q("[data-tag]",e),r=new Image,s=new Image,a=new Float32Array(12),o=new Float32Array(12),c=new Int8Array(12),l=0,f=!1,u=0,d=!0,h=(y,A)=>{let v=t.width/10.24,[k,I]=df[y],S=(k-1.08)*v,C=(I-.84)*v,P=2.16*v,R=1.68*v;n.clearRect(Math.floor(S)-2,Math.floor(C)-2,P+6,R+6),A===18?n.drawImage(r,y%4*432,Math.floor(y/4)*336,432,336,S,C,P,R):A&&n.drawImage(s,y*216,(A-1)*168,216,168,S,C,P,R),c[y]=A};function p(y){if(l=0,f||!r.naturalWidth||!n)return;let A=et()||!s.naturalWidth?1:Math.min(.24,Math.max(0,y-u)/435);u=y;let v=!1;for(let k=0;k<12;k++){let I=a[k],S=o[k],C=I<S?Math.min(S,I+A):Math.max(S,I-A);a[k]=C,C!==S&&(v=!0);let P=Math.round(18*(.5-.5*Math.cos(C*Math.PI)));P!==c[k]&&h(k,P)}v&&(l=requestAnimationFrame(p))}function m(){if(f||!n)return;let y=Math.max(800,Math.min(2304,4*Math.ceil(e.clientWidth*(window.devicePixelRatio||1)/4)));t.width!==y&&(t.width=y,t.height=y*.75,n.imageSmoothingQuality="high",c.fill(0)),l||p(performance.now())}r.onload=m,r.onerror=()=>e.classList.add("simple-tags"),r.src=xp;let x=matchMedia("(prefers-reduced-motion:reduce)"),g=()=>{!x.matches&&!s.src&&(s.src=gp),x.matches&&m()};s.onload=()=>{f||(e.dataset.motion="ready")},x.addEventListener("change",g),g();let T=new ResizeObserver(m);T.observe(e);let b=()=>{f||e.classList.add("simple-tags")},w=_("img",e);return(!n||w.complete&&!w.naturalWidth)&&b(),w.addEventListener("error",b),m(),{paint(y,A,v){for(let k=0;k<i.length;k++){let I=i[k],S=ee[k],C=y.indexOf(S),P=v.includes(S)?"miss":A.includes(S)?"pass":"",R=Rn(S)+" 室"+(C<0?"，预约叫醒":"，第 "+(C+1)+" 个申请取消")+(P==="miss"?"，误响":P==="pass"?"，已验证取消":"");I.setAttribute("aria-pressed",String(C>=0)),I.setAttribute("aria-label",R),I.title=R,I.dataset.bulb=P,o[k]=C>=0?1:0,(d||et())&&(a[k]=o[k])}d=!1,l||(u=performance.now(),p(u))},stop(){f=!0,cancelAnimationFrame(l),T.disconnect(),w.removeEventListener("error",b),x.removeEventListener("change",g),s.onload=r.onload=r.onerror=null}}}var Vn=E("ArrowRight",16),M2=["查房","再加一间","盲测","交班"],w2=M2.map((e,t)=>`<button data-action="to-${t}"><i>0${t+1}</i>${e}</button>`).join(""),Gn=(e,t,n="",i=!1)=>`<button class="${n}" data-action="${e}" ${i?"disabled":""}>${t}</button>`,qi=(e,t,n=!1)=>Gn(e,t,"brass-go",n),hf=(e,t)=>Gn("to-"+e,t+" "+Vn,"fifth-go"),S2=`<button data-do="rackRule">题设与原页 ${E("ArrowUpRight",15)}</button>`,A2=()=>`<div class="leaf-frame nocturne call-view rack-view">${Ft(-1)}
 <main id="main" class="rack-main">
  <div class="rack-layout">
   <section class="rack-opening"><div class="rack-imprint"><span>清晨五点</span><i></i>旅店续篇</div>
   <nav class="rack-tabs" aria-label="第五间，四幕">${w2}</nav>
   <div class="rack-lead"></div></section>
   <section class="rack-room" aria-label="五楼房牌">
    <div class="rack-key"></div>
    ${vp}
    <div class="rack-sequence"></div>
    <div class="rack-controls"></div>
   </section>
   <section class="rack-trial" aria-label="本轮结果">
    <div class="rack-output" role="status" aria-atomic="true"></div><div class="rack-ops"></div>
   </section>
  </div>
  <div class="rack-records"></div>
 </main>
 <footer class="night-foot"><a href="#leaf/call/test/5">${E("ArrowLeft",15)} 原来的总机</a><span>第五间　·　虚构的试验室</span><a href="#leaf/time">迟到的回单 ${Vn}</a>${S2}</footer></div>`;function wp(e){let t=Pn(e[2])?Rt(e[2])?.record:null,n=t?.kind==="rack"&&gs(t.tests)?t:null,i=n?3:Math.max(0,["floor","extra","blind","press"].indexOf(e[2]));return{title:"第五间",night:!0,body:A2(),start:()=>P2(i,n)}}var pf=[["第五间","十二间房，只有四间试过取消叫醒，都成功了。","另外八间呢？"],["多一位客人","换台总机。每轮只试四间，"+Pd+" 种组合全过了。","再翻一块白牌。"],["哪台总机？","能通过原四间的总机有 272 台。只看误响的房号，你能认出接入的这一台吗？",""],["给下一班","把你选的次序交给所有 272 台总机。能揪出多少种故障？每台都能认出来吗？",""]],T2=e=>`<h1 tabindex="-1">${pf[e][0]}</h1><p>${pf[e][1]} <em>${pf[e][2]}</em></p>`,E2=(e,t)=>`<div class="rack-measure"><b>${e}</b><span>${t}</span></div>`,Ur=(e,t="")=>`<p class="${t}">${e}</p>`,Xs=(e,t,n)=>E2(e,t)+Ur(n),Ge=(e,t)=>Gn(e,t,"rack-secondary"),C2=()=>crypto.getRandomValues(new Uint8Array(1))[0]%2?263:271,yp=()=>({picked:ee,id:C2(),runs:[],annex:!1,shown:!1,message:"",result:null}),bp=[["普通","固定房号","处理上限","漏掉某一位"],["普通总机","固定房号取消无效","到达处理上限","只漏掉特定顺位"]],mf=e=>e?ms(e)+" 室误响。":"没有误响。",Co=(e,t="")=>`<span class="rack-print">${[...e].map(n=>`<i class="${t.includes(n)?"miss":""}">${Rn(n)}</i>`).join("")}</span>`,R2=e=>e.length<=4?e.map(t=>`<li>${gr(t)}</li>`).join(""):"",Mp=(e,t,n)=>`<li><span>第 ${e+1} 轮</span>${Co(t)}<div>${n}</div></li>`;function P2(e,t){let n=_(".rack-main"),i=_p(_(".room-cabinet",n)),r={picked:on,passed:on,count:0,gained:0},s={picked:on},a=yp(),o={picked:ee,tests:t?t.tests.slice():[],annex:!0},c=!!t,l=!1,f=()=>[r,s,a,o][e],u=b=>b.tests.length>0&&Mc(b.tests),d=b=>`共 ${b.calls} 次取消，能检出 <b>${b.caught}</b> / 271 种故障。`,h=()=>{let{picked:b}=f(),w="",y="",A="",v="",k="",I=b.length;if(e===0){w=r.passed;let S=12-w.length,C=r.count?r.gained?"本轮有 "+r.gained+" 间初次取消，都通过了。":"这一轮查过的房间都通过了，没有新房号。":"原检查单 C17 只查过四间。";A=Xs(Cd(w),"种可能",C+(S?"若故障固定在房号上，另有 "+S+" 间各有成败两种可能。":"若故障只跟房号走，十二间全过关。要是故障跟先后次序走呢？")),v=(b===on&&S?qi("more","另试 "+Math.min(4,S)+" 间 "+Vn)+Ge("inspect","重复原四间"):qi("inspect","试这 "+I+" 间 "+Vn,!I)+Ge("fresh",S?"挑未查的":"从头查房"))+hf(1,"换台总机")}if(e===1&&(y=Kn(256,b),A=Xs(y.length,"间误响",y.length?mf(y)+"它只受理前四次取消。把第一位移到最后，听听这次是谁被叫醒。":I===4?"四个人都睡了个安稳觉。第五个人也想多睡一会儿。":I?"这次被取消的叫醒都停了。把人数加到五位试试。":"还没有客人取消。选几间，再听听。"),v=(I<=4?qi("increase",I===4?"再加一间 "+E("Plus",16):"凑到五间 "+E("Plus",16)):qi("shift","首位移到末尾 "+E("MoveRight",18)))+hf(2,"去盲测")),e===2){let{id:S,runs:C,annex:P,shown:R,result:L}=a,{matches:D,kinds:U}=xr(S,C),F=D.length,N=F===2&&D.includes(263)&&D.includes(271),V=F===1?"记录只容许一种解释。"+gr(D[0])+"。":N&&!P?"只要不超过十二次，末位漏掉和只收前十一位听起来始终一样。试着多借一间。":C.length?F<=4?"再排一张不同的叫醒单，试着分出下面几种可能。":"换一批房号或换次序，每一轮都用同一台。":"先把十二间都取消，听五点钟哪里还响。",G=L?mf(L.failed):"";y=L?.failed||"",A=Xs(F,"台相符",G+V)+(R&&F!==1?Ur("揭晓　"+gr(S)+"。","rack-shown"):""),F>1&&F<=4?A+=`<ul class="rack-candidates">${R2(D)}</ul>`:F>1&&(A+=`<div class="rack-shape">${U.map((J,mt)=>`<span title="${bp[1][mt]}">${bp[0][mt]} <b>${J}</b></span>`).join("")}</div>`),a.message&&F>1&&(A+=Ur(a.message,"rack-note")),v=(F===1?qi("use","带这张单去交班 "+Vn):qi("ring","听这 "+I+" 间 "+Vn,!I))+(F===1?"":N&&!P?Ge("annex","借一间 513"):Ge("suggest","建议下一试")),v+=`<div class="rack-small">${C.length?Ge("undo","撤回一轮"):""}${!R&&F!==1?Ge("show","揭晓"):""}${Ge("another","换一台")}${F>1?hf(3,"自己排验收单"):""}</div>`,C.length&&(k=`<h2>刚才听到的</h2><ol>${C.map((J,mt)=>Mp(mt,J,mf(Kn(S,J)))).reverse().join("")}</ol>`)}if(e===3){let S=u(o),C=o.tests.length;if(A=S?Xs(S.groups,"组记录",d(S)+(S.clear?"每一台留下的记录都不同。"+(S.calls===16?"你还找到了最省次数的排法。":"能用更少的取消次数做到吗？"):S.caught===271?"每种故障都会露面，还有总机会交出相同记录。":"还有 "+(271-S.caught)+" 种故障从头到尾不露面。")):Xs(0,"轮已排好","试验单从空白开始。先把十二间放进第一轮，看看「查出有错」和「分清谁错」差多远。"),S&&S.shared.length){let P=S.shared.reduce((R,L)=>L.length<R.length?L:R);A+=Ur("比如「"+gr(P[0])+"」与「"+gr(P[1])+"」听起来一样。","rack-note")}l&&S&&!S.clear&&xr(a.id,o.tests).matches.length===1&&(A+=Ur("刚才你认出了手里那一台。换成同事手里的另一台，原来的试法还够用吗？","rack-note")),c&&(A+=Ur("这张试验单来自你的续页，结果已按次序重算。","rack-note")),v=qi("add",C===Jn?"已排满六轮":"加入第 "+(C+1)+" 轮 "+E("Plus",16),!I||C===Jn)+(S?Ge("save","夹回第 124 页"):""),v+=`<div class="rack-small">${S?Ge("short","看最短排法"):""}${a.runs.length?Ge("use","换用盲测记录"):""}${t?`<a class="rack-secondary" href="${Ht(t.id)}">回到原信</a>`:""}<a class="rack-secondary" href="#leaf/write/50/75">写自己的验收条件 ${Vn}</a></div>`,S&&(k=`<h2>交班试验单 <span>${C} / ${Jn} 轮</span></h2><ol>${o.tests.map((P,R)=>Mp(R,P,Ge("copy-"+R,"重排")+Ge("drop-"+R,"移除"))).join("")}</ol>`),S&&S.clear&&(k+=`<div class="rack-after"><h2>我还是会先问一句。</h2><p>这张单能认出这里的全部总机。要是客人在五点整才取消，或者同一间连按两次呢？试验室没有这两种情形。离开之前，写下一个你会拒绝放行的条件。</p><a href="#leaf/write/50/75">写下条件 ${Vn}</a></div>`)}return{passed:w,missed:y,out:A,ops:v,list:k}};function p(b=!1){let{picked:w,annex:y}=f(),{passed:A,missed:v,out:k,ops:I,list:S}=h(),C=document.activeElement,P=n.contains(C)&&C.dataset.action;if(b){n.dataset.act=String(e),_(".rack-lead").innerHTML=T2(e);for(let[D,U]of q(".rack-tabs button",n).entries())D===e?U.setAttribute("aria-current","step"):U.removeAttribute("aria-current")}i.paint(w,A,v),_(".rack-output").innerHTML=k,_(".rack-ops").innerHTML=I,_(".rack-records").innerHTML=S;let R=y?pr:ee,L=w.includes("D");if(_(".rack-key").innerHTML=`<span class="turnable"><i></i>翻牌申请取消</span>${e===3?"<span>按先后入列</span>":`<span class="${e?"lamp-red":"lamp-gold"}"><i></i>${e?"红灯误响":"金灯已查"}</span>`}<span>线路通　无人补漏</span>`,_(".rack-sequence").innerHTML=`<span>${e===0?"本轮":"次序"}</span>${w?Co(w,v):"<em>点房牌选择房间</em>"}`,_(".rack-controls").innerHTML=`${y?`<button class="annex ${v.includes("D")?"miss":""}" data-action="extra" aria-label="513 室，借用的模拟房" aria-pressed="${L}">${L?E("Check",15):E("Plus",15)} 513</button>`:e===2?Gn("annex","借 513 室"):""}${Gn("clear","清空","",!w)}${Gn("all","全部按房号","",w===R)}${e>1?Gn("reverse","反序","",w.length<2):Gn("four","原四间","",w===on)}${e===0&&r.count&&r.passed.length<12?Gn("reset","重查"):""}`,b&&C&&n.contains(C))_(".rack-lead h1").focus({preventScroll:!0}),n.getBoundingClientRect().top<0&&n.scrollIntoView({block:"start",behavior:"instant"});else if(P&&!C.isConnected){let D=_('[data-action="'+P+'"]',n);D&&!D.disabled?D.focus({preventScroll:!0}):_(".rack-ops button:not(:disabled)",n)?.focus({preventScroll:!0})}}function m(b){f().picked=b,e===2&&(a.result=null,a.message="")}function x(b){e=b,bn(),p(!0)}function g(b){let w=f().picked;m(w.includes(b)?w.replace(b,""):w+b)}function T(b){let w=b.target.closest("button");if(!w||!n.contains(w)||w.disabled)return;let y=w.dataset.action;if(!y&&!w.dataset.tag)return;let A=f(),v=A.picked;if(bn(),w.dataset.tag)g(w.dataset.tag);else{if(y.startsWith("to-"))return x(+y.slice(3));if(y==="clear")m("");else if(y==="four")m(on);else if(y==="all")m(A.annex?pr:ee);else if(y==="increase")m(v+[...ee].filter(k=>!v.includes(k)).slice(0,5-v.length).join(""));else if(y==="shift")m(yc(v));else if(y==="reverse")m([...v].reverse().join(""));else if(y==="extra")g("D");else if(y==="annex")a.annex=!0,m(pr),a.message="加进独立的 513 室。这次最多可以排十三位。";else if(y==="inspect"||y==="more"){let k=r.passed;y==="more"&&m([...mr].filter(I=>!k.includes(I)).slice(0,4).join("")),r.passed=Array.from(new Set(k+r.picked)).join(""),r.count++,r.gained=r.passed.length-k.length}else if(y==="fresh"||y==="reset"){let k=[...mr].filter(I=>!r.passed.includes(I)).slice(0,4).join("");y==="fresh"&&k?m(k):r={picked:on,passed:on,count:0,gained:0}}else if(y==="ring"){let k=Kn(a.id,v);a.result={failed:k};let I=xr(a.id,a.runs).matches.length;if(a.runs.includes(v))a.message="相同次序已经试过，保留原来的记录。";else{if(a.runs.length>=24){Ct("试验簿已满二十四轮，请撤回一轮或换台。");return}a.runs.push(v),a.message=xr(a.id,a.runs).matches.length===I?"这一轮没有排除新的可能。":""}k&&Wi(.14)}else if(y==="suggest"){let k=Rd(xr(a.id,a.runs).matches,a.annex);k?(m(k),a.message="已排好建议次序，按下「听这 "+k.length+" 间」后再记结果。"):a.message="把次序加长到十三次才有机会，先借一间模拟房。"}else if(y==="another"){l=!1;let k=(a.id+1+crypto.getRandomValues(new Uint32Array(1))[0]%271)%272;a={...yp(),id:k}}else if(y==="show")a.shown=!0;else if(y==="undo"){let k=a.runs.pop();m(k)}else{if(y==="use")return o={tests:a.runs.slice(0,Jn),annex:!0,picked:ee},c=!1,l=!0,a.runs.length>Jn&&Ct("试验单只接收前六轮，你可以移除一轮再补。"),x(3);if(y==="short")return k2(()=>{o.tests=jn.slice(),o.picked=jn[0],c=!1,p()});if(y==="add"){if(l=!1,o.tests.length>=Jn)return;o.tests.push(v),c=!1}else if(y.startsWith("drop-"))l=!1,o.tests.splice(+y.slice(5),1),c=!1;else if(y.startsWith("copy-"))m(o.tests[+y.slice(5)]),Ct("已载入次序。改好后加入新一轮，原轮仍保留。"),_(".rack-room").scrollIntoView({block:"nearest",behavior:"instant"});else if(y==="save"){if(!gs(o.tests))return;Ne({v:be,id:cn(),parent:"",when:Yt(),from:50,to:75,kind:"rack",tests:o.tests.slice()});return}else return}}e===1&&Kn(256,f().picked)&&Wi(.14),Je(!w.dataset.tag||f().picked.includes(w.dataset.tag)),p()}return n.addEventListener("click",T),p(!0),()=>{n.removeEventListener("click",T),bn(),i.stop()}}function k2(e){ot("about shift-hint",ht("十六次就够了","第五间　/　最短排法")+`<div class="shift-proof floor-proof">
 <h3>第一轮　十三次</h3>${Co(jn[0])}
 <h3>第二轮　三次</h3>${Co(jn[1])}
 <p>第一轮把五个不会固定失灵的房号 502、505、508、511、513 填进第 5 到 12 位，其中 513 放在第 12 位。凡是有处理上限的总机，都会漏掉 513 和末位，还可能漏更多。</p>
 <p>这八个位置里还有三间，错在房号和错在位置会听来一样。第二轮只试这三间。它们都排在前四位，按位置出错的总机不会再漏。</p>
 <h3>为什么少一次也不行？</h3>
 <p>不做满十三次，就分不出「只收前十一位」和「只漏第十二位」。做满一轮后，第 5 到 12 位里至少有三个房号也可能固定失灵。若仅余两次，其他轮够不到第五位，也试不全这三个房号。至少得十三加三。</p>
 <p>这只是本题 272 种规则下，事先排好的试验单所需的最少取消次数。没有计算开机、换轮与复核的时间。用这张排法会替换当前试验单，已经夹进书里的续页会保留。</p>
 <button class="primary" data-rack-solve>排进试验单 ${Vn}</button></div>`),_("[data-rack-solve]").addEventListener("click",()=>{Dt(),e()},{once:!0})}$("rackRule",()=>ot("about shift-hint",ht("第五间","清晨五点　/　编者续篇")+`<div class="shift-proof">
<h3>谁有权说可以放行？</h3>
<p>第 50 页要求用对照验证，第 75 页把否决权留给人。这里拿我自己编的那条检查 C17 再试一次。检查能否叫停一种故障，只涉及验证的一部分。净价值还得另外核算。${rt(50,64,75)}</p>
<h3>四间房与八间房</h3>
<p>十二间都预约了五点叫醒。取消的房间不应再响，没取消的照常响。线路一直接通，没人替总机补漏。C17 只取消 502、505、508、511，四间都成功了。第一幕只考虑固定房号故障。另八间各有成败两种可能，合起来有 2 的八次方种。查房时接入的是正常总机。</p>
<p>第二幕换一台。四间的选法有 12 × 11 × 10 × 9 ÷ 24 种。即使四间全试过，多一间时仍可能出错。每次翻牌立即重放这一轮。</p>
<h3>盲测与交班</h3>
<p>只考虑三类互斥的规则。① 上面那 256 台，含一台普通总机。② 只处理排在前面若干次的取消，上限从 4 到 11，各一台。③ 只漏掉特定位置，从第 5 到 12 位，各一台。共 272 台，都能通过 C17。数字是枚举数量，不能用来估计现场发生率。</p>
<p>初次盲测给你两台最难区分的总机之一。「换一台」会从其余 271 台中抽取。每轮重新预约，按翻牌次序递交，每间至多一次。第十三间是借来的模拟房，在第一类规则里永不固定失灵。建议只依据已观察的结果，在一批候选次序中挑选。</p>
<p>交班时，试验单里的每一轮都会交给全部总机。至少有一次误响就检出了故障。按每轮具体误响的房号分组，单独成组才认得出这一台。夹回书里会保存先后次序，收信人能重放。${rt(52,62,98,105)}</p>
<p>四幕都是虚构演算，没接入客房。离开时未夹进书里的试验单不会保存。</p></div>`));var Sp="art/605146e1a0a7d13c95.webp";var Ap="art/98de1d510fcbede29f.webp";var Tp="art/1938f6005d29166a10.webp";var I2=[{w:1400,x:516,type:22,mid:375,min:2.3},{w:920,x:292,type:28.5,mid:375,min:3.4}],Rp=["#075956","#202024","#a3331b"],L2=["circle","square","kite"],Pe=(e,t)=>t?304+(1-e)*338:375+(1-e)*420,D2=e=>e.toFixed(1),Ep=e=>e.toFixed(2),Cp=(e,t,n,i)=>{let r=i*(n===2?2.7:2.22),s=n===0?`<circle r="${r}"/>`:`<rect x="-${r*.83}" y="-${r*.83}" height="${r*1.66}" width="${r*1.66}"${n===2?' transform="rotate(45)"':""}/>`;return`<g data-track="${L2[n]}" transform="translate(${e} ${t})" fill="${Rp[n]}" stroke="#faf6dc" stroke-width="${i*.4}">${s}</g>`},Pp=()=>`<div class="oscillator">
 <picture><source srcset="${Ap}" media="(max-width:610px)"><img src="${Sp}" alt="" draggable="false" class="soundboard"></picture>
 <svg class="tracks" aria-hidden="true"><g class="ruled"></g><g class="traces"></g></svg>
 <div class="fork-channel">
 <div class="fork-handle" role="slider" tabindex="0" aria-orientation="vertical" aria-valuemin="-20" aria-valuemax="20" aria-valuenow="0" aria-label="第八季末，一次调整存量的百分数"><img alt="" draggable="false" src="${Tp}"></div>
 </div>
 </div>`;function $2(e,t){let{w:n,x:i,type:r}=e,s=n/2,a=g=>s+i*g/8,o="#294746",c=[],l=t?[1.4,1.2,1,.8,.6,.4,.2]:[1.5,1.4,1.2,1,.8,.6,.5],f=t?[1.4,.2]:[1.5,.5],u=Pe(f[0],t),d=Pe(f[1],t),h=r/22,p=(g,T,b)=>`<text x="${g}" y="${T}" fill="${o}" text-anchor="middle">${b}</text>`;for(let g=-32;g<=32;g++){let T=a(g/4),b=g%4===0,w=g%16===0,y=w?1.75:b?1.2:.91;c.push(`<path d="M${T} ${u-10}V${d+(w?18:b?10:0)}" stroke="${o}" stroke-width="${y*h}" opacity="${w?.45:b?.26:.125}"/>`),g!==0&&w&&c.push(p(T,d+20+r,"Q"+(8+g/4)))}let m=Math.round(f[0]*20),x=Math.round(f[1]*20);for(let g=x;g<=m;g++){let T=Pe(g/20,t),b=g%4===0,w=g===20;c.push(`<path d="M${s-i-4} ${T}H${s+i+6}" stroke="${w?"#884d2b":o}" stroke-width="${(w?1.45:b?1.2:.86)*h}" opacity="${w?.75:b?.33:.156}" ${w?'stroke-dasharray="4 6"':""}/>`)}for(let g of l){let T=Pe(g,t)+r*.34;c.push(p(s-i-r*1.34,T,D2(g)))}return c.push(p(s-i-r*1.34,u-15,"M")),c.push(p(s+r*1.34,d+r+20,"Q8")),c.push(`<path d="M${s-i-5} ${u}v${d-u}" stroke="${o}" opacity=".65" stroke-width="${h}"/>`),`<g style="font:${r}px var(--mono)">${c.join("")}</g>`}function kp(e,t,n,i){let r=matchMedia("(max-width:610px)"),s=_(".oscillator",e),a=_(".fork-handle",e),o=_(".tracks",s),c=_(".traces",o),l=_(".ruled",o),f,u=0,d=0,h=0,p=0,m=0,x=null,g=!1,T=0;function b(S=h){h=S;let{w:C,x:P,min:R,type:L}=f,D=C/2,U=Pe(1,t),F=Pe(1+u/100,t);a.style.top=F/7.5+"%",a.setAttribute("aria-valuenow",String(u)),a.setAttribute("aria-valuetext",u===0?"保持原值":(u<0?"下调":"上调")+Math.abs(u)+"%，存量为 "+(1+u/100).toFixed(2));let N=no(t,u,p),V=t?p<2:!u,G=[`<path d="M${D-P} ${U}H${D}" stroke="#1d3d40" stroke-width="${R*1.6}"/>`];for(let mt=-8;mt<0;mt++)G.push(`<circle cx="${D+P*mt/8}" cy="${U}" r="${mt%2===0?R*1.72:R*1.14}" fill="#243e41"/>`);u&&G.push(`<path d="M${D} ${U} V${F}" stroke="#922d18" stroke-dasharray="5 5" stroke-width="${R*1.6}"/>`);let J=[];if(S>0)for(let[mt,te]of N.entries()){if(mt&&V)continue;let W=[],dt=Math.max(1,Math.ceil(S*12));for(let qt=0;qt<=dt;qt++){let ud=S*qt/dt,Tx=Pe(ai(te,ud),t);W.push((qt===0?"M":"L")+Ep(D+P*ud/8)+" "+Ep(Tx))}let Tt=t&&mt?2:mt,Nt=V?"#1d3d40":Rp[Tt],Sl=V||Tt===0?"":Tt===1?'stroke-dasharray="13 6"':'stroke-dasharray="21 5 3 5"';if(G.push(`<path class="curve-ink" d="${W.join("")}" fill="none" stroke="${Nt}" stroke-linejoin="round" stroke-linecap="round" stroke-width="${R*1.6}" ${Sl}/>`),V){for(let qt=1;qt<=Math.floor(S);qt++)J.push(`<circle cx="${D+P*qt/8}" cy="${Pe(ai(te,qt),t)}" r="${qt%2===0?R*1.72:R*1.14}" fill="${Nt}"/>`);J.push(`<circle cx="${D+P*S/8}" cy="${Pe(ai(te,S),t)}" r="${R*2.44}" fill="${Nt}"/>`)}else{J.push(Cp(D+P*S/8,Pe(ai(te,S),t),Tt,R*1.28));for(let qt=2;qt<S-.36;qt+=2)J.push(Cp(D+P*qt/8,Pe(ai(te,qt),t),Tt,R*.95))}}S===0&&G.push(`<g text-anchor="middle" style="font:520 ${L*1.2}px var(--serif)" fill="#5d5340"><text x="${D+P*.53}" y="${U-42}">八季之后</text><text x="${D+P*.53}" y="${U+L*2.55}" style="font:italic 500 ${L*2.3}px var(--roman)">?</text></g>`),c.innerHTML=G.concat(J).join("")}function w(){f=I2[r.matches?1:0],o.setAttribute("viewBox",`0 0 ${f.w} 750`),l.innerHTML=$2(f,t),b()}function y(S){if(g)return;d||(d=S+1050);let C=at(1-(d-S)/1050,0,1);et()&&(C=1),b(8*C*(2-C)),C<1&&(m=requestAnimationFrame(y))}function A(S,C,P,R=!1){u=S,p=C,cancelAnimationFrame(m),P&&R&&!et()?(d=0,b(1e-5),m=requestAnimationFrame(y)):b(P?8:0)}a.addEventListener("keydown",S=>{let C={Home:-20,End:20,ArrowUp:u+1,ArrowDown:u-1,ArrowLeft:u-1,ArrowRight:u+1,PageUp:u+5,PageDown:u-5," ":0,Enter:0};Object.hasOwn(C,S.key)&&(S.preventDefault(),n(at(C[S.key],-20,20)))});let v=S=>{let C=o.getBoundingClientRect(),P=750*(S.clientY-C.top)/C.height,R=Math.round(100*(Pe(1,t)-P+T)/(t?338:420)),L=at(R,-20,20);L!==u&&n(L)},k=_(".fork-channel",s);k.addEventListener("pointerdown",S=>{if(!S.isPrimary||S.button!==0||x!==null)return;S.preventDefault(),a.focus({preventScroll:!0}),k.setPointerCapture(S.pointerId),s.classList.add("fork-pull"),x=S.pointerId;let C=o.getBoundingClientRect();T=a.contains(S.target)?750*(S.clientY-C.top)/C.height-Pe(1+u/100,t):0,a.contains(S.target)||v(S)}),k.addEventListener("pointermove",S=>{x===S.pointerId&&v(S)});let I=S=>{S.pointerId===x&&(x=null,s.classList.remove("fork-pull"),k.hasPointerCapture(S.pointerId)&&k.releasePointerCapture(S.pointerId),S.type==="pointerup"&&i())};for(let S of["pointerup","pointercancel","lostpointercapture"])k.addEventListener(S,I);return r.addEventListener("change",w),w(),{trace:A,end(){g=!0,cancelAnimationFrame(m),r.removeEventListener("change",w)}}}var Ip=1.95;function Lp(e){let t=[],n=[],i=(a,o)=>n.push(setTimeout(o,a));function r(){for(let a of t)try{a.stop()}catch{}t=[];for(let a of n)clearTimeout(a);n=[],e(-1)}function s(a,o,c){if(r(),!gt)return;let l=no(a,o,c);for(let[f,u]of l.entries()){let d=.058+f*Ip;for(let[h,p]of[[1,.14],[2,.034],[3,.012]]){let m=new Float32Array(97);for(let T=0;T<97;T++)m[T]=to(ai(u,T/12))*h;let x=_e(m[0],d,1.811,p*.62,"sine",.9);if(!x)continue;let g=x.context.currentTime+d;x.frequency.setValueCurveAtTime(m,g+.085,1.58),t.push(x)}i(1e3*d,()=>e(f))}i((l.length*Ip+.031)*1e3,r)}return{cancel:r,hear:s}}var U2=["Ⅰ","Ⅱ","Ⅲ"],Dp=e=>e===0?"不变":(e<0?"−":"+")+Math.abs(e)+"%",$p="第 8 季存量 M",Up=e=>e.toFixed(3),F2=`<div class="bridge-set" role="group" aria-label="第八季末，一次增减">
 <button data-tug="-10">减去 10%</button><button data-tug="0">回原位</button><button data-tug="10">增加 10%</button>
 </div>`,N2=e=>`<section class="strings">
 <div class="osc-caption"><span class="tug-clock">${$p}</span><span class="tug-status"></span></div>
 ${Pp()}
 <div class="readout" aria-live="polite" aria-atomic="true"></div>
 </section>
 <section class="tine">
  <div class="fork-pre">第 91 页　/　${e?"第二问":"第一问"}　·　推演</div>
  <h1 tabindex="-1">${e?"再拨一次，<br>能分开吗？":"一条直线，<br>几种可能？"}</h1>
  <p class="fork-lead">${e?"这次两家都取 γ = 1。甲的连接更密，乙的生成效率更高。效率 λ 乘密度 ρ，恰好一样。":"三家公司的可复用资产指数，连续八季停在 1。它们积累经验的方式，也一样吗？"}</p>
  <div class="fork-trial">
  ${e?`<div class="pick-density"><span>从第八季末起，改变两家的密度 ρ</span>
  <div class="fork-ratios" role="group" aria-label="关系密度变化">${Cs.map((t,n)=>`<button data-retune="${n}">${t}</button>`).join("")}</div>
  </div>`:`<button class="turn-drum" data-wait>再等八季 ${E("ArrowRight",17)}</button>`}
  <div class="tug-intro">${e?"也可以同时拨动两家的存量。":"试着上下拨动红钮，只改变一次存量。"}</div>
  ${F2}</div>
  <div class="fork-reading" role="status"></div>
 </section>`,O2=e=>`<footer class="night-foot fork-foot">
 <a href="${e?"#leaf/tone":"#6/contrast"}">${E("ArrowLeft",15)} ${e?"第一问":"第六章　递归资本"}</a>
 <div><button data-ear aria-pressed="false">${E("Volume2",15)}<span>逐条听</span></button><button data-calculation>读数与算法 ${E("ArrowUpRight",15)}</button></div>
 <a class="fork-next" href="${e?"#leaf/time":"#leaf/tone/pair"}">${e?"再查一次凭据":"还有两条重在一起"} ${E("ArrowRight",15)}</a></footer>`;function Fp(e){let t=e[2]==="pair";return{body:`<div class="leaf-frame fork-view nocturne${t?" two-tines":""}">${Ft(-1)}
 <main class="tuning" id="main">${N2(t)}</main>${O2(t)}</div>`,title:t?"两种调整":"拨动一条直线",night:!0,start:()=>V2(t)}}function B2(e,t,n){let i=Rs(e,t,n),r=e?["甲","乙"]:i.map(a=>"γ "+a.gamma.toFixed(2)),s=`<table class="fork-table"><caption>存量指数 M　·　第八季末${t?"一次调整 "+Dp(t):"不改存量"}</caption>
 <thead><tr><th scope="col">季度</th>${r.map(a=>`<th scope="col">${a}</th>`).join("")}</tr></thead>
 <tbody>${Array.from({length:9},(a,o)=>{let c=e?Wc(t,n,o):Gc(t,o);return`<tr><th scope="row">${o?"Q"+(o+8):"Q8 后"}</th>${c.map(l=>`<td>${l.end.toFixed(4)}</td>`).join("")}</tr>`}).join("")}</tbody></table>`;ot("shift-hint fork-hint",ht("拨动一条直线","第 91 页　/　编者假设")+`<div class="shift-proof">
 <h3>第八季末只拨一次</h3>
 <p>用第 91 页方程，令资源 C 和能力 H 都等于 1。生成系数 A 就是效率 λ 乘关系密度 ρ，损失系数 μ 固定为每季 0.30。存量 M 取无量纲指数。</p>
 <p class="string-law">dM/dt = λρ M<sup>γ</sup> − 0.30 M</p>
 <p>最初 M = 1，A = 0.30，生成和耗散刚好抵消。只要这些条件不变，任意 γ 都能画出这条直线。第八季结束时把存量一次加减 0 至 20%，再按方程演算八季。${rt(91,101,102)}</p>
 ${e?`<h3>同减两成，与改成同一个值</h3>
 <p>两家都取 γ = 1。甲的 λ 为 0.30，原来的 ρ 为 1。乙的 λ 为 0.50，原来的 ρ 为 0.60。在模型里只要这两项的乘积相同，给存量同样的改动，两条线始终重合。</p>
 <p>各降两成，ρ 变为 0.80 和 0.48，两个乘积仍同为 0.24。把两家的 ρ 都改成 0.60，乘积分成 0.18 与 0.30。调整都从第八季末起保持到结束。现实中要分清这两项，还要另有测量或能独立改变其中一项的试验。</p>
 <p>当前选的是「${Cs[n]}」。按 M(t) = M(8⁺) × exp[(λρ − 0.30) × (t − 8)] 计算。</p>`:`<h3>三种递归指数，三种走法</h3>
 <p>λ 为 0.30，ρ 为 1。γ 依次取 0.50、1.00、1.30。M 偏离 1 一点时，第一条往 1 靠，第二条留在新位置，第三条离 1 越来越远。向下拨一次，会看见偏离也能往坏处放大。${rt(101,105)}</p>
 <p>γ 不等于 1 时，令 u = M<sup>1−γ</sup>，解线性方程 u′ = (1 − γ) × (0.30 − 0.30u)。γ 等于 1 时导数为零。读数按解析解计算，图上只画到第十六季。</p>`}
 ${s}
 <h3>为什么听得出来？</h3>
 <p>「逐条听」依次播放每一行从第八季末到第十六季的变化。每条用约两秒。存量为 1 时音高约为 294 赫兹，频率按存量成比例变化。数据和图形也可以静音阅读。</p>
 <p>故事中的企业、干预幅度和参数由编者设定。曲线只区分这几组假设。实际经营中很难精确固定其他条件。勿将其用作估计企业参数的工具。${rt(107,108)}</p></div>`)}function z2(e,t,n,i){return e?[["两个乘积都是 0.30。","无论红钮停在哪儿，两家都停在同一个位置。再试「各降两成」。"],["两条都下落，仍然重合。","关系密度变成 0.80 和 0.48。乘积同为 0.24，原来的比例还在。试试第三种。"],["这才分开了。","关系密度相同，生成效率的差异就显出来了。甲的生成系数降到 0.18，乙仍是 0.30。"]][i]:t?n?[n<0?"损失也会被放大。":"三条线终于分开了。",n<0?"第一条逐渐恢复，第二条停在新位置，第三条跌得更深。递归指数最大的一家，这次存量最少。":"第一条慢慢向 1 靠拢，第二条停在新位置，第三条继续上行。试试往下拨。"]:["等到第十六季，还是一样。","三家都处在平衡点。再等多久，都看不出它们对变化的反应。"]:["纸上只见一条线。","先看一看，时间能不能替你分辨。"]}function H2(e,t,n,i){return Rs(e,n,i).map((s,a)=>{let o=e?["甲","乙"][a]:"γ "+s.gamma.toFixed(2),c=e?s.lambda.toFixed(2)+" × "+s.rho.toFixed(2):t?n?["往回靠","留在新值","越走越远"][a]:"第 16 季":"第 8 季";return`<div class="tine-row str-${e&&a?2:a}" data-voice="${a}"><div class="str-title"><span class="fork-id" aria-hidden="true">${U2[a]}</span><i></i><span>${o}</span></div>
    <b>${Up(t?s.end:s.start)}</b><small>${c}</small></div>`}).join("")}function V2(e){let t=_(".fork-view"),n=_(".fork-reading"),i=_("[data-ear]"),r=_(".readout"),s=e?"two":"one",a=M.tones?.[s],o=Number.isInteger(a?.d)&&Math.abs(a.d)<=20?a.d:0,c=e&&[0,1,2].includes(a?.m)?a.m:0,l=e||!!o||!!a?.o,f=!1,u=!1,h=Lp(b=>{f=b>=0;for(let[w,y]of q("[data-voice]",t).entries())y.classList.toggle("sounding",b===w);i.setAttribute("aria-pressed",String(f)),_("span",i).textContent=f?"停下":"逐条听"}),p=b=>{o=b,l=!0,g(!1,!0)},m=()=>{gt&&l&&h.hear(e,o,c)},x=kp(t,e,p,m);function g(b,w=!0){h.cancel(),x.trace(o,c,l,b),r.innerHTML=H2(e,l,o,c);let[y,A]=z2(e,l,o,c);n.dataset.last!==y&&(n.innerHTML=`<h2>${y}</h2><p>${A}</p>`,n.dataset.last=y),_(".tug-clock",t).textContent=l?"第 16 季存量 M":$p,_(".tug-status",t).textContent="Q8　"+Dp(o)+" → "+Up(1+o/100),t.dataset.open=String(l),t.dataset.amount=String(o),t.dataset.rate=String(c);for(let v of q("[data-tug]",t))v.setAttribute("aria-pressed",String(l&&+v.dataset.tug===o));for(let v of q("[data-retune]",t))v.setAttribute("aria-pressed",String(+v.dataset.retune===c));e||(_("[data-wait]",t).innerHTML=l?"重看前八季 "+E("RotateCcw",17):"再等八季 "+E("ArrowRight",17)),i.disabled=!l,w&&(M.tones??={},M.tones[s]={d:o,o:l,m:c},lt())}t.addEventListener("click",async b=>{let w=b.target.closest("button");if(!w)return;let y=w.dataset;if(y.tug)o=+y.tug,l=!0,g(!0),m();else if(y.retune)c=+y.retune,g(!0),m();else if(Object.hasOwn(y,"ear")){if(f){h.cancel();return}gt||await ye("sound"),u||m()}else Object.hasOwn(y,"wait")?(o=0,l=!l,g(!0),l&&m()):Object.hasOwn(y,"calculation")&&(h.cancel(),l||(l=!0,g(!0)),B2(e,o,c))});let T=new MutationObserver(()=>{gt||h.cancel()});return T.observe(_('[data-do="sound"]',t),{attributes:!0,attributeFilter:["aria-pressed"]}),g(!1,!1),()=>{u=!0,T.disconnect(),x.end(),h.cancel()}}var Ff=0,Nf=1,Of=2,Bf=3,zf=4,Hf=5,Vf=6,Gf=7;var Wf=300;var Tf=1e3,Ys=1001,Ef=1002;var Yp=1006;var Zp=1008;var jp=1009;var Jp=1023;var js=2300,Uo=2301,Do=2302,Cf=2400,Rf=2401,Pf=2402;var qf="",qe="srgb",kf="srgb-linear",If="linear",$o="srgb";var Zs=2e3,Lf=2001;var Js=class{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(n)===-1&&i[t].push(n)}hasEventListener(t,n){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(n)!==-1}removeEventListener(t,n){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let n=this._listeners;if(n===void 0)return;let i=n[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},se=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var uC=Math.PI/180,G2=180/Math.PI;function Xf(){let e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(se[e&255]+se[e>>8&255]+se[e>>16&255]+se[e>>24&255]+"-"+se[t&255]+se[t>>8&255]+"-"+se[t>>16&15|64]+se[t>>24&255]+"-"+se[n&63|128]+se[n>>8&255]+"-"+se[n>>16&255]+se[n>>24&255]+se[i&255]+se[i>>8&255]+se[i>>16&255]+se[i>>24&255]).toLowerCase()}function vt(e,t,n){return Math.max(t,Math.min(n,e))}function W2(e,t){return(e%t+t)%t}function gf(e,t,n){return(1-n)*e+n*t}var Xe=class e{constructor(t=0,n=0){e.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let n=this.x,i=this.y,r=t.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=vt(this.x,t.x,n.x),this.y=vt(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=vt(this.x,t,n),this.y=vt(this.y,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(vt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y;return n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){let i=Math.cos(n),r=Math.sin(n),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xn=class{constructor(t=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=i,this._w=r}static slerpFlat(t,n,i,r,s,a,o){let c=i[r+0],l=i[r+1],f=i[r+2],u=i[r+3],d=s[a+0],h=s[a+1],p=s[a+2],m=s[a+3];if(o===0){t[n+0]=c,t[n+1]=l,t[n+2]=f,t[n+3]=u;return}if(o===1){t[n+0]=d,t[n+1]=h,t[n+2]=p,t[n+3]=m;return}if(u!==m||c!==d||l!==h||f!==p){let x=1-o,g=c*d+l*h+f*p+u*m,T=g>=0?1:-1,b=1-g*g;if(b>Number.EPSILON){let y=Math.sqrt(b),A=Math.atan2(y,g*T);x=Math.sin(x*A)/y,o=Math.sin(o*A)/y}let w=o*T;if(c=c*x+d*w,l=l*x+h*w,f=f*x+p*w,u=u*x+m*w,x===1-o){let y=1/Math.sqrt(c*c+l*l+f*f+u*u);c*=y,l*=y,f*=y,u*=y}}t[n]=c,t[n+1]=l,t[n+2]=f,t[n+3]=u}static multiplyQuaternionsFlat(t,n,i,r,s,a){let o=i[r],c=i[r+1],l=i[r+2],f=i[r+3],u=s[a],d=s[a+1],h=s[a+2],p=s[a+3];return t[n]=o*p+f*u+c*h-l*d,t[n+1]=c*p+f*d+l*u-o*h,t[n+2]=l*p+f*h+o*d-c*u,t[n+3]=f*p-o*u-c*d-l*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,i,r){return this._x=t,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){let i=t._x,r=t._y,s=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),f=o(r/2),u=o(s/2),d=c(i/2),h=c(r/2),p=c(s/2);switch(a){case"XYZ":this._x=d*f*u+l*h*p,this._y=l*h*u-d*f*p,this._z=l*f*p+d*h*u,this._w=l*f*u-d*h*p;break;case"YXZ":this._x=d*f*u+l*h*p,this._y=l*h*u-d*f*p,this._z=l*f*p-d*h*u,this._w=l*f*u+d*h*p;break;case"ZXY":this._x=d*f*u-l*h*p,this._y=l*h*u+d*f*p,this._z=l*f*p+d*h*u,this._w=l*f*u-d*h*p;break;case"ZYX":this._x=d*f*u-l*h*p,this._y=l*h*u+d*f*p,this._z=l*f*p-d*h*u,this._w=l*f*u+d*h*p;break;case"YZX":this._x=d*f*u+l*h*p,this._y=l*h*u+d*f*p,this._z=l*f*p-d*h*u,this._w=l*f*u-d*h*p;break;case"XZY":this._x=d*f*u-l*h*p,this._y=l*h*u-d*f*p,this._z=l*f*p+d*h*u,this._w=l*f*u+d*h*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){let i=n/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let n=t.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],c=n[9],l=n[2],f=n[6],u=n[10],d=i+o+u;if(d>0){let h=.5/Math.sqrt(d+1);this._w=.25/h,this._x=(f-c)*h,this._y=(s-l)*h,this._z=(a-r)*h}else if(i>o&&i>u){let h=2*Math.sqrt(1+i-o-u);this._w=(f-c)/h,this._x=.25*h,this._y=(r+a)/h,this._z=(s+l)/h}else if(o>u){let h=2*Math.sqrt(1+o-i-u);this._w=(s-l)/h,this._x=(r+a)/h,this._y=.25*h,this._z=(c+f)/h}else{let h=2*Math.sqrt(1+u-i-o);this._w=(a-r)/h,this._x=(s+l)/h,this._y=(c+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let i=t.dot(n)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(vt(this.dot(t),-1,1)))}rotateTowards(t,n){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,n/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){let i=t._x,r=t._y,s=t._z,a=t._w,o=n._x,c=n._y,l=n._z,f=n._w;return this._x=i*f+a*o+r*l-s*c,this._y=r*f+a*c+s*o-i*l,this._z=s*f+a*l+i*c-r*o,this._w=a*f-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);let i=this._x,r=this._y,s=this._z,a=this._w,o=a*t._w+i*t._x+r*t._y+s*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;let c=1-o*o;if(c<=Number.EPSILON){let h=1-n;return this._w=h*a+n*this._w,this._x=h*i+n*this._x,this._y=h*r+n*this._y,this._z=h*s+n*this._z,this.normalize(),this}let l=Math.sqrt(c),f=Math.atan2(l,o),u=Math.sin((1-n)*f)/l,d=Math.sin(n*f)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=r*u+this._y*d,this._z=s*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,n,i){return this.copy(t).slerp(n,i)}random(){let t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(n),s*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},nt=class e{constructor(t=0,n=0,i=0){e.prototype.isVector3=!0,this.x=t,this.y=n,this.z=i}set(t,n,i){return i===void 0&&(i=this.z),this.x=t,this.y=n,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(Np.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(Np.setFromAxisAngle(t,n))}applyMatrix3(t){let n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let n=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){let n=this.x,i=this.y,r=this.z,s=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*r-o*i),f=2*(o*n-s*r),u=2*(s*i-a*n);return this.x=n+c*l+a*u-o*f,this.y=i+c*f+o*l-s*u,this.z=r+c*u+s*f-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let n=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=vt(this.x,t.x,n.x),this.y=vt(this.y,t.y,n.y),this.z=vt(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=vt(this.x,t,n),this.y=vt(this.y,t,n),this.z=vt(this.z,t,n),this}clampLength(t,n){let i=this.length();return this.divideScalar(i||1).multiplyScalar(vt(i,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,i){return this.x=t.x+(n.x-t.x)*i,this.y=t.y+(n.y-t.y)*i,this.z=t.z+(n.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){let i=t.x,r=t.y,s=t.z,a=n.x,o=n.y,c=n.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(t){let n=t.lengthSq();if(n===0)return this.set(0,0,0);let i=t.dot(this)/n;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xf.copy(this).projectOnVector(t),this.sub(xf)}reflect(t){return this.sub(xf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;let i=this.dot(t)/n;return Math.acos(vt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let n=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return n*n+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,i){let r=Math.sin(n)*t;return this.x=r*Math.sin(i),this.y=Math.cos(n)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,i){return this.x=t*Math.sin(n),this.y=i,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){let n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){let n=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(t),this.y=n,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xf=new nt,Np=new Xn,ct=class e{constructor(t,n,i,r,s,a,o,c,l){e.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,a,o,c,l)}set(t,n,i,r,s,a,o,c,l){let f=this.elements;return f[0]=t,f[1]=r,f[2]=o,f[3]=n,f[4]=s,f[5]=c,f[6]=i,f[7]=a,f[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(t,n,i){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],f=i[4],u=i[7],d=i[2],h=i[5],p=i[8],m=r[0],x=r[3],g=r[6],T=r[1],b=r[4],w=r[7],y=r[2],A=r[5],v=r[8];return s[0]=a*m+o*T+c*y,s[3]=a*x+o*b+c*A,s[6]=a*g+o*w+c*v,s[1]=l*m+f*T+u*y,s[4]=l*x+f*b+u*A,s[7]=l*g+f*w+u*v,s[2]=d*m+h*T+p*y,s[5]=d*x+h*b+p*A,s[8]=d*g+h*w+p*v,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8];return n*a*f-n*o*l-i*s*f+i*o*c+r*s*l-r*a*c}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],u=f*a-o*l,d=o*c-f*s,h=l*s-a*c,p=n*u+i*d+r*h;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return t[0]=u*m,t[1]=(r*l-f*i)*m,t[2]=(o*i-r*a)*m,t[3]=d*m,t[4]=(f*n-r*c)*m,t[5]=(r*s-o*n)*m,t[6]=h*m,t[7]=(i*c-l*n)*m,t[8]=(a*n-i*s)*m,this}transpose(){let t,n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,i,r,s,a,o){let c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-r*l,r*c,-r*(-l*a+c*o)+o+n,0,0,1),this}scale(t,n){return this.premultiply(vf.makeScale(t,n)),this}rotate(t){return this.premultiply(vf.makeRotation(-t)),this}translate(t,n){return this.premultiply(vf.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<9;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},vf=new ct;function Df(e){return document.createElementNS("http://www.w3.org/1999/xhtml",e)}var Op={};function $f(e){e in Op||(Op[e]=!0,console.warn(e))}var Bp=new ct().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zp=new ct().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function q2(){let e={enabled:!0,workingColorSpace:kf,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===$o&&(r.r=qn(r.r),r.g=qn(r.g),r.b=qn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===$o&&(r.r=zr(r.r),r.g=zr(r.g),r.b=zr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===qf?If:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return $f("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),e.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return $f("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),e.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return e.define({[kf]:{primaries:t,whitePoint:i,transfer:If,toXYZ:Bp,fromXYZ:zp,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:i,transfer:$o,toXYZ:Bp,fromXYZ:zp,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),e}var We=q2();function qn(e){return e<.04045?e*.0773993808:Math.pow(e*.9478672986+.0521327014,2.4)}function zr(e){return e<.0031308?e*12.92:1.055*Math.pow(e,.41666)-.055}var Fr,Fo=class{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{Fr===void 0&&(Fr=Df("canvas")),Fr.width=t.width,Fr.height=t.height;let r=Fr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=Fr}return i.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let n=Df("canvas");n.width=t.width,n.height=t.height;let i=n.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=qn(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(t.data){let n=t.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(qn(n[i]/255)*255):n[i]=qn(n[i]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},X2=0,No=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:X2++}),this.uuid=Xf(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(_f(r[a].image)):s.push(_f(r[a]))}else s=_f(r);i.url=s}return n||(t.images[this.uuid]=i),i}};function _f(e){return typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap?Fo.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Q2=0,yf=new nt,Hr=class e extends Js{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,i=Ys,r=Ys,s=Yp,a=Zp,o=Jp,c=jp,l=e.DEFAULT_ANISOTROPY,f=qf){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Q2++}),this.uuid=Xf(),this.name="",this.source=new No(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Xe(0,0),this.repeat=new Xe(1,1),this.center=new Xe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ct,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yf).x}get height(){return this.source.getSize(yf).y}get depth(){return this.source.getSize(yf).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let n in t){let i=t[n];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}let r=this[n];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(t){let n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tf:t.x=t.x-Math.floor(t.x);break;case Ys:t.x=t.x<0?0:1;break;case Ef:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tf:t.y=t.y-Math.floor(t.y);break;case Ys:t.y=t.y<0?0:1;break;case Ef:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Hr.DEFAULT_IMAGE=null;Hr.DEFAULT_MAPPING=Wf;Hr.DEFAULT_ANISOTROPY=1;var Qe=class e{constructor(t,n,i,r,s,a,o,c,l,f,u,d,h,p,m,x){e.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,i,r,s,a,o,c,l,f,u,d,h,p,m,x)}set(t,n,i,r,s,a,o,c,l,f,u,d,h,p,m,x){let g=this.elements;return g[0]=t,g[4]=n,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=f,g[10]=u,g[14]=d,g[3]=h,g[7]=p,g[11]=m,g[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(t){let n=this.elements,i=t.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(t){let n=this.elements,i=t.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(t){let n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,i){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,n,i){return this.set(t.x,n.x,i.x,0,t.y,n.y,i.y,0,t.z,n.z,i.z,0,0,0,0,1),this}extractRotation(t){let n=this.elements,i=t.elements,r=1/Nr.setFromMatrixColumn(t,0).length(),s=1/Nr.setFromMatrixColumn(t,1).length(),a=1/Nr.setFromMatrixColumn(t,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){let n=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),f=Math.cos(s),u=Math.sin(s);if(t.order==="XYZ"){let d=a*f,h=a*u,p=o*f,m=o*u;n[0]=c*f,n[4]=-c*u,n[8]=l,n[1]=h+p*l,n[5]=d-m*l,n[9]=-o*c,n[2]=m-d*l,n[6]=p+h*l,n[10]=a*c}else if(t.order==="YXZ"){let d=c*f,h=c*u,p=l*f,m=l*u;n[0]=d+m*o,n[4]=p*o-h,n[8]=a*l,n[1]=a*u,n[5]=a*f,n[9]=-o,n[2]=h*o-p,n[6]=m+d*o,n[10]=a*c}else if(t.order==="ZXY"){let d=c*f,h=c*u,p=l*f,m=l*u;n[0]=d-m*o,n[4]=-a*u,n[8]=p+h*o,n[1]=h+p*o,n[5]=a*f,n[9]=m-d*o,n[2]=-a*l,n[6]=o,n[10]=a*c}else if(t.order==="ZYX"){let d=a*f,h=a*u,p=o*f,m=o*u;n[0]=c*f,n[4]=p*l-h,n[8]=d*l+m,n[1]=c*u,n[5]=m*l+d,n[9]=h*l-p,n[2]=-l,n[6]=o*c,n[10]=a*c}else if(t.order==="YZX"){let d=a*c,h=a*l,p=o*c,m=o*l;n[0]=c*f,n[4]=m-d*u,n[8]=p*u+h,n[1]=u,n[5]=a*f,n[9]=-o*f,n[2]=-l*f,n[6]=h*u+p,n[10]=d-m*u}else if(t.order==="XZY"){let d=a*c,h=a*l,p=o*c,m=o*l;n[0]=c*f,n[4]=-u,n[8]=l*f,n[1]=d*u+m,n[5]=a*f,n[9]=h*u-p,n[2]=p*u-h,n[6]=o*f,n[10]=m*u+d}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Y2,t,Z2)}lookAt(t,n,i){let r=this.elements;return ke.subVectors(t,n),ke.lengthSq()===0&&(ke.z=1),ke.normalize(),mi.crossVectors(i,ke),mi.lengthSq()===0&&(Math.abs(i.z)===1?ke.x+=1e-4:ke.z+=1e-4,ke.normalize(),mi.crossVectors(i,ke)),mi.normalize(),Ro.crossVectors(ke,mi),r[0]=mi.x,r[4]=Ro.x,r[8]=ke.x,r[1]=mi.y,r[5]=Ro.y,r[9]=ke.y,r[2]=mi.z,r[6]=Ro.z,r[10]=ke.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){let i=t.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],f=i[1],u=i[5],d=i[9],h=i[13],p=i[2],m=i[6],x=i[10],g=i[14],T=i[3],b=i[7],w=i[11],y=i[15],A=r[0],v=r[4],k=r[8],I=r[12],S=r[1],C=r[5],P=r[9],R=r[13],L=r[2],D=r[6],U=r[10],F=r[14],N=r[3],V=r[7],G=r[11],J=r[15];return s[0]=a*A+o*S+c*L+l*N,s[4]=a*v+o*C+c*D+l*V,s[8]=a*k+o*P+c*U+l*G,s[12]=a*I+o*R+c*F+l*J,s[1]=f*A+u*S+d*L+h*N,s[5]=f*v+u*C+d*D+h*V,s[9]=f*k+u*P+d*U+h*G,s[13]=f*I+u*R+d*F+h*J,s[2]=p*A+m*S+x*L+g*N,s[6]=p*v+m*C+x*D+g*V,s[10]=p*k+m*P+x*U+g*G,s[14]=p*I+m*R+x*F+g*J,s[3]=T*A+b*S+w*L+y*N,s[7]=T*v+b*C+w*D+y*V,s[11]=T*k+b*P+w*U+y*G,s[15]=T*I+b*R+w*F+y*J,this}multiplyScalar(t){let n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){let t=this.elements,n=t[0],i=t[4],r=t[8],s=t[12],a=t[1],o=t[5],c=t[9],l=t[13],f=t[2],u=t[6],d=t[10],h=t[14],p=t[3],m=t[7],x=t[11],g=t[15];return p*(+s*c*u-r*l*u-s*o*d+i*l*d+r*o*h-i*c*h)+m*(+n*c*h-n*l*d+s*a*d-r*a*h+r*l*f-s*c*f)+x*(+n*l*u-n*o*h-s*a*u+i*a*h+s*o*f-i*l*f)+g*(-r*o*f-n*c*u+n*o*d+r*a*u-i*a*d+i*c*f)}transpose(){let t=this.elements,n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=n,r[14]=i),this}invert(){let t=this.elements,n=t[0],i=t[1],r=t[2],s=t[3],a=t[4],o=t[5],c=t[6],l=t[7],f=t[8],u=t[9],d=t[10],h=t[11],p=t[12],m=t[13],x=t[14],g=t[15],T=u*x*l-m*d*l+m*c*h-o*x*h-u*c*g+o*d*g,b=p*d*l-f*x*l-p*c*h+a*x*h+f*c*g-a*d*g,w=f*m*l-p*u*l+p*o*h-a*m*h-f*o*g+a*u*g,y=p*u*c-f*m*c-p*o*d+a*m*d+f*o*x-a*u*x,A=n*T+i*b+r*w+s*y;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let v=1/A;return t[0]=T*v,t[1]=(m*d*s-u*x*s-m*r*h+i*x*h+u*r*g-i*d*g)*v,t[2]=(o*x*s-m*c*s+m*r*l-i*x*l-o*r*g+i*c*g)*v,t[3]=(u*c*s-o*d*s-u*r*l+i*d*l+o*r*h-i*c*h)*v,t[4]=b*v,t[5]=(f*x*s-p*d*s+p*r*h-n*x*h-f*r*g+n*d*g)*v,t[6]=(p*c*s-a*x*s-p*r*l+n*x*l+a*r*g-n*c*g)*v,t[7]=(a*d*s-f*c*s+f*r*l-n*d*l-a*r*h+n*c*h)*v,t[8]=w*v,t[9]=(p*u*s-f*m*s-p*i*h+n*m*h+f*i*g-n*u*g)*v,t[10]=(a*m*s-p*o*s+p*i*l-n*m*l-a*i*g+n*o*g)*v,t[11]=(f*o*s-a*u*s-f*i*l+n*u*l+a*i*h-n*o*h)*v,t[12]=y*v,t[13]=(f*m*r-p*u*r+p*i*d-n*m*d-f*i*x+n*u*x)*v,t[14]=(p*o*r-a*m*r-p*i*c+n*m*c+a*i*x-n*o*x)*v,t[15]=(a*u*r-f*o*r+f*i*c-n*u*c-a*i*d+n*o*d)*v,this}scale(t){let n=this.elements,i=t.x,r=t.y,s=t.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(t,n,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(t){let n=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(t){let n=Math.cos(t),i=Math.sin(t);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){let i=Math.cos(n),r=Math.sin(n),s=1-i,a=t.x,o=t.y,c=t.z,l=s*a,f=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,f*o+i,f*c-r*a,0,l*c-r*o,f*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(t,n,i){return this.set(t,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,n,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,n,r,1,0,0,0,0,1),this}compose(t,n,i){let r=this.elements,s=n._x,a=n._y,o=n._z,c=n._w,l=s+s,f=a+a,u=o+o,d=s*l,h=s*f,p=s*u,m=a*f,x=a*u,g=o*u,T=c*l,b=c*f,w=c*u,y=i.x,A=i.y,v=i.z;return r[0]=(1-(m+g))*y,r[1]=(h+w)*y,r[2]=(p-b)*y,r[3]=0,r[4]=(h-w)*A,r[5]=(1-(d+g))*A,r[6]=(x+T)*A,r[7]=0,r[8]=(p+b)*v,r[9]=(x-T)*v,r[10]=(1-(d+m))*v,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,n,i){let r=this.elements,s=Nr.set(r[0],r[1],r[2]).length(),a=Nr.set(r[4],r[5],r[6]).length(),o=Nr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Ke.copy(this);let l=1/s,f=1/a,u=1/o;return Ke.elements[0]*=l,Ke.elements[1]*=l,Ke.elements[2]*=l,Ke.elements[4]*=f,Ke.elements[5]*=f,Ke.elements[6]*=f,Ke.elements[8]*=u,Ke.elements[9]*=u,Ke.elements[10]*=u,n.setFromRotationMatrix(Ke),i.x=s,i.y=a,i.z=o,this}makePerspective(t,n,i,r,s,a,o=Zs,c=!1){let l=this.elements,f=2*s/(n-t),u=2*s/(i-r),d=(n+t)/(n-t),h=(i+r)/(i-r),p,m;if(c)p=s/(a-s),m=a*s/(a-s);else if(o===Zs)p=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===Lf)p=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,n,i,r,s,a,o=Zs,c=!1){let l=this.elements,f=2/(n-t),u=2/(i-r),d=-(n+t)/(n-t),h=-(i+r)/(i-r),p,m;if(c)p=1/(a-s),m=a/(a-s);else if(o===Zs)p=-2/(a-s),m=-(a+s)/(a-s);else if(o===Lf)p=-1/(a-s),m=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=f,l[4]=0,l[8]=0,l[12]=d,l[1]=0,l[5]=u,l[9]=0,l[13]=h,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let n=this.elements,i=t.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(t,n=0){for(let i=0;i<16;i++)this.elements[i]=t[i+n];return this}toArray(t=[],n=0){let i=this.elements;return t[n]=i[0],t[n+1]=i[1],t[n+2]=i[2],t[n+3]=i[3],t[n+4]=i[4],t[n+5]=i[5],t[n+6]=i[6],t[n+7]=i[7],t[n+8]=i[8],t[n+9]=i[9],t[n+10]=i[10],t[n+11]=i[11],t[n+12]=i[12],t[n+13]=i[13],t[n+14]=i[14],t[n+15]=i[15],t}},Nr=new nt,Ke=new Qe,Y2=new nt(0,0,0),Z2=new nt(1,1,1),mi=new nt,Ro=new nt,ke=new nt,Hp=new Qe,Vp=new Xn,Qn=class e{constructor(t=0,n=0,i=0,r=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,i,r=this._order){return this._x=t,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,i=!0){let r=t.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],f=r[9],u=r[2],d=r[6],h=r[10];switch(n){case"XYZ":this._y=Math.asin(vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-vt(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,h),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,s),this._z=0);break;case"ZXY":this._x=Math.asin(vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,h),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-vt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,h),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(vt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-f,l),this._y=Math.atan2(-u,s)):(this._x=0,this._y=Math.atan2(o,h));break;case"XZY":this._z=Math.asin(-vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-f,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,i){return Hp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hp,n,i)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return Vp.setFromEuler(this),this.setFromQuaternion(Vp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Qn.DEFAULT_ORDER="XYZ";var Oo=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},j2=0,Gp=new nt,Or=new Xn,Wn=new Qe,Po=new nt,Qs=new nt,J2=new nt,K2=new Xn,Wp=new nt(1,0,0),qp=new nt(0,1,0),Xp=new nt(0,0,1),Qp={type:"added"},t_={type:"removed"},Br={type:"childadded",child:null},bf={type:"childremoved",child:null},Vr=class e extends Js{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j2++}),this.uuid=Xf(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new nt,n=new Qn,i=new Xn,r=new nt(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Qe},normalMatrix:{value:new ct}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Oo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Or.setFromAxisAngle(t,n),this.quaternion.multiply(Or),this}rotateOnWorldAxis(t,n){return Or.setFromAxisAngle(t,n),this.quaternion.premultiply(Or),this}rotateX(t){return this.rotateOnAxis(Wp,t)}rotateY(t){return this.rotateOnAxis(qp,t)}rotateZ(t){return this.rotateOnAxis(Xp,t)}translateOnAxis(t,n){return Gp.copy(t).applyQuaternion(this.quaternion),this.position.add(Gp.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(Wp,t)}translateY(t){return this.translateOnAxis(qp,t)}translateZ(t){return this.translateOnAxis(Xp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(t,n,i){t.isVector3?Po.copy(t):Po.set(t,n,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Qs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Qs,Po,this.up):Wn.lookAt(Po,Qs,this.up),this.quaternion.setFromRotationMatrix(Wn),r&&(Wn.extractRotation(r.matrixWorld),Or.setFromRotationMatrix(Wn),this.quaternion.premultiply(Or.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Qp),Br.child=t,this.dispatchEvent(Br),Br.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(t_),bf.child=t,this.dispatchEvent(bf),bf.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Wn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Wn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Qp),Br.child=t,this.dispatchEvent(Br),Br.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(t,n);if(a!==void 0)return a}}getObjectsByProperty(t,n,i=[]){this[t]===n&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,n,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,t,J2),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qs,K2,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(t)}traverseAncestors(t){let n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(t)}updateWorldMatrix(t,n){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let n=t===void 0||typeof t=="string",i={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,f=c.length;l<f;l++){let u=c[l];s(t.shapes,u)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(t.materials,this.material[c]));r.material=o}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];r.animations.push(s(t.animations,c))}}if(n){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),f=a(t.images),u=a(t.shapes),d=a(t.skeletons),h=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),f.length>0&&(i.images=f),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),h.length>0&&(i.animations=h),p.length>0&&(i.nodes=p)}return i.object=r,i;function a(o){let c=[];for(let l in o){let f=o[l];delete f.metadata,c.push(f)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}};Vr.DEFAULT_UP=new nt(0,1,0);Vr.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vr.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},gi={h:0,s:0,l:0},ko={h:0,s:0,l:0};function Mf(e,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?e+(t-e)*6*n:n<1/2?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Vt=class{constructor(t,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,i)}set(t,n,i){if(n===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,n,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,We.colorSpaceToWorking(this,n),this}setRGB(t,n,i,r=We.workingColorSpace){return this.r=t,this.g=n,this.b=i,We.colorSpaceToWorking(this,r),this}setHSL(t,n,i,r=We.workingColorSpace){if(t=W2(t,1),n=vt(n,0,1),i=vt(i,0,1),n===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Mf(a,s,t+1/3),this.g=Mf(a,s,t),this.b=Mf(a,s,t-1/3)}return We.colorSpaceToWorking(this,r),this}setStyle(t,n=qe){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,n);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=qe){let i=Kp[t.toLowerCase()];return i!==void 0?this.setHex(i,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=qn(t.r),this.g=qn(t.g),this.b=qn(t.b),this}copyLinearToSRGB(t){return this.r=zr(t.r),this.g=zr(t.g),this.b=zr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return We.workingToColorSpace(ae.copy(this),t),Math.round(vt(ae.r*255,0,255))*65536+Math.round(vt(ae.g*255,0,255))*256+Math.round(vt(ae.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=We.workingColorSpace){We.workingToColorSpace(ae.copy(this),n);let i=ae.r,r=ae.g,s=ae.b,a=Math.max(i,r,s),o=Math.min(i,r,s),c,l,f=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=f<=.5?u/(a+o):u/(2-a-o),a){case i:c=(r-s)/u+(r<s?6:0);break;case r:c=(s-i)/u+2;break;case s:c=(i-r)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=f,t}getRGB(t,n=We.workingColorSpace){return We.workingToColorSpace(ae.copy(this),n),t.r=ae.r,t.g=ae.g,t.b=ae.b,t}getStyle(t=qe){We.workingToColorSpace(ae.copy(this),t);let n=ae.r,i=ae.g,r=ae.b;return t!==qe?`color(${t} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,n,i){return this.getHSL(gi),this.setHSL(gi.h+t,gi.s+n,gi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,i){return this.r=t.r+(n.r-t.r)*i,this.g=t.g+(n.g-t.g)*i,this.b=t.b+(n.b-t.b)*i,this}lerpHSL(t,n){this.getHSL(gi),t.getHSL(ko);let i=gf(gi.h,ko.h,n),r=gf(gi.s,ko.s,n),s=gf(gi.l,ko.l,n);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let n=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ae=new Vt;Vt.NAMES=Kp;function tm(e){let t={};for(let n in e){t[n]={};for(let i in e[n]){let r=e[n][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][i]=null):t[n][i]=r.clone():Array.isArray(r)?t[n][i]=r.slice():t[n][i]=r}}return t}function me(e){let t={};for(let n=0;n<e.length;n++){let i=tm(e[n]);for(let r in i)t[r]=i[r]}return t}var Bo=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,n){let i=this.getUtoTmapping(t);return this.getPoint(i,n)}getPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPoint(i/t));return n}getSpacedPoints(t=5){let n=[];for(let i=0;i<=t;i++)n.push(this.getPointAt(i/t));return n}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let n=[],i,r=this.getPoint(0),s=0;n.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),s+=i.distanceTo(r),n.push(s),r=i;return this.cacheArcLengths=n,n}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,n=null){let i=this.getLengths(),r=0,s=i.length,a;n?a=n:a=t*i[s-1];let o=0,c=s-1,l;for(;o<=c;)if(r=Math.floor(o+(c-o)/2),l=i[r]-a,l<0)o=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,i[r]===a)return r/(s-1);let f=i[r],d=i[r+1]-f,h=(a-f)/d;return(r+h)/(s-1)}getTangent(t,n){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let a=this.getPoint(r),o=this.getPoint(s),c=n||(a.isVector2?new Xe:new nt);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,n){let i=this.getUtoTmapping(t);return this.getTangent(i,n)}computeFrenetFrames(t,n=!1){let i=new nt,r=[],s=[],a=[],o=new nt,c=new Qe;for(let h=0;h<=t;h++){let p=h/t;r[h]=this.getTangentAt(p,new nt)}s[0]=new nt,a[0]=new nt;let l=Number.MAX_VALUE,f=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);f<=l&&(l=f,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(r[0],i).normalize(),s[0].crossVectors(r[0],o),a[0].crossVectors(r[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),a[h]=a[h-1].clone(),o.crossVectors(r[h-1],r[h]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(vt(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(c.makeRotationAxis(o,p))}a[h].crossVectors(r[h],s[h])}if(n===!0){let h=Math.acos(vt(s[0].dot(s[t]),-1,1));h/=t,r[0].dot(o.crossVectors(s[0],s[t]))>0&&(h=-h);for(let p=1;p<=t;p++)s[p].applyMatrix4(c.makeRotationAxis(r[p],h*p)),a[p].crossVectors(r[p],s[p])}return{tangents:r,normals:s,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}};function Qf(){let e=0,t=0,n=0,i=0;function r(s,a,o,c){e=s,t=o,n=-3*s+3*a-2*o-c,i=2*s-2*a+o+c}return{initCatmullRom:function(s,a,o,c,l){r(a,o,l*(o-s),l*(c-a))},initNonuniformCatmullRom:function(s,a,o,c,l,f,u){let d=(a-s)/l-(o-s)/(l+f)+(o-a)/f,h=(o-a)/f-(c-a)/(f+u)+(c-o)/u;d*=f,h*=f,r(a,o,d,h)},calc:function(s){let a=s*s,o=a*s;return e+t*s+n*a+i*o}}}var Io=new nt,wf=new Qf,Sf=new Qf,Af=new Qf,Ks=class extends Bo{constructor(t=[],n=!1,i="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=n,this.curveType=i,this.tension=r}getPoint(t,n=new nt){let i=n,r=this.points,s=r.length,a=(s-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/s)+1)*s:c===0&&o===s-1&&(o=s-2,c=1);let l,f;this.closed||o>0?l=r[(o-1)%s]:(Io.subVectors(r[0],r[1]).add(r[0]),l=Io);let u=r[o%s],d=r[(o+1)%s];if(this.closed||o+2<s?f=r[(o+2)%s]:(Io.subVectors(r[s-1],r[s-2]).add(r[s-1]),f=Io),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,p=Math.pow(l.distanceToSquared(u),h),m=Math.pow(u.distanceToSquared(d),h),x=Math.pow(d.distanceToSquared(f),h);m<1e-4&&(m=1),p<1e-4&&(p=m),x<1e-4&&(x=m),wf.initNonuniformCatmullRom(l.x,u.x,d.x,f.x,p,m,x),Sf.initNonuniformCatmullRom(l.y,u.y,d.y,f.y,p,m,x),Af.initNonuniformCatmullRom(l.z,u.z,d.z,f.z,p,m,x)}else this.curveType==="catmullrom"&&(wf.initCatmullRom(l.x,u.x,d.x,f.x,this.tension),Sf.initCatmullRom(l.y,u.y,d.y,f.y,this.tension),Af.initCatmullRom(l.z,u.z,d.z,f.z,this.tension));return i.set(wf.calc(c),Sf.calc(c),Af.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let r=t.points[n];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let n=0,i=this.points.length;n<i;n++){let r=this.points[n];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let n=0,i=t.points.length;n<i;n++){let r=t.points[n];this.points.push(new nt().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Lo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT=="number"?new t(e):Array.prototype.slice.call(e)}function e_(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}var Xi=class{constructor(t,n,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new n.constructor(i),this.sampleValues=n,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let n=this.parameterPositions,i=this._cachedIndex,r=n[i],s=n[i-1];t:{e:{let a;n:{i:if(!(t<r)){for(let o=i+2;;){if(r===void 0){if(t<s)break i;return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(s=r,r=n[++i],t<r)break e}a=n.length;break n}if(!(t>=s)){let o=n[1];t<o&&(i=2,s=o);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=n[--i-1],t>=s)break e}a=i,i=0;break n}break t}for(;i<a;){let o=i+a>>>1;t<n[o]?a=o:i=o+1}if(r=n[i],s=n[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=n.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let n=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)n[a]=i[s+a];return n}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zo=class extends Xi{constructor(t,n,i,r){super(t,n,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cf,endingEnd:Cf}}intervalChanged_(t,n,i){let r=this.parameterPositions,s=t-2,a=t+1,o=r[s],c=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rf:s=t,o=2*n-i;break;case Pf:s=r.length-2,o=n+r[s]-r[s+1];break;default:s=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Rf:a=t,c=2*i-n;break;case Pf:a=1,c=i+r[1]-r[0];break;default:a=t-1,c=n}let l=(i-n)*.5,f=this.valueSize;this._weightPrev=l/(n-o),this._weightNext=l/(c-i),this._offsetPrev=s*f,this._offsetNext=a*f}interpolate_(t,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,h=this._weightNext,p=(i-n)/(r-n),m=p*p,x=m*p,g=-d*x+2*d*m-d*p,T=(1+d)*x+(-1.5-2*d)*m+(-.5+d)*p+1,b=(-1-h)*x+(1.5+h)*m+.5*p,w=h*x-h*m;for(let y=0;y!==o;++y)s[y]=g*a[f+y]+T*a[l+y]+b*a[c+y]+w*a[u+y];return s}},Ho=class extends Xi{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,f=(i-n)/(r-n),u=1-f;for(let d=0;d!==o;++d)s[d]=a[l+d]*u+a[c+d]*f;return s}},Vo=class extends Xi{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Ie=class{constructor(t,n,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(n===void 0||n.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lo(n,this.TimeBufferType),this.values=Lo(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let n=t.constructor,i;if(n.toJSON!==this.toJSON)i=n.toJSON(t);else{i={name:t.name,times:Lo(t.times,Array),values:Lo(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Ho(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let n;switch(t){case js:n=this.InterpolantFactoryMethodDiscrete;break;case Uo:n=this.InterpolantFactoryMethodLinear;break;case Do:n=this.InterpolantFactoryMethodSmooth;break}if(n===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=n,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return Uo;case this.InterpolantFactoryMethodSmooth:return Do}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]+=t}return this}scale(t){if(t!==1){let n=this.times;for(let i=0,r=n.length;i!==r;++i)n[i]*=t}return this}trim(t,n){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<t;)++s;for(;a!==-1&&i[a]>n;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let o=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*o,a*o)}return this}validate(){let t=!0,n=this.getValueSize();n-Math.floor(n)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==s;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(r!==void 0&&e_(r))for(let o=0,c=r.length;o!==c;++o){let l=r[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),n=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Do,s=t.length-1,a=1;for(let o=1;o<s;++o){let c=!1,l=t[o],f=t[o+1];if(l!==f&&(o!==1||l!==t[0]))if(r)c=!0;else{let u=o*i,d=u-i,h=u+i;for(let p=0;p!==i;++p){let m=n[u+p];if(m!==n[d+p]||m!==n[h+p]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let h=0;h!==i;++h)n[d+h]=n[u+h]}++a}}if(s>0){t[a]=t[s];for(let o=s*i,c=a*i,l=0;l!==i;++l)n[c+l]=n[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=n.slice(0,a*i)):(this.times=t,this.values=n),this}clone(){let t=this.times.slice(),n=this.values.slice(),i=this.constructor,r=new i(this.name,t,n);return r.createInterpolant=this.createInterpolant,r}};Ie.prototype.ValueTypeName="";Ie.prototype.TimeBufferType=Float32Array;Ie.prototype.ValueBufferType=Float32Array;Ie.prototype.DefaultInterpolation=Uo;var xi=class extends Ie{constructor(t,n,i){super(t,n,i)}};xi.prototype.ValueTypeName="bool";xi.prototype.ValueBufferType=Array;xi.prototype.DefaultInterpolation=js;xi.prototype.InterpolantFactoryMethodLinear=void 0;xi.prototype.InterpolantFactoryMethodSmooth=void 0;var Go=class extends Ie{constructor(t,n,i,r){super(t,n,i,r)}};Go.prototype.ValueTypeName="color";var Wo=class extends Ie{constructor(t,n,i,r){super(t,n,i,r)}};Wo.prototype.ValueTypeName="number";var qo=class extends Xi{constructor(t,n,i,r){super(t,n,i,r)}interpolate_(t,n,i,r){let s=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-n)/(r-n),l=t*o;for(let f=l+o;l!==f;l+=4)Xn.slerpFlat(s,0,a,l-o,a,l,c);return s}},ta=class extends Ie{constructor(t,n,i,r){super(t,n,i,r)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}};ta.prototype.ValueTypeName="quaternion";ta.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends Ie{constructor(t,n,i){super(t,n,i)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=js;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends Ie{constructor(t,n,i,r){super(t,n,i,r)}};Xo.prototype.ValueTypeName="vector";var Qo=class{constructor(t,n,i){let r=this,s=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=n,this.onError=i,this.abortController=new AbortController,this.itemStart=function(f){o++,s===!1&&r.onStart!==void 0&&r.onStart(f,a,o),s=!0},this.itemEnd=function(f){a++,r.onProgress!==void 0&&r.onProgress(f,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(f){r.onError!==void 0&&r.onError(f)},this.resolveURL=function(f){return c?c(f):f},this.setURLModifier=function(f){return c=f,this},this.addHandler=function(f,u){return l.push(f,u),this},this.removeHandler=function(f){let u=l.indexOf(f);return u!==-1&&l.splice(u,2),this},this.getHandler=function(f){for(let u=0,d=l.length;u<d;u+=2){let h=l[u],p=l[u+1];if(h.global&&(h.lastIndex=0),h.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},em=new Qo,Yo=class{constructor(t){this.manager=t!==void 0?t:em,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,n){let i=this;return new Promise(function(r,s){i.load(t,r,n,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};Yo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yf="\\[\\]\\.:\\/",n_=new RegExp("["+Yf+"]","g"),Zf="[^"+Yf+"]",i_="[^"+Yf.replace("\\.","")+"]",r_=/((?:WC+[\/:])*)/.source.replace("WC",Zf),s_=/(WCOD+)?/.source.replace("WCOD",i_),a_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Zf),o_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Zf),l_=new RegExp("^"+r_+s_+a_+o_+"$"),c_=["material","materials","bones","map"],Uf=class{constructor(t,n,i){let r=i||At.parseTrackName(n);this._targetGroup=t,this._bindings=t.subscribe_(n,r)}getValue(t,n){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,n)}setValue(t,n){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,n)}bind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].bind()}unbind(){let t=this._bindings;for(let n=this._targetGroup.nCachedObjects_,i=t.length;n!==i;++n)t[n].unbind()}},At=class e{constructor(t,n,i){this.path=n,this.parsedPath=i||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,i){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,i):new e(t,n,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(n_,"")}static parseTrackName(t){let n=l_.exec(t);if(n===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:n[2],objectName:n[3],objectIndex:n[4],propertyName:n[5],propertyIndex:n[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);c_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,n){if(n===void 0||n===""||n==="."||n===-1||n===t.name||n===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(n);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let o=s[a];if(o.name===n||o.uuid===n)return o;let c=i(o.children);if(c)return c}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,n){t[n]=this.targetObject[this.propertyName]}_getValue_array(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[n++]=i[r]}_getValue_arrayElement(t,n){t[n]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,n){this.resolvedProperty.toArray(t,n)}_setValue_direct(t,n){this.targetObject[this.propertyName]=t[n]}_setValue_direct_setNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,n){this.targetObject[this.propertyName]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++]}_setValue_array_setNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,n){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[n++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,n){this.resolvedProperty[this.propertyIndex]=t[n]}_setValue_arrayElement_setNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty[this.propertyIndex]=t[n],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,n){this.resolvedProperty.fromArray(t,n)}_setValue_fromArray_setNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,n){this.resolvedProperty.fromArray(t,n),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,n){this.bind(),this.getValue(t,n)}_setValue_unbound(t,n){this.bind(),this.setValue(t,n)}bind(){let t=this.node,n=this.parsedPath,i=n.objectName,r=n.propertyName,s=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=n.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===l){l=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[r];if(a===void 0){let l=n.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};At.Composite=Uf;At.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};At.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};At.prototype.GetterByBindingType=[At.prototype._getValue_direct,At.prototype._getValue_array,At.prototype._getValue_arrayElement,At.prototype._getValue_toArray];At.prototype.SetterByBindingTypeAndVersioning=[[At.prototype._setValue_direct,At.prototype._setValue_direct_setNeedsUpdate,At.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[At.prototype._setValue_array,At.prototype._setValue_array_setNeedsUpdate,At.prototype._setValue_array_setMatrixWorldNeedsUpdate],[At.prototype._setValue_arrayElement,At.prototype._setValue_arrayElement_setNeedsUpdate,At.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[At.prototype._setValue_fromArray,At.prototype._setValue_fromArray_setNeedsUpdate,At.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var dC=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");var f_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,u_=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,d_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,h_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,p_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,m_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,g_=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,x_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,v_=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,__=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,y_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,b_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,M_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,w_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,S_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,A_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,T_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,E_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,R_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,P_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,k_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,I_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,L_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,D_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,$_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,U_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,F_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,N_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,O_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,B_="gl_FragColor = linearToOutputTexel( gl_FragColor );",z_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,H_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,V_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,G_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,W_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,q_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,X_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Q_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Y_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Z_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,j_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,J_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,K_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ty=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ey=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,ny=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,iy=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ry=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ay=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,oy=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ly=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,cy=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,fy=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,uy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hy=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,py=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,my=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gy=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,xy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,vy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_y=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,yy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,by=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,My=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wy=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sy=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ay=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Ty=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ey=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Cy=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ry=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Py=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ky=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Iy=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Ly=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,$y=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Uy=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ny=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Oy=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,By=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zy=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Hy=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vy=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Gy=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wy=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,qy=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Xy=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Qy=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Yy=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zy=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,jy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Jy=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Ky=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,eb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,ib=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,rb=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,sb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ab=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ob=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,lb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,fb=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ub=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,db=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,xb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,vb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_b=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,yb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Mb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,wb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Sb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ab=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Tb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Eb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Cb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Pb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,kb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ib=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Db=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$b=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ub=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Nb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Ob=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Bb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,zb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pt={alphahash_fragment:f_,alphahash_pars_fragment:u_,alphamap_fragment:d_,alphamap_pars_fragment:h_,alphatest_fragment:p_,alphatest_pars_fragment:m_,aomap_fragment:g_,aomap_pars_fragment:x_,batching_pars_vertex:v_,batching_vertex:__,begin_vertex:y_,beginnormal_vertex:b_,bsdfs:M_,iridescence_fragment:w_,bumpmap_pars_fragment:S_,clipping_planes_fragment:A_,clipping_planes_pars_fragment:T_,clipping_planes_pars_vertex:E_,clipping_planes_vertex:C_,color_fragment:R_,color_pars_fragment:P_,color_pars_vertex:k_,color_vertex:I_,common:L_,cube_uv_reflection_fragment:D_,defaultnormal_vertex:$_,displacementmap_pars_vertex:U_,displacementmap_vertex:F_,emissivemap_fragment:N_,emissivemap_pars_fragment:O_,colorspace_fragment:B_,colorspace_pars_fragment:z_,envmap_fragment:H_,envmap_common_pars_fragment:V_,envmap_pars_fragment:G_,envmap_pars_vertex:W_,envmap_physical_pars_fragment:ny,envmap_vertex:q_,fog_vertex:X_,fog_pars_vertex:Q_,fog_fragment:Y_,fog_pars_fragment:Z_,gradientmap_pars_fragment:j_,lightmap_pars_fragment:J_,lights_lambert_fragment:K_,lights_lambert_pars_fragment:ty,lights_pars_begin:ey,lights_toon_fragment:iy,lights_toon_pars_fragment:ry,lights_phong_fragment:sy,lights_phong_pars_fragment:ay,lights_physical_fragment:oy,lights_physical_pars_fragment:ly,lights_fragment_begin:cy,lights_fragment_maps:fy,lights_fragment_end:uy,logdepthbuf_fragment:dy,logdepthbuf_pars_fragment:hy,logdepthbuf_pars_vertex:py,logdepthbuf_vertex:my,map_fragment:gy,map_pars_fragment:xy,map_particle_fragment:vy,map_particle_pars_fragment:_y,metalnessmap_fragment:yy,metalnessmap_pars_fragment:by,morphinstance_vertex:My,morphcolor_vertex:wy,morphnormal_vertex:Sy,morphtarget_pars_vertex:Ay,morphtarget_vertex:Ty,normal_fragment_begin:Ey,normal_fragment_maps:Cy,normal_pars_fragment:Ry,normal_pars_vertex:Py,normal_vertex:ky,normalmap_pars_fragment:Iy,clearcoat_normal_fragment_begin:Ly,clearcoat_normal_fragment_maps:Dy,clearcoat_pars_fragment:$y,iridescence_pars_fragment:Uy,opaque_fragment:Fy,packing:Ny,premultiplied_alpha_fragment:Oy,project_vertex:By,dithering_fragment:zy,dithering_pars_fragment:Hy,roughnessmap_fragment:Vy,roughnessmap_pars_fragment:Gy,shadowmap_pars_fragment:Wy,shadowmap_pars_vertex:qy,shadowmap_vertex:Xy,shadowmask_pars_fragment:Qy,skinbase_vertex:Yy,skinning_pars_vertex:Zy,skinning_vertex:jy,skinnormal_vertex:Jy,specularmap_fragment:Ky,specularmap_pars_fragment:tb,tonemapping_fragment:eb,tonemapping_pars_fragment:nb,transmission_fragment:ib,transmission_pars_fragment:rb,uv_pars_fragment:sb,uv_pars_vertex:ab,uv_vertex:ob,worldpos_vertex:lb,background_vert:cb,background_frag:fb,backgroundCube_vert:ub,backgroundCube_frag:db,cube_vert:hb,cube_frag:pb,depth_vert:mb,depth_frag:gb,distanceRGBA_vert:xb,distanceRGBA_frag:vb,equirect_vert:_b,equirect_frag:yb,linedashed_vert:bb,linedashed_frag:Mb,meshbasic_vert:wb,meshbasic_frag:Sb,meshlambert_vert:Ab,meshlambert_frag:Tb,meshmatcap_vert:Eb,meshmatcap_frag:Cb,meshnormal_vert:Rb,meshnormal_frag:Pb,meshphong_vert:kb,meshphong_frag:Ib,meshphysical_vert:Lb,meshphysical_frag:Db,meshtoon_vert:$b,meshtoon_frag:Ub,points_vert:Fb,points_frag:Nb,shadow_vert:Ob,shadow_frag:Bb,sprite_vert:zb,sprite_frag:Hb},X={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ct}},envmap:{envMap:{value:null},envMapRotation:{value:new ct},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ct}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ct}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ct},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ct},normalScale:{value:new Xe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ct},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ct}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ct}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ct}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0},uvTransform:{value:new ct}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new Xe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ct},alphaMap:{value:null},alphaMapTransform:{value:new ct},alphaTest:{value:0}}},nm={basic:{uniforms:me([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:pt.meshbasic_vert,fragmentShader:pt.meshbasic_frag},lambert:{uniforms:me([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new Vt(0)}}]),vertexShader:pt.meshlambert_vert,fragmentShader:pt.meshlambert_frag},phong:{uniforms:me([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:pt.meshphong_vert,fragmentShader:pt.meshphong_frag},standard:{uniforms:me([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag},toon:{uniforms:me([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new Vt(0)}}]),vertexShader:pt.meshtoon_vert,fragmentShader:pt.meshtoon_frag},matcap:{uniforms:me([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:pt.meshmatcap_vert,fragmentShader:pt.meshmatcap_frag},points:{uniforms:me([X.points,X.fog]),vertexShader:pt.points_vert,fragmentShader:pt.points_frag},dashed:{uniforms:me([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pt.linedashed_vert,fragmentShader:pt.linedashed_frag},depth:{uniforms:me([X.common,X.displacementmap]),vertexShader:pt.depth_vert,fragmentShader:pt.depth_frag},normal:{uniforms:me([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:pt.meshnormal_vert,fragmentShader:pt.meshnormal_frag},sprite:{uniforms:me([X.sprite,X.fog]),vertexShader:pt.sprite_vert,fragmentShader:pt.sprite_frag},background:{uniforms:{uvTransform:{value:new ct},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pt.background_vert,fragmentShader:pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ct}},vertexShader:pt.backgroundCube_vert,fragmentShader:pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pt.cube_vert,fragmentShader:pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pt.equirect_vert,fragmentShader:pt.equirect_frag},distanceRGBA:{uniforms:me([X.common,X.displacementmap,{referencePosition:{value:new nt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pt.distanceRGBA_vert,fragmentShader:pt.distanceRGBA_frag},shadow:{uniforms:me([X.lights,X.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:pt.shadow_vert,fragmentShader:pt.shadow_frag}};nm.physical={uniforms:me([nm.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ct},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ct},clearcoatNormalScale:{value:new Xe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ct},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ct},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ct},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ct},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ct},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ct},transmissionSamplerSize:{value:new Xe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ct},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ct},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ct},anisotropyVector:{value:new Xe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ct}}]),vertexShader:pt.meshphysical_vert,fragmentShader:pt.meshphysical_frag};var Qi=(1+Math.sqrt(5))/2,Gr=1/Qi,ZI=[new nt(-Qi,Gr,0),new nt(Qi,Gr,0),new nt(-Gr,0,Qi),new nt(Gr,0,Qi),new nt(0,Qi,-Gr),new nt(0,Qi,Gr),new nt(-1,1,-1),new nt(1,1,-1),new nt(-1,1,1),new nt(1,1,1)];var jI=new Float32Array(16),JI=new Float32Array(9),KI=new Float32Array(4);var tL={[Ff]:Nf,[Of]:Vf,[zf]:Gf,[Bf]:Hf,[Nf]:Ff,[Vf]:Of,[Gf]:zf,[Hf]:Bf};var{PI:Vb,sin:Ye,cos:_i}=Math,im=2*Vb,Gb={shape:0,w:1.02,h:.65,a:0,b:.22,c:.22,twist:1,bend:.46,phase:0,split:0};function rm(e={}){let{shape:t,w:n,h:i,a:r,b:s,c:a,twist:o,bend:c,phase:l,split:f}={...Gb,...e},u=new Qn(r,s,a,"ZYX"),d=(y,A,v)=>new nt(y,A,v);function h(y){let A=_i(y),v=Ye(y);return t===1?d(2.62*A,1.45*v,1.18*Ye(2*y)):t===2?d(2.58*A+.57*Ye(2*y),1.42*v+.75*_i(2*y),1.45*Ye(2*y)):t===3?d(2.36*A+.62*_i(2*y),1.98*v-.78*Ye(2*y),1.05*Ye(3*y)):t===4?d(2.83*A,1.58*v-.72*_i(2*y),1.6*Ye(2*y)):d(2.99*A,1.12*Ye(2*y),1.65*v)}let p=[0],m=0,x=h(0),g=2450;for(let y=1;y<=g;y++){let A=h(im*y/g);m+=A.distanceTo(x),p.push(m),x=A}let T=y=>{let A=(y+2)%1*m,v=0,k=g;for(;k-v>1;){let I=v+k>>1;p[I]>A?k=I:v=I}return im*(v+(A-p[v])/(p[k]-p[v]))/g};function b(y){let A=T(y),v=h(A),k=h(A+2e-4).sub(h(A-2e-4)).normalize(),I=k.clone().cross(d(0,0,1)).normalize(),S=I.clone().cross(k),C=o*A+c*Ye(2*A)+l,P=I.clone().multiplyScalar(_i(C)).addScaledVector(S,Ye(C)).applyEuler(u),R=S.clone().multiplyScalar(_i(C)).addScaledVector(I,-Ye(C)).applyEuler(u);return{pos:v.applyEuler(u),tan:k.applyEuler(u),right:P,up:R,t:A,w:n*(1+.047*_i(2*A)),h:i,z:0}}function w(y,A=123){let v=b((y+f)/A),{pos:k,right:I,up:S,tan:C,t:P}=v;function R(L,D,U=0){let F=L*v.w,N=D*v.h;return k.clone().addScaledVector(I,F).addScaledVector(S,N).addScaledVector(C,U+(.06*Ye(P*3+.5)+.018)*L*D+.058*_i(P*2-.8)*L*L)}return{...v,at:R}}return{section:b,leaf:w,len:m}}var Wb={col:12,row:21,gap:4,width:144,height:81},qb={w:.774,h:.436,b:-.082,c:.453,a:.142,twist:1,phase:.48,bend:.721,split:30.4},Xb=rm(qb),Yi=124,wn=e=>Xb.leaf(e,Yi),jf=[1,3,18,31,47,59,89,109,121,124],{sin:ea,cos:am,PI:Jf}=Math,Mn=(e,t,n)=>new nt(e,t,n),Qb=[[-1.011,-.61,.0126,4],[-1.028,-.54,.0051,3]];function Yb(e,t=10,n=6){let{col:i,row:r,gap:s,width:a,height:o}=Wb;for(let c=0;c<Yi;c++){let{at:l}=wn(c),f=c===123?2:c<58?1:0,u=c===123?.023:jf.includes(c+1)?.017:.0116,d=c===123||c<58||jf.includes(c+1)?3:5;for(let h=0;h<2;h++){let p=c*2+h,m=p%i,x=Math.floor(p/i),g=e.length();for(let T=0;T<=n;T++)for(let b=0;b<=t;b++){let w=b/t,y=T/n,A=w*2-1,v=y*2-1,k=(h-.5)*u,I=l(A,v,k),S=l(A+.002,v).sub(l(A-.002,v)).cross(l(A,v+.002).sub(l(A,v-.002))).normalize().multiplyScalar(h?-1:1);if(e.vertex(I,S,w,y,(m+(s+w*(a-2*s))/a)/i,1-(x+(s+y*(o-2*s))/o)/r,f,c),b&&T){let C=g+T*(t+1)+b;e.quad(C-t-2,C-t-1,C,C-1,f,h)}}}for(let h=0;h<4;h++){let p=h%2?n:t;for(let m=0;m<=p;m++){let x=2*m/p-1,g=(w,y)=>h===0?l(w,-1,y):h===1?l(1,w,y):h===2?l(-w,1,y):l(-1,-w,y),T=g(x+.001,0).sub(g(x-.001,0)).cross(g(x,-.1).sub(g(x,.1))).normalize(),b=e.length();for(let w=0;w<2;w++)e.vertex(g(x,(w-.5)*u),T,(x+1)/2,w,.5,.5,d,c);m&&e.quad(b-2,b-1,b+1,b,d)}}}}function sm(e,t,n,i=3,r=400,s=8,a=!1){let o=2*Jf,c=e.length(),l,f;for(let u=0;u<=r;u++){let d=u/r,h=t(d),p=t(a?d+1e-5:Math.min(d+1e-4,1)).sub(t(a?d-1e-5:Math.max(d-1e-4,0))).normalize();l||(f=p.clone().cross(Math.abs(p.z)>.95?Mn(0,1,0):Mn(0,0,1)).normalize());let m=p.clone().cross(f).normalize();f=m.clone().cross(p).normalize(),l=p;for(let x=0;x<s;x++){let g=f.clone().multiplyScalar(am(x*o/s)).addScaledVector(m,ea(x*o/s));if(e.vertex(h.clone().addScaledVector(g,n),g,d,x/s,.5,.5,i,124),u){let T=c+u*s+x,b=c+u*s+(x+1)%s;e.quad(T-s,b-s,b,T,i)}}}}function Zb(e){for(let[t,n,i,r]of Qb)sm(e,s=>wn(s*Yi).at(t,n),i,r,Yi*4,7,!0);for(let t of jf){let{at:n,right:i,up:r}=wn(t-1),s=n(-1.017,-.61);sm(e,a=>s.clone().addScaledVector(i,am(a*Jf*2)*.038).addScaledVector(r,ea(a*Jf*2)*.038),.009,7,18,6,!0)}}var Zo=wn(123),jb=[Zo.at(.3,0),Zo.at(.82,0),Zo.at(1.1,0),Mn(.705,-.66,2.73),Mn(1.02,-1.02,2.9),Mn(1.52,-1.2,2.55),Mn(2,-1.13,2.38),Mn(2.46,-1.17,2.12),Mn(2.78,-1.47,2.2),Mn(2.89,-2.08,2.37)];function Kf(e){let t=new Ks(jb),n=e.length(),i=128,r=8,s=(a,o)=>{let c=a-(1-Math.abs(o))*.022*Math.pow(a,8),l=t.getPoint(c),f=t.getTangent(c),u=Zo.up.clone().lerp(f.clone().cross(Mn(0,0,1)).normalize().negate(),Math.min(c*3,1)).normalize();return u.applyAxisAngle(f,-.45*ea(c*8)+.39*ea(c*13.4)+.34*ea(c*21.6)),l.addScaledVector(u,o*.105).addScaledVector(f.clone().cross(u),o*o*.005)};for(let a=0;a<=r;a++)for(let o=0;o<=i;o++){let c=o/i,l=2*a/r-1,f=n+a*(i+1)+o,u=s(Math.min(1,c+1e-4),l).sub(s(Math.max(0,c-1e-4),l)).cross(s(c,l+.001).sub(s(c,l-.001))).normalize();e.vertex(s(c,l),u,c,a/r,.5,.5,8,123),o&&a&&e.quad(f-i-2,f-i-1,f,f-1,8)}}function om({needTies:e=!0,rack:t=!0,withSilk:n=!0}={}){let i=[],r=[],s=[],a=[],o=[],c=[],l=[],f=[],u={length:()=>l.length,vertex(d,h,p,m,x,g,T,b){i.push(d.x,d.y,d.z),r.push(h.x,h.y,h.z),s.push(p,m,x,g),c.push(T),l.push(b)},quad(d,h,p,m,x,g=!1){let T=g?[m,p,h,d]:[d,h,p,m];f.push(T),a.push(T[0],T[1],T[2],T[0],T[2],T[3]),o.push(x)}};return t&&Yb(u),e&&Zb(u),n&&Kf(u),{xyz:i,norm:r,tex:s,idx:a,tints:o,mat:c,id:l,faces:f}}var lm="art/8ab2784287cebd2574.webp";var cm="art/9de501eab669fb126f.webp";var um=8.35,dm=6.68,Jb=-.2,Wr=(e,t,n)=>new ct().setFromMatrix4(new Qe().makeRotationFromEuler(new Qn(t,e,n,"YXZ")));function qr(e,t){let n=e.clone().applyMatrix3(t);return[.5+n.x/um,.5-(n.y-Jb)/dm,n.z]}var Kb=`#version 300 es
precision highp float;
layout(location=0) in vec3 point;
layout(location=1) in vec3 normal;
layout(location=2) in vec4 component;
layout(location=3) in float paint;
layout(location=4) in float leaf;
layout(location=5) in vec3 axis; 
layout(location=6) in vec3 gutter;
layout(location=7) in vec3 tangent;
uniform mat3 frame;
uniform vec4 take;
uniform float filing[7];
uniform vec2 fileMode;
uniform vec4 marks;
uniform vec2 move;
out vec3 n;
out vec4 uv;
out vec3 world;
out vec3 flag;
flat out float tint;
flat out float slot;
float bell(float x,float width){return exp(-x*x/width);}
void main(){
 float dist=abs(leaf+1.-take.x);
 float wave=take.z;
 float visible=1.-step(123.5,leaf);
 float chosen=(1.-step(.5,dist))*take.y*visible;
 float hover=(1.-step(.5,abs(leaf+1.-marks.w)))*visible;
 float stitch=max(1.-step(.5,abs(leaf+1.-marks.x)),1.-step(.5,abs(leaf+1.-marks.y)))*visible;
 float lift=chosen+.72*hover;
 vec3 p=point;
 // Edition afterword. A gather unfolds around its own spine. Keep both
 // bookbinding threads, the reader's leaf and its ribbon even in an empty file.
 if(fileMode.x>.5 && leaf<122.5){
   int id=leaf<17.5?0:leaf<36.5?1:leaf<57.5?2:leaf<74.5?3:leaf<90.5?4:leaf<106.5?5:6;
   float a=float(id==0?0:id==1?18:id==2?37:id==3?58:id==4?75:id==5?91:107);
   float w=float(id==0?18:id==1?19:id==2?21:id==3?17:16);
   float local=clamp(filing[id]*1.62-.62*(leaf-a)/(w-1.),0.,1.);
   if(local<.0001){ gl_Position=vec4(3.,3.,3.,1.); return; }
   float f=smoothstep(0.,1.,local);
   // Same position for every duplicated corner, including the foil edges.
   float x=max(0.,dot(p-gutter,axis));
   float theta=1.72*(1.-f)*x;
   float radius=theta<.001?f*x:f*x/theta;
   p+=axis*(radius*sin(theta)-x)+tangent*radius*(1.-cos(theta));
   if (theta<.001) p+=axis*(f*x-radius*sin(theta));
   hover=(1.-step(.5,abs(float(id)-fileMode.y)))*.205;
   lift+=hover;
 }
 float arc = max(0.,min(1.,component.x));
 if(leaf<123.5 && paint!=8.){
  float flutter=bell(leaf-123.*wave,90.)*move.x;
  float raise=(.405*lift+.105*stitch*marks.z+.295*flutter);
  p+=axis*raise*arc*arc;
  p.z+=raise*.33*arc;
 } else if (paint==8.){
  float s=component.x;
  float pulse=(move.x+lift*.58+take.w)*s*s;
  p+=vec3(.082*sin(s*12.+move.y*1.3),.10*cos(s*7.4+move.y*2.),.06*sin(s*5.+move.y*1.6))*pulse;
 }
 vec3 q=frame*p;
 n=frame*normal;uv=component;slot=leaf;tint=paint;world=q;flag=vec3(chosen,hover,stitch*marks.z);
 gl_Position=vec4(q.x/${um/2},(q.y+0.2)/${dm/2},-q.z/8.,1.);
}`,tM=`#version 300 es
precision highp float;
in vec3 n;
in vec3 world;
in vec4 uv;
in vec3 flag;
flat in float tint;
flat in float slot;
uniform sampler2D sky;
uniform sampler2D typecase;
uniform vec2 move;
uniform vec3 glint;
out vec4 color;
float stroke(float d,float thickness) {
 float w=clamp(fwidth(d),.0004,.073);
 return 1.-smoothstep(thickness-w,thickness+w,abs(d));
}
float grain(vec2 p){return fract(52.982*fract(dot(p,vec2(.06711056,.00583715))))-.5;}
void main() {
 vec3 a=normalize(n);
 if (!gl_FrontFacing) a=-a;
 vec3 r=reflect(vec3(0.,0.,-1.),a);
 float glow=pow(max(0.,dot(r,normalize(vec3(-.4,.8,.68)))),9.);
 float lit=clamp(.48+.54*dot(a,normalize(vec3(-.50,.85,.55))),0.,1.);
 float u=uv.x,v=uv.y;
 float shimmer=smoothstep(.2,.87,.5+.5*sin(3.6*world.x+1.3*world.y+3.5*glint.x+5.*a.x-3.*a.y));
 float grainy=grain(gl_FragCoord.xy);
 float plan=flag.x;
 float reading=min(1.,flag.x+.73*flag.y+.84*flag.z);
 vec3 c;
 vec3 vermilion=vec3(.96,.235,.075);
 vec3 foil=mix(vec3(.494,.254,.101),vec3(1.,.924,.635),clamp(lit*.74+shimmer*.52,0.,1.))+glow*.42;
 if(tint<2.5) {
  c=texture(sky,uv.zw).rgb;
  float d=min(min(u,1.-u),min(v,1.-v)*.5625);
  vec2 rect=vec2((mod(slot,12.)+.5+(u-.50)*.96)/12.,1.-(floor(slot/12.)+.5+(.50-v)*.96)/11.);
  float ink=1.-texture(typecase,rect).r;
  float border=stroke(d-.025,.0016)*.48+stroke(d-.04,.0008)*.26;
  float imprint=smoothstep(.035,.065,d)*ink;
  if(tint<.5){
   c=c*vec3(1.006,1.,.987);
   c-=imprint*.245*(.23+.77*c)+border*.16;
   c+=vec3(.038,.026,.014)*glow;
  }else if(tint<1.5){
   c=c*vec3(.91,1.035,1.05)+vec3(.012,.055,.062);
   c+=vec3(.87,.90,.79)*(.072*imprint+.22*border)+vec3(.12,.115,.103)*glow;
  }else{
   c=max(c*vec3(1.12,.8,.62),vec3(.69,.098,.031));
   c+=.33*border*foil;
  }
  c+=.016*grainy;
  c=mix(c,vermilion*(.66+.45*lit)+.07*foil,reading*(.82+.09*plan));
  c+=vec3(.036,.03,.018)*glint.y*(.6+lit);
 }else if(tint==3.||tint==7.){
  c=foil*(.89+.21*max(0.,a.z))+.12*pow(shimmer,6.);
  c=mix(c,vec3(.985,.455,.155),reading*.87);
 }else if(tint==4.) {
  c=vec3(.88,.18,.059)*(.63+.65*lit)+.18*glow;
 }else if(tint==8.) {
  float satin=.5+.5*dot(a,normalize(vec3(-.7,.6,.53)));
  float edge=stroke(min(v,1.-v)-.09,.011);
  float hem=stroke(u-.96,.0008);
  c=mix(vec3(.52,.024,.023),vec3(1.,.30,.10),clamp(satin*.9+.12*shimmer,0.,1.))+.12*glow+.032*grainy;
  c=mix(c,vec3(1.,.70,.31),edge*.54+hem*.39);
  c+=.15*reading;
 }else{
  c=mix(vec3(.67,.61,.5),vec3(1.,.999,.935),.13+.78*lit)+.07*glow+.012*grainy;
  c=mix(c,vermilion*1.08,reading*.96);
 }
 color=vec4(c,1.);
}`,tu,jo;function eM(){if(!tu){let{xyz:e,norm:t,tex:n,idx:i,mat:r,id:s}=om();jo=Array.from({length:124},(f,u)=>wn(u));let a=[],o=[],c=[],l=jo.map(f=>f.at(-1,0));for(let f of s)a.push(...jo[Math.min(f,123)].right.toArray()),o.push(...l[Math.min(f,123)].toArray()),c.push(...jo[Math.min(f,123)].tan.toArray());tu={attrib:[e,t,n,r,s,a,o,c].map(f=>new Float32Array(f)),indices:new Uint16Array(i)}}return tu}var fm=e=>new Promise((t,n)=>{let i=new Image;i.onload=()=>t(i),i.onerror=n,i.src=e});async function Jo(e){let t=e.getContext("webgl2",{alpha:!0,antialias:!0,powerPreference:"low-power",premultipliedAlpha:!0,depth:!0});if(!t)return null;let n=t.createProgram();for(let[b,w]of[[t.VERTEX_SHADER,Kb],[t.FRAGMENT_SHADER,tM]]){let y=t.createShader(b);if(t.shaderSource(y,w),t.compileShader(y),!t.getShaderParameter(y,t.COMPILE_STATUS))throw Error(t.getShaderInfoLog(y));t.attachShader(n,y),t.deleteShader(y)}if(t.linkProgram(n),!t.getProgramParameter(n,t.LINK_STATUS))throw Error(t.getProgramInfoLog(n));let i=await Promise.all([fm(lm),fm(cm)]);if(t.isContextLost())return null;t.useProgram(n);let{attrib:r,indices:s}=eM(),a=[],o=[],c=(b,w)=>{let y=t.createBuffer();t.bindBuffer(b,y),t.bufferData(b,w,t.STATIC_DRAW),a.push(y)};r.forEach((b,w)=>{c(t.ARRAY_BUFFER,b),t.enableVertexAttribArray(w),t.vertexAttribPointer(w,[3,3,4,1,1,3,3,3][w],t.FLOAT,!1,0,0)}),c(t.ELEMENT_ARRAY_BUFFER,s);let l=b=>t.getUniformLocation(n,b);i.forEach((b,w)=>{let y=t.createTexture();o.push(y),t.activeTexture(t.TEXTURE0+w),t.bindTexture(t.TEXTURE_2D,y),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!0),t.texImage2D(t.TEXTURE_2D,0,t.RGBA,t.RGBA,t.UNSIGNED_BYTE,b);for(let A of[t.TEXTURE_WRAP_S,t.TEXTURE_WRAP_T])t.texParameteri(t.TEXTURE_2D,A,t.CLAMP_TO_EDGE);t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MAG_FILTER,t.LINEAR),t.uniform1i(l(w?"typecase":"sky"),w)}),t.clearColor(0,0,0,0),t.enable(t.DEPTH_TEST),t.depthFunc(t.LEQUAL);let[f,u,d,h,p]=["frame","take","marks","move","glint"].map(l),m=l("fileMode"),x=l("filing[0]");function g(b,{selected:w=0,hover:y=0,t:A=0,wave:v=0,open:k=0,from:I=0,to:S=0,touch:C=0,fade:P=1,shine:R=0,bound:L=null,index:D=-1}={}){t.viewport(0,0,e.width,e.height),t.clear(t.COLOR_BUFFER_BIT|t.DEPTH_BUFFER_BIT),t.uniformMatrix3fv(f,!1,b.elements),t.uniform4f(u,w,P,v,C),t.uniform4f(d,I,S,I&&S?1:0,y),t.uniform2f(h,k,A),t.uniform3f(p,R,k,0),t.uniform2f(m,L?1:0,D),L&&t.uniform1fv(x,L),t.drawElements(t.TRIANGLES,s.length,t.UNSIGNED_SHORT,0)}function T(){for(let b of a)t.deleteBuffer(b);for(let b of o)t.deleteTexture(b);t.deleteProgram(n)}return{draw:g,drop:T}}var nM=[0,18,37,58,75,91,107,123],hm=Wr(0,0,0),pm=e=>{let[t,n,i]=qr(e,hm);return[1e3*t,800*n,i]},nu=(e,t=0,n=0)=>pm(wn(e).at(t,n)),iM=e=>nu(e,-1.011,-.61),mm=Array.from({length:124},(e,t)=>{let[n,i,r]=nu(t),s=nM.findIndex(o=>o>t)-1,a=[[-1,-1],[0,-1],[1,-1],[1,0],[1,1],[0,1],[-1,1],[-1,0]].map(([o,c])=>nu(t,o,c));return{i:t,x:n,y:i,z:r,corners:a,group:s}}),rM=mm.slice().sort((e,t)=>e.z-t.z),iu=Array.from({length:497},(e,t)=>iM(t/4)),eu;function sM(e,t,n){let i=e.getContext("2d");if(!i)return;i.clearRect(0,0,e.width,e.height),i.setTransform(e.width/1e3,0,0,e.height/800,0,0);let r=(a,o,c,l="")=>{i.beginPath();for(let[f,u]of a)i.lineTo(f,u);l&&(i.closePath(),i.fillStyle=l,i.fill()),i.strokeStyle=o,i.lineWidth=c,i.stroke()};for(let a of rM){let{i:o,group:c,corners:l,x:f,y:u}=a;if(o!==123&&!t[c])continue;let d=o<58,h=i.createLinearGradient(l[0][0],l[0][1],l[4][0],l[4][1]);h.addColorStop(0,d?"#0d262b":"#999386"),h.addColorStop(.7,d?"#224449":"#e3dfd5"),h.addColorStop(1,d?"#112e31":"#fffef5"),r(l,c===n?"#c14e2e":d?"#c5a170":"#fffcf1",1,o===123?"#de4523":h),r(l.map(([p,m])=>[p*.89+f*.11,m*.89+u*.11]),d?"#c3b69960":"#78673c75",.64)}if(r(iu,"#c44421",2.68),r(iu.map(([a,o])=>[a,o-1.7]),"#f6c87f",1),!eu){let a=[];Kf({length:()=>a.length,vertex:o=>a.push(pm(o)),quad:()=>{}}),eu=[...a.filter((o,c)=>c%9===0),...a.filter((o,c)=>c%9===8).reverse()]}let s=i.createLinearGradient(574,390,875,667);for(let[a,o]of[[0,"#ad2018"],[.22,"#e54721"],[.51,"#b32714"],[.78,"#ff5625"],[1,"#ad2717"]])s.addColorStop(a,o);r(eu,"#ef9a51",1,s)}function gm(e,t){let n=8100,i=-1;for(let r of mm)if(r.i!==123)for(let s of[[r.x,r.y],aM(r.i)]){let a=(e-s[0])**2+(t-s[1])**2;a<n&&(n=a,i=r.group)}return i}var aM=e=>iu[e*4];function xm(e){let t=_(".dates-webgl",e),n=_(".dates-flat",e),i=Array(7).fill(0),r=i.slice(),s=i.slice(),a=-1,o,c=0,l=!1,f=-1,u=!1;function d(b){if(c=0,l||!o)return;f<0&&(f=b);let w=et()?1:Math.min(1,Math.max(0,(b-f)/610));r=i.map((y,A)=>y+(s[A]-y)*(w*w*(3-2*w))),o.draw(hm,{bound:r,index:a}),e.classList.add("thread-lit"),w<1&&r.some((y,A)=>y!==s[A])&&(c=requestAnimationFrame(d))}function h(){e.classList.remove("thread-lit"),sM(n,s,a)}function p(){cancelAnimationFrame(c),o?c=requestAnimationFrame(d):h()}function m(b,w){let y=b.map(Boolean).map(Number);(!u||y.some((A,v)=>A!==s[v]))&&(i=u&&o?r.slice():y.slice(),r=i.slice(),s=y,f=-1),u=!0,a=w,e.setAttribute("data-file",s.join("")),p()}function x(){let b=Math.min(2150,Math.max(620,Math.ceil(e.getBoundingClientRect().width*Math.max(1.75,devicePixelRatio))));for(let w of[t,n])w.width!==b&&(w.width=b,w.height=Math.round(b*.8));p()}function g(){cancelAnimationFrame(c),o=null,l||h()}t.addEventListener("webglcontextlost",g);let T=new ResizeObserver(x);return T.observe(e),x(),Jo(t).then(b=>{if(l){b?.drop();return}b&&(o=b,r=i=s.slice(),p())}).catch(()=>{l||h()}),{place:m,release:()=>{l=!0,cancelAnimationFrame(c),T.disconnect(),t.removeEventListener("webglcontextlost",g),o?.drop(),t.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext()}}}var ru=[[554,707,444,517],[106,733,211,595],[91,208,247,329],[701,605,620,368],[920,463,826,328],[896,63,784,177],[479,71,586,248]],oM=[[393,462],[272,511],[250,266],[600,312],[733,315],[715,121],[510,219]],lM=ru.map(([e,t,n,i],r)=>`<g data-sight="${r}"><path d="M${e} ${t} L${n} ${i}" /><circle cx="${n}" cy="${i}" r="6.4"/></g>`).join(""),cM=e=>`<div class="gathering">
 <div class="dates-model">
 <canvas class="dates-flat" aria-hidden="true"></canvas>
 <canvas class="dates-webgl" aria-hidden="true"></canvas>
 <svg aria-hidden="true" viewBox="0 0 1000 800" class="dates-leads">${lM}</svg>
 <div class="dates-tabs" role="group" aria-label="七份凭据。选择一份细看">${ru.map(([t,n],i)=>`<button data-slip="${i}" style="left:${t/10}%;top:${n/8}%"><span><i>${O(i+1)}</i>${e?ci[i]:li[i][0]}</span></button>`).join("")}</div>
 </div>
 <div class="dates-head">
 <span>${e?"我的卷宗":"清晨五点　·　尾声"}</span>
 <h1 tabindex="-1">${e?"两行日期":"迟到的回单"}</h1>
 </div>
</div>`,fM=(e,t,n)=>{let i=e?Ls(e.received):"待　收",r=t?"个人记录":"编者拟作",s=n?"事后补入":"项目收件";return`<svg aria-hidden="true" class="post-date${e?" stamped":""}" viewBox="0 0 252 132" fill="none" stroke="currentColor">
 <g stroke-width="1.32" opacity=".55">${[0,8,16,24,32,40].map(a=>`<path d="M3 ${44+a}q18 -9 39 0t40 0t40 0t40 0"/>`).join("")}</g>
 <g transform="translate(185 66) rotate(-9)">
 <circle r="62" stroke-width="2.6"/><circle r="57" stroke-width="1.1"/>
 <path d="M-52 -22H52 M-52 22H52 M-53 -19H53 M-53 19H53" stroke-width="1.3"/>
 <g text-anchor="middle" stroke="none" fill="currentColor">
 <text y="-30" font-size="15" letter-spacing="3">${s}</text>
 <text y="43" font-size="14" letter-spacing="2">${r}</text>
 <text y="9" class="stamp-day" font-size="${e?29:23}">${i}</text>
 </g></g></svg>`};function uM(e,t,n,i,r,s,a){let o=r.rows[t],c=o&&!r.received[t],l=li[t],f=o?`<span>发生　<b>${o.day}</b></span><span>收到　<b>${o.received}</b></span>`:"<span>发生　<b>—</b></span><span>收到　<b>—</b></span>",u="",d="";o?(u=o.record,d=c?`这份凭据晚了 ${Fe(o.received)-Fe(o.day)} 天才到。那天还不能这样说。`:!e&&t===5?"入账日期清楚了。采用的哪份估值，回单里没写。":!e&&t===6?"试着从这份支出往回查。能一直追到那通来电吗？":t===0?"有了检查记录。下一轮还要查它被谁调用。":r.chain[t-1]==="traced"?o.tie:so(r.chain[t-1],t-1,e)):e&&!Cr(s[t])?(u=Rr(s[t])?Oi(s[t]):`这一处还空着。可以先找一份${l[4]}，写下发生和收到凭据的日子。`,d="手上没有的材料，可以一直空着。"):!e&&t===5?(u=i?"把后来收齐的材料都翻过一遍，截至这天，仍查不到这笔入账。":"你在总机软件商的项目组。翻到这一天，卷宗里没有这笔融资的到账回单。",d=i?"把日历往后拨。留意事情发生和回单到手的时间差。":"暂时只能写「未见回单」。换到「事后补看」，再看同一天。"):(u=i?"把后来收齐的材料算进来，截至这天，这件事仍没有凭据。":`截至这天，卷宗里还没有这份${l[4]}。`,d=i?"试着把日期往后拨。":"未见记录，暂时不能断言这件事没有发生。");let h=e?["留了什么？","再次调用了吗？","改了哪一步？","客户的选择","谁改了判断？","钱到了吗？","钱用到哪儿了？"][t]:l[1];if(a&&o){let{order:p,at:m,reason:x}=a;h=x==="end"?m===t?"从这份开始。":"追到了第一份。":`停在第 ${m+1} 份。`,u=x==="end"?t===0?"这是起点。可以点后面的凭据，看哪些能倒查回来。":"每一步都有出处。仍要排除其他解释，才能谈因果。":so(x,m-1,e),d="倒查　"+p.map(g=>O(g+1)+" "+(e?ci[g]:li[g][0])).join(" → "),!e&&m===5&&t===6&&(d+="。支出指向这笔入账，再往前就断了。")}return`<div class="slip-mask">
 <div class="receipt-over"><span>№ ${O(t+1)}　·　${l[4]}</span>${fM(o,e,c)}</div>
 <h2>${h}</h2>
 <p class="slip-reading">${H(u)}</p>
 <p class="receipt-days">${f}</p>
 <p class="late-follow">${H(d)}</p>
 </div>`}var dM=e=>`<div class="date-caption">
 <div class="today-row">
 <span data-day-year></span><time data-day></time>
 </div>
 <div class="clock-tabs" role="group" aria-label="按哪一天查卷宗">
 <button data-clock="0">只看当时</button>
 <button data-clock="1">事后补看</button>
 </div>
 </div>
 <div class="date-stock"><div class="slip-body" role="status" aria-atomic="true"></div>
 <div class="slip-keys">
 <span class="bound-count"></span>
 <button data-pull aria-pressed="false">从它倒查</button>
 <button data-clock-map>六处连接 ${E("ArrowUpRight",16)}</button>
 </div></div>
 <div class="fast-dates">
 ${e?`<button data-author>填写这份凭据 ${E("PenLine",14)}</button><button data-do="notes">保存与手记 ${E("ArrowUpRight",15)}</button>`:`<button data-at="2026-04-04">第一次重放</button><button data-at="2026-05-30">回到五月底</button><button data-at="2026-06-20">翻到最后 ${E("ArrowRight",15)}</button>`}
 </div>`,hM=`<section class="year-ruler" aria-label="卷宗截止日">
 <button data-roll="-1" aria-label="上一处日期">${E("ArrowLeft",21)}</button>
 <div class="strip-wrap">
  <div class="cutmarks" aria-hidden="true"></div>
  <input id="dates-range" type="range" step="1" aria-label="逐日拨动，查看双环">
  <div class="strip-meta"><span data-first></span><span class="strip-caption">拖动日期，点书上的纸签</span><span data-last></span></div>
 </div>
 <button data-roll="1" aria-label="下一处日期">${E("ArrowRight",21)}</button>
 </section>`;function _m(e){let t=e[2]==="mine";return{body:`<div class="leaf-frame archive-time">${Ft(-1)}
    <main id="main" class="dawn">
    ${cM(t)}
    <section class="roll-file" aria-label="核对这天的凭据">${dM(t)}</section>
    ${hM}
    </main>
    <footer class="leaf-tail day-tail">
    <a href="${t?"#leaf/time":"#leaf/call/test/5"}">${E("ArrowLeft",16)} ${t?"旅店的回单":"回到总机"}</a>
    <button data-time-about>${t?"怎样记录":"编者虚构"}　/　第 120 页 ${E("ArrowUpRight",15)}</button>
    <a href="${t?"#leaf/write/98/120":"#leaf/time/mine"}">${t?"另写一张续页":"换成我的事"} ${E("ArrowRight",16)}</a></footer>
    </div>`,title:t?"两行日期":"迟到的回单",start:()=>gM(t,e)}}function pM(e){ot("about shift-hint time-scope",ht("一件事，两行日期","第 120 页　/　双环")+`<div class="shift-proof">
  <h3>哪一天可以这样说？</h3>
  <p>第一行记事情发生的日子，第二行记项目组收到原始凭据的日子。「只看当时」按收件日翻卷。「事后补看」用今天手里的材料，按发生日把过去补齐。</p>
  <p>每一叠纸代表一份凭据。红丝带留给读者。哪一步有凭据就装上哪一叠，不替前后补齐。这里的分叠与讲义页码无关。</p>
  ${e?`<h3>给自己的卷宗</h3><p>选一枚纸签，填写发生日、收件日和凭据摘要。能追查到上一步时，再写下引用的编号或原句。缺一项也能存下，前三项齐全才计入。这里只收一组七件事。</p>
  <p>请用代号，别填人名、账号或客户原文。文字只记在当前浏览器、导出的手记和私人副本中，均未加密。另写续页时不会抄入。</p>`:`<h3>从 508 房到下一次发布</h3>
  <p>一间旅店用着总机软件，住客取消叫醒后电话还是响了。在本篇里，软件商采用的是四间取消、前台不补漏、整层通话正常的重放。换条件可回到<button data-do="special:leaf/call/test/5" class="receipt-inline">那台总机</button>。所有日期、凭据、资金与情节均为编者虚构。${rt(50,64,98)}</p>`}
  <h3>日期排得上，理由呢？</h3>
  <p>点「从它倒查」只留下从手里这份能逐步追到的纸。每两份相邻记录中，前一件事先发生，且后一份凭据明确援引前者，才在这里记作「有引用」。同一天要补查时刻。即使六处都有引用，仍可能有其他解释。${rt(91,112,120)}</p>
  <p>讲义把两环画成连续的回路。七件事是沿着图做的一次拆读，不代表固定业务流程。图中没有从 M 换算 EI 的函数。<button data-do="special:7/double-loop" class="receipt-inline">回第七章读双环</button></p></div>`)}var mM=e=>e.slice(0,4)+" 年 "+qc(e),vm=(e,t)=>t?e.replaceAll("-","."):Ls(e);function gM(e,t){let n=_(".archive-time"),i=_(".dates-model"),r=xm(i),s=_("#dates-range"),a=Yt(),o=M.timepage||{},c=e?ro(M.dates):Ps,l=e?Number.isInteger(o.id)&&o.id>=0&&o.id<7?o.id:0:5,f=e?Ni(o.day)?o.day:a:Is,u=e?!!o.later:!1,d=!1;!e&&["doc","trace"].includes(t[2])&&/^[1-7]$/.test(t[3]||"")&&(l=Number(t[3])-1,d=t[2]==="trace",f=d?Ps[6].received:Ps[l].received);let h,p,m="",x="",g="",T=()=>{e&&(M.timepage={id:l,day:f,later:u},lt())};function b(){h=dh(c,e,a);let{start:C,end:P,stops:R}=h;f=io(Math.min(P,Math.max(Fe(f),C))),s.min=C,s.max=P;let L=R.at(-1).slice(0,4)!==R[0].slice(0,4);_("[data-first]").textContent=vm(R[0],L),_("[data-last]").textContent=vm(R.at(-1),L),_(".cutmarks").innerHTML=R.map(D=>`<i style="left:${100*(Fe(D)-C)/Math.max(1,P-C)}%"></i>`).join("")}function w(){let C=i.getBoundingClientRect();if(!C.width||!C.height)return;let P=q("[data-slip]",i).map(R=>R.getBoundingClientRect());for(let[R,L]of P.entries()){let D=(L.left+L.width/2-C.left)*1e3/C.width,U=(L.top+L.height/2-C.top)*800/C.height,F=_('[data-sight="'+R+'"]'),N=_("circle",F);_("path",F).setAttribute("d",`M${D} ${U} L${N.getAttribute("cx")} ${N.getAttribute("cy")}`)}}let y=new ResizeObserver(w);y.observe(i);function A(){let{start:C,end:P}=h;s.value=Fe(f),s.setAttribute("aria-valuetext",mM(f)),_(".strip-wrap").style.setProperty("--elapsed",(Fe(f)-C)*100/Math.max(1,P-C)+"%"),_('[data-roll="-1"]').disabled=Fe(f)<=C,_('[data-roll="1"]').disabled=Fe(f)>=P,_("[data-day-year]").textContent=f.slice(0,4),_("[data-day]").textContent=Ls(f),_("[data-day]").dateTime=f;for(let G of q("[data-clock]",n))G.setAttribute("aria-pressed",String(+G.dataset.clock==+u));for(let G of q("[data-at]",n))G.setAttribute("aria-pressed",String(G.dataset.at===f));p=Qc(c,f,u);let R=_("[data-pull]");p.rows[l]||(d=!1);let L=d?ph(p,l):null,D=L?L.rows:p.rows,U=D.map(G=>G?1:0).join("");R.disabled=!p.rows[l],R.setAttribute("aria-pressed",String(d)),R.textContent=d?"看全部":"从它倒查";let F=[l,d,p.seen].join(":");if(U!==m||x!==F){for(let[G,J]of q("[data-slip]",i).entries()){let mt=p.rows[G];J.setAttribute("aria-pressed",String(l===G)),J.setAttribute("aria-label",O(G+1)+" "+(e?ci[G]:li[G][0])+"，"+(mt?"有凭据":"缺凭据")),J.dataset.exists=String(!!mt),J.dataset.free=String(!!mt&&!D[G]),mt&&!D[G]&&J.setAttribute("aria-label",J.getAttribute("aria-label")+"，不在当前倒查路径上");let[,,te,W]=ru[G],[dt,Tt]=D[G]?[te,W]:oM[G],Nt=_('[data-sight="'+G+'"]');_("circle",Nt).setAttribute("cx",dt),_("circle",Nt).setAttribute("cy",Tt),_('[data-sight="'+G+'"]').classList.toggle("is-current",G===l)}if(m&&U!==m){let G=mt=>mt.replaceAll("0","").length,J=G(U)>G(m);_e(J?435:338,0,.23,.023,"triangle"),_e(J?640:247,.057,.31,.016)}w(),r.place(D,l),x=F,m=U}let N=uM(e,l,f,u,p,c,L),V=_(".slip-body");g!==N&&(V.innerHTML=N,g=N),_(".bound-count").textContent=d?"倒查 "+L.order.length+" / "+p.seen:"入卷 "+p.seen+" / 7",e&&(_("[data-author]").innerHTML=(Rr(c[l])?"编辑":"填写")+"这份凭据 "+E("PenLine",14)),T()}function v(C){C<0||C>6||(l=C,x="",A())}function k(C,P=!1){let R=p;if(f=C,d=!1,P){let D=Qc(c,f,u).rows.reduce((U,F,N)=>F&&!R.rows[N]?N:U,-1);D>=0?l=D:!e&&f===Is&&(l=5)}A()}function I(){let C=p.rows;ot("about chain-lookup",ht("哪一步引了上一步？",Ls(f)+"　/　"+(u?"事后补看":"只看当时"))+`<div class="time-thread">
   <div class="cite-summary"><em>${p.seen}<i> / 7</i></em> 份有凭据　 <em>${p.links}<i> / 6</i></em> 处有引用</div>
   <p>先看两步是否都有凭据和明确先后，再找后一步有没有写到前一步。引用可以追查，因果关系还要另证。</p>
   <div class="seams">${p.chain.map((P,R)=>{let L=C[R],D=C[R+1],U=P==="traced",F=V=>e?ci[V]:li[V][0],N=U?D.tie:so(P,R,e);return`<section class="seam-line" data-why="${P}">
       <h3><i>${O(R+1)}</i> ${F(R)}　${E("ArrowRight",16)}　${F(R+1)} <b>${hh[P]}</b></h3>
       <p>${H(N)}</p>
       ${L&&D?`<small>发生　${L.day}　→　${D.day}</small>`:""}
       <button data-open-slip="${R+1}">看第 ${R+2} 份 ${E("ArrowUpRight",14)}</button>
      </section>`}).join("")}</div>
   ${!e&&f>=ks.day?`<aside class="other-call"><h3>别把这两小时算进去。</h3>
    <p>${qc(ks.day)}，${ks.record}${C[5]?"那时这笔融资还未入账。":"凭眼下的材料，不能说演练花了这笔融资。"}即使外部那一环接不上，团队也可以先用自己的时间检验。</p></aside>`:""}
    <div class="time-source">核对原稿 ${rt(91,98,112,120)}</div>
    <button class="side-ink" data-do="special:${e?"leaf/write/98/120":"leaf/time/mine"}">${e?"另写一张续页":"换成我的事"} ${E("ArrowRight",16)}</button>
    </div>`),_(".seams",Z).addEventListener("click",P=>{let R=P.target.closest("[data-open-slip]");R&&(Dt(),d=!1,x="",v(+R.dataset.openSlip),_('[data-slip="'+l+'"]').focus({preventScroll:!0}))})}function S(){let C=c[l],P=li[l],R=(D,U)=>`<label>${U}<input type="date" min="1000-01-01" max="9999-12-31" aria-label="${U}" name="${D}" value="${H(C[D])}"></label>`;ot("write-time",ht(P[4],O(l+1)+"　/　我的卷宗")+`<form class="my-dates">
   <h3>${P[3]}</h3>
   <p>不确定就留空。两行日期和凭据摘要都填齐，才装上这一叠纸。</p>
   <div class="pair-dates">${R("day","发生日")+R("received","收到凭据日")}</div>
   <label>凭据摘要<textarea name="record" rows="3" maxlength="120" placeholder="${P[2]}，最多 120 字">${H(C.record)}</textarea></label>
   ${l?`<label>引用上一份「${ci[l-1]}」的地方　<small>可空</small>
    <textarea name="tie" rows="2" maxlength="90" placeholder="只有当这份材料明确写到上一步时再填">${H(C.tie)}</textarea></label>`:""}
   <p class="time-fine">仅用代号，避免敏感数据。保存到当前浏览器，也随手记和私人副本导出，未加密。另写续页不会自动抄入。</p>
   <p data-date-bad role="alert"></p>
   <div class="file-fast"><button type="submit" class="primary">保存这一份 ${E("Check",16)}</button><button type="button" class="side-ink" data-do="close">取消</button></div>
   </form>`);let L=_(".my-dates",Z);L.addEventListener("submit",D=>{D.preventDefault();let U=Xc(Object.fromEntries(new FormData(L))),F=_("[data-date-bad]",L);if(U.day&&!Ni(U.day)||U.received&&!Ni(U.received)||U.day&&U.received&&U.received<U.day){F.textContent=Oi(U),L.elements.received.focus();return}c[l]=U,M.dates=c,d=!1,x="",Cr(U)&&(f=u?U.day:U.received),lt(),Dt(),b(),A(),Pt||(_(".strip-caption").textContent="仅本次有效，请存私人副本")})}return s.addEventListener("input",()=>k(io(+s.value))),n.addEventListener("click",C=>{let P=C.target.closest("button");if(!P){if(C.target.closest(".dates-model")){let L=i.getBoundingClientRect();v(gm((C.clientX-L.left)/L.width*1e3,(C.clientY-L.top)/L.height*800))}return}let R=P.dataset;if(R.slip&&v(+R.slip),R.clock&&(d=!1,u=!!+R.clock,A()),R.roll){let L=+R.roll==1?h.stops.find(D=>D>f):h.stops.filter(D=>D<f).at(-1);L&&k(L,!0)}R.at&&(l=R.at===Is?5:R.at===Ps[0].day?0:6,k(R.at)),Object.hasOwn(R,"timeAbout")&&pM(e),Object.hasOwn(R,"pull")&&(d=!d,x="",A()),Object.hasOwn(R,"clockMap")&&I(),Object.hasOwn(R,"author")&&S()}),b(),A(),()=>{y.disconnect(),r.release()}}var ym="art/5bff8e9ac321cfa278.webp";var bm="art/b9b4d516930bca728d.webp";var Mm="art/87b3c6b40586d378f5.webp";var wm="art/bd396cfa1cc11d5912.webp";var Sm="art/ecd1363ab6474698ac.webp";var Am="art/e89f9ccb72d8d3308b.webp";var Tm="art/7fdb3e5c2a552f2132.webp";var Em="art/d907c2da96a60f2215.webp";var Cm="art/7042e78a5eec00cf9b.webp";var Rm="art/d6b8286796fea6bed3.webp";var Pm="art/0639351944d8f3e46b.webp";var km="art/0241fef3fcb50f41d0.webp";var Im="art/b111c5b25b3874ed5b.webp";var Lm="art/7fd132fc78778c9989.webp";var Dm="art/2b0d3eb7d42ad41908.webp";var $m="art/db969d08b39e05d19d.webp";var Um="art/3e1c2f93f7582d8b4c.webp";var Fm="art/682c81d4f226a51c4c.webp";var Nm="art/82b3c939d39941ea26.webp";var Om="art/3b881fc313487501ba.webp";var Bm="art/ec6649b5279c6b69e2.webp";var zm="art/b4554e99c5eafa4db2.webp";var Hm="art/98c2653a888c412423.webp";var Vm="art/2a6b11542fb8a8c352.webp";var Gm="art/96e51a3a3996033083.webp";var Wm="art/fd4aac0ff175533dd9.webp";var qm="art/7b334b29fdbee7ccd8.webp";var Xm="art/db926a2f130c0f9c5d.webp";var Qm="art/a32e4c64bf501e7fde.webp";var Ym="art/fc4c8ff50df701c609.webp";var Zm="art/00a507bc7d55414815.webp";var jm="art/4c9cfd14265ddaee34.webp";var Jm="art/2aaccc09820039501f.webp";var Km="art/dffe9fd884cb457719.webp";var t0="art/0e1f64a0652b293f03.webp";var e0="art/6588cd0e15bb61182a.webp";var n0="art/3ccdc0802a99e8ae56.webp";var i0="art/698541ad1babd1eeb7.webp";var r0="art/8fc8f18c08f06d165f.webp";var Xr=[bm,Mm,wm,Sm,Am,Tm,Em,Cm,Rm,Pm,km,Im,Lm,Dm,$m,Um,Fm,Nm,Om,Bm,zm,Hm,Vm,Gm,Wm,qm,Xm,Qm,Ym,Zm,jm,Jm,Km],Qr=[t0,e0,n0,i0,r0];var s0=`<div class="call-overline">夜班　/　第一天　<i>05 : 01</i></div>
<h1 tabindex="-1">客人醒了。</h1>
<p class="call-caption">清晨五点零一分，<br>前台接到一通来自 <b>508</b> 房的电话。</p>`,xM=`<div class="call-overline">来电　/　<i>508</i> 房</div>
<h1 class="on-line" tabindex="-1"><span>「我昨晚就</span><br>取消叫醒了呀。」</h1>
<p class="call-caption">昨晚十一点，前台记下了取消。<br>今早五点，总机还是拨了出去。</p>`,a0=`<button class="brass-go" data-hoist>${E("Phone",19)} 接听</button><span class="pull-label">或向上拖起听筒</span>`,vM=`<a href="#leaf/call/log" class="brass-go">看第二天的日报 ${E("ArrowRight",19)}</a><button class="quiet-key" data-hoist>放下听筒</button>`,o0=()=>`<main id="main" class="bell-entry">
<div class="before-dawn">
 <div class="greeting-text" aria-live="polite" aria-atomic="true">${s0}</div>
 <div class="phone-tools">${a0}</div>
</div>
<div class="telephone-lot">
 <button type="button" class="receiver" style="--felt:url('${ym}')" aria-label="接听 508 房来电" aria-pressed="false">
 <img class="bakelite" src="${Xr[0]}" draggable="false" alt="">
 <div class="pull-telltale" aria-hidden="true"></div>
 </button>
</div></main>`;function l0(){let e=_(".receiver"),t=_(".bakelite"),n=_(".phone-tools"),i=_(".greeting-text"),r=0,s=!1,a,o=0,c=0,l=0,f=!1,u=!0,d=new Map,h=b=>{if(b<0||b>32)return;if(d.has(b))return d.get(b);let w=new Image;return w.decoding="async",d.set(b,w),w.onload=()=>{u&&b===c&&(t.src=Xr[b])},w.src=Xr[b],w};function p(b=0,w=1){if(!et()){for(let y=0;y<=7;y++)h(b+w*y);for(let[y,A]of d)y!==32&&y!==0&&Math.abs(y-b)>9&&(A.onload=null,d.delete(y))}}let m=b=>{let w=Math.round(at(b,0,1)*32),y=w<c?-1:1;r=b,c=w;let A=h(w);A?.complete&&A.naturalWidth&&t.getAttribute("src")!==Xr[w]&&(t.src=Xr[w]),e.style.setProperty("--grip",String(b)),p(w,y)},x=b=>{let w=performance.now();cancelAnimationFrame(o);let y=r;s=!!b,l=b;let A=et()?0:Math.abs(b-y)*(b?930:747),v=I=>{let S=A?at((I-w)/A,0,1):1;m(y+(b-y)*S),S<1?o=requestAnimationFrame(v):(o=0,e.classList.remove("in-transit"))};if(e.classList.add("in-transit"),e.setAttribute("aria-pressed",String(s)),e.setAttribute("aria-label",s?"放下听筒":"接听 508 房来电"),!!_(".on-line")!==s){bn(),Je(s);let I=document.activeElement!==e;i.innerHTML=s?xM:s0,n.innerHTML=s?vM:a0,I&&_("h1",i).focus({preventScroll:!0})}v(w)};n.addEventListener("click",b=>{b.target.closest("[data-hoist]")&&x(1-l)}),e.addEventListener("pointerenter",()=>p(c,l?-1:1)),e.addEventListener("pointerdown",b=>{!b.isPrimary||b.button!==0||(cancelAnimationFrame(o),a={y:b.clientY,u:r,id:b.pointerId,threshold:Math.max(70,e.clientHeight*.29)},f=!1,e.setPointerCapture(b.pointerId),e.classList.add("is-lifted"))}),e.addEventListener("pointermove",b=>{if(!a||b.pointerId!==a.id)return;let w=a.y-b.clientY;if(Math.abs(w)>6&&(f=!0),f){let y=at(a.u+w/a.threshold,0,1);m(et()?Math.round(y):y)}});let g=b=>{!a||b.pointerId!==a.id||(a=null,e.classList.remove("is-lifted"),b.type==="pointerup"&&f?x(r>(l?.73:.27)?1:0):b.type!=="pointerup"&&x(l))};for(let b of["pointerup","lostpointercapture","pointercancel"])e.addEventListener(b,g);e.addEventListener("click",b=>{(b.detail===0||!f)&&x(1-l),f=!1});function T(){s||Wi()}return document.addEventListener("call-unmute",T),h(0),h(32),p(0),T(),()=>{bn(),u=!1,cancelAnimationFrame(o),document.removeEventListener("call-unmute",T);for(let b of d.values())b.onload=null;d.clear()}}var _M=e=>`<span><span class="visually-silent">。取消，</span>${e&1?"4 间":"没有"}</span><span><span class="visually-silent">。复核，</span>${e&2?"有":"无"}</span><span><span class="visually-silent">。线路，</span>${e&4?"通":"断"}</span>`,yM=(e,t)=>`<a class="booking" href="#leaf/call/test/${e}" data-night="${e}">
<em>${String(t+1).padStart(2,"0")}</em>${_M(e)}<span class="stamp"></span><span class="stamp"></span>${E("ArrowUpRight",13)}<span class="visually-silent">。在总机上重放。</span></a>`,c0=()=>`<section class="bell-ledger" aria-label="旧版与新版能否写出这份日报">
<div class="cut-top"></div>
<div class="receipt-brand"><b>晨间值班簿</b><i>Wake-up calls</i></div>
<div class="after-date">第五层 <small>05 : 00</small> <span>叫醒预约　12 间</span></div>
<div class="overnight"><span>取消后误响</span><b>0</b><small>次</small></div>
<div class="ledger-face">
 <div class="booking label"><i>№</i><span>取消</span><span>复核</span><span>线路</span><span>旧版</span><span>新版</span></div>
 ${hs.map((e,t)=>yM(e.m,t)).join("")}
</div>
<div class="overnight-key">
<span><i>○</i> 相符　<b>×</b> 排除</span><span>点行重放两版 ${E("ArrowUpRight",13)}</span></div>
</section>`,bM=()=>`<div class="log-blank">
<div class="call-overline">值班簿　/　第二天</div>
<h1 tabindex="-1">这个零，<br>够签字吗？</h1>
<p>旧版收不到取消，新版能自动撤单。昨晚的版本号没记下来。只凭「误响 0 次」，能确认新版已经接手了吗？</p>
<div class="claim-pair"><button data-sign="1">可以确认 ${E("ArrowUpRight",15)}</button><button data-sign="0">还得再查 ${E("ArrowUpRight",15)}</button></div></div>`,MM=`<section class="dawn-slip" aria-label="第二天叫醒服务日报">
<div class="statement">
<div class="receipt-brand"><b>晨间值班簿</b><i>Wake-up calls</i></div>
<div class="after-date">第五层 <small>05 : 00</small> <span>叫醒预约　12 间</span></div>
<div class="sole-mark"><span>取消后误响</span><strong>0</strong><small>次</small></div>
<div class="missing-mark"><span>漏响</span><i>未填</i></div>
<div class="missing-mark"><span>取消</span><i>未填</i></div>
<div class="missing-mark"><span>人工复核</span><i>未填</i></div>
<div class="signature">值班经理 <i></i></div>
</div>
</section>`,f0=e=>`<div class="docket-left">
<div class="call-overline">${e?"先看旧版那一列":"从这份日报往回查"}</div>
<h1 tabindex="-1">还有 <b>15</b> 种可能。</h1>
<div class="witness-count" aria-live="polite" aria-atomic="true"></div>
<div class="further" role="group" aria-label="补查或收回三项记录">
 ${xc.map((t,n)=>`<button aria-pressed="false" data-check="${t.bit}"><i>0${n+1}</i><span>${t.label}</span><b><u>${t.entry}</u><em>补查</em>${E("Plus",17)}</b></button>`).join("")}
</div>
<div class="docket-join"><a class="brass-go" href="#leaf/call/test/7">去总机前试一次 ${E("ArrowRight",17)}</a><button class="quiet-key" data-do="callRules">这 16 种怎么来？</button></div>
</div>`,u0=(e=!1)=>`<main id="main" class="bell-report ${e?"opened":"latched"}">${e?f0(!1)+c0():bM()+MM}</main>`,su=0;function d0(e=null){let t=_(".bell-report"),n=e??0,i=()=>{su=n;try{history.replaceState(null,"","#leaf/call/check/"+n)}catch{}let{left:r,right:s,total:a}=wd(n);_(".docket-left h1").innerHTML=`${a===1?"只剩":"还有"} <b>${a}</b> 种可能。`,_(".witness-count").innerHTML=`<span>与记录相符的有 <b>旧版 ${r.length} 种</b>，<b>新版 ${s.length} 种</b>。</span><p>${a===1?"三条补记把旧版排除了。还要把这次的条件留住，让下一个版本也过这一关。":n?"两版都还说得通。再查一项，也可以撤回一项，看哪种解释又回来了。":"取消、人工复核、整层线路各有两种情况。两版共十六种。每个圆都能交出这个零。"}</p>`;for(let l of q(".further button")){let f=+l.dataset.check,u=!!(n&f);l.setAttribute("aria-pressed",String(u));let d=_("b svg",l);d.outerHTML=E(u?"Minus":"Plus",17)}for(let[l,f]of q(".booking[data-night]").entries()){let u=hs[l],d=[u.old,u.fresh].map(h=>Fa(n,h));f.dataset.shut=String(!d.some(Boolean));for(let[h,p]of q(".stamp",f).entries())p.dataset.hit!==String(d[h])&&(p.dataset.hit=String(d[h]),p.innerHTML=`<i aria-hidden="true">${d[h]?"○":"×"}</i><span class="visually-silent">。${h?"新版":"旧版"}${d[h]?"相符":"排除"}</span>`)}let o=_(".docket-join a"),c=r.length?r[r.length-1].m:5;o.href="#leaf/call/test/"+c,o.innerHTML=(a===1?"重放这一种":"去总机前试一次")+" "+E("ArrowRight",17)};return e!==null&&i(),t.addEventListener("click",r=>{let s=r.target.closest("button");if(s&&(s.dataset.sign&&(t.className="bell-report opened",t.innerHTML=f0(+s.dataset.sign)+c0(),Je(!0),i(),window.scrollTo({top:0,behavior:"instant"}),_("h1",t).focus({preventScroll:!0})),s.dataset.check)){let a=+s.dataset.check;n^=a,Je(n&a),i()}}),()=>{}}var h0=e=>`<span class="buzzer" data-channel="${e}" aria-hidden="true"><i></i></span>`,p0=e=>`<div class="call-bank">
<div class="pbx-slot keynames"><span>房号</span><span>旧</span><span>新</span></div>
${e.map(t=>`<button type="button" data-room="${t}" aria-pressed="false" class="pbx-slot"><span>${t}</span>${h0(0)}${h0(1)}</button>`).join("")}</div>`,wM=Array.from({length:4},(e,t)=>`<i class="riveted rivet-${t}"></i>`).join(""),SM=`<div class="pbx" style="--off:url('${Qr[0]}');--lit:url('${Qr[1]}');--left:url('${Qr[2]}');--right:url('${Qr[3]}');--nail:url('${Qr[4]}')">
${wM}
<div class="pbx-serial"><span>客房总机</span><i class="grating"></i><small>05 : 00</small></div>
<div class="lampbox" role="group" aria-label="点房号，比较两版的铃声">
${p0(hr.slice(0,6))}${p0(hr.slice(6))}
</div>
<div class="switch-row" role="group" aria-label="三枚开关，两版共用">
${gc.map(e=>`<button class="rocker" role="switch" aria-checked="false" data-wire="${e.bit}"><span>${e.label}</span><i></i><em></em></button>`).join("")}
</div>
<div class="pbx-key"><span>灯亮才响</span><span>划线表示取消</span><span>点房号细看</span></div>
</div>`,m0=e=>bt().find(t=>t.record.kind==="call"&&!t.received&&t.record.mask===e&&t.record.when===Yt()),au=e=>e.ring?"响":"静",g0=e=>e.stop?"已取消":"要叫醒",AM=(e,t)=>`<div class="meter-line"><span>${e}</span><b>${t.wrong}<em> / ${t.revoked}</em></b><b>${t.missed}<em> / ${t.wanted}</em></b><b>${t.manual} <em>间</em></b></div>`,TM=e=>`<div class="ticker" aria-label="日结对照"><div class="meter-line"><span></span><span>误响</span><span>漏响</span><span>人工删单</span></div>
${[e.old,e.fresh].map((t,n)=>AM(n?"新版":"旧版",t)).join("")}
</div><p class="ratio-help">${e.old.revoked?"误响对取消，漏响对仍需叫醒的房间。":"0 / 0 表示没人取消。这里没有可算的误响率。"}</p>`,EM=(e,t)=>e.removed?"已同步撤单":e.fixed?"前台补删":t.line?"总机拨出":"有任务，线路断",CM=`<div class="probe-question">
<div class="call-overline">值班室　/　隔离重放</div>
<h1 tabindex="-1">哪一次，<br>能听出区别？</h1>
<p class="probe-target">同一份叫醒单，两套总机。旧版收不到取消，新版收到就撤单。拨动三枚开关，只凭客房铃声，试着分出新旧。</p></div>`,x0=()=>`<main id="main" class="bell-bench">
${CM}
<section class="pbx-case" aria-label="虚拟总机">
${SM}
<div class="scanner"></div>
</section>
<section class="probe-verdict" aria-label="两套总机验收结果">
<div class="pbx-totals" aria-live="polite" aria-atomic="true"></div>
<div class="pbx-actions">
<button class="brass-go" data-call-save>夹进书里 ${E("ArrowRight",17)}</button>
<button class="quiet-key" data-solve>怎么试？</button>
</div>
<div class="pbx-ends"><a class="pbx-fifth" href="#leaf/fifth">续篇　·　第五间 ${E("ArrowRight",16)}</a>
<a class="pbx-next" href="#leaf/time">尾声　·　迟到的回单 ${E("ArrowRight",16)}</a></div>
</section></main>`;function v0(e=7){let t=e,n=508,i=!1,r=0,s=!0,a=_(".bell-bench"),o=_(".pbx-case"),c=_(".scanner"),l=_(".pbx-totals"),f=[];function u(){bn();for(let g of f)clearTimeout(g);f=[],r=0;for(let g of q(".listening",a))g.classList.remove("listening")}let d=(g,T)=>f.push(setTimeout(T,g)),h=()=>{let{old:g,fresh:T}=an(t),b=n-501,w=[g.trace[b],T.trace[b]];for(let A of q("[data-room]",a))A.setAttribute("aria-pressed",String(n===+A.dataset.room));let y=document.activeElement?.matches("[data-listen]");c.innerHTML=`<div class="trace-caption"><b>${n}</b>　${g0(w[0])}<button data-listen title="先旧版，后新版">${E("Volume2",15)} <span>${gt?"听两版":"开声试听"}</span></button></div>
  <div class="tap-pair">${w.map((A,v)=>`<div class="pbx-trace" data-pair="${v}"><small>${v?"新":"旧"}版</small><span>${EM(A,v?T:g)}</span><b class="${A.failed?"failed":""}">${A.failed?A.stop?"误响":"漏响":au(A)}</b></div>`).join("")}</div>`,y&&_("[data-listen]",c).focus({preventScroll:!0})},p=()=>{if(r)return;let g=n-501,{old:T,fresh:b}=an(t);if(gt&&(bn(),pp(T.trace[g].ring,b.trace[g].ring)),!gt||et())return;r=1;let w=y=>{for(let A of q("[data-pair]",c))A.classList.toggle("listening",+A.dataset.pair===y);for(let A of q('.pbx-slot[aria-pressed="true"] [data-channel]',o))A.classList.toggle("listening",+A.dataset.channel===y)};w(0),d(1070,()=>w(1)),d(2040,u)};function m(){u();let g=an(t);for(let A of q("[data-wire]",a)){let v=+A.dataset.wire,k=gc.find(S=>S.bit===v),I=!!(t&v);A.setAttribute("aria-checked",String(I)),A.setAttribute("aria-label",k.label+"，"+(I?k.on:k.off)),_("em",A).textContent=I?k.on:k.off}for(let[A,v]of q("[data-room]",a).entries()){let k=g.old.trace[A],I=g.fresh.trace[A];v.dataset.stop=String(k.stop),v.dataset.diff=String(k.ring!==I.ring),v.setAttribute("aria-label",k.room+"，"+g0(k)+"，旧版"+au(k)+"，新版"+au(I));for(let[S,C]of q(".buzzer",v).entries())C.dataset.on=String([k,I][S].ring)}let[T,b]=vc(t),{waiting:w}=Sd(t);l.innerHTML=TM(g)+`<div class="probe-summary"><h2>${T}</h2><p>${b}</p></div>`,i&&l.insertAdjacentHTML("beforeend",`<p class="pbx-solution">${w.length?"还差 "+w.length+" 处。"+w.join("，")+"。":"把这份输入和两份预期输出都写进发布前的检查。只有新版本通过、旧版本失败，才知道这次检查抓得住这个旧错。"}</p>`),_("[data-call-save]").innerHTML=(m0(t)?"读已夹入的一页":"夹进书里")+" "+E("ArrowRight",17);let y=_("[data-solve]");y.textContent=i?"收起":w.length?"提示":"留哪条记录？",y.setAttribute("aria-expanded",String(i)),h()}a.addEventListener("click",async g=>{let T=g.target.closest("button");if(!T)return;let b=T.dataset;if(b.wire){let w=+b.wire;t^=w,m(),Je(t&w);try{history.replaceState(null,"","#leaf/call/test/"+t)}catch{}}else if(b.room)u(),n=+b.room,h(),gt&&p();else if(Object.hasOwn(b,"solve"))i=!i,m();else if(Object.hasOwn(b,"listen"))gt||await ye("sound"),s&&gt&&(h(),p());else if(Object.hasOwn(b,"callSave")){let w=m0(t);if(w){Ut(Ht(w.record.id));return}Ne({v:be,id:cn(),parent:"",when:Yt(),from:50,to:64,kind:"call",mask:t})}});let x=new MutationObserver(()=>{let g=_("[data-listen] span",c);g&&(g.textContent=gt?"听两版":"开声试听"),gt||u()});return x.observe(_('.call-view [data-do="sound"]'),{attributes:!0,attributeFilter:["aria-pressed"]}),m(),()=>{s=!1,u(),x.disconnect()}}var RM=e=>`<footer class="night-foot call-bottom">
<a href="${e===0?"#5":e===1?"#leaf/call":"#leaf/call/check/"+su}">${E("ArrowLeft",15)} ${["第五章　主权","回到来电","核对值班簿"][e]}</a>
<span>清晨五点　·　编者虚构</span>
<button data-do="callRules">${e===0?"据第 64 页改编":"题设与原稿"} ${E("ArrowUpRight",15)}</button></footer>`;function _0(e){let t=e[2],n=/^[0-7]$/.test(e[3]||"")?+e[3]:null,i=t==="check",r=t==="test"?2:t==="log"||i?1:0,s=r===0?o0():r===1?u0(i):x0();return{title:"清晨五点",night:!0,body:`<div class="leaf-frame nocturne call-view part-${r}">${Ft(-1)}${s}${RM(r)}</div>`,start:r===0?l0:r===1?()=>d0(i?n??0:null):()=>v0(n??7)}}$("callRules",()=>ot("about shift-hint",ht("清晨五点","编者短篇　/　来电")+`<div class="shift-proof"><h3>第 64 页的那通报错电话</h3>
<p>讲义把客服放到网络的中心。这里把一通来电写成虚构的旅店夜班，试着跟到下一次发布。只有 508 房是一开始投诉的那一间。${rt(12,50,64)}</p>
<h3>一张日报，十六种可能</h3>
<p>第二天另有十二间预约。若有人取消，固定是 502、505、508、511 四间。每间只看五点时床头是否响铃。取消后还响算误响。仍要叫醒却没响算漏响。报表按各房记录计数。${rt(40,42)}</p>
<p>两个版本都能在前台登记取消。新版还会撤掉总机里的任务。若派人复核，前台补删所有漏撤的任务。整层线路断开时所有房间都不响。除此以外，响铃无误。</p>
<p>有人取消吗？有人工复核吗？线路接通吗？每一问有两种答案。共八种值班条件，每种都能交给新旧两个版本，共十六种。数目只表示可能性，不推断发生概率。</p>
<h3>只在副本上重放</h3>
<p>在总机前可以试另外七种条件，实际客房不受影响。灯亮表示响，房号下的横线表示已取消。试听先旧后新，短促的拨动声标出换版，安静也会占一拍。${rt(55,62,98,107)}</p>
<p>测试只检查能否区分这两个版本。用例能抓住这次故障，不能证明其他版本没有别的故障。要把这次来电和下次发布连起来，还得找到检查被再次调用的记录。${rt(91,120)}</p>
</div>`));var y0="art/1e3608c43faae4351b.webp";var b0="art/8132a5ffeb4891db40.webp";var M0=e=>{e.beginPath(),e.moveTo(187,1),e.lineTo(813,1),e.lineTo(999,187),e.lineTo(999,1280),e.arc(1e3,1300,20,-Math.PI/2,Math.PI/2,!0),e.lineTo(999,1619);for(let t=1;t<50;t++)e.lineTo(1e3-20*t,1619-t%2*4);e.lineTo(1,1619),e.lineTo(1,1320),e.arc(0,1300,20,Math.PI/2,-Math.PI/2,!0),e.lineTo(1,187),e.closePath()},ou=new Map;function PM(e=0){if(ou.has(e))return ou.get(e);let t=e!==0,n=t?"#fcf5dd":"#123b43",i=t?"#f2c186":"#aa351e",r=t?"#ecd8a0":"#866839",s=document.createElement("canvas");s.width=1e3,s.height=1620;let a=s.getContext("2d"),o=re(207),c=(A,v=r,k=2,I=1)=>{a.save(),a.globalAlpha=I,a.beginPath(),a.lineWidth=k,a.strokeStyle=v,A.forEach(([S,C],P)=>P?a.lineTo(S,C):a.moveTo(S,C)),a.stroke(),a.restore()},l=(A,v=78,k=922,I=2)=>c([[v,A],[k,A]],r,I),f={serif:"YQSerif,Songti SC,serif",number:"Garamond,Times New Roman,serif",mono:"Plex,monospace"};function u(A,v,k,I,S,C="serif",P=530,R=n){a.save(),a.font=P+" 200px "+f[C],a.fillStyle=R;let L=a.measureText(A),D=L.actualBoundingBoxLeft,U=L.actualBoundingBoxRight,F=L.actualBoundingBoxAscent,N=L.actualBoundingBoxDescent,V=Math.min(I/(D+U),S/(F+N));a.translate(v,k),a.scale(V,V),a.fillText(A,(D-U)/2,(F-N)/2),a.restore()}let d=a.createLinearGradient(50,0,890,1540);[["#e4d6b7","#fff9e9","#f7f2dd","#eee5d3"],["#173c45","#23545a","#133637","#0d282e"],["#8e2919","#b34128","#a5321b","#812012"]][e].forEach((A,v)=>d.addColorStop([0,.27,.6,1][v],A)),M0(a),a.fillStyle=d,a.fill(),a.save(),a.clip();let p=document.createElement("canvas");p.width=p.height=200;let m=p.getContext("2d"),x=m.createImageData(200,200);for(let A=0;A<x.data.length;A+=4){let v=o()>.56?255:10;x.data[A]=x.data[A+1]=x.data[A+2]=v,x.data[A+3]=Math.floor(o()*22)}m.putImageData(x,0,0),a.fillStyle=a.createPattern(p,"repeat"),a.fillRect(0,0,1e3,1620);for(let A=0;A<520;A++){let v=o()*1e3,k=o()*1620,I=o()*Math.PI,S=o()*13;c([[v,k],[v+Math.cos(I)*S,k+Math.sin(I)*S]],r,.82,.18)}for(let A of[38,50]){let v=187+.4142*A;c([[A,1264],[A,v],[v,A],[1e3-v,A],[1e3-A,v],[1e3-A,1264],[A,1264]],r,A===38?3:1.4,.83)}let g=(A,v,k,I)=>{for(let S=0;S<v;S++){let C=[];for(let P=0;P<=300;P++){let R=77+846*P/300,L=P/300,D=S/(v-1),U=A+I*k*(.54*D+.46*(1-Math.cos((2+D*.52)*Math.PI*L*2-D*2.42))*.5)*Math.sin(L*Math.PI)**.65;C.push([R,U])}c(C,t?"#ffdd8e":"#177771",1.48,t?.51:.65)}};for(let A=0;A<32;A++){let v=[];for(let k=0;k<=800;k++){let I=2*Math.PI*k/800,S=361+23*Math.cos(14*I+A*.222)+A*1.58;v.push([500+S*Math.cos(I),773+S*.729*Math.sin(I)])}c(v,t?"#f6e3b2":"#658558",1.49,t?.23:.4)}for(let A=0;A<17;A++){let v=[];for(let k=0;k<=380;k++){let I=Math.PI*2*k/380,S=122+17*Math.sin(I*22+A*.35);v.push([500+S*Math.cos(I),180+S*Math.sin(I)])}c(v,r,1.32,.63)}for(let A of[-1,1]){let v=500+A*288;for(let k=0;k<9;k++){let I=[];for(let S=0;S<=250;S++){let C=S*Math.PI*2/250,P=22+k*1.2+18*Math.cos(8*C+.5*k);I.push([v+1.4*P*Math.cos(C),225+P*Math.sin(C)])}c(I,i,1.7,.88)}}l(333,78,922,1.5),l(346),Array.from(e===0?"原始字样":e===1?"交付吊牌":"记入台账").forEach((A,v)=>u(A,500+(v-1.5)*145,424,80,74,"serif",580));for(let A of[-1,1]){let v=500+A*355;c([[v-34,424],[v+34,424]],i,3),a.fillStyle=i,a.beginPath(),a.arc(v,424,8,0,Math.PI*2),a.fill()}u(e===2?"7":"007",500,763,697,373,"number",500),u(e===0?"三 个 字 符":e===1?"文 本  ·  三 位 印 字":"数 字  ·  可 以 求 和",500,1151,586,60,"serif",550,i),l(1227,80,920,1.4),a.save(),a.setLineDash([12,11]),c([[20,1300],[980,1300]],r,2.8),a.restore(),g(1583,35,144,-1),c([[77,1584],[923,1584]],r,2.5),u(e===0?"去 向 未 附":"栏 目　 /　 件 数",500,1386,488,52,"serif",545);for(let A of[61,939])c([[A,1345],[A,1584]],r,2),c([[A+8,1345],[A+8,1584]],r,1.4);let y=a.createLinearGradient(-100,900,1040,630);return[[0,"#55342224"],[.28,"#e0cc8208"],[.56,"#fff9dd0e"],[.72,"#a690590a"],[.91,"#fffce20f"],[1,"#584a3428"]].forEach(([A,v])=>y.addColorStop(A,v)),a.fillStyle=y,a.fillRect(0,0,1e3,1620),a.restore(),M0(a),a.lineWidth=2.5,a.strokeStyle="#88774660",a.stroke(),ou.set(e,s),s}var w0=()=>`<div class="tagstage" aria-hidden="true">${[y0,b0].map((e,t)=>`<div class="pinned pinned-${t}">
<div class="ticket-swivel"><div class="ticket-edge"></div><canvas data-paper="0" width="1000" height="1620"></canvas><canvas data-paper="${t+1}" width="1000" height="1620"></canvas></div>
<img class="knot-pressed" src="${e}" alt="" draggable="false">
</div>`).join("")}</div>`;async function S0(e){if(await Promise.allSettled([document.fonts.load("560 50px YQSerif","记入台账件数007"),document.fonts.load("500 60px Garamond","007")]),!!e.isConnected){for(let t of q("canvas[data-paper]",e))t.getContext("2d").drawImage(PM(+t.dataset.paper),0,0);e.classList.add("impression")}}function A0(e,t,n=!1){let i=n||et();e.classList.toggle("revealed",t),q(".pinned",e).forEach((s,a)=>{let o=s.querySelector(".ticket-swivel"),c=a?1:-1;if(s.getAnimations().forEach(p=>p.cancel()),o.getAnimations().forEach(p=>p.cancel()),i)return;let l=1080-a*65,f=a*144,d=Array.from({length:49},(p,m)=>{let x=m/48,g=1-(1+6.2*x)*Math.exp(-7.6*x)*Math.cos(6.35*x),T=m===48?1:g;return{transform:"rotateY("+(t?T:1-T)*180*c+"deg)"}}).map(({transform:p})=>({transform:p}));o.animate(d,{duration:l,delay:f,fill:"backwards"});let h=a?-6:7;s.animate(Array.from({length:52},(p,m)=>{let x=m/51,g=(m===51?0:Math.sin(x*9.6)*Math.exp(-x*3.72)*9.5)*c;return{transform:"rotate("+(h+g)+"deg)"}}),{duration:l+220,delay:f})})}var na=E("ArrowRight",18),C0=["两张纸签","交接旧例","核对新班"],kM=(e,t)=>`<button class="shift-back" data-shift-step="${e}">${E("ArrowLeft",15)} ${t}</button>`,R0=e=>`<footer class="leaf-tail shift-foot">${e===0?`<a href="#3">${E("ArrowLeft",15)} 第三章<span class="shift-full">判断</span></a>`:kM(e-1,C0[e-1])}<button type="button" data-do="shiftPages" class="in-paper">${E("Download",15)} <span class="shift-full">双人纸上实验 · PDF</span><span class="shift-tiny">纸上版</span></button><button type="button" data-do="shiftRule">题设<span class="shift-full">与原页</span> ${E("ArrowUpRight",15)}</button></footer>`,IM=e=>`<div class="leaf-frame paper-room shift-room" data-level="${e}">${Ft(-1)}
<main id="main" class="shift-desk"></main><div class="shift-floor">${R0(e)}</div></div>`,P0=e=>`<div class="quiet-index">换班　/　教学演算　${O(e+1)}　${C0[e]}</div>`,LM=`<section class="shift-greeting">
<div class="ticket-copy">${P0(0)}
<div class="ticket-question"></div>
</div>
<div class="ticket-art" role="button" tabindex="0">${w0()}<span class="turn-cue"></span></div>
<div class="ticket-buttons"></div>
</section>`,DM=`<h1 tabindex="-1">两个 <i>007</i>，<br>写法一样吗？</h1>
<p>程序收到两次相同的输入。它只看得见三个字符 <span>007</span>，每次都得用同一条规则。你会怎么写？</p>`,$M=["原样写成 007","写成数字 7","先问一句"],UM=[["有一张加不了。","纸签要印够三位，文本 007 正好。台账只收能相加的数字，这一张没通过。"],["有一张少了两个零。","数字 7 能进台账。同一份件数印上吊牌时，左边的两个零得留着。"],["要写到哪儿？","两张都记件数。吊牌要印够三位，台账要能直接相加。这次只要多问一句去向。"]],FM=e=>e===null?DM:`<h1 tabindex="-1">${["台账里，<br>加不起来。","吊牌上，<br>少了两个零。","这行字，<br>要写到哪儿？"][e]}</h1><p>${UM[e][1]}</p>`,NM=e=>e===null?`<div class="shift-answers" role="group" aria-label="两次都用同一条规则">${$M.map((t,n)=>`<button type="button" data-vote="${n}">${t} ${E("ArrowUpRight",14)}</button>`).join("")}</div>`:`<div class="ticket-finding"><span>吊牌印文本 007</span><i></i><span>台账记数字 7</span></div>
 <div class="shift-tools"><button class="primary" data-shift-step="1">给下一班留一张表 ${na}</button><button class="shift-soft" data-vote="-1">再选一次</button></div>`;function OM(e,t){e.innerHTML=LM;let n=_(".ticket-question"),i=_(".ticket-buttons"),r=_(".ticket-art"),s=(h,p=!1,m=!1)=>{n.innerHTML=FM(h),i.innerHTML=NM(h),r.setAttribute("aria-description",h===null?"翻开两张纸签，问去向":"翻回正面，再选一次"),_(".turn-cue",r).textContent=h===null?"拖动纸签　·　看背面":"拖动纸签　·　回正面",A0(r,h!==null,p),p||(m||n.querySelector("h1").focus({preventScroll:!0}),Q(h===null?0:h+1)),q("[data-vote]",i).forEach(x=>x.onclick=()=>{let g=+x.dataset.vote;t(g===-1?null:g),s(g===-1?null:g)})},a,o=0,c=0,l=q(".ticket-swivel",r),f=()=>{for(let h of l)h.style.removeProperty("transform")},u=h=>{let p=h?t()===null?2:null:t(),m=t()===null?o:1-o;t(p),f(),h&&s(p,!0),et()||l.forEach((x,g)=>{let T=p===null?0:1,b=g?1:-1;x.animate([{transform:"rotateY("+b*180*m+"deg)"},{transform:"rotateY("+b*180*T+"deg)"}],{duration:170+Math.abs(T-m)*355,easing:"cubic-bezier(.28,.75,.23,1)"})}),h&&Q(p===null?0:2),a=null,o=0};r.onpointerdown=h=>{!h.isPrimary||h.button!==0||(a={x:h.clientX,y:h.clientY,id:h.pointerId},o=0,r.setPointerCapture(h.pointerId))},r.onpointermove=h=>{if(h.pointerId!==a?.id)return;let p=Math.abs(h.clientX-a.x),m=Math.abs(h.clientY-a.y);if(!(p<6&&!o)){if(m>p*1.3&&!o){a=null;return}o=Math.min(1,p/(r.clientWidth*.3)),et()||l.forEach((x,g)=>{x.getAnimations().forEach(T=>T.cancel()),x.style.transform="rotateY("+(g?1:-1)*180*(t()===null?o:1-o)+"deg)"})}},r.onpointerup=h=>{h.pointerId===a?.id&&(o&&(c=performance.now()+350,u(o>=.42)),a=null)},r.onpointercancel=r.onlostpointercapture=h=>{h.pointerId===a?.id&&(o&&u(!1),a=null)};let d=()=>{let h=t()===null?2:null;t(h),s(h,!1,!0)};r.onclick=h=>{(!h.detail||performance.now()>c)&&d()},r.onkeydown=h=>{(h.key==="Enter"||h.key===" ")&&(h.preventDefault(),h.repeat||d())},s(t(),!0),S0(r)}var T0={correct:"写对",wrong:"写错",conflict:"有分歧",missing:"无旧例"},E0=e=>e===7?"三栏全留":e?vs(e).map(t=>t.title).join("＋"):"只看原值",k0="把这次演算夹进书里",BM=e=>["四张相同的原值，旧例里却有两种写法。还缺一条区分它们的线索。","货号一律照抄。件数要看送往哪里，只记栏目还分不出来。","吊牌一律印三位。到了台账，还要分货号和件数。","货号保留原文，件数按用途区分。即使换了值班人，这两栏也没变。","原来只有晚班往台账里写件数。换班后，程序还以为晚班总在写数字。","原来早班的件数都去印吊牌，晚班没写过货号。现在两件事都变了。","旧表把台账里的早班认成货号，晚班认成件数。换班后恰好写反。","档案里明明有相同用途的旧例。坚持班次也相同，换班的六张就查不到了。"][e],zM=e=>e.fresh.results.map(({status:t})=>`<i class="run-${t}"></i>`).join(""),HM=e=>`<section class="eight-runs" aria-labelledby="eight-title">
<div class="eight-intro"><div class="quiet-index">复验　/　同一批十二张</div>
<h2 id="eight-title" tabindex="-1">八种留法，<br>哪几种经得起换班？</h2>
<p>每一行都只用原班的十二张单子制表，再到新班试。点一行，回到那张表逐单看。</p>
<div class="run-key"><span><i class="run-correct"></i>写对</span><span><i class="run-wrong"></i>写错</span><span><i class="run-conflict"></i>有分歧</span><span><i class="run-missing"></i>无旧例</span></div>
<p class="eight-tip">档案可以多记。调取旧例时，哪些条件必须相同？</p>
</div>
<div class="cases-sheet">
<div class="case-run case-guides"><span>原值以外</span><span>原班写对</span><span>换班后 · 第 01 至 12 张</span><span>新班写对</span></div>
${Dd.map(t=>{let n=Ba(t),i=(t?E0(t):"无")+(t===e?"　初选":"");return`<button class="case-run" data-setting="${t}" aria-description="${i}，原班写对 ${n.before.ready} 张，新班写对 ${n.fresh.correct} 张，写错 ${n.fresh.wrong} 张，待审 ${n.fresh.review} 张"><span>${t?E0(t):"无"}${t===e?"<em>初选</em>":""}</span><span>${n.before.ready}</span><span class="run-track" aria-hidden="true">${zM(n)}</span><span>${n.fresh.correct} ${E("ArrowUpRight",13)}</span></button>`}).join("")}
<p class="run-note">旧例有分歧，或找不到旧例，都先交给人复核。待审的单子不计入写错。</p>
</div></section>
<section class="rule-lesson"><h2>把这道题带回现场。</h2>
<div><p>找一个只在某位同事值班时才管用的好办法。把这位同事换掉，留下相同的任务与验收要求。下一位接手时，还要打电话回来问什么？</p>
<div class="shift-pages">${Bi(40)}${Bi(62)}<a href="#leaf/write/40/62" class="side-ink">用自己的事试 ${na}</a></div>
</div></section>`;function VM(e,t){let{row:n,status:i}=e,r=Oa(n);return`<button class="sheet-turn" data-unit="${n.id}" aria-description="第 ${n.id+1} 张，${[n.original,n.field,n.to,n.who].join("，")}。验收应写${r}。${T0[i]}。查看原因">
 <span class="unit-id">${O(n.id+1)}</span><span class="unit-num">${n.original}</span>
 ${xs.map(({key:s,bit:a})=>`<span class="bit-${a} ${s==="who"&&t&&n.to==="台账"?"roster-new":""}">${n[s]}</span>`).join("")}
 <span class="must">${r}</span><span class="action-mark ${i}">${T0[i]}</span></button>`}var GM=e=>`<div class="punch-paper">
<div class="tractor"></div>
<div class="sheet-heading"><span>${e===1?"交 接 前":"交 接 后"}</span><strong>${e===1?"原班记录":"换班重放"}</strong><span>No. 01 — 12</span></div>
<div class="sheet-turn sheet-names"><span>序</span><span>原值</span>${xs.map(t=>`<span class="bit-${t.bit}">${t.title}</span>`).join("")}<span>验收要求</span><span>查表</span></div>
<div class="ticket-items" role="group" aria-label="十二张单子，选择一张检查依据"></div>
<div class="sheet-print"><span>青底为查表条件</span><span>${e===1?"选一张，核对依据":"下划线标出换班"}</span></div>
<div class="unit-reason" aria-live="polite"></div>
</div>`;function WM(e,t,n){let i=(n?e.fresh:e.practice).results[t],{status:r,row:s,group:a,key:o}=i,c=a?a.sources.map(u=>O(u.id+1)).join("、"):"",l=a?`命中原班 ${c} 号。`:"",f=a?.decision?`${l}旧表给出${Oa(s,a.decision)}，${r==="correct"?"满足验收。":"应写"+Oa(s)+"。"}`:a?`${l}${a.labels} 张要文本，${a.sums} 张要数字，交给人。`:"原班找不到同样的组合。先交给人，不能擅自写入。";return`<p><b>${O(t+1)}</b><span>${o}</span></p><p>${f}</p>`}var Yr=(e,t,n="")=>`<div class="read-stat ${n}"><dt>${e}</dt><dd>${t}<span>张</span></dd></div>`,qM=e=>`<div class="store-column" role="group" aria-label="选择与原值一起查表的栏目">${xs.map(({bit:t,title:n,examples:i})=>`<button data-col="${t}" aria-pressed="${!!(e&t)}"><span class="index-tick">${E("Check",17,2)}</span><span>${n}</span><small>${i}</small></button>`).join("")}</div>`,XM=e=>`<div class="shift-tools">${e===1?`<button class="primary" data-shift-step="2">拿旧表去换班 ${na}</button><button class="shift-soft" data-why>怎么算 ${E("Info",15)}</button>`:`<button class="primary" data-save-shift>${k0} ${na}</button><button class="shift-soft" data-survey>对照八种留法 ${E("ArrowDown",15)}</button>`}</div>`;function QM(e,t,n,i){let r=t===2,s=n.mask,a=1,o=r?"换个人，<br>还写得对吗？":"交接时，<br>多留哪几栏？";e.innerHTML=`<div class="shift-stack"><section class="shift-cover">
 <div class="shift-terms">${P0(t)}
 <h1 tabindex="-1">${o}</h1>
 <p>${r?"台账货号改给晚班，件数改给早班。十二张单子和验收要求不变。照旧表查，查不到或有分歧就交给人。":"原值总会留下。你再选几栏，程序用它们查旧表。匹配到的旧例写法一致，就照写。有分歧，便交给人。"}</p>
 ${qM(s)}
 <div class="result-post" aria-live="polite" aria-atomic="true"></div>
 ${XM(t)}
 </div>
 <div class="shift-file">${GM(t)}</div>
 </section>${r?HM(n.first):""}</div>`;let c=_(".punch-paper"),l,f=p=>{a=p;let m=r?l.fresh:l.practice;q("[data-unit]",c).forEach(x=>{let g=+x.dataset.unit;x.setAttribute("aria-pressed",String(g===p)),x.classList.toggle("is-same",!r&&m.results[p].key===m.results[g].key)}),_(".unit-reason").innerHTML=WM(l,p,r)},u=()=>bt().find(({record:p,received:m})=>!m&&p.kind==="shift"&&p.mask===s&&p.when===Yt());function d(p){s=p,i(p),l=Ba(p);let{before:m,practice:x,fresh:g}=l,T=r?g:x,b=r?`<dl class="batch-result">${Yr("写对",g.correct)}${Yr("写错",g.wrong,"wrong")}${Yr("待人审",g.review)}</dl><p class="index-detail">${BM(p)}</p>`:`<dl class="batch-result">${Yr("自动写对",m.ready)}${Yr("待人审",m.ambiguous)}${Yr("强制写入至少错",m.floor,"wrong")}</dl>
     <p class="index-detail">${m.floor?`若不许交给人，即使知道全部答案，同样输入也只能写成一种，至少错 ${m.floor} 张。`:"在原班，十二张都能照表写。下一班的十二张，也能全部自动写对吗？"}</p>`;_(".result-post").innerHTML=b,c.dataset.keys=String(p),r&&(_("[data-save-shift]").innerHTML=(u()?"读已保存的这页":k0)+" "+na),q("[data-col]").forEach(w=>{let y=+w.dataset.col,A=!!(p&y);w.setAttribute("aria-pressed",String(A)),c.classList.toggle("use-"+y,A)}),q("[data-setting]").forEach(w=>w.setAttribute("aria-pressed",String(p===+w.dataset.setting))),_(".unit-reason").parentElement!==c&&c.append(_(".unit-reason")),_(".ticket-items").innerHTML=T.results.map(w=>VM(w,r)).join(""),q("[data-unit]").forEach(w=>{w.onclick=()=>{if(f(+w.dataset.unit),innerWidth<1024||c.getBoundingClientRect().bottom>innerHeight){let y=_(".unit-reason");innerHeight<y.getBoundingClientRect().bottom-w.getBoundingClientRect().top+28&&w.after(y),y.scrollIntoView({block:"nearest",behavior:et()?"instant":"smooth"})}}}),f(a)}q("[data-col]").forEach(p=>p.onclick=()=>{d(s^+p.dataset.col),Q(1)});let h=p=>{p.focus({preventScroll:!0}),p.scrollIntoView({block:"start",behavior:et()?"instant":"smooth"})};r?(_("[data-survey]").onclick=()=>h(_("#eight-title")),q("[data-setting]").forEach(p=>p.onclick=()=>{d(+p.dataset.setting),h(_(".shift-terms h1")),Q(2)}),_("[data-save-shift]").onclick=()=>{let p=u();if(p){Ut(Ht(p.record.id));return}Ne({v:be,id:cn(),parent:"",when:Yt(),from:40,to:62,kind:"shift",mask:s})}):_("[data-why]").onclick=()=>YM(l),d(s)}function YM(e){let{mask:t,before:n}=e,i=[...n.result.values()],r=i.map(a=>a.floor).join(" + "),s=i.map(a=>`<tr><th scope="row">${a.key}</th><td>${a.labels}</td><td>${a.sums}</td><td>${a.floor}</td></tr>`).join("");ot("about shift-hint",ht("强制写入，至少错几张？","只看原班")+`<div class="shift-proof"><p>程序只拿「${Ac(t)}」查表。条件相同的单子分在一组。假定必须全自动写入，同组只能用同一写法。</p><p>一组里，若有三张要文本，一张要数字，全部写成文本还会错一张。每组都选数量较多的写法，算出的就是这批最少会错的张数。</p>
 <table><thead><tr><th>交接条件</th><th>文本</th><th>数字</th><th>最少错</th></tr></thead><tbody>${s}</tbody></table>
 <p class="desk-total">${r} = ${n.floor} 张</p>
 <p>这是回看原班才知道的下限。平常查表遇到分歧就转人工，因此待审的张数可能比这里多。换班重放时不借用新班答案。</p></div>`)}function I0(e){let t=/^[0-7]$/.test(e[2]||""),n=t?Number(e[2]):0,i=t?2:0,r=t?2:null,s=t?n:null;return{title:"换班",body:IM(i),start:()=>{let a=_(".shift-room"),o=_(".shift-desk"),c=f=>(f!==void 0&&(r=f),r);function l(f,u=!1){i=f,a.dataset.level=String(f),i===0?OM(o,c):(i===2&&s===null&&(s=n),QM(o,i,{mask:n,first:s},d=>{n=d})),_(".shift-floor").innerHTML=R0(i),u||(window.scrollTo({top:0,behavior:"instant"}),_("h1",o).focus({preventScroll:!0}),Q(f+1))}return a.addEventListener("click",f=>{let u=f.target.closest("[data-shift-step]");u&&l(+u.dataset.shiftStep)}),l(i,!0),()=>{}}}}$("shiftRule",()=>ot("about shift-hint",ht("两张纸签的约定","换班　/　教学演算")+`<div class="shift-proof">
<button class="handout-link" data-do="shiftPages">${E("Download",17)} 双人纸上实验　/　A4 单面四张</button>
<h3>两次看见 007</h3>
<p>先只给程序输入字符。纸签的左右、装帧颜色、流水号和顺序都不能参与判断。${rt(12,40)}</p>
<h3>十二张旧单</h3>
<p>三个原值 007、012、021，各有四种用途。吊牌全部按三位原文印。台账里的货号也要保留原文，只有件数必须写成数字，供求和。人员只按约定验收。${rt(42,62)}</p>
<h3>查表与换班</h3>
<p>原值和选定的各栏都相同才叫匹配。查不到或旧例互相矛盾时，一律待人审。其他按旧例写入。制表只用原班。第二班只互换台账货号和台账件数的值班人，不改变用途及验收。${rt(74,98)}</p>
<p>纸签、排班与数据均为编者虚构。这是一道固定查表题，不代表所有模型的能力。查错、查不到和拒绝自动处理要分开记。只有十二张全部自动写对才达到本题设定的目标。</p></div>`));var L0=[1,16].map((e,t)=>({v:be,id:["b03c981d017fa3f41849123a","1868dd695318e43103996a31"][t],parent:"",when:"2026-12-16",from:22,to:98,kind:"lab",guess:0,k:e,policy:3})),lu=new Map;function Zi(e=ln.build){if(!Number.isInteger(e)||e<0||e>16)throw Error("写入工时超出本次推演范围。");if(lu.has(e))return lu.get(e);let t=Array.from({length:18},(n,i)=>{let r=Di(i+1,e),[s,a,o]=[1,3,4].map(c=>{let{minutes:l,learned:f,reused:u,escaped:d,manual:h}=r[c];return{minutes:l,learned:f,reused:u,escaped:d,manual:h}});return{k:i+1,only:s,now:a,again:o}});return lu.set(e,t),t}function cu(e,t="now"){let n=[];for(let{k:i,only:r,[t]:s}of e){if(s.minutes>=r.minutes)continue;let a=n.at(-1);!a||i>a[1]+1?n.push([i,i]):a[1]=i}return n.map(([i,r])=>i===r?String(i):i+"–"+r)}function D0(e,t){let n=xt(e),i=xt(t),r=[];if(ti(e)!==ti(t)&&r.push("两页借用的原稿不同，先看两件事追问的是否是同一个问题。"),e.kind==="lab"&&t.kind==="lab")return e.k!==t.k&&e.policy!==t.policy?r.push("出现次数和写入时机一起变了。先沿着同一条线看，再在同一列换线。"):e.k===t.k&&e.policy===t.policy?r.push("同一输入、同一做法，演算得出同一个数。重复演算不能当作两次独立验证。"):e.k===t.k?r.push("任务相同。只换一个决定，陌生字段在第一次还是第二次核对后才值得写？"):r.push("24 单里有 18 单碰上陌生字段。只改库位码出现的次数，工时就跟着变。"),{left:n,right:i,lab:!0,prompts:r};if(e.kind==="rack"||t.kind==="rack")return r.push(e.kind===t.kind?e.tests.join(".")===t.tests.join(".")?"房号、次序和轮次都相同。重复运行会得到同一份记录。":"两张试验单都交给了相同的 272 台总机。看哪张能分清更多，若一样多，再数各自用了几次取消。":"交班试验单只检验事先列明的总机规则。另一张记录有没有提醒你漏掉了什么？"),{left:n,right:i,lab:!1,prompts:r};if(e.kind==="call"||t.kind==="call"){if(e.kind===t.kind){let s=["取消","人工复核","线路"].filter((a,o)=>(e.mask^t.mask)&1<<o);r.push(s.length?(s.length===1?"只改了":"一共改了")+s.join("、")+"。逐间听完，别忘了核对前台替谁划掉了几条任务。":"重放用的条件完全相同。试着撤掉一项，看两版还能不能被听出来。")}else r.push(e.kind==="shift"||t.kind==="shift"||e.kind==="lab"||t.kind==="lab"?"两篇都是演算。把「交付合格」和「能排除旧做法」分开查一遍。":"一边是模拟客房铃声，另一边是读者记录。现实中谁在替程序补漏？");return{left:n,right:i,lab:!1,prompts:r}}return e.kind==="shift"&&t.kind==="shift"?(r.push(e.mask===t.mask?"两张都按同一张表重放。重复一次不能算作新证据。":"单据没变，台账的早晚班互换。先比较交接时留下了哪几栏，再分别看写错和转交人工的张数。"),{left:n,right:i,lab:!1,prompts:r}):e.kind==="lab"&&t.kind==="shift"||t.kind==="lab"&&e.kind==="shift"?(r.push("一题问值不值得写下用例，一题问按哪些条件查旧例。两个题目里的数字不能合计。"),{left:n,right:i,lab:!1,prompts:r}):((e.kind==="lab"||t.kind==="lab"||e.kind==="shift"||t.kind==="shift")&&r.push("一个结果来自演算，另一个来自读者。先把演算里省略的条件写出来。"),n.kind==="story"!=(i.kind==="story")&&r.push("一页写的是发生了什么，另一页记的是同批数据。先找出它们能共同回答的那一句话。"),e.kind==="pair"&&t.kind==="pair"&&(e.count!==t.count&&r.push("任务总数不同。总工时与退回单数不宜直接相减。"),e.aim!==t.aim&&r.push("一页先看工时，另一页先看退回。先约定哪一项可以让步。"),e.aim===t.aim&&e.count===t.count&&r.push("任务数与首要目标相同。任务难度、执行人和验收规则是否也相同？")),!n.demo&&!i.demo&&e.kind!=="lab"&&t.kind!=="lab"&&n.first!==i.first&&r.push("有一页在看见结果前写下了判断，另一页是事后回看。请把这点留在结论里。"),(!r.length||e.kind==="story"&&t.kind==="story")&&r.push("找出一项能让两边都改变看法的事实。下一次由谁记录，什么时候能查到？"),{left:n,right:i,lab:!1,prompts:r})}var tl=["只人审","首次就写","再来才写","两种写法等时"],Ko=(e,t,n)=>Number.isInteger(e)&&e>=t&&e<=n,Zr=(e,t,n,i)=>e!==void 0&&/^\d{1,2}$/.test(e)&&Ko(+e,t,n)?+e:i;function fu(e,t,n=0){if(!Ko(n,0,24)||!Ko(t,0,16)||!Ko(e,1,18))throw RangeError("选取的条件超出了本表。");let{only:i,now:r,again:s}=Zi(t)[e-1],a=Math.min(r.minutes,s.minutes),o=a-i.minutes,c=o>n?0:r.minutes===s.minutes?3:r.minutes<s.minutes?1:2;return{k:e,cost:t,allow:n,pick:c,best:a,extra:o,minutes:[i.minutes,r.minutes,s.minutes],returns:[i.escaped,r.escaped,s.escaped]}}function ZM(e=0){let t=[0,0,0,0],n=[];for(let i=16;i>=0;i--)for(let r=1;r<=18;r++){let s=fu(r,i,e);t[s.pick]++,n.push(s)}return{cells:n,totals:t}}var $0=({pick:e,extra:t,best:n,allow:i})=>{let r=t<0?"还省 "+-t+" 分钟":t===0?"工时持平":"要多花 "+t+" 分钟";return e?`少退一单，${r}。${e===3?"两种写法都用 "+n+" 分钟。":t>0&&t===i?"正好用足你的额度。":""}`:`要少退一单，最快也要 ${n} 分钟，超过你给的上限 ${t-i} 分钟。`},U0=(e=0)=>{let{cells:t,totals:n}=ZM(e),i=27,r=32,s=d=>36+(d-1)*r,a=d=>20+(16-d)*i,o=["#816b38","#b73c1c","#124f4c","#124f4c"],c=d=>d?d===1?'<circle r="8"/><circle r="3" fill="#fcf9ec" stroke-width="0"/>':d===2?'<path d="M0 -9L9 0L0 9L-9 0Z"/>':'<path d="M0 -10L10 0L0 10L-10 0Z" fill="none" stroke-width="2.2"/><circle r="4.6" stroke="#b73c1c" fill="#b73c1c"/>':'<path d="M-6 -6H6V6H-6Z M-3 0H3" fill="none" stroke-width="1.7" />',l=Array.from({length:18},(d,h)=>`<path d="M${s(h+1)} 5V465" stroke-width=".8" stroke="#ad9d70" opacity=".24"/><text x="${s(h+1)}" y="485">${h+1}</text>`).join(""),f=Array.from({length:17},(d,h)=>`<path d="M21 ${a(h)}H594" stroke-width=".6" stroke="#687e74" opacity=".22" stroke-dasharray="2 3"/><text x="5" y="${a(h)+5}">${h}</text>`).join(""),u=t.map(({k:d,cost:h,pick:p})=>`<g transform="translate(${s(d)},${a(h)})" stroke="${o[p]}" fill="${o[p]}">${c(p)}</g>`).join("");return{ink:`<g fill="#43514a" font-family="Plex,monospace" font-size="14.6" text-anchor="middle">${l}${f}</g><g class="pattern">${u}</g>`,totals:n}};function F0(e,t){let n=36+32*(e-1),i=20+(16-t)*27;return`<g stroke="#932a13" fill="none" stroke-width="1.3"><path d="M${n} 465V${i+12} M20 ${i}H${n-13}" stroke-dasharray="3 3"/><circle cx="${n}" cy="${i}" r="13.1" stroke-width="2.3"/></g>`}function N0(e,t){return[Math.min(18,Math.max(1,1+Math.round((e*614-44)/32))),Math.min(16,Math.max(0,16-Math.round((t*500-20)/27)))]}var O0="-8 0 614 500";var du=[["一次",1,8,0],["第二次",2,8,0],["第六次",6,8,0],["愿多花 8 分钟",2,8,8]],uu=(e,t,n,i,r=0)=>`<label for="weave-${e}"><span>${t}<output for="weave-${e}"></output></span><input id="weave-${e}" type="range" aria-label="${t}，${n}" min="${r}" max="${i}" step="1"></label>`,jM=()=>`<div class="leaf-frame paper-room in-register loom">${Ft(-1)}
<main id="main" class="weave">
<div class="weave-intro">
<div class="quiet-index">教学演算　/　306 种情形</div>
<h1 tabindex="-1">少退一单，<br>愿多花多久？</h1>
<p>只人审，24 单用 96 分钟，退回 2 单。两种写法都只退 1 单。先挑用时较短的写法。如果工时超过了你给的上限，就只做人审。</p>
<div class="weave-cap">${uu("allow","我最多愿意多花","分钟",24)}</div>
<div class="weave-read" aria-live="polite" aria-atomic="true"></div>
<div class="revisit"><a id="to-slice" href="#leaf/duet">${E("ArrowLeft",16)} 把这组数带回折线图</a><button data-do="matrixKey">怎么算 ${E("Info",15)}</button></div>
</div>
<figure class="copper woven">
<figcaption class="weave-label"><span>每条用例用时 ↑ 分钟</span><span>库位码出现次数 →</span></figcaption>
<svg class="weft" viewBox="${O0}" role="img" aria-label="在 306 种工作条件下的选法，可用下方两根滑杆逐格读数。"><g class="threads"></g><g class="pinpoint"></g></svg>
<div class="zipper">${uu("cost","写一条","分钟",16)}${uu("k","库位码出现","次",18,1)}</div>
<div class="weave-types"></div>
</figure>
<div class="thread-route"><p>试试第二次。刚好要写新用例，工时反而上升。</p>${du.map(([e],t)=>`<button data-pick="${t}">${e}</button>`).join("")}</div>
</main>${xn()}</div>`;function B0(e){let t=e[4],n=e[5],i=Pn(t)&&Pn(n)?t+"/"+n:"play";return{body:jM(),title:"少退一单，愿多花多久",start:()=>{let r=Zr(e[2],1,18,2),s=Zr(e[3],0,16,8),a=0,o=-1,c=_(".weft"),l=(h,p,m)=>{let x=_("#weave-"+h);x.value=p,x.setAttribute("aria-valuetext",p+" "+m),x.style.setProperty("--fill",100*(p-Number(x.min))/(x.max-x.min)+"%"),_('output[for="weave-'+h+'"]').textContent=p+" "+m},f=()=>{if(o!==a){let{ink:m,totals:x}=U0(a);_(".threads").innerHTML=m,_(".weave-types").innerHTML=tl.map((g,T)=>`<div><i class="thread-t${T}"></i>${g} <b>${x[T]}</b></div>`).join(""),o=a}l("k",r,"次"),l("cost",s,"分钟"),l("allow",a,"分钟"),_(".pinpoint").innerHTML=F0(r,s);let h=fu(r,s,a),p=h.pick===3?"两种写法都可以":tl[h.pick];_(".weave-read").innerHTML=`<div><span>${s} 分钟 / 条　·　出现 ${r} 次</span><strong>${p}</strong></div><p>${$0(h)}</p><dl>${h.minutes.map((m,x)=>`<div><dt>${tl[x]}</dt><dd>${m} 分钟</dd></div>`).join("")}</dl>`,_("#to-slice").href="#leaf/duet/"+i+"/"+r+"/"+s,q("[data-pick]").forEach((m,x)=>m.setAttribute("aria-pressed",String(du[x].slice(1).join()===[r,s,a].join())))};_("#weave-cost").oninput=h=>{s=+h.target.value,f()},_("#weave-allow").oninput=h=>{a=+h.target.value,f()},_("#weave-k").oninput=h=>{r=+h.target.value,f()},q("[data-pick]").forEach((h,p)=>h.onclick=()=>{[,r,s,a]=du[p],f()});let u=null,d=h=>{if(h.pointerId!==u)return;let p=c.getBoundingClientRect(),[m,x]=N0((h.clientX-p.left)/p.width,(h.clientY-p.top)/p.height);r===m&&s===x||(r=m,s=x,f())};return c.onpointerdown=h=>{!h.isPrimary||h.button!==0||(u=h.pointerId,c.setPointerCapture(u),d(h))},c.onpointermove=d,c.onpointerup=c.onpointercancel=()=>u=null,f(),()=>u=null}}}$("matrixKey",()=>ot("leaf-help",ht("给一单退回划个上限","306 种情形　·　编者实验")+`<div class="fold-text">
<p>这张表沿用两封样信。每格是一批 24 单，18 单遇到陌生字段。横向改变其中同一种库位码的出现次数，纵向改变写一条用例所花的分钟数。点按图案或用两根滑杆读数。图下的数字是格数，不代表真实业务的概率。</p>
<h3>先选能少退一单的做法</h3>
<p>已知字段有错先记录。陌生字段可以首次就写，也可以第二次才写。两种都先人审，都只退一单。挑工时更短的那个，一样快就保留两种。只要它不超过 96 分钟加上你的额度，便采用它。否则只人审，退回两单。</p>
<h3>为什么只让多花 24 分钟？</h3>
<p>这张表里，两种写法中较快的那一种最多用 120 分钟。库位码出现两次、每条写 16 分钟时就有这笔开销。额度达到 24 分钟，所有格子都能少退一单。真实的容忍度要由你来定。</p>
<p>工时已含返工。额度反映你的偏好，不会再加进总工时。没有推算客户损失、未来复用、事故风险或因果效应。教学条件中，人审与复用不会出错，识别重复不计时。条件变化，结论需要重算。</p>
<p>回到原稿 ${rt(22,43,98,105)}</p></div>`));var z0="art/80fc4705be29228a0c.webp";var H0="art/10f107327ef02f116b.webp";var V0=e=>{let t=new Image;return t.src=e,t},ji=Math.PI,yi=ji/12,ia=(e,t)=>Math.sin(e*yi)*t,ra=(e,t)=>-Math.cos(e*yi)*t;function JM(e,t){let n=document.createElement("canvas");n.width=n.height=e;let i=n.getContext("2d");i.drawImage(t,0,0,e,e);let r=e/2.18;i.translate(e/2,e/2),i.scale(r,r);function s(o,c,l=.001){i.beginPath(),i.arc(0,0,o,0,ji*2),i.lineWidth=l,i.strokeStyle=c,i.stroke()}let a=i.createRadialGradient(0,-.1,0,.035,0,.4);a.addColorStop(0,"#163235bb"),a.addColorStop(1,"#081d22ed"),i.fillStyle=a,i.beginPath(),i.arc(0,0,.375,0,ji*2),i.fill(),i.strokeStyle="#c7ae6a45",i.lineWidth=84e-5;for(let o=0;o<43;o++){i.beginPath();for(let c=0;c<=420;c++){let l=c/420*2*ji,f=.33+.013*Math.cos(32*l+o*.24)+87e-5*o;i.lineTo(f*Math.cos(l),f*Math.sin(l))}i.stroke()}for(let o of[.313,.368,.372,.862])s(o,"#d6bc7a41");for(let o=0;o<24;o++)i.save(),i.translate(ia(o,.872),ra(o,.872)),i.rotate(yi*(o<=6||o>=18?o:o-12)),i.scale(.001,.001),i.fillStyle=o%3?"#edd9aa":"#fff0c4",i.textAlign="center",i.textBaseline="middle",i.font="500 49px Garamond, Times New Roman,serif",i.fillText(O(o+1),0,2),i.restore();return n}function KM(e,t){return e.miss?0:t?2:e.valid?1:e.useHuman?3:2}function tw(e,t,n){return(e===0?.672:.468)+(n?t.miss?.111:.01:at((t.time-1)/17,0,1)*.116)}var ew=(e,t,n,i)=>{let r=i>=0,s=r?e.steps[i]:e,a=r?t.steps[i]:t,o=l=>r?n?l.miss?"退回":"通过":l.time:n?l.escaped:l.minutes;return`<span class="lens-caption">${r?`${O(i+1)} · ${s.title}`:n?"退回单数":"总工时"}</span><div class="lens-totals ${r&&n?"words":""}"><b>${o(s)}</b><i></i><b>${o(a)}</b></div>
 <div class="lens-key"><span>外圈</span><span>内圈</span></div>
 <i class="lens-unit">${n?r?"客户验收":"单":"分钟"}</i>`};function G0(e,t){let n=et(),i=!1,r=0,s=!1,a,o,c,l=-1,f=e.getContext("2d"),u=V0(H0),d=V0(z0),h=_(".tally-lens"),p=_(".tally-equivalent"),m=[],x=[],g=0;function T(){let{a:S,b:C,blind:P}=o;h.innerHTML=ew(S,C,P,l);let R=l>=0,L=U=>R?P?U.miss?"退回":"通过":Li[U.kind]+"，"+U.time+" 分钟":P?U.escaped+" 单退回":U.minutes+" 分钟",D=(R?"第 "+(l+1)+" 单，"+S.steps[l].title+"。":"")+"外圈"+S.label+"，"+L(R?S.steps[l]:S)+"。内圈"+C.label+"，"+L(R?C.steps[l]:C)+"。";p.textContent=D,e.setAttribute("aria-label",D+" 左右键选择订单，回车查账。")}function b(S){S!==l&&(l=S,o&&T(),s&&o&&!r&&w(c))}function w(S){if(i||!s||!o)return;let C=e.width/2.18;f.setTransform(1,0,0,1,0,0),f.clearRect(0,0,e.width,e.width),f.drawImage(a,0,0),f.translate(e.width/2,e.width/2),f.scale(C,C),l!==-1&&(f.beginPath(),f.arc(0,0,.925,yi*(l-.5),yi*(l+.5)),f.arc(0,0,.414,yi*(l+.5),yi*(l-.5),!0),f.closePath(),f.fillStyle="#ffd77b48",f.fill(),f.beginPath(),f.arc(ia(l,.935),ra(l,.935),.012,0,2*ji),f.fillStyle="#ffedab",f.fill(),f.lineWidth=.0038,f.strokeStyle="#fed789",f.beginPath(),f.moveTo(ia(l,.406),ra(l,.406)),f.lineTo(ia(l,.832),ra(l,.832)),f.stroke());for(let R=0;R<48;R++){let L=R%24,D=R<24?0:1,U=m[R],F=x[R]||U,N=S>=c?1:at((S-g-L*13-D*50)/560,0,1),V=N===1?1:1-Math.exp(-6*N)*Math.cos(7.9*N),G=F.r+(U.r-F.r)*V,J=(L===l?.139:.11)*(D?.947:1),mt=ia(L,G),te=ra(L,G);f.save(),f.translate(mt,te);let W=f.createRadialGradient(.012,.018,0,.012,.018,J*.64);W.addColorStop(0,"#020303fa"),W.addColorStop(.44,"#050505b8"),W.addColorStop(1,"#01010100"),f.fillStyle=W,f.fillRect(-J*.7,-J*.7,J*1.55,J*1.55),U.color===0&&(f.beginPath(),f.arc(0,0,.05,0,ji*2),f.strokeStyle="#ffab6c",f.lineWidth=.0015,f.stroke()),F.color!==U.color&&N<.5&&(f.drawImage(d,F.color*144,D*144,144,144,-J/2,-J/2,J,J),f.globalAlpha=N*2),f.drawImage(d,U.color*144,D*144,144,144,-J/2,-J/2,J,J),f.restore()}f.beginPath(),f.arc(0,0,.914,0,2*ji);let P=f.createLinearGradient(-.76,-.63,.82,.41);[[0,"#fffac315"],[.18,"#fff9d512"],[.28,"#ffe8b30c"],[.4,"#ffefb400"],[.7,"#ffe8b500"],[.94,"#f9e5bc0e"],[1,"#fff6d600"]].forEach(([R,L])=>P.addColorStop(R,L)),f.fillStyle=P,f.fill()}function y(S){r=0,!i&&(w(S),S<c&&(r=requestAnimationFrame(y)))}function A(S,C,P=!1,R=!1){let L=!o;o={a:S,b:C,blind:P},x=m,m=[S,C].flatMap((D,U)=>D.steps.map(F=>({r:tw(U,F,P),color:KM(F,P)}))),L&&(x=m.map((D,U)=>({color:2,r:U<24?.672:.468}))),g=performance.now(),c=R||n?g:g+918,l=-1,T(),cancelAnimationFrame(r),r=0,s&&y(g)}function v(){if(i||!s)return;let S=Math.min(1840,Math.max(620,Math.round(e.getBoundingClientRect().width*Math.max(2,devicePixelRatio))));e.width===S&&a||(e.width=e.height=S,a=JM(S,u),o&&w(c))}let k=new ResizeObserver(v);k.observe(e),Promise.all([u.decode(),d.decode(),document.fonts.ready]).then(()=>{i||(s=!0,v(),o&&y(performance.now()))}).catch(()=>{e.classList.add("dial-disabled")});let I=S=>{let C=e.getBoundingClientRect(),P=(S.clientX-C.left)/C.width-.5,R=(S.clientY-C.top)/C.height-.5,L=Math.hypot(P,R);return L>.177&&L<.476?(Math.round(Math.atan2(P,-R)/yi)+24)%24:-1};return e.onpointermove=S=>{S.pointerType!=="touch"&&b(I(S))},e.onpointerleave=()=>{e.matches(":focus-visible")||b(-1)},e.onclick=S=>{let C=I(S);C>=0&&b(C),t(C)},e.onkeydown=S=>{S.key==="ArrowRight"||S.key==="ArrowLeft"?(S.preventDefault(),S.stopPropagation(),b(l<0?S.key==="ArrowRight"?0:23:(l+(S.key==="ArrowRight"?1:23))%24)):S.key==="Escape"?b(-1):(S.key===" "||S.key==="Enter")&&(S.preventDefault(),t(l))},e.onblur=()=>b(-1),e.onfocus=()=>{e.matches(":focus-visible")&&l<0&&b(0)},{update:A,drop(){i=!0,cancelAnimationFrame(r),k.disconnect()}}}var W0=()=>({part:0,guess:-1,k:1,policy:3}),sa=null,aa=null,bi,tn,ft,oa=()=>ft.part===3?[1,ft.policy]:ft.part===2?[1,3]:[0,3],q0=()=>`<button data-do="wReset" class="reset-wager">${E("RotateCcw",15)} 重新押一次</button>`,hu={all:Va(3,0),test:Va(3,1),wait:Va(4,1)},X0=()=>location.hash==="#leaf/trial"||location.hash==="#leaf"&&!bt().length,pu=e=>`<em>${e}</em>`;function nw(){let[e,t]=oa().map(i=>tn[i]),n=t.minutes-e.minutes;return`<p class="work-diff" aria-live="polite"><strong>${n===0?"工时持平":(n>0?"多用 ":"少用 ")+Math.abs(n)+" 分钟"}</strong><span>退回${Ga(e.escaped,t.escaped,"单")}</span></p>`}function Q0(){let e=ft.k,t=ft.policy===4,n=t?hu.wait:hu.test,i=tn[4].minutes-tn[3].minutes;return`${nw()}<p class="w-caveat">和只人审比，${t?"等一次再写":"每次都写"}从第 <b>${n}</b> 次出现起才省时。${t?e===1?"只写出错的订单号，工时刚好持平。":i<0?"这批比立即写少用 "+-i+" 分钟。":i>0?"这批立即写反而少用 "+i+" 分钟。":"两种写法工时相同。":"改用最初的甲作对照，门槛却是第 <b>"+hu.all+"</b> 次。"}</p>`}function Y0(){let{part:e,guess:t,k:n,policy:i}=ft,r=`<div class="lesson-index"><i></i>教学演算 <span> / </span> ${O(e+1)} <small>— 04</small></div>`,s=(o,c)=>`<button data-do="wStep:${c}" class="primary">${o}${E("ArrowRight",19)}</button>`,a=e?`<button class="step-back" data-do="wStep:${e-1}">${E("ArrowLeft",16)} 上一步</button>`:"";return e===0?`${r}<h1 tabindex="-1">少退了 ${pu(19)} 单，<br>就更省时吗？</h1>
 <p class="lesson-lede">同一批 24 单，甲等客户退回再补救。乙遇到陌生字段先交人核对，出错或核对过就写成用例，下次先测。</p>
 <div class="choose-claim"><p>把写用例的时间也算上，你猜乙会<span>……</span></p>
 <div>${bs.map((o,c)=>`<button data-do="wGuess:${c}" ${t===c?'aria-pressed="true"':""}>${o} ${E("ArrowUpRight",16)}</button>`).join("")}</div></div>
 <p class="lesson-low">用时可以逐单核对。${ft.guess!==-1?"上次猜的是「"+bs[ft.guess]+"」。":"先选一次，看看账会怎么变。"}</p>`:e===1?`${r}<h1 tabindex="-1">乙多花了<br>${pu(36)} 分钟。</h1>
 <p class="lesson-lede">你猜乙会${bs[t]}。甲用了 204 分钟，乙用了 240 分钟。乙写了 19 条用例，这一批只复用了 1 次。</p>
 <p class="lesson-ask">乙还多做了一件事。<br>如果保留人审，单独拿掉用例呢？</p>
 <div class="w-turn">${s("只拿掉用例",2)} ${a}</div>`:e===2?`${r}<h1 tabindex="-1">用例只多拦下<br>${pu(1)} 单退回。</h1>
 <p class="lesson-lede">只开人审，退回已从 20 单降到 2 单，只用 96 分钟。再添用例，退回降到 1 单，多花 144 分钟。</p>
 <p class="lesson-ask">假如明天，这些陌生字段又来了呢？</p>
 <div class="w-turn">${s("让同一字段再来",3)}<button data-do="wSplit" class="w-inline">换个拆法 ${E("ArrowUpRight",14)}</button></div>
 <div class="lesson-low">${a}</div>`:`${r}<h1 class="question-last" tabindex="-1">再来几次，才值得？</h1>
 <p class="lesson-lede">仍是 24 单。18 单涉及陌生字段。只改库位码出现的次数，其余陌生字段各出现一次。比较时两组都先人审。</p>
 <div class="w-setting">
 <label for="repeat-n">库位码出现 <output id="repeat-k" for="repeat-n">${n} 次</output></label>
 <input id="repeat-n" type="range" min="1" max="18" step="1" aria-label="库位码出现次数" value="${n}" style="--fill:${(n-1)/17*100}%" data-sweep="y">
 <div class="w-policies"><button data-do="wPolicy:3" aria-pressed="${i===3}">首次就写</button><button data-do="wPolicy:4" aria-pressed="${i===4}">再来才写</button>
 <button data-do="wRules" class="explain" aria-label="说明规则">${E("Info",17)}</button></div>
 </div>
 <div class="w-outcome">${Q0()}</div>
 <div class="w-turn">${St("夹进书里","wAttach")}<button data-do="wSplit" class="w-inline">看五种做法 ${E("ArrowUpRight",14)}</button></div>
 <div class="lesson-low">${a}<span>仅保存演算　·　<a href="#leaf/duet">叠读两封样信 ${E("ArrowUpRight",14)}</a></span></div>`}function Z0(){let[e,t]=oa().map(a=>tn[a]),n=ft.part===0,i=n?"甲 · "+e.label:e.label,r=n?"乙 · "+t.label:t.label,s=a=>n?a.escaped+" 单退回":a.minutes+" 分钟";return`<div class="rim-caption"><div><span>外圈</span>${i}<em>${s(e)}</em></div><i></i><div><span>内圈</span>${r}<em>${s(t)}</em></div></div>
 <button data-do="wInspect" class="tally-key">${n?"<u></u>朱珠代表退回，浅色珠代表通过":"<u></u>朱珠为退回，珠子越靠外越耗时"} <i></i> 点珠查账 ${E("ArrowUpRight",15)}</button>`}function j0(){return ft=M.wager?{...M.wager}:W0(),tn=Di(ft.part===3?ft.k:1),`<div class="leaf-frame nocturne" data-part="${ft.part}">${Ft(0)}
 <main class="night-bench" id="main"><div class="night-page">${Y0()}</div>
 <div class="movable">
 <div class="tally-well">
 <canvas class="tally" width="1080" height="1080" tabindex="0" role="button" aria-label="逐单核对两种做法"></canvas>
 <span class="tally-equivalent visually-silent"></span>
 <div class="tally-lens" aria-hidden="true"></div></div>
 <div class="dial-notes">${Z0()}</div>
 </div></main>
 <footer class="night-foot"><button data-do="wRules">${E("Info",17)} 计时规则与依据</button>
 <span id="again">${ft.part?q0():"同批任务　·　两套做法　·　逐单计时"}</span><a href="#leaf/write">带自己的事来写 ${E("PenLine",16)}</a></footer></div>`}function la(e=!1){tn=Di(ft.part===3?ft.k:1),M.wager={...ft},lt(),sa.dataset.part=ft.part;let[t,n]=oa().map(i=>tn[i]);if(e){_("#repeat-k").textContent=ft.k+" 次",_(".w-outcome").innerHTML=Q0();let i=_("#repeat-n");i.value=ft.k,i.setAttribute("aria-valuetext",ft.k+" 次"),i.style.setProperty("--fill",(ft.k-1)/17*100+"%"),q(".w-policies button[aria-pressed]").forEach((r,s)=>r.setAttribute("aria-pressed",String(ft.policy===s+3)))}else _(".night-page").innerHTML=Y0(),_("#again").innerHTML=ft.part?q0():"同批任务　·　两套做法　·　逐单计时",_(".night-page h1").focus({preventScroll:!0}),et()||_(".night-page").animate([{opacity:.3,transform:"translateY(7px)"},{opacity:1,transform:"none"}],{duration:340,easing:"cubic-bezier(.16,.7,.25,1)"}),innerWidth<861&&scrollTo({top:0,behavior:"instant"});_(".dial-notes").innerHTML=Z0(),aa.update(t,n,ft.part===0,e)}function el(e=-1){bi=e>=0&&e<24?e:0;let[t,n]=oa().map(o=>tn[o]),i=t.steps[bi],r=n.steps[bi],s=ft.part===0,a=(o,c)=>`<div class="spindle-row">
 <div><b>${o.label}</b><i>${c.miss?"客户退回":"验收通过"}</i></div>
 ${s?"":`<p>${Li[c.kind]}${c.learn?"，写入用例":""}${c.valid?"，调用第 "+c.origin+" 单的记录":""}</p><small>${Ha(c)} ＝ ${c.time} 分钟</small>`}
 </div>`;ot("spindle",ht("第 "+O(bi+1)+" 单　"+i.title,"逐单核对")+`<div class="spindle-paper">
 <div class="order-ink"><small>原始字段</small><em>${i.raw}</em>${E("ArrowRight",17)}<small>应交付</small><em>${i.expected}</em><small>${typeof i.expected=="string"?"文本":"数字"}</small></div>
 ${a(t,i)}${a(n,r)}
 <p>${s?"先猜总工时。揭晓后可以回来看这一单的时间明细。":"这一单截至当前的累计工时为 "+i.minutes+" 和 "+r.minutes+" 分钟。"}</p>
 <div class="minute-steps"><button data-do="wOrder:-1" ${bi===0?"disabled":""}>${E("ChevronLeft",17)} 上一单</button><label><span class="visually-silent">选择订单号</span><select id="order-pick">${t.steps.map((o,c)=>`<option value="${c}" ${c===bi?"selected":""}>${O(c+1)}　${o.title}</option>`).join("")}</select></label><button data-do="wOrder:1" ${bi===23?"disabled":""}>下一单 ${E("ChevronRight",17)}</button></div>
 </div>`),_("#order-pick").onchange=o=>el(+o.target.value)}function iw(){let{k:e,part:t}=ft,[n,i,r,s]=tn,a=t===3?e:1,o=(c,l)=>`退回${Ga(c.escaped,l.escaped,"单")}，用时${Ga(c.minutes,l.minutes)}`;ot("w-explain",ht("先动哪一步，差别很大","同一批 24 单")+`<div class="fold-text">
 <p>库位码出现了 ${a} 次。用例的作用取决于拿什么作对照。下表的每一行都从空白记录开始。</p>
 <table class="what-if"><thead><tr><th>做法</th><th>总分钟</th><th>退回</th><th>写入</th><th>复用</th></tr></thead>
 <tbody>${tn.map(c=>`<tr><th>${c.label}</th><td>${c.minutes}</td><td>${c.escaped}</td><td>${c.learned}</td><td>${c.reused}</td></tr>`).join("")}</tbody></table>
 <h3>先有人审，再加用例</h3><p>从「先人审」到「人审并写」，${o(i,s)}。</p>
 <h3>先有用例，再加人审</h3><p>从「只写用例」到「人审并写」，${o(r,s)}。</p>
 <p>两条路径都从「只补救」走到「人审并写」，合计${o(n,s)}。单独环节的差额会随起点改变。两者合用时可能互相替代，也可能互相补足。</p>
 <h3>再来才写</h3><p>${Ec[4][1]} 次数只用当时已见到的信息，统计次数本身的开销没有另算。</p>
 <p>只比较这 24 单，还没有把流失、信任或未来批次算进来。对照读 ${rt(42,43,98)}</p></div>`)}$("wRules",()=>ot("w-explain",ht("一单怎样计时","演算假设　·　编者设计")+`<div class="fold-text">
 <p>同一批 24 单，起初有 2 个订单号、4 个商品数量和 18 个各不相同的陌生编码。每单只核对一个字段。订单号和编码要保留前导零，数量需要转为数字。</p>
 <h3>五项时间相加</h3>
 <p>每单基础 1 分钟。退回补救加 9 分钟，先交人审加 3 分钟，写一条用例加 8 分钟，调用旧用例回测加 1 分钟。按总工时计，不估算排队或并发。先人审和用例一旦生效，都假定能判断正确。</p>
 <p>初始处理一律转数字。先人审只拦陌生字段。若有同类用例则直接回测，不重复人审。延后写入时，只依靠已经出现过的字段做判断。</p>
 <h3>边界从哪里来</h3>
 <p>原稿第 22、43、98 页给出经验复用与分账的线索。订单、工时和结果均为教学设定。原稿没有给出本演算的次数门槛。</p>
 <div>${rt(22,43,98,105)}</div>
 <p>进入平行实验，可另外改变人工核对、字段策略或单条用例的成本。</p>
 <a href="#replay" class="alink">进入平行实验 ${E("ArrowUpRight",16)}</a></div>`));$("wInspect",()=>el());$("wOrder",e=>{el(bi+Number(e)),_('.minute-steps button[data-do="wOrder:'+e+'"]')?.focus({preventScroll:!0})});$("wSplit",iw);$("wGuess",e=>{ft.guess=+e,ft.part=1,Q(1),la()});$("wStep",e=>{ft.part=+e,Q(3+ +e),la()});$("wPolicy",e=>{ft.policy=+e,la(!0),Q(+e)});$("wReset",()=>{ft=W0(),la()});$("wAttach",()=>{let e=bt().find(t=>!t.received&&t.record.kind==="lab"&&t.record.guess===ft.guess&&t.record.k===ft.k&&t.record.policy===ft.policy);if(e){Ut(Ht(e.record.id));return}Ne({v:be,id:cn(),kind:"lab",from:22,to:98,when:Yt(),parent:"",guess:ft.guess,k:ft.k,policy:ft.policy})});function J0(){sa=_(".nocturne"),aa=G0(_(".tally"),el);let[e,t]=oa().map(n=>tn[n]);return aa.update(e,t,ft.part===0),sa.oninput=n=>{n.target.matches("#repeat-n")&&(ft.k=Number(n.target.value),la(!0))},()=>{sa.oninput=null,aa.drop(),aa=null,sa=null}}var ig=e=>e?"二":"一",rw=e=>e?(e>0?"多 ":"少 ")+Math.abs(e)+" 分钟":"同样久",sw=e=>e.policy===3?"首次就写":"再来才写",K0=(e,t,n)=>{let i=n?`<button data-reprint="${t}">看样信 ${E("Expand",15)}</button>`:`<a href="${Ht(e.id)}">读原页 ${E("ArrowUpRight",15)}</a>`;return`<div class="dyad">
 <button class="take-letter" data-first="${e.k}" aria-pressed="false">
 <span>其${ig(t)}　·　${e.k} 次</span>
 <em>${rw(e.time)}</em>
 <small>${sw(e)}　/　${e.newTime} 分钟</small></button>
 ${i}</div>`},xu=(e,t="")=>`<h1 class="${t}" tabindex="-1">${e}</h1>`,aw=(e,t,n,i)=>`<main id="main" class="duet-desk">
 <div class="compare-intro">
 <div class="quiet-index">${i?"两封样信":"叠读两页"}　/　教学演算</div>
 ${xu("写成用例，<br>几次能省时？")}
 <p class="double-body">${n[0]}每条用例写 8 分钟，和只人审比，两封信都少退一单。</p>
 <div class="double-source">${K0(e,0,i)}${K0(t,1,i)}</div>
 <div class="go-weave">点数字还原条件。<a href="#leaf/map">试算 306 种情形 ${E("ArrowUpRight",14)}</a></div>
 <div class="change-price">
 <label for="duet-price">每写一条用例 <output id="price-cost" for="duet-price"></output></label>
 <input type="range" id="duet-price" step="1" min="0" max="16" value="8" aria-label="每写一条用例所用分钟">
 <div class="price-steps"><button data-rate="0">0 分钟</button><button data-rate="8">还原 8 分钟</button><button data-rate="16">16 分钟</button></div></div>
 </div>
 <section class="copper" aria-label="总工时随出现次数变化的折线图">
 <div class="copper-head"><div><span>工时</span><small>分钟</small></div><button class="plate-note close-measure" aria-pressed="false">${E("Search",15)} 放大 96 分钟附近</button><button class="plate-note" data-do="plateKey">图怎么读 ${E("Info",15)}</button></div>
 <div class="print-stack">
 <svg viewBox="0 0 784 407" class="register" aria-hidden="true"></svg>
 </div>
 <div class="compare-field">
 <label for="duet-repeat">库位码出现 <output id="freq" for="duet-repeat"></output></label>
 <input id="duet-repeat" type="range" value="${t.k}" min="1" max="18" aria-label="库位码出现的次数">
 </div>
 <div class="cost-lines" aria-live="polite" aria-atomic="true"></div>
 <div class="compare-tips"></div>
 </section>
 </main>`,jr=(e,t)=>`<div><dt>${e}</dt><dd>${H(t)}</dd></div>`;function tg(e,t,n){let i=[jr(e.demo==="rack"?"验收目标":e.demo==="shift"?"查表规则":e.demo==="call"?"检验假设":"写下的判断",e.bet)];return e.kind==="story"?i.push(jr(e.demo?"演算判读":"亲历者的判断",e.summary||ei[e.event])):(i.push(jr("如何核对",e.count+" 单　·　"+In[e.aim])),i.push(jr("工时与退回",`${e.oldTime} → ${e.newTime} 分钟，${e.oldFails} → ${e.newFails} 单`))),i.push(jr("留下的记录",e.proof)),i.push(jr("还不知道",e.doubt||"未写下")),`<article class="double-item">
  <div class="context-pair"><span>其${ig(t)}　·　${fn(n)}${n.on?"":"　·　已取下"}</span><span>${e.when}</span></div>
  <canvas width="1120" height="432" data-proof="${t}" aria-hidden="true"></canvas>
  <div class="double-issue">${rt(e.from,e.to)}<b>${e.judgment}</b></div>
  <h2>${H(e.name)}</h2>
  <dl>${i.join("")}</dl>
  <div class="double-foot"><a href="${Ht(e.id)}">读原页 ${E("ArrowUpRight",15)}</a>
  <a href="#leaf/reply/${e.id}">接着这一页写 ${E("PenLine",15)}</a></div>
 </article>`}var ow=(e,t,n,i)=>`<main id="main" class="meeting">
 <div class="context-heading">
 <div><div class="quiet-index">叠读　/　两张续页</div>
 ${xu("说的是同一件事吗？")}</div>
 <div class="context-why">${n.map(r=>`<p>${r}</p>`).join("")}</div>
 </div>
 <div class="facing">${tg(e,0,i[0])}${tg(t,1,i[1])}</div>
 <p class="ink-mini">并排阅读保留两份记录各自的条件。相同的页码只说明关注同一处原稿，仅凭这两页无法判定哪种解释成立。</p>
 </main>`,lw=()=>`<main class="lost-pair" id="main"><div class="quiet-index">叠读　/　手边只有一页</div>${xu("需要两张不同的续页。")}<p>有一张可能已删除，或保存在另一本书里。可以先收一页，也可以直接看两封教学样信。</p><div class="paper-actions"><a class="primary" href="#leaf/receive">收一页 ${E("ArrowRight",18)}</a><a href="#leaf/duet">读两封样信 ${E("ArrowUpRight",15)}</a></div></main>`;function rg(e){let t=e.length===2||e[2]==="play",n=t?L0.map(d=>({record:d})):e.slice(2,4).map(d=>Rt(d)),i=n.length===2&&n[0]&&n[1]&&n[0].record.id!==n[1].record.id,r=i?D0(...n.map(d=>d.record)):null,{left:s,right:a,lab:o,prompts:c}=r||{},l=i?o?aw(s,a,c,t):ow(s,a,c,n):lw(),f=`<div class="leaf-frame paper-room in-register">${Ft(-1)}${l}${xn()}</div>`;return{title:i&&o?"两封信，三种做法":"叠读两页",body:f,start:()=>{if(!i)return()=>{};if(!o)return q(".double-item canvas").forEach((h,p)=>{let m=p?a:s;ui(h.getContext("2d"),0,0,h.width,h.height,m.from,m.to,m.tone,2)}),()=>{};let d=t?3:4;return hw(n,Zr(e[d],1,18,a.k),Zr(e[d+1],0,16,8),t?"":"/"+n[0].record.id+"/"+n[1].record.id)}}}var nl=e=>52+(e-1)*41.65,vu=(e,t)=>t?363-(e-64)*5.45:363-.873*e,mu=(e,t,n=!1)=>e.map(({k:i,[t]:r},s)=>(s?"L":"M")+nl(i).toFixed(1)+","+vu(r.minutes,n).toFixed(1)).join(" "),ca=["only","now","again"],cw=["只人审","首次就写","再来才写"],gu=["#827545","#b83c20","#0d4c50"],eg=e=>{let t=(e?[64,80,96,112,128]:[0,96,192,288,384]).map(r=>`<g transform="translate(0 ${vu(r,e)})"><text y="5" x="35" text-anchor="end">${r}</text><line x1="50" y1="0" x2="766" y2="0" stroke="#263826" stroke-opacity=".25" stroke-dasharray="${r!==(e?64:0)?"1.5 5":"0"}"/></g>`).join(""),n=Zi().map(({k:r})=>`<g transform="translate(${nl(r)},0)"><text class="mark-k" x="0" y="393" text-anchor="middle">${r}</text><line x1="0" y1="18" x2="0" y2="366" stroke="#8e8466" stroke-opacity=".14"/></g>`).join(""),i=Array.from({length:17},(r,s)=>`<path d="${mu(Zi(s),"now",e)}" fill="none" stroke="#ab4524" stroke-width="1.02" opacity=".37"/> <path d="${mu(Zi(s),"again",e)}" fill="none" stroke="#195353" stroke-width=".68" opacity=".34"/>`).join("");return`<defs><clipPath id="copper-frame"><rect x="43" y="9" width="732" height="355"/></clipPath></defs>${t}${n}<g clip-path="url(#copper-frame)">${i}<g fill="none">${ca.map((r,s)=>`<path id="mode-${s}" stroke="${gu[s]}" stroke-dasharray="${s?"0":"7 5"}" stroke-width="${s?3.3:2.2}"/>`).join("")}</g></g><g id="indicator"></g>`},fw=(e,t,n)=>e===0?`<rect x="-5.2" y="${t-5.2}" width="10.4" height="10.4" fill="#f9f5e8" stroke="${n}" stroke-width="2.5"/>`:e===1?`<circle cx="0" cy="${t}" r="6.4" fill="${n}" stroke="#fffbef" stroke-width="2"/>`:`<path d="M0 ${t-7.8} l7.8 7.8 -7.8 7.8 -7.8 -7.8Z" fill="${n}" stroke="#fff9ed" stroke-width="2"/>`,uw=e=>`<b>${e.minutes}<small> 分</small></b><em>${e.escaped} 单退回</em>`;function ng(e){return e.length?e.join("、")+" 次":"本批没有"}function dw(e,t,n){let i=cu(e,"now"),r=cu(e,"again"),s=`比只人审省时的范围　<b>首次就写</b> ${ng(i)}，<b>再来才写</b> ${ng(r)}。`;return r.length>1?s+=" 第二次才触发写入，刚省下的时间又用掉了。":t===16&&n===8?s+=" 试着把 8 调到 10，原来的结论还成立吗？":t===16&&n===10?s+=" 同是 16 次，首次就写从省下 6 分钟变为多花 2 分钟。":s+=" 这里只算 24 单，未计将来。",s}function hw(e,t,n,i){let r=_(".register"),s=_("#duet-repeat"),a=_("#duet-price"),o=-1,c=t,l,f=null,u=!1;r.innerHTML=eg(u);let d=(x,g,T)=>{x.value=String(g),x.setAttribute("aria-valuetext",g+" "+T),x.style.setProperty("--fill",100*(g-Number(x.min))/(Number(x.max)-Number(x.min))+"%")},h=(x,g)=>{if(c=x,g!==o){o=g,l=Zi(o);for(let[A,v]of ca.entries())_("#mode-"+A).setAttribute("d",mu(l,v,u));d(a,o,"分钟"),_("#price-cost").textContent=o+" 分钟"}d(s,c,"次"),_("#freq").textContent=c+" 次",_(".go-weave a").href="#leaf/map/"+c+"/"+o+i;let T=l[c-1],b=_("#indicator"),w=ca.map(A=>vu(T[A].minutes,u));b.setAttribute("transform",`translate(${nl(c)} 0)`);let y=A=>w.filter((v,k)=>Math.abs(w[A]-v)<14&&k!==A);b.innerHTML=`<line x1="0" x2="0" y1="13" y2="366" stroke="#273f39" stroke-opacity=".83" stroke-width="1.24"/><path d="M-5 4 L5 4 0 11Z" fill="#243534"/>${ca.map((A,v)=>{if(w[v]<9)return`<path d="M-6 18 L0 8 6 18Z" fill="${gu[v]}"/>`;let k=y(v),I=w.slice(0,v).filter(S=>Math.abs(S-w[v])<14).length;return`<g transform="translate(${k.length?(I-k.length/2)*15:0} 0)">${fw(v,w[v],gu[v])}</g>`}).join("")}`,q(".take-letter").forEach(A=>A.setAttribute("aria-pressed",String(c===+A.dataset.first&&o===8))),q(".mark-k").forEach((A,v)=>A.classList.toggle("here",c===v+1)),_(".cost-lines").innerHTML=ca.map((A,v)=>`<div><span><i></i>${cw[v]}</span>${uw(T[A])}</div>`).join(""),_(".compare-tips").innerHTML=dw(l,c,o)},p=_(".close-measure");p.onclick=()=>{u=!u,p.setAttribute("aria-pressed",String(u)),p.innerHTML=E("Search",15)+(u?" 回到整张图":" 放大 96 分钟附近"),r.innerHTML=eg(u);let x=o;o=-1,h(c,x),et()||r.animate([{opacity:.45},{opacity:1}],{duration:280})},h(t,n);let m=x=>{let g=r.getBoundingClientRect(),T=at(1+Math.round(((x.clientX-g.left)*784/g.width-nl(1))/41.65),1,18);c!==T&&h(T,o)};return r.onpointerdown=x=>{x.button===0&&x.isPrimary&&(f=x.pointerId,r.setPointerCapture?.(f),m(x))},r.onpointermove=x=>{f===x.pointerId&&m(x)},r.onpointerup=r.onpointercancel=()=>f=null,s.oninput=()=>h(+s.value,o),a.oninput=()=>h(c,+a.value),q("[data-rate]").forEach(x=>x.onclick=()=>h(c,+x.dataset.rate)),q("[data-reprint]").forEach((x,g)=>x.onclick=()=>To(e[g].record,!0)),q(".take-letter").forEach((x,g)=>x.onclick=()=>{h(+x.dataset.first,8),Q(2+g),innerWidth<=880&&r.closest(".copper").scrollIntoView({block:"start",behavior:et()?"instant":"smooth"})}),et()||r.animate([{opacity:.1,transform:"translateY(12px)"},{opacity:1,transform:"none"}],{duration:610,easing:"cubic-bezier(.16,.84,.21,1)"}),()=>{f=null}}$("plateKey",()=>ot("leaf-help",ht("两封信放在同一张图上","叠读　·　教学演算")+`<div class="fold-text">
 <p>一列是一批 24 单。其中 18 单含陌生字段。横向从左到右，只把其中 1 至 18 个字段换成库位码，其余各不相同。纵向是完成每批的总分钟数。点按或横拖图面，逐列读数。</p>
 <h3>认准三种记号</h3>
 <p>方块与虚线为只人审。圆点与朱线为第一次就写。菱形与青线为陌生字段到第二次才写。三个记号靠得很近时略微左右错开，仍表示同一列。比较看数字，不能用交点估算半次。</p>
 <p>每一条淡线都重放了完整的 24 单，每条用例分别用 0 到 16 分钟写完。拖动写入工时，一对淡线就会加深。两封信的原始数据保持不变。放大时纵轴只看 64 至 128 分钟，超出上沿用向上箭头标记，图下保留完整数字。</p>
 <h3>每一笔工夫</h3>
 <p>每单基础 1 分钟，退回补救另加 9 分钟，人审加 3 分钟，调用用例加 1 分钟，写入时间由你设定。三种做法都先拦住陌生字段。两种写法都立即记录已知字段的错误。假定人审和复用均不出错，发现重复本身不计时。只记录这批工时和退回，未给信任、未来复用和流失估价。</p>
 <p>演算由编者设计。相关原页 ${rt(22,43,98,105)}</p>
 <button class="side-ink" data-do="special:leaf/trial">逐单查看每条 8 分钟的演算 ${E("ArrowUpRight",15)}</button></div>`));var sg=()=>/^#leaf(?:\/|$)/.test(location.hash);function ag(){let e=location.hash.slice(1).split("/"),t=e[1];if(X0())return{body:j0(),start:J0,title:"一批订单的两本账",night:!0};if(t==="fifth")return wp(e);if(t==="tone")return Fp(e);if(t==="time")return _m(e);if(t==="call")return _0(e);if(t==="shift")return I0(e);if(t==="map")return B0(e);if(t==="duet")return rg(e);if(t==="receive")return{body:up(),start:dp,title:"收一页"};if(t==="write"||t==="reply"||t==="workshop"||t==="chapter")return{body:ep(e),start:ip,title:"写给下一次"};let n=t==="folio"?Rt(e[2]):t?null:$s()[0]||bt()[0];return n?{body:ap(n),start:()=>op(n),title:"我的续页"}:{body:lp(),start:cp,title:"续页夹"}}function og(e,t){return`<div class="maker-line" role="group" aria-label="Made by Karma 郑 · Powered by GPT-6.3 Astra">
  <button type="button" class="maker-stamp k-seal" aria-label="点亮 Karma 郑的朱印"><span aria-hidden="true" class="k-rest"></span><span aria-hidden="true" class="k-point"></span><span aria-hidden="true" class="k-light"></span><span aria-hidden="true" class="k-body"><img alt="" src="${e.replaceAll('"',"%22")}" width="1000" height="1000" draggable="false"><span class="k-gold"><span class="k-silk"></span></span></span></button>
  <span class="maker-by" lang="en">Made by</span>
  <img class="maker-name" alt="Karma 郑" width="2048" height="505" src="${t.replaceAll('"',"%22")}" draggable="false">
  <span class="maker-tech" lang="en"><span>Powered by</span> <b>GPT-6.3 Astra</b></span>
</div>`}var lg=e=>`<svg aria-hidden="true" viewBox="-2 -1 ${e.w+4} ${e.h+3}" fill="currentColor">${e.outline}</svg>`;function cg(e,{state:t,title:n,proof:i,seal:r,autograph:s,site:a}){let o=t.last>0&&t.visited.length<8,c=e?.partner,l=c?`#leaf/duet/${e.id}/${c.id}`:"#leaf",f=c?"叠读这两页":e?"回到我的续页":"翻到第 124 页";return`<div class="cover-view press-cover">${or(!0,!0,a)}
 <div class="press-arrival" aria-hidden="true"><div>${E("Mail",38,1.15)}<b>读一封来信</b><span>松开预览　·　由你决定是否夹入</span></div></div>
 <main id="main" class="frontispiece">
 <div class="press-title">
 <div class="press-rubric"><i></i>AI 原生时代的商业创新课 <span>檀林 主讲</span></div>
 <h1 tabindex="-1"><span class="visually-silent">缘起经济学</span>${n}</h1>
 <div class="press-subtitle" lang="en">Dependent Origination Economics</div>
 <div class="press-epigraph">${c?`第 ${e.from} 页和第 ${e.to} 页之间，<br>留下了两种不同的判断。`:e?`${e.kind==="lab"||e.demo?"试过的那一笔，留在了书里。":e.received?"书里有一页来信。":"有一页，来自你。"}<br>它牵起了第 ${e.from} 页和第 ${e.to} 页。`:"讲义写到第 <em>123</em> 页。<br>下一页，发生在你这里。"}</div>
 <div class="press-actions"><a href="${l}" class="primary">${f}${E("ArrowRight",21,1.4)}</a>
 <a href="#${o?t.last:1}" class="begin-book">${E("BookOpen",19,1.45)}${o?"继续阅读":"从头读起"}</a></div>
 ${og(r,s)}
 </div>
 <div class="press-sculpture">
  <div class="paper-show" role="group" aria-label="翻动立体书，点纸面查看讲义，点红色书签进入续页。也可用下方页标翻页。">
   <div class="cast" aria-hidden="true"></div>
   <img class="first-proof" decoding="sync" draggable="false" src="${i}" alt="一百二十三页原稿，墨青和纸白交叠成双环，一条朱色书签从交点伸出。">
   <canvas class="mobiletype" aria-hidden="true"></canvas>
   <svg class="held" viewBox="0 0 1000 800" aria-hidden="true"></svg>
   <div class="leaf-callout" hidden></div>
  </div>
  <div class="browse-slot">
    <div class="page-title-bar"><button class="browse-previous" title="前一页" aria-label="前一页">${E("ChevronLeft",16)}</button>
    <button class="browse-open" aria-label="拖动翻页 点开原稿，打开第 1 页"><span>拖动翻页</span><i></i>点开原稿</button>
    <button class="browse-next" title="后一页" aria-label="后一页">${E("ChevronRight",16)}</button></div>
    <div class="page-comb"><div aria-hidden="true"></div><input class="scrub" type="range" min="1" max="124" step="1" value="1" aria-label="翻动书页，回车打开" aria-valuetext="第 1 页"></div>
  </div>
 </div>
 </main>
 ${lr(0)}
 </div>`}var fg="art/baf8d1e2c2915c491a.svg";var ug="art/1a41fd54cc098c32cc.svg";var dg="art/97e024328ac47d4ae2.webp";var pw=lg(vo.title),gg=Array.from({length:Yi},(e,t)=>{let{at:n}=wn(t);return[[-1,-1],[0,-1],[1,-1],[-1,0],[0,0],[1,0],[-1,1],[0,1],[1,1]].map(([i,r])=>n(i,r))}),mw=[[0,1,4],[0,4,3],[1,2,5],[1,5,4],[3,4,7],[3,7,6],[4,5,8],[4,8,7]];function hg(e,t,n){let i=-8,r=0;for(let s=0;s<Yi;s++){let a=gg[s],[o,c]=qr(a[4],n);if(Math.abs(e-o)>.145||Math.abs(t-c)>.17)continue;let l=a.map(f=>qr(f,n));for(let[f,u,d]of mw){let h=l[f],p=l[u],m=l[d],x=p[0]-h[0],g=p[1]-h[1],T=m[0]-h[0],b=m[1]-h[1],w=x*b-g*T;if(Math.abs(w)<1e-7)continue;let y=((e-h[0])*b-(t-h[1])*T)/w,A=(x*(t-h[1])-g*(e-h[0]))/w;if(y<-.007||A<-.007||y+A>1.007)continue;let v=h[2]+y*(p[2]-h[2])+A*(m[2]-h[2]);v>i&&(r=s+1,i=v)}}if(!r&&e>.52&&t>.48&&e<.88&&t<.81){let s=[[.535,.5],[.62,.61],[.7,.64],[.775,.62],[.82,.65],[.845,.775]];if(s.some(([a,o],c)=>{if(!c)return!1;let[l,f]=s[c-1],u=a-l,d=o-f,h=at(((e-l)*u+(t-f)*d)/(u*u+d*d),0,1);return Math.hypot(e-l-u*h,t-f-d*h)<.035}))return 124}return r}function xg(e){return cg(e,{state:M,title:pw,proof:dg,seal:fg,autograph:ug})}function il(e,t){return gg[t-1].map(i=>qr(i,e)).sort((i,r)=>r[2]-i[2])[0].map((i,r)=>+(i*(r?800:1e3)).toFixed(1))}function pg(e,t){if(!t)return"";let[n,i]=il(e,t.from),[r,s]=il(e,t.to),a=Math.hypot(r-n,s-i),o=(r+n)/2,c=(s+i)/2,l=at(o+(s-i)/3.4,50,950),f=at(c-(r-n)/3.4-60,50,750),u=a>90?`M${n},${i} Q${l},${f} ${r},${s}`:`M${n},${i} c-115,-175 120,-140 ${r-n},${s-i}`,d=t.partner,h=a>90?`M${n},${i} Q${at(o-(s-i)/5,48,955)},${at(c+(r-n)/5+52,58,750)} ${r},${s}`:`M${n},${i} c-82,94 82,115 ${r-n},${s-i}`,p=d?`<path d="${h}" fill="none" stroke="#fff9e6" stroke-width="4.7" stroke-opacity=".79"/><path d="${h}" fill="none" stroke="#8c4319" stroke-width="2.4" ${d.opposed?'stroke-dasharray="8 5"':""}/>`:"",m=(x,g)=>`<circle cx="${x}" cy="${g}" r="6.5" fill="#c34224" stroke="#fff9e6" stroke-width="2.2"/>`;return`${p}<path d="${u}" fill="none" stroke="#fff9e6" stroke-opacity=".55" stroke-width="4.8"/><path d="${u}" fill="none" stroke="#c34224" stroke-width="2.5" ${t.opposed?'stroke-dasharray="8 5"':""}/>${m(n,i)}${m(r,s)}`}var mg=e=>e===124?"第 124 页 · 读者续页":K[e-1]?.title||"";function vg(e=null){let t=_(".press-cover"),n=_(".paper-show"),i=_(".mobiletype"),r=_(".held"),s=_(".first-proof"),a=_(".browse-slot"),o=_(".scrub"),c=_(".browse-open"),l=_(".leaf-callout"),f=et(),u=0,d=0,h=0,p=0,m=0,x=!1,g=!1,T=0,b=0,w=-1,y=0,A=null,v=Wr(0,0,0),k,I=!1,S=-1,C=[],P=(W,dt,Tt,Nt)=>{W.addEventListener(dt,Tt,Nt),C.push(()=>W.removeEventListener(dt,Tt,Nt))},R=()=>{let W=n.getBoundingClientRect().width,dt=Math.max(360,Math.min(2300,Math.ceil(W*Math.max(1.68,Math.min(devicePixelRatio,2.4)))));i.width!==dt&&(i.width=dt,i.height=Math.round(dt*.8)),D()};function L(W){if(y=0,g||document.hidden||x)return;if(!k){r.innerHTML=pg(v,e);return}w<0&&(w=W);let dt=S<0?16:Math.min(70,W-S);S=W,f||I||Z.open?u=1:u=at((W-w)/2250,0,1);let Tt=1-(1-u)**3,Nt=f?1:1-Math.exp(-dt/106);if(d+=(p-d)*Nt,h+=(m-h)*Nt,Math.abs(d-p)<6e-4&&(d=p),Math.abs(h-m)<6e-4&&(h=m),v=Wr(d-.185*(1-Tt),h+.103*(1-Tt),-.047*(1-Tt)),k.draw(v,{selected:T,hover:b,open:Math.sin(u*Math.PI),wave:u*1.32-.16,t:Math.PI*u,from:e?.from||0,to:e?.to||0,shine:Tt*.7+d}),e&&(r.innerHTML=pg(v,e)),T){let[Sl,qt]=il(v,T);l.style.left=at(Sl/10,12,87)+"%",l.style.top=at(qt/8,6,97)+"%"}n.classList.contains("has-model")||n.classList.add("has-model"),(u<1||d!==p||h!==m)&&D()}function D(){!y&&!g&&(y=requestAnimationFrame(L))}function U(W){if(!W){c.innerHTML="<span>拖动翻页</span><i></i>点开原稿",c.setAttribute("aria-label","拖动翻页 点开原稿，打开第 1 页"),o.value="1",o.setAttribute("aria-valuetext",mg(1)),a.classList.remove("has-focus");return}let dt=mg(W);c.innerHTML=`<span>P. ${O(W)}</span><i></i><b>${H(W===124?"读者续页":dt)}</b>${E("ArrowUpRight",14)}`,c.removeAttribute("aria-label"),o.value=String(W),o.setAttribute("aria-valuetext","第 "+W+" 页，"+dt),a.classList.add("has-focus"),a.style.setProperty("--page-percent",(W-1)/123*100+"%")}function F(W,dt=!1){if(T===W&&b===0){U(W);return}if(T=W,b=0,I=!0,l.hidden=!W,W){l.textContent="P. "+O(W);let[Tt,Nt]=il(v,W);l.style.left=at(Tt/10,12,87)+"%",l.style.top=at(Nt/8,6,97)+"%"}U(W),dt&&W&&Q((W-1)%7),D()}function N(W=T||1){if(W===124){location.hash="leaf";return}F(W),ye("page:"+W)}function V(W){let dt=n.getBoundingClientRect();return[(W.clientX-dt.left)/dt.width,(W.clientY-dt.top)/dt.height]}function G(){A||(p=m=b=0,U(T),D())}let J=W=>F(((T||o.valueAsNumber||1)+W+123)%124+1,!0);P(_(".browse-previous"),"click",()=>J(-1)),P(_(".browse-next"),"click",()=>J(1)),P(o,"input",()=>F(o.valueAsNumber)),P(o,"focus",()=>{T||F(o.valueAsNumber)}),P(o,"keydown",W=>{(W.key==="Enter"||W.key===" ")&&(W.preventDefault(),N()),W.key==="Escape"&&(W.preventDefault(),F(0))}),P(c,"click",()=>N()),P(s,"dragstart",W=>W.preventDefault()),P(n,"pointerdown",W=>{if(W.button!==0||!W.isPrimary)return;I=!0;let[dt,Tt]=V(W),Nt=hg(dt,Tt,v);A={x:dt,y:Tt,index:Nt||T||1,scrubbing:!1,chosen:Nt},n.setPointerCapture?.(W.pointerId)}),P(n,"pointermove",W=>{if(!W.isPrimary||Z.open)return;let[dt,Tt]=V(W);if(A){if(!A.scrubbing&&Math.abs(dt-A.x)<.014)return;A.scrubbing=!0,n.style.cursor="grabbing",f||(p=at((dt-A.x)*.53,-.4,.4),m=at((Tt-A.y)*.5,-.19,.19)),F(at(A.index+Math.round((dt-A.x)*102),1,124)),D();return}if(W.pointerType==="touch")return;let Nt=hg(dt,Tt,v);f||(p=.07*(dt-.5),m=.06*(Tt-.5)),n.style.cursor=Nt?"pointer":"grab",b!==Nt&&(b=Nt,U(b||T)),D()}),P(n,"pointerup",W=>{if(!A||!W.isPrimary)return;let dt=A;A=null,n.style.cursor="grab",!dt.scrubbing&&dt.chosen?N(dt.chosen):dt.scrubbing||F(0),G()}),P(n,"pointercancel",()=>{A=null,G()}),P(n,"pointerleave",G),P(document,"visibilitychange",()=>{document.hidden||(I=!0,D())}),P(i,"webglcontextlost",()=>{k=null,v=Wr(0,0,0),n.classList.remove("has-model"),D()});let mt=new ResizeObserver(R);mt.observe(n);let te=new IntersectionObserver(([W])=>{x=!W.isIntersecting,x||D()});return te.observe(n),R(),Jo(i).then(W=>{if(g){W?.drop();return}W&&(k=W,D())}).catch(W=>{}),()=>{g=!0,cancelAnimationFrame(y),mt.disconnect(),te.disconnect();for(let W of C)W();k?.drop(),i.getContext("webgl2")?.getExtension("WEBGL_lose_context")?.loseContext()}}var fa=[["工单何时能创造第二次价值？",[[64,"从一线看起","客服能够先听到故障。把岗位表换成信息流图，谁最早知道真相，谁又能改掉下一版产品？"],[12,"拆开因、缘、果","修复能力一直都在。把一个可重现的错例带给有权限修改程序的人，这个连接何时发生？"],[20,"调出下一次","单子关闭是行动的终点。去下一次发布之前找一找，上一次的输入和预期结果还在吗？"],[62,"保存被纠正的理由","专家说「这里的零不能删」。把这句话拆成适用字段、反例、责任人和复核时间，才有机会供别人重复使用。"],[43,"把收益拆成三本账","交付、成本、资产各看一行。眼前节省的分钟数，有没有抵掉核对、建规则和维护的支出？"],[98,"寻找真正回流的证据","一份测试放进了文件夹。打开下次执行日志，找到它被调用、曾经报错、改变行动的证据。"],[100,"测一次迁移","同事接手下一份工作时，能否照着规则独立重做？继续追问它能不能帮助生出新的规则。"],[120,"分开两种证明","用例留下是运行层的进展。客户因此减少返工、愿意再次购买，才可能出现商业层的证据。把两次验证分开记录。"]]],["为什么把企业看成关系？",[[6,"先看三把尺子","用财报、组织规模与传统估值比较两家企业。它们能不能告诉你，哪家下周会少犯一次同样的错？"],[9,"把五项质疑变成问题","资源还稀缺吗，过程能回到均衡吗，决策真是理性的吗？边际成本和固定资产又在哪些行业仍然重要？"],[10,"改换观察对象","把「公司有哪些资源」改写成「一次结果依赖哪几条连接」。价值生成的过程随之出现。"],[11,"拿掉一个条件","同一模型拿掉上下文、工具、授权或人的目标，还能完成原来的任务吗？逐项移除，比抽象讨论能力更容易查证。"],[16,"换位检验","同样的人、流程和资金，换到另一张网中，行为与贡献可能变化。哪些判断依赖原来的位置？"],[29,"从个人走到协作","把关于人才、流程、战略位置、智能体与竞争的五条命题，逐条翻译成能观察到的反馈。"],[39,"组织真的需要随时重组吗？","固定组织可能妨碍项目协作，也能保存责任和长期经验。团队散开之后，下一轮还能从哪里接上？"],[61,"再回到战略","让一次一线差错沿职能与业务单元向上传递。只有当它反复指向同一个问题，才值得重审商业模式。"]]],["原型能跑，何时值得推广？",[[48,"先把演示和结果分开","产出一份文件是一种能力。客户是否少做了返工，是另一个问题。需要取得哪一项可观察结果？"],[51,"允许先用手工验证","如果人工试跑都没有证据表明值得做，把流程产品化会让什么东西被更快地放大？"],[53,"先写终止条件","在第一单之前约定预期、对照、样本量、观察期和停止条件。结果出来后再改标准，验证会失去意义。"],[40,"点名三位责任人","谁定义任务，谁能授权，谁决定结果可以被接受？三种角色可以由同一个人承担，但每一次裁决都要能追溯。"],[55,"把回路交给主体","看看这八项条件里缺了哪一项。若交付和核算都不能独立完成，先把单元缩小。"],[56,"画出一次错误的范围","把身份、数据、工具、预算、时间和日志写成可执行的边界。异常发生时，先停下还是继续试？"],[107,"让试验走过时间","冻结基线后先隔离并行。低大修率只能说明一部分情况，再看失败资产、例外和误判。"],[121,"从现场取得证据","把工作坊的六步作为人员安排来读。哪一天工程师应该回到现场，核对旁路结果和真实业务之间的差异？"]]],["人在哪些地方必须做判断？",[[35,"先看到任务","把重复转换和业务判断拆开。程序可以统一格式，却不能自己决定两组编号能否相互代替。"],[38,"说清楚想要的结果","写一段意图，再找一个例外让它失败。谁负责判断这个例外值得被放大，谁能要求重新定义意图？"],[63,"分辨三个时刻","回路断裂时接入示范，表现饱和时加入新条件，方向分岔时重选目标。同一位专家在做三种不同的事。"],[71,"检查谁在做最后的筛选","机器可以生成许多候选案例，但判断什么值得收进训练集，需要明确的标准和最终责任人。"],[75,"在建议之前留下一版","先写下自己相信什么和否决条件，再读建议。哪些新证据改变了你的立场？哪些只是更顺耳的措辞？"],[79,"能力可以转交多少？","教师模型的表现能否被小模型保留，需要在实际任务上测试。能力迁移与权限转移必须分别决定。"],[87,"谁的身份在行动？","设备、服务与人的账户不能混在一起。发生例外时，应当能追到是谁、用什么范围的权限做了哪一步。"],[88,"常驻、会诊和交人","把这三种去向放回同一条流程。数据能否离开、能力是否足够和谁可以签字，分别设一道判断。"]]],["先加算力，还是先修反馈？",[[13,"区分四个命题","关系改变贡献，旧资产帮助生成，时间让规则失效，连接又可能带来非线性变化。先找最缺证据的一项。"],[20,"观察一圈需要多久","多给计算资源，能让反馈更快回到行动吗？如果实际瓶颈在人工改判迟迟没有记录，新增算力只能加快前半程。"],[42,"把投入和结果拆开","记录有效智力投入、验收通过率、专家改判率和经验复用率。四项指标一起看，才能发现增加尝试是否改善结果。"],[91,"定位到方程的一项","资源是 C，能力是 H，已积累的资产是 M。把想做的改动写到对应位置，再看生成能不能覆盖损耗。"],[101,"别遗漏起点","γ 描述已有资产对生成的影响。即便超过 1，也要看现有存量是否跨过了门槛。"],[104,"识别组织摩擦","流程要整套重写时，先追踪哪些接口没有复用，哪些审批没有改变结果。把原因和笼统的「效率低」分开。"],[105,"用反例检查门槛","课件强调 25% 的耗散警戒值。回到方程，把 A 和 M 一并改变，观察高耗散时净生成是否仍可能为正。"],[106,"检验投放次序","先打通经验回流，再看摩擦和能力，最后评估要不要追加资源。这是课件建议的试验顺序，仍需用真实结果判断。"]]],["复用变多，利润就更高吗？",[[25,"谁拥有反馈？","交付一次服务，留下的经验能否用于下一位客户？取得反馈的权利、保密义务和交付方式都影响复用。"],[46,"把一个比值拆开","Token ROI 只回答模型消耗的效率。人工复核、工具、返工和错误成本，落在了谁的账上？"],[43,"对照成本账与资产账","可以在当期多花时间做一条用例。只有后来的复用节省超过这笔成本，它才有了正的工时回报。"],[94,"项目交付后的损失","基座迭代后，原来的部署与规则还剩多少？把可迁移模块和一次性定制分别列出。"],[95,"增长之外的损耗","产品传播得快，仍会受平台、市场、渠道变化影响。下一批用户能否以相近成本触达和留住？"],[96,"给判断加上时间戳","把续约率、付费增长、融资与外部事件写成下一次复查的清单。企业故事不能代替业务记录。"],[103,"看清经营位置","卖工具、直接交付结果、自营业务，谁的反馈更直接，谁承担错误损失？不要仅凭业务名称指定递归指数。"],[119,"保留两套观察","关系与反馈揭示了财务快照可能遗漏的变化。再把观察带回现金、成本与风险，才能检验复用有没有经营价值。"]]],["首单之后，还要验证什么？",[[28,"从尚无产品的时点问起","如果出资人押注的是学习能力，应要求查看哪一轮失败、改判和再次验证的记录？"],[109,"把初创团队看成一个单元","选择一个可以反复观察的结果。第一次付费发生时，有哪个旧假设获得了支持？"],[110,"记录事件的时点","把每次改变判断的证据钉在时间轴上。财报没有更新的几个月，结论仍可能被推翻。"],[112,"把证据写成增量","种子估值提供起点。事件增量改变的是相对增长，不同事件的增量从哪里来，仍需单独说明。"],[113,"沉默与反证分开","还没来得及测复购，与已经确认客户不复购，会让人做出不同的判断。模型分别以零和负贡献表示。"],[115,"沿表核算","前三项累计 0.60，六项累计 1.75。用未舍入的指数重算一次，再把第四项改成负值。"],[118,"问清 3.2 倍从哪里来","停止验证与继续验证的差距来自后三项增量之和。若证据不独立，不能简单照搬课件权重。"],[120,"资金回流之后","更高估值可能改变获得资源的条件。只有资金实际到位、投入下一轮并产生新的证据，两个环才真正接上。"]]]],_g=["#replay","#1/essay","#8/checklist","#5","#6/contrast","#3/token","#7"],yg=["把订单跑两遍","回到因缘果","做八项判别","分配四项请求","试一组反例","算一笔全成本","重算六个月"];var bg=["智启未来•心驭AIAI原生时代的商业创新课AI原生企业的转型路径和估值模型2026年12月9日・北京未来买验室FUTURELAB智启未来・心驭AIAI原生时代的商业创新课AI原生企业的转型路径和估值模型·2026年12月9日·北京","檀林北大汇丰商学院创新创业中心实践导师未来实验室创始人&首席未来学家海创汇首席生态官•前微软加速器-北京CEO，曾经孵化超过230+科技类创业企业还曾担任北京大数据研究院首席生态官，12301国家智慧旅游公共服务平台CSO，北京大学智慧城市研究中心的研究员，甲骨文Oracle大中华区商业智能渠道总监，Apple苹果公司中国区市场总监，等职务。檀林北大汇丰商学院创新创业中心实践导师未来实验室创始人&首席未来学家海创汇首席生态官•前微软加速器.北京CEO，曾经孵化超过230+科技类创业企业•还曾担任北京大数据研究院首席生态官，12301国家智慧旅游公共服务平台CSO，北京大学智慧城市研究中心的研究员，甲骨文Oracle大中华区商业智能渠道总监，Apple苹果公司中国区市场总监，等职务。","缘起经济学～AI时代的价值范式缘起经济学～AI时代的价值范式","为什么诺奖得主，业内大咖，500强企业CTO蜂拥加入Anthropic，成为普通MTS？YYCombinator>>〉AlAnthropicIfthecurrenthiringtrendcontinues,theshareofjuniortechnicalhiresatAnthropiccouldfallto0%bymid-2027.HeadcountActuat-•Straighe-EnetrendOpenrelesHEESON（50%rangelTechnicaldepartmentsGoogleDeepMindFFOUNDERSAlANTHROPICPROJECTEDTomBlomfieldjoinsAnthropicLoleWufLObICIOWBIOWUGIG20%Juniorhireshit0%#Jun2027s0%range:Nar-Oct2027JuniorheadcounrhitsO%#Jul202880%range:Jan2028-Mly2029JOHNJUMPER-ANTHROPICNobelLaureateJohnJumperJumpstoAnthropicfromGoogle'sDeepMind0%202520252025200202202Jul2028coodle,DeebW!uGInubefoWUEULObICLLOWWOPELFEITLGSKEOMMAOWIDEOpenAlco-founderAndrejKarpathyjoinsAnthropicTotueYUrLobIC传统经济学问错了问题—一它不是问「这些人为什么离开」，而是假设「这些人应该留下」。为什么诺奖得主，业内大咖，500强企业CTO蜂拥加入Anthropic,成为普通MTS?","名相的解构：CTO、CEO、诺贝尔奖是工业时代为分配权力、建立层级发明的「名相」。80%Anthropic内部由Claude生成的代码比例递归的涌现：当工程师从「写代码」变为「指挥和审查AI写代码」，技术方向由递归回路涌现。「CTO」失去了指涉对象，正如「马车夫」在自动驾驶时代失去意义。人才的价值显现于其参与的缘起密度。","财报的尺子组织的尺子估值的尺子$100MC20%3X$100M（•20%报表完全相同，为何估值差3倍？差异在闭合回路的密度，不在当期数字。一人公司超1600万家（占比27.4%）。当竞争对手变成『1个人+200个数字员工』，你的护城河在哪？市场不再为当期快照定价，已全面转向为『动态积分』与『递归资产』定价。用20世纪的尺子，量不了21世纪。","哲学内核跃迁：从「实体与拥有」走向「关系与涌现」组织非实体：是缘起条件的临时聚合。今日与明日之投资部，已是不同条件。缘起经济学核心立场：一切现象无自性。价值非存量：在关系网络中涌现。尽调报告的价值不在知识库，而在流转激发的递归判断。人才非资产：是递归回路中的节点。能所界限消融，人机协同概念需被超越。AI原生转型=从「拥有一控制」范式向「参与一涌现」范式的彻底跃迁。","核心公理：一切现象无自性，唯依因缘条件而生起。②依因缘而生：公司是聚合的临时形态。聚合的质量与流速，决定其存续。无自性：公司、价值、头衔没有独立不变实体。离开所在网络，立刻失去定价权。3性空虚无：这是一套可计算、可操作的产业分析底层框架。实体企业（TraditionalEntity）3100.分析的正确单位是「链路」，不是「实体」。","传统经济学解释失效稀缺性（SCARCITY）X静态均衡理性人（STATICEQUILIBRIUM）X（RATIONALACTOR）X边际成本递増（INCREASINGMARGINALCOST）X固定资产本位（FIXEDASSETSTANDARD）XAI正在逐一瓦解这五大假设，现有框架无法解释当下商业现象。我们需要一套全新解释框架。","缘起经济学（DependentOriginationEconomics）AI为什么天然符合缘起？（四层空性）商业不是实体竞争，价值不是拥有企业不是组织而是因缘聚合而是生成而是关系商业时本质，不再是占有世界，而是在不断变化的因缘中，持续创造。","AI的四层“空性”：能力、资源、形态与意义皆依外缘而起意义空模型生成的只是符号。业务意义取决于外缘（专业规范、人类目标与共识）。形态空AI是API、插件还是独立App？形态取决于外缘（客户流程、数据边界）。资源空算力与数据仅是成本。成为生产要素取决于外缘（任务牵引、场最承接）。本体空基础模型只有参数分布，无固定意志。能力显现取决于外缘（对齐目标、提示词、上下文）。","商业结果不再有单一“第一因”，而是条件网络协同涌现因（基础条件）已经存在的能力与资源（如技术、资本）。提供可能性。缘（触发与连接）场景、时机、关系与规则。完成触发与聚合。少问“谁单独创造了价值”，多问“哪些关键连接让结果发生”。果（商业现象）新产品、新交易、新组织。可被观察的价值生成。","缘起经济学四个核心概念关系本体Va=f（G,i）价值不取决于你“是谁”，取决于你“连接了什么”。加速折旧8'（t）>0递归生成OF系统的能力本身，是其自身增长率的输入。越转越快，无收敛机制。非线性涌现J2Y0p220“停下来”就是“滑下去”。存量被系统性高估，流量被低估。节点耦合强度是超线性的。协作质量第一次成为可设计的数学受量。缘起经济学四个核心概念","AI原生企业的工程闭环：递归资本动力学M｜资产留下什么？->策路与工作流，世界模型，預测一祝满记录观察指标：资产复用率，版本存量P｜位置连接哪里？->外部验证器，真实业务，专家接口观察指标：接口数，真实反馍来源V=（MxDxP）（1+r）tD｜流速回流多快？->结果回流时滞，预测校准速度观察指标：回流周期，准入比例r｜递归ACD是否复利？->更新被保留，边际成本下降观察指标：验收通过率，边际成本价值不只在占有多少模型，而在这些条件能否形成高耦合学习回路。AI原生企业的工程闭环：递归资本动力学","工业时代关于组织的四个隐含物理假设已发生结构性崩塌公司：实体→过程过去：边界清晰，资产可归属，有围墙与门菜。现在：产品同时是生产者，代码训练模型，模型再写代码，边界不可定义。人才：资产→网络位置过去：技能如仓库库存，可定价、可傭存。现在：价值不来自你「拥有」什么，而来自你处于何种交互网络位置。资本：存量→回路过去：资本可积累、可继承、可坐吃山空。现在：价值在于回路转速，闲置算力迅速折旧，塞进递归回路才产生增值。价值：内嵌→涌现过去：价值凝结于实体产品，经财务报表计量。现在：未来现金流不是被「预测」出来的，而是被回路网络「生成」出来的。RECURSIVELOOP","传统经济学（自性）缘起经济学（空性）公司是实体人才是资产价值是效用资本是存量公司是缘起场人才是参与的缘起密度价值是递归位置资本是Token流动当假设事物具有「自性」时，传统经济学在AI时代即告失效。","认知重构：从“实体占有”到“缘起生成”肖世界观切换竞争价值企业护城河实体世界观主体对抗，抢占并守住份额。可确权、收购、封存的静态存量。边界清晰、结构稳定的封闭组织。独占稀缺资源，建立防御高墙。竞争价值企业缘起世界观调度因缘，重组条件与连接。在交互与需求响应中持续生成的动态事件。由信任、供需与协作构成的开放关系网络。护城河维系高质量连接，提升网络韧性。","企业形态的第三次大演化工业时代（IndustrialEra）互联网时代（InternetEra）AI时代（AlEra）lill企业像机器（MACHINE）•标准化、可控、可拆解企业像网络（NETWORK）。连接化、分布式、节点协同企业像生命系统（LIVINGSYSTEM）•自适应、自学习、自演化真正发生革命的，从来不是工具升级，而是生命形态升级。企业第一次开始拥有“成长能力”。","生命的本质：不是形态，是演化能力破除常识误区生命三大核心特征持续学习（ContinuousLearning）✕生命=会运动✕生命=结构复杂持续感知（ContinuousSensing）持续演化（ContinuousEvolving）AI加持下，企业第一次完整符合生命钓定义。",'原创模型：企业生命环（ENTERPRISELIFELOOP）企业从“机器"变为“生命"的核心运行机制感知（Sense）=AIAgent演化（Evolve）=EOS（演化操作系统）行动（Act）=Workflow（工作流）学习（Learn）=LLM（大语言模型）记忆（Memory）=Knowledge（知识体系）企业第一次拥有了完整的数字神经系统。',"经验型企业（ExperienceEnterprise）“DavidSilver：智能的来源正在从“人类标注”转向“经验生成”。99-DavidSilver数据资产（DataAssets）↓经验资产（ExperienceAssets）↑记录过去随着时间折旧依赖人类标注创造未来随着运行复利自主经验生成企业核心资产从「数据资产」彻底转向「经验资产」。","经验复利（ExperienceCompound）：生命型企业的终极引擎3.经验2.反馈4.知识工业时代：机器越用越旧，资产持续折旧。1.每一次试错（行动）核心：组织资产2.反馈4.知识AI时代：企业越运行越聪明，能力持续复利。3.经验每一次业务动作与用户交互，都在沉淀为不可复制的组织经验。3.经验","MERCORPLATFORMAl-DrivenVetting&MatchingEAAS（Expert-asd-Service）RLHF&ModelA-Seruice）MMERCORAITALENT30,000+EXPERTSSpecializedHumanIntelligenceLEADINGAILABSModelEvaluationMercorraises$350Mata$10BvaluationMercor'splatformconnectsglobalAltalentHigh-FidlettyData&Judgmenttocompanies,enablingefficient,scalablenuman-in-the-loopmodelimprovement.为什么一家成立仅3年，从数据标法起家初创企业能有这么高的侦傅？为什么一家成立仅3年，从数据标注起家的初创企业能有这么高的估值？","Product&TractionMMERCORNestedS-CurvesMercor本质是在交易关系密度H，构建了一个可复用的专家网络递归资本，一层网络长出多层业务，驱动嵌套S曲线爆发式增长。InnovationWindowInnovationwindowAIRecruiterHumanDataLabellingTimeQuarterlyPayoutsinNewMarketplacesInnovationWindowEAAS（ExpertasaService）EAAS(ExpertasaService)Mercor本质是在交易关系密度H，构建了一个可复用的专家网络递归资本，一层网络长出多层业务，驱动嵌套S曲线爆发式增长。","无法做到“越做越轻、越做越聪明”，就是在做逆时代的生意THELINEARTRAP卖人天：边际成本不递减，规模效应为零。经验随人员离职而清零。THEPARADIGMSHIFT-AaaS&PATTERNCAPITALISM认知本体（CognitiveOntology）：客户为认知替代与结果付费。ZEROSCALEEFFECT复利飞轮：服务客户—▶提升认知密度→交付成本永久下降→建立指数级壁垒。卖座位（传统Saas）：客户买而不用，续费靠催收，本质只是牧率插件。核心资产：隐性知识被提栋为可交易的模式资本（PatternCapital）。核心洞察：传统AI仅作为工具插件，无法改变商业本质；真正的AI原生企业是在打造一台能自我积累资产的有机机器。","JeffDeanisleavingafter27yearstoco-foundDiscoveryLoop-anAl-for-sciencecompany.He'stakingaDeepMindVPandaGoogleBrainco-founderwithhim.JeffDeanGoogkeSemkrFellorr&SVPGoogleDeepAindVPGoogleBrainCo-founderDiscoveryLoopAI-forascienceSCIENTIFICDISCOVERYACCELERATEDA+SCIENCEBREAKTHROUGHSREAL-WORLDIMPNCTVCCETEBVIED","JunyangLinf@JustinLin610alifeupaate:istartedanewcompanycalledPragmatik（p7k）Labs（语用科技）inshanghai,focusingontheresearchofnext-generationagentsacrossdigitalandphysicalworlds.thankstoGaorongVenturesandHSG（红杉中国&高榕创投）forco-leadingthisround,andtoTencent（腾讯）andShanghaiEngineFund（上海未来产业基金）forthesupport.@pragmatik_Labs・一份生活更新：我在上海创立了一家名为Pragmatik（p7k）Labs（语用科技）的新公司，专注于跨数字和物理世界下一代智能体的研究。感谢高瓴创投和HSG（红杉中国&高榕创投）共同领投本轮融资，以及腾讯（腾讯）和上海未来产业基金（上海EngineFund）旳支持。@pragmatikLabs•新公司估值130亿IragmatikAgentsfordigitalandphysicalworlds阿里AI大牛Kの林俊旸创W","▶recursive8位联合创始人AlexeyDosovitskiyCaimingXiongJeffCluneJoshTobin6.5亿美元融资递归自我改进AI接管繁琐科研RichardSocherTimRocktaschelTimShi46.5亿美元估值・暂无产品YuandongTian目标：具备5万名博士能力的自主训练系统・现在约在0.5-2/10我们正从隐身模式中走出，押注于自我进化的AI为什么这家还没有正式对外产品发布的公司，可以这么值钱？为什么这家还没有正式对外产品发布的公司，可以这么值钱？","解释框架：缘起经济学的五大定律定律（Law）定律一：人才机制定律二：核心竞争力定律三：价值定位定律四：AI与智能体定律五：文明竞争传统认知误区（OldView）人才是资产与静态履历流程是线性的执行管道战略在于“拥有“绝对的资源存量AI是被动使用的工具竞争是实体的资源对撞系统论重构（NewView）人才是递归回路中的节点（价值显现于缘起密度）流程是持续自校正闭环回路（决定网络密度与流速）战略在于“处于”高耦合的关系位置AI作为缘起链自我驱动的生灭循环本身竞争本质是网络条件耦合度的竞争（协同质量之争）","旧范式争夺实体，新范式经营连接1.头衔皆空，链路定价。2.护城河空，流速为垒。3.价值不在物，在网。4.AI非节点，是网本身。5.胜负在耦合，不在占有。旧范式争夺实体，新范式经营连接","MAAU最小自主智能体单元&主权AIMAAU最小自主智能体单元&主权AI",'硅谷十万大裁员背后的逻辑：从“学历导向”转向“能力导向”---从竞争“人力”到竞争“算力”资深员工默会知识（如客户关系管理、跨部门协调）在AI时代更显稀缺。微软研究显示，在需要情感智能和批判性思维的场景中，人类不可替代性溢价达28%。这种价值转移倒逼企业重新评估人才标准。Deloitte.Harvardstudy（Aug31,2025）"GenerativeAlasSeniority-BiasedTechnologicalChange：EvidencefromU.S.ResumeandJobPostingData”JuniorsvsSeniorsALLJOBTITLESCHANGING！logsize2015912016912017a1201891Juniors202tq1Quarter硅谷十万大裁员背后的逻辑：从“学历导向”转向“能力导向”---从竞争“人力”到竞争“算力”资深员工的默会知识（如客户关系管理、跨部门协调）在AI时代更显稀缺。微软研究显示，在需要情感智能和批判性思维的场景中，人类不可替代性溢价达28%。这种价值转移倒逼企业重新评估人才标准。',"INSIDEANTHROPIC:WHATCHANGED27%→9%Juniorshareoftechnicalhires21%→14%Juniorshareoftechnicalstaff6xAgenthoursvshumanhandlers（Aug2026）5XCodecommitsperengineervs6monthsearlierSource:Anthropic,Oct16,2026","多数人在问：“AI能做什么？”（工具视角）我们必须追问：“人将成为什么？”（主体视角）今天发生不是缘起链上的量变，而是缘起结构质变—整个文明耦合方式正在跃迁。","重新定义「初级员工」关键逻辑：不是替代人，而是替代「重复性认知劳动」，让人专注于创造性工作。认知负荷重复性劳动数据处理结构化工作流成本极优成本仅为人类员工的1/10极致稳定不知疲倦、不会犯错全天候运转7×24小时无缝响应","工作重构：从“岗位职责”到“原子化任务”传统岗位（e.g.HR/Marketing）战略规划，情感共鸣，复杂危机处理，创新叙事数据录入，初级客服，简单报表分析，标准化排版AI核心处理层AI正在自动化重复性的知识工作，同时极大地放大人类在创造性、战略性和情感性工作上的绝对价值。","旧链条-界面控制使用路径（提出需求）新链条-智能体控制任务路由人（表达意图）ExecutiveActionBox客户表谁拥有意图、偏好与反馈，谁才拥有关系。界面（选择功能）软件（执行流程）结果（交付给人）智能体（拆解与调度）能力接口（跨软件调用）结果（机器可验收）董事会要改三张表价格表席位、调用量与可验收结果，分别对应什么价值。席位数量不再等于使用价值。产品表哪些功能应开放为机器可发现、可调用的能力。","涌现传统管理者制定战略→分解目标分配资源→监督执行→考核结果。（80%时间花在执行监督上：做决策的人）意图架构师感知方向→表达意图→放集群→观察涌现→校准方向。（80%时间花在憲圏校准上：定义问题的人）执行1.意图清晰度把模糊的直觉转化为精确的意图声明。2.涌现敏感度敏锐识别Agent网络中涌现的新模式。愿景校准感知控制3.价值判断力在海量涌现结果中，选择最值得放大的核心方向。","组织液化：“中层坍塌”与好莱坞模式Before：工业时代金字塔After：AI时代倒T型顶层决策者顶层决策者庞大的中层管理者（信息过滤、上传下达）AI智能体操作系统＋主权AI底座底层执行者底层执行者号好莱坞模式：化为项目而聚的快闪公司好莱坞模式：化为项目而聚的快闪公司，化为工业展现，想为化为项目的快闪公司。X两极分化：超级巨头与超级个体井存两极分化超级巨头与超级个体存，可能，超过每个人的全体。等升级、超级巨头，井胭生存个体井存。AI智能体操作系统+主权AI底座","业务意图（目标、约束、完成标准、责任人）AgentOS控制平面十4（拆解/编排）大ム（上下文/记忆）权限（身份/授权）审计（证据/追责）能力与资源（模型、数据、业务系统、工具、执行环境）三个不可替代控制点1.任务定义权把业务目标写成机器能执行、人能验收的任务。2.行动授权权知道谁在什么边界内，以什么预算调用什么资源。3.结果验收权保留测试、证据、例外处理与责任确认。智能体可以外包执行，企业不能外包任务定义、行动授权与结果验收。","PathAFIREWALLBARRIERClientInternalNetworkAlModel价值为O（MIT研究显示95%企业AI试点无利润影响，死因是未集成）PathBFDEClientInternalNetworkAlModel价值涌现（FDE岗位一年暴涨729%，复制Palantirplaybook）31.00价值不在物，在网。占有是错觉，在场才是事买。","任务（提供上下文/工具）智能体群（并行生成/多路径尝试）验证（测试/专家改判）组织记忆（改判与验收结果回流）四个管理指标，而非一个消耗总额12341.有效智力投入任务用了多少模型/上下文/工具（非总账単）。2.验收通过率产出是否达到预先写死的业务标准。3.专家改判率人类在哪里纠正机器，改判是否集中在关键例外。4.经验复用率改判是否进入规则、评测集。智力必须进入组织，而不是流过组织。Token提高试错密度，两者相遇后留下的组织记忆，才构成企业自己的智能。","新角色：任务架构师×验收负责人×经验资产馆长01拆解（任务树）02并行（多路径执行-智能体群）03对抗（审查/找反例）04裁决（高风险例外）05入库（下次复用-改判沉淀库）成果账通过率、返工率、周期、例外占比。经验资产馆（LibraryofAssets）成本账模型、工具、人工复核与失败损失。资产账新增规则、测试及其复用次数。个人能力的跃迁，来自任务架构与经验管理；并行数量本身不是生产率。没有这三本账，“一人带百个智能体”只是更大的黑稍。","大解绑时代：组织的碎片化与个体的崛起当AI接管了所有“标准答案”并消灭了中间层，世界只剩下两种角色：极点一：捍卫公司灵魂的创始人极点二：重塑商业闭环的超级个体当公司不再需要庞大的螺丝钉，曾经“工具人”，迎来了成为“超级个体”的黄金时代。","智能体经济学：新一代数字员工的价值公式产品智能体品法务智能体AgentCoordinator运营智能体®客户智能体财务智能体智能体经济价值=〔自主程度×决策质量×协调效率）人工监督成本新一代數字员工经济楼型框架法务智能体","重新定义经营指标：AI原生企业是“认知算力运营公司”传统SaaS核心指标ARRNRR毛利率AI原生企业核心指标业务价值产出TokenROI=Token消耗成本每消耗一单位Token，创造多少业务价值。TokenROI单位任务成本核心能力：以最低Token成本完成最高质量的智能任务。","重塑智能体时代的业务最小单元当产品不再是终点，价值闭环（MVL）与自治主体（MAAU）将如何重构商业组织","“产品能用”往往是一种极其危险的幻觉盲区1：不强制闭环验证（没人要求证明价值可重复）20盲区2：无自我迭代能力（人停下来，产品就停在原地）200很多失败创新，恰恰恰死在“产品做出来了”这一步。MVP只回答了「能不能做出可用的产品」，却永远无法回答「产品能不能持续产生价值」。可用，绝不等于有价值。370","商业验证新物种基因图谱MVP（最小可行产品）MVL（最小可验证闭环）MAAU（最小智能体自主单元）•本质：静态的产出物（物）•核心关注：载体功能与价值交付•驱动方：人类团队•通俗比喻：一根做好的“鱼竿”。•本质：动态的价值循环（环）•核心关注：动作与价值产出的因果流转•驱动方：人或智能体•通俗比喻：看鱼情→抛竿→统计复盘的“全套打法”。•本质：永续进化的自治主体（人/智能体）•核心关注：独立目标、自主决策与反馈•驱动方：MAAU自我驱动•通俗比喻：能自主升级钓具的“赛博渔夫”。MVP是载体，MMIVL是闭环，MAAU是持续转动闭环主体。","价值闭环的极简内核：四环缺一不可感知（Perception）信号与阈值触发。必须客观、可采集。行动（Action）可控、可记录、有明确成本上限。MVL（MinimumVerifiableLoop）验证（Verification）引入对照组核算，判定净价值是否大于零。产出（Output）从中间状态改变，传导至最终价值改变。注意：砍掉任意一环，闭环断裂。说不出这四件事，都不叫跑通了闭环。","业务体检坐标系：你的产品与闭环在哪一格？最危险的陷阱产品精美却无人问津，缺乏价值反馈。无数创业项目死于此格。传统精益创业闭环完整，有产品支撵，但高度依赖人类团队驱动。拥有MVP（静态产物）へ精益起点纯人工业务闭环，靠“人肉”跑通数据，无软件载体。跑通MVL（动态循环）→AI原生范式MAAU全面接管，智能体自主运行MVL并动态迭代MVP。绝大多数业务推荐进化路径：先向右走（跑通闭环），再向上走（构建产品）。","当试错成本趋近于零，创新真正的瓶颈转移到了方向的选择传统幻觉（把方法当实体自性执）缘起视角（操作系统的底层架构）AI提效人类调度器设计思维精创业•设计思维=一套固定流程，企園整体塞进AI提效•精益创业=只要快速推出MVP，便宜就是正义•人类角色=沦为审批AI产出的未端阀门贵义京助始品有麻縣普望双★系併盤を生芒反牌DEFINELOOPVALIDATELOOPCONNECTLOOP、超樂列版•方法无自性：它们只是应对某类“未知”的缘起条件组合。三类核心方法归位为三个性质截然不同的子循环•人类角色：升维至调度未知、定义价值的顶层控制逻辑当Al让实验近乎免费，昂责的是方向。核心挑战不再是跑得多快，而是你首先要知道自己正在与哪一种“未知’作战。","MVL七步构建法：从实验室克制到规模化爆发铁律：先人工跑通，再谈自动化。阶段一：克制边界阶段二：验证因果阶段三：规模化定义假设→搭建感知度量首轮试运行多轮迭代出路产出：1页假设说明书把因果写窄，把红线定死。产出：信号清单+闽值产出：动作+成本台账动作必须极小目可记录。基线与对照组离市场自然波动的干扰。止规则产出：首轮数据+问题清单开发封装保持MVPMAAU人工复现净价值后，选择演进路线。","定义真正的自治主体（MAAU）拥有独立目标函数。可向上组合，形成更高阶的复合智能体。具备完整感知-决策-执行-反馈闭环。MinimalAutonomousAgentUnit最小自治单元，不可再向下拆分。可独立与其他主体交换、协作或博弈。只能跑单次、需要人来重置参数的，叫自动化脚本。单纯调用API、一次性Prompt，都不是真正的MAAU。","MAAU（最小自主智能体单元）八项判别｜缺一项，就先缩小范围微观试点：发票一合同一验收单异常核查1窄任务边界（成可判定）2端到端闭环（产出交付结果）输入：三单文件、供应商主数据、企业规则3人机分工（自治与转人写死）5递归资产（每次留下资产）4独立核算（単案全成本可算）6学习闭环（反馈进入下一次）准备→执行→验证人工节点：金额重大/规则冲突必须转人工！！三输出：异常清单+证据链+处理建议7隔离边界（爆炸半径可控）8停止条件（降级退出可执行）沉淀递归资产：供应商词典，异常规则，评测集","身份（最小权限）知识、身份权规和最地权限，需求对检证最小权限。SANDBOX｜行动边界ContainmentBox数据（限定范围）数据范围集，数据、限定范围，限定用性与数据相应。工具（白名单）执行销家销机制为工具、白名单、输入名单、资产。通过：释放结果资产执行流拒绝：返工转人工准备→执行→验证预算（消耗上限）在客户、消耗预算、预算、指定、消耗停止阶值。异常：停止保留证据时间，并担规库停止全程留痕日志全程留痕，清程信者流行，可止保留日志。工程问题是“代码会不会越权运行”，经营问题是“一次错误行动的爆炸半径有多大”。没有可隔离、可验收、可停止的执行单元，就没有可扩大的自治范围。","大一统架构：三层嵌套的底层逻辑MAAU（自治主体）掌握目标、资源池与反馈网络。“谁来运转”。MVL（价值闭环）被MAAU持续驱动的价值流转回路。“运转什么规则”。MVP（产品载体）MAAU在执行MVL时调用、生成、甚至淘汰工具。“使用什么载体”。MVP是静态物，MVL是动态环，MAAU是能持续转动这个环、并不断改造这个物的新型“数字员工”。","拿越智能体时代三句箴言1.先证价值，再造产品。（永远不要在没跑通MVL之前，投入重金开发MVP。）2.MVL验证3.组织，生意，MVP即闭环的验证工具。交织。（前者回答“值不值得做”，后者（未来商业组织，将由无数个回答“能不能交付”，顺序不可自主运转MIVL、调用MIVP逆。）MAAU单元构成。）感知，行动，创造，进化。","“公司正在变成一连串的Loop。”—硅谷一线工程实践的判断传统的公司自性第一次亲手拆掉了公司的“自性”。不再是实体主体重写为生灭回路公司不再拥有固定本质。判断、轨迹、数据在链内持续生灭，而非在一个“实体”里储存。持续生灭回路","缘起链结构的两次升级：从指令到组织本体LEVELI:Prompt（単程指令）动作：一次缘起，缘尽即灭记忆存量：K=0，用完即归零半径：极小LEVELII:Agent（个人级递归链）动作：输出开始回流为输入记忆存量：K>0，为下次调用积累条件半径：个人级闭环LEVELI|I:Loop（组织级递归链）动作：判断、轨迹、数据在链内复利记忆存量：K在网络中增长半径：公司本身成为链的容器层级每升一级->回流闭环半径扩大->公司“自性”随之消解。","生灭循环抵达战略层：深水区的级联判断最强的Loop给CEO发消息：“我们需要改变商业模式。Loop跑整个业务单元每个职能一个Loop每人一个Loop战略不再是年度文档，而是回路自己吐出自动化消息。当生灭循环抵达战略层，“公司”这一层自性彻底消解。","人机协作的实质：将单程教学改写为递归资产1.链断裂（Agent卡住）2.求援（打电话给人）3.新缘注入（人示范一次）4.判断入链（记下全部轨迹-AK>0，r个）5.链自转（下次不用再打）“每当模型犯一个你不会犯的错，问一句：我知道什么、它不知道？”把人的隐性所知，变成链的显性子句。","人的位置不在组织图上，在缘钓断裂处一连串Loop中，转得动的地方不需要人，转不动的地方才需要。断裂处•接缘Loop转不动的地方，把人的判断存存进链里，断点变资产。饱和处•注缘链内缘尽停在山腰的地方，注入新数据、新例外，重新激活p。方向处・择缘整个递归结构里唯一不能自动化的环节：分布外的新方向选择。","价值拓扑学：按链的密度付钱，而非按名相付钱TheOldModelTheNewModelCEO产品增长客服品增长客服按名相付钱在职能分工的树状图里，客服是未梢。按“客服”名相付钱，配最低的智能流速。按链密度付钱春服接到的Bug电话，可能是改变整个公司的“第一条线索”。盲区不在视野里，在配置里。“我们的客服Agent不是最贵的模型—那条改变公司的线索，每天都在被漏掉。”","技能无自性：价值不在“拥有”，在“处于”拥有处于技能未日焦虑：“永久下层阶级”的恐慌，源于“拥有技能”旧范式。把技能等同于自我，怕失去内嵌于自身的存量。缘起判词：技能是缘起条件的沉淀物。条件变了，旧沉淀物价值消散；可人井没有失去什么。放射科医生被宣判死刑二十年，岗位反而更多—消失的从来不是人，是旧条件的聚合方式。沉淀物K会折旧日（8>0）。人真正的人力资本，是注入p（新缘）的能力，是“处于高回流位置”。","［1个超级个体（OPC）］［AI智能体集群（AgentSwarms）］［1家极速拓展的企业］现实验证（TheReality）Midjourney：仅极少数员工创造巨额营收（人均ARR达$1800万）Base44：仅8人团队即以$8000万被Wix收购237%：自2021年起Solo创始人数量激增比例终极共识（TheProphecy）AI将创造出第一家一人独角兽公司（SoloUnicorn）一—硅谷顶级Al领袖预测ワラGG2026年有70%的概率出现一人十亿美元公司-顶级大模型机构断言ララ当算力成本重塑劳动价值，“员工数量’不再是护城河，AI代理杠杆（AgenticLeverage）”才是核心资产。","BREAKINGNEWSAnthropicacquiresMithrilMedicine.Thewholecompanyisjustoneperson.（AndawholelotofClaude）资本=人判断力+AIAgentPipeline-in-a-Persononeoperator,manydrugprogramsBeforeEveryhand-offranthroughoneperson.HowMithriloperatestodayJudgmentstayshuman.ExecutionscaleswithClaude.LAMA2-CMDaDGnewprogram，indesignClaude30Cody11CROS，consultants,decks，trackersandaninboxthelimitoneperson'shoursroomforthenextprogramsthelimitoneperson'screativity&ambition资本=人的判断力+AIAgent","有朝一日，整个公司都可能会像“神经网络”一样工作DearfuturedynamicCellstructurehybridcellstructure1好好好。qutomonouscellpilotcelltraditionalstructureREVENUAOVPRODUCTCATALOGRECOMMENDATIONSUNIQUECUSTOMERSENGAGEMENTACQUISITIONACTIVATIONRETENTIONORGANICGROWTHENGINELANGUAGEGENERATIONRAGPERSONALIZATIONIMAGEGENERATIONPROFIT#ORDERSABANDONRATECHECKOUTSPEEDPAIDTELEPHONYADOPTIMIZATIONEXPENSESCOST/ORDERSSERVICECUSTOMERSAUDIOSUPPORTAUDIOFILETEXT-TO-VOICE21L0CInLGIロ。品品好ロ。凸品ロPastbal2t999中ASSEMBLEPRODUCTTEXTSUPPORTEMAILLANGUAGEGENERATIONDELIVERPRODUCTLIVECHATCUSTOMERPERSONALIZATION有朝一日，整个公司都可能会像“神经网络”一样工作","全新的工作范式：AI智能体管弦乐团◎AI指挥家（TheAIConductor）不再凑奏单一乐畚，而是事控全局、制定规则。统筹调度构建专属AI工具，设计多智能体井行工作流。指令拆解设定高层次战略指令，拆解并分配给不同AI角色。风控与质量修正AI高频错误，识别规避系统性风险，确保交付。","一人企业模型：个体“主权AT”闭环AI执行引擎单体调动困队级产能，将想法瞬间化为成品。禀赋✕品味无可替代的个人特质。闭环的核心：每一次循环都在积累属于你自己的递归资本，复利100%归个人所有。工作量证明即简历越过传统雇主，直接用公开作品集向受众定价。市场反馈回流反馈沉淀，挣续校准与迭代品味。","递归引擎已自行点火，人类退守最后收敛关卡AI合成数据人类的高阶判断（TheHumanGate）AI监控实验AI训练下一代Al自我驱动的生灭循环：AI正作为缘起链本身，自我驱动迭代。自动化后训练只会越来越快。定位的转移：人类正在从”系统驱动者”，变为为循环输入核心判断°供养者”。","能所反转（TheReversal）：你不再分配任务，而是被系统调用旧视角：人站在系统之外（主客对立）新视角：人类被编排入网（能所反转）Manager/Title（MTS）的空心化：组织不再按“职位头衔”分配权力，而是按“网络节点位置”来调度人类专家。","Harness经济学：十倍速的爆发发生在“系统层”炼丹（TrainingModels）-算力驱动织布（RewiringHarness）-逻辑驱动被低估的真相调整Harness框架成本，远低于将新能力重新训练进底层模型。竞争的焦点基础设施的霸权不再是模型参数，而是系统界面的“聚合密度”。企业家启示你的工作流就是你主权。企业独有业务交互轨迹，是构建专有Harness的绝佳原料。极高的试错成本，漫长周期。极低的重组成本，指数级的业务贴合度。","收敛者红：人机分工终局里，人类最昂贵资产是“品味”TheHumanExpertTheChosenPathAlDivergence发散是廉价的（Divergence）AI可以毫不费力地以极低成本生成数以干计的分支与试错，但缺乏方向感。收敛是昂贵（Convergence）人类利用“品味”与“先验判断”瞬间斩断无效搜索空间。谁掌握了收敛权，谁就享用最终红利。","保卫认知主权（CognitiveSovereignty）知识正从“稀缺品”变为“基础设施”，真正稀缺的是决定“什么值得相信”的认知主权。人类过滤AIOutput（HumanJudgment）决策（Decision/Meaning）核心法则：人类初稿原则每天保留一段「无AI时间」，强制完成至少一个判断、一段文字的“人类初稿”。那是你的认知肌肉在收缩。不可退让的底线在融资、战略、产品中永远保留「人类否决权」。AI是千里马，你是骑手。","ISovereignAlTowardsSovereignIntelligence:APlanSEQUOIACONFIDENTIAL","NOTYOURKEYSSonyaHuangofSequoiasaysopenweightsflippedthisyearfromthebudgetoptiontotheJerformanceplay.Thenewestones,KimiK3andGLM5.2,startyouclosetofrontier,andtheweightsareyourstobend.Addpost-trainingonyourowndata,harnessengineeringandonlinelearning,andyoucanreachbetterthanfrontierperformancebyowningyourstack.Sheputsadateontheshift:newfor2026.NOTYOUFSMe","从“公共因缘”到“自有因缘”范式转移公共因缘（PublicKarma）自有因缘（PrivateKarma）智能形态数据归属成本模型依赖庞大公有云大模型，提供单次强思考。数据需上传至外部云端进行处理。昂贵的Token计费，无法支撑7x24小时全天候运转。依赖7B-13B垂直小模型，提供高频、常驻的闭环运转。业务与个人私有数据不出内网边界，绝对隔离。极低的“呼吸成本”，支撑长时间驻留与持续自主运行。","MULTIPLE-STUDENTITERATIVEDISTILLATIONPIPELINETeacherModel（1TrillionParameters）StudentModelB（3.8BillionParameters）PrimaryStudentModel（7BillionParameters）SOFTKNOWLEDGESOFTKNOWLEDGEPerformance（Benchmark88.5%）SOFTKNOWLEDGEPerformance（Benchmark88.5%）SOFTKNOWLEDGESOFTKNOWLEDGE•PrimaryStudentModel（7BillionParameters）Performance（Benchmark88.5%）StudentModelC（1BillionParameters）垂直小模型做常驻、高频、隐私敏感的持续感知与闭环执行；公有大模型作为“高阶顾问”按需调用，形成混合智能架构垂直小模型做常驻、高频、隐私敏感的持续感知与闭环执行；公有大模型作为“高阶顾问”按需调用，形成混合智能架构","本地权重自托管FREEAIUNLIMITEDAIBOXAMDLNOMOREAISUBSCRIPTIONS本地权重自托管","为持续存续而设计：主权智能底座的四大核心引擎01|算力底座自有本地／私有云部署，实现权重与记忆的物理闭环。02|极低推理延迟毫秒级响应，完美适配智能体的高顿循环思考与后台持续感知。03|呼吸成本趋零Token成本极低，从根本上支撑智能体的长时间驻留与持续自主运行。04|绝对数据主权物理级隔离，确保业务核心与个人私有数据永远不出内网边界。","能力边界诊断：定位垂直闭环，剥离开放难题主战场（7B-13B小模型）-常驻值守者•高频执行闭环任务。●极度隐私敏感的核心数据处理。●需要7x24小时持续驻留的后台感知。红线区（交由公有大模型）-难题会诊专家✕跨领域深度推理与复杂数学。✕高阶战略创意生成。✕开放式、无边界通用问答。","主权智能全景雷达图：从个人生命到物理基础设施基础设施&NHI数字身份（2个子场景）-生态底座个人&家庭主权智能体（3个子场景）-个人自有因缘产业与边缘设备场景（3个子场景）-边缘端主权智能企业业务场景（4个子场景）-最主流落地","场景一｜个人与家庭：私人领域的自有因缘本地小模型中枢私人生活管家智能体本地小模型+云电脑具身。7x24小时特续感知日程、件与账单。核心对比：Muse/Instinct现阶段跑在公有云，下一代将换成本地7B常驻思考，仅偶发调用大模型。本地多模态设备中枢智能家居与摄像头本地理解，持续监听与识别场景。语首交互呼吸成本极低，音频数据无需上传公有云端，保障居家看护绝对安全。私人研究助理与知识库地挂载敏感文档、合同、病历。私有化检索与本也推理，彻底隔离外部网络，适合律师、顾问等高密职业。","场景二｜企业业务：最主流落地的内部流水线企业內网安全边界（EnterpriseIntranet）部门专属业务班组智能客服/审批工单。高频标准化循环，长时间在后台跑业务流水线。法务与风控巡检小模型持续批量扫描新增合同与邮件，提取条款比对风险并实时预警（如海尔法务）。研发辅助与代码智能体私有代码库微调。执行代码审查、单元测试，核心代码绝不上传公有APl。生产供应链内勤持续监控订单、库存异常。依靠低呼吸成本支撑长期后台监控，触发自动化工作流。〈1>","场景三｜产业与边缘设备：断网自治物理节点--X工业设备边缘智能体部害于产线传感与数控机床。实时解析数据预別维护，网络断连也能完全自主还行，仅在必要时向上传递数据摘要。车载舱内智能车机本地7B模型。离线可用，支持语音交互与舱内多态感知。车内对话与乘各影像等极度隐私数据绝不上去。医疗终端设备基层检涮设备与影像初绿私有化部署。本地完成诿片初师与病历结构化，患者原始医疗数据不出院内，严守医行合规要求。","场景四｜基础设施与数字李生：NHI主权智能生态物理世界（PhysicalWorld）DigitalTwinMapping赛博空间（CyberSpace）川DigitalCertificateDigitalCertificate独立NHI非人类身份智能体智能体持有粗立数字证书，由本地小聖驱动。代表企业或资产自动完成授权、对账与API履约。拥有完全独立的生命周期，不再挂靠任何人类账号。物联网资产数字李生工厂与楼宇的每一个物理资产，对应一个轻量化智能体。7B模型进行本地持续状态感知与策略判断。依靠极低呼吸成本，维持海量智能体井行常驻。","终局蓝图：垂直值守与公有会诊的混合智能架构不常驻公有大模型•高阶顾问复杂数学跨领域推理开放问答难题按需上抛高频循环隐私敏感持续感知垂直小模型•常驻值守（7B-13B）数据不出域","递归资本动力学～AI原生企业如何估值？递归资本动力学～AI原生企业如何估值？","度量AI的三大工业时代错觉工业时代错觉「任务吞吐量大=智能体强」AI原生现实吞吐量衡量的是劳动量，不产生内生进化。没有资产回灌，系统依然是零复利。估值失效结果用PS（市销率）估值，忽视了没有递归回路的收入只是线性搬砖。任务智能体「沉淀的资产多=有飞轮」回灌劳动量零复利系统资产（M）只是过去积累的存量仓库。飞轮强度取决于存量能否自主生成新资产。PS估值线住收入。用PE（市蛋率）估值，给一座随着模型漂移而快速折旧的“死水”仓库定高价。受产（M）有飞轮「堆算力、买数据=建壁垒」存量仓库（M）自主生成资源转換效率（α）极低时，算力只换来一次性产出，投入被无谓耗散。算力－数据PE估值死水仓库用DCF（现金流折现）估值，试图预测一个甚至没有稳定业务形态、随时可能涌现或消亡的非线系统。算力数据壁垒转换效率（α）耗散核心结论：评估动态递归系统，不能用静态存量账本。非线住系统10日DCF估值","商业物理学：决定生死与估值的递归资本动力学dMdt=ApCe.HB•MY-AM入（生成效率）p（关系密度）C（资源投入）递归乘数/RecursionH（本体放大）M（递归资本）：能派生新资产的可复用资产存量（规则库、数据、证据库）。Y（递归指数）：资产派生资产能力—决定估值的绝对分水岭。从（折旧率）：基座迭代、规则过时的耗散速度—AI公司的生死线。M（耗散/Depreciation）","教科书级对照实验：同一起跑线，截然不同的估值赌注智谱（2513.HK）MiniMax（0100.HK）26.3%云端MaasMaas同比增速+258.7%，APIARR已达约17亿元。结构剧烈換轨。35.1%Talkie/星野73.7%私有化部署（项目制）71.1%AI原生产品全球用户约3亿，MAU2760万。海外收入占73.1%32.6%海螺极度依赖政企客户，高单价，具备主权位置属性。极度依赖C端流量，全球化分布，强病毒传播潜力。→V市场给出的巨大估值分歧，本质上是对两组深层动力学参数的不同赌注。","范式切换：市场定价从“递归想象力”转向“可验证性”HypeZoneVerificationZone2026年6月智谱（约640亿美元）正式反超市值领先MiniMax（约274亿美元）。June2026MiniMax消费级、爆发式，但难以持续验证（快变量）。蛋的消费级怎发式、（萧原进行），有难以持续验证，难大验证、堆续值变量。可以买破也难备高接的转平等。TheParadigmShittZhipu量价齐升、ARR储备、政企续约——可审计、可外推（慢变量）。单价量价齐升、ARR储备、政企续约一一可审储备、量价齐计、可外推、升推，它们出市不及住技术的化慢变量。当openAI与Anthropic进入上市流程，市场的稀缺性溢价退潮。谁的dM/dt更可验证，谁的估值就站得住。这指引了我们接下来的方向：必须做具备高度可验证性的AI原生专业服务。","智谱的生存法则：管理内生耗散，实现“主权位置”跃迁旧模式：卖项目新模式：卖位置Status:Y~0（交付不繁殖）Status：Y迁移向1从极高：自家基座更新即导致定制资产贬值Y现金跑道仅1.8年Evidence：2026年Q1API提价83%叠加调用量増400%（需求曲线右移）StrategicVerdict：市场给予128-270xP/ARR，买的不是当期收入，而是押注y迁移完成后，GLM成为政企智能网络必经节点的位置租金（与NVIDIA投HuggingFace同构）。这是一种内生型、可通过战略主动压低的ALo","MiniMax的波动率期权：极致的递归爆发与不可控的外生耗散ExplosiveRecursionMetrics:ARR两个月翻倍（1.5亿Z→>3亿美元），全球3亿用户。Mechanics:C端病毒传播+M2开源生态（最优秀开源模型），具备自我派生能力。UncontrollableDissipationVulnerability:73%收入在海外。Talkie因政策突变受受重创的剧本已经发生过。MarginBleed:C端毛利率仅约5%，资产成色稀薄。StrategicVerdict:60xP/ARR本质上是“市概率”定价=y撞大运发散的想象力xM不暴雷的存活概率。这种外生型，无法被管理，只能通过全力转B端开放平台来分散对冲。","当前dM/dt状态智谱正向且加速，y迁移中MiniMax正向但高方差，M尾部风险并存估值成立条件核心先行指标最大单点风险MaaS占比从26%突破至50%+①API续约率（NRR）1②私有化绝对收入是否萎缩｜③再融资间隔现金消耗与y迁移速度的赛跑海外监管不出新黑天鹅①ARR环比增速|②B端收入爬坡速度｜③海外政策动向Talkie剧本重演使用方式：以季报为节拍更新上表；任一指标越过阈值，即触发估值模型的重新定价。","范式崩溃：传统财务工具的三重盲区人力集成型：3xP/E验证回灌型：25x+两家当期营收均为5亿、净利0.4亿的公司，为何估值相差25倍以上？TraditionalModel静态快照vs.脉冲积分（时间盲区）两次财报之间，价值并非静止。线住外推vs.乘法结构（规模错觉）单结按人头堆量时规模，不等于递归能力。RecursiveModel委用化vs.资本化（表外盲区）数据、模型与验证记录不进报表，却是真实价值来源。T1（振告）T2（报告）实时价釈累（釈分）N+N+N（接性）N*N*N（東法）Expense（袋用）CapitalValue（波本）市场定价的不再是当期利润，而是：“昨天的业务，是否让今天的业务更便宜”","跨越分界线：从“任务吞吐”到“资产自我派生”普通AgentMAAU单元InputInputAgentAgentRecursiveCapitalOutputOutputEndAssetSplitterNodeMAAU是一个边界清晰、可独立核算的智能体经营单元。它能将自身产出转化为自身资产。普通Agent只有任务吞吐，产出即终点；MAAU拥有“资产回灌回路”，驱动下一轮复利产出。","真正的智能体不仅交付结果，更要“生产资产”任务型智能体（TaskAgent）资源输入智能体处理业务交付物交付即终点，资产零沉淀（Y~0）MAAU智能体（MAAUAgent）资源输入MAAU单元业务交付物递归资本MAAU单元五要素1.本体（H）：智能内核2.资源（C）：算力与数据3.自迭代闭环：（Y）价值回流通道4.递归资本池（M）可复用的沉淀资产5.耗散（H）：资产的老化与失效（）","MAAU的基石：区分输出与资产投资单元输入（Inputs）循环回流进入资产池（M）。旧资产生成新资产，驱动复利飞轮。业务交付物（DeliveryOutputs）行业扫描（IndustryScans）上会文档（Memos）知识库问答（Q&A）递归资本（RecursiveCapital）子Agent（Sub-Agents）尽调工作流（DueDigenceWorkfows）分析范式（AnalysisParadigms）投决规则（DecisionRules）终结于交付。无法回流，不产生新资产。线性折旧。","y的三个象限：决定智能体命运的岔路口Y〜0（任务执行）0＜Y<1（普通MAAU）y＞1（强递り）资产行为：产出一次性结果，无复用资产。长期形态：完全依赖人工与外部投入，无内生增长。实例：普通RAG问答、企业合同审核。资产行为：缓慢积累资产，最终收敛于有限稳态上限（M*）。长期形态：绝大多数健康AI原生业务的常态，没有超线性爆发。实例：工业设备排产单元。资产行为：越过相变阈值后，旧资产超多项式派生新资产。长期形态：极度稀有的“飞轮起飞”状态。实例：一人公司（OPC）、Agent生成沙。","8季度动态仿真：相变前夜的“慢”存量指数2500-2000-工具型/卖copilot服务即软件自营机构/Al-nativefirm净增长率第8季度交叉反超-1000-M500-0M*M*100806040-2002345季度82345季度8核心洞察：强递归（Y>1）在早期具有极强的欺骗性，资产存量极其平缓。这是双稳态的直观体现——耐心是超临界的代价。","YCombinator39家样本：企业级AI的三层分化工具型（Tools）例如：FenrockY~0（任务执行器）服务即软件（ServiceasSoftware）例如：DiligenceSquared0<Y<1（普通MAAU）自营机构（Al-NativeFirms）例如：PantaY>1（强递归相变）回环受阻：产出不回流。β乘数被客户内部组织摩擦完全锁死。Fate：结构性死局：面临Copilots从底层、传统Saas从顶层的双向挤压。交付即回灌：每一个交付项目既产生当期收入，又沉淀为资产M。Fate：稳健生意：商业模式极佳，但由于v<1，最终收于有限的稳定态。完全闭环：AI成为核心节点，资童产负债表直接承载递归资本。Fate：唯一破局点：唯一具备相变爆发能力的形态，但必须直接吸收并管理合规风险。","Jf（o）de现实检验：摧毁递归飞轮的三大杀手TheβKiller（组织摩擦）「f（a）deY:1.09→0.47TheaTrap（盲目堆叠算力）重重审批与强制全量人工重写。TheMKiller（耗散失控/f（a）de隔离期（沙箱环境）本体能力（H）很高，但一旦上线，被组织摩擦这股“反向力”压扁了输出杠杆（β）底层基座更新、业务变更、核心单点专家流失。一旦单季度W＞0.25，无论生成能力多强，资产池都会被时间吞噬。在闭环未建立（Y～0）时，盲目加码GPU与数据。只能换来一次性业务交付物，资产沉淀依然为零。结论：强递归几乎只生存在隔离沙箱或一人公司（OPC）的低摩擦环境中。隔离期（沙箱环境）本体能力（H）很高，但一旦上线，被组织摩擦这股“反向力”压扁了输出杠杆(β)","Warning/AlertDynamicsBlueprintMAAU的生死劫：耗散率（W）冲击资产池M（AssetPool）基座大模型重大迭代昨日极其有效的Prompts与精心调优工作流，在一夜之间全部失效。市场范式漂移外部宏观与商业环境剧变，导致历史沉淀投决规则与連完全过时。核心人员流失掌樨关犍防卻阵地（T）昀人笑节点膚职，關间切断了生态与合规信任（p）硬约東底线：当季度耗散率H>0.25时，系统在数学上绝无可能维持y>1。企业的死因是『亚临界』，而不是烧钱速度。","战略仿真：资源投入的优先级反转400350300情景B（改造闭环拉高y）：长期超线性起飞，稳态提升3.6倍RecursiveCapital（M）情景A（盲目堆加算力C）：遭遇边际递减，稳态仅提升1.8倍基线：缓慢平稳增长0Q1Q4Q5Quarter（1-8）Q6Q7Q8战略优先序列法则（行动共识）1.建立闭环，拉高Y（无闭环，不投钱）2.降组织摩擦，提升β（拆除层层审批）3.提升本体成熟度H4.最后一步：前三步就绪后，才大规模追加算力与数据C","92）=（元MAAU部署90天行动路线图DynamicsBlueprintDay0-30：鉴别与立项基线Day30-60：强制沙运行Day60-90：首次深度校准ローく明确定义欲构建的递归资产清单。冻结初始基线数据：参数C，H,M。选定1个候选孤立单元（推荐：行业研究或投后监测）。凸在绝对隔离环境中运行，严禁触碰主干审批流。目标底线：人类大修重写写率务必＜25%。严格记录资产成功生成率与失败废弃率。品根据运行日志，真实测算Y，β，w的实际数值。触发决策树：A重仓加码（Y≥1目H受控）B战略调整（0<Y<1）C降级/叫停（陷入假递归信号）21（8）=2（t）＝27zexpa（+β）","认知重构：C-Suite必须牢记的三大铁律Self-reinforcingSystem分界线在于「递归资本」如果一个系统不能生成可再次喂回系统的工作流、子智能体或分析范式，它就只是一个任务工具，而不是资产。Securesandbox强递归必须运行在「隔离沙」中组织内部的摩擦是乘数β的终极杀手。绝对不能将AI直接硬塞进传统的遗留审批流中。DisruptionofP/！legacyworkflows从>Heritical=Death生死由耗散心决定，而非烧钱量识别真正的飞轮，并拼尽全力管控资产折旧与核心人才流失。亚临界才是死亡的真正原因。MAssetDepreciation&TalentChurnControl","视角跃迁：初创企业本质上就是一个MAAU匀速增长假象假设每一天都在以同样的速率增值，忽视了探索期的无效试错。闭环验证点闭环验证点（首个付费客户、跑通核心逻辑）徘徊与试错期在0→1阶段，企业的价值不是时间的线性函数，而是“所有验证事件累积量”的指数积分。传统财务报表捕捉不到两次报表之间的“心跳跃迁”。","估值视角的切换：为什么传统方法在0→1阶段会“失明”？传统快照式估值（Snapshot）脉冲式体感（Impulse）•盲区：两次财报之间价值被“冻结”•假设：匀速连续复利•失真：完全抹杀了突发事件的价值•现实：长期的平线徘徊•跃迁：偶发关键闭环带来价值飙升•波动：试错带来的缩水诚实计入当增长率本身是时间的函数时，我们需要从“阶样”走向“积分”。","关键一步：从「连续复利」到「缘起积分」r・tV（t）=Voert将恒定的利率r，换成随时间变化的「缘起指数」EI（S）（每瞬价值创造率）Vo-1（t）二Vseeal•eler（o）ds传统连续复利｜假设：价值随时间匀速累积。潜台词：每一分钟都在以同样的速率增值（适合存款、成熱企业）。缘起估值公式｜现实：价值随「验证事件」脉冲式累枳。","DynamicsBlueprint缘起估值方程：价值的指数积分价值不是预先固定存在的，而是在一次次验证、人机交互、事件闭环当中，因缘和合涌现出来。Vo.1（0）=Voadeo缘起指数（EventIndex）tEI（S）dS指数转換：转化为估值倍数初始锚点（Team,ldea）-某瞬间一次验证、一次回路闭合贡献的价值增长率◎黑积的创造量验证事件之间是乘法关系，不是加法关系。后一次验证站在前一次的肩膀上，让此前所有验证的价值同步放大。价值不是预先固定存在的，而是在一次次验证、人机交互、事件闭环当中，因缘和合涌现出来。缘起指数（EventIndex）","真实形态：EI（s）到底长什么样？尖峰（飆升）-验证期。签下付客户、跑通最小闲环。价值陡增。平线（EI〜0）-摸素徘徊期。大部分时间在试错打磨，无新证据。价值不增，但也不减。负值（EI<0）-减损期。方向错误被证伪、核心渠道测试失败。价值反向缩水。26个月时间轴积分♪EI（s）ds做的事：把所有高低起伏的面积加总——它量化了「你迄今为止净做对了多少事」。","EditorialTelemetry实战推演：一个Saas产品的6个月奇幻漂流需求验证（20家目标客户中12家确认痛点）。M2签下首个付费客户（关键验证起点）M4M1M3M4M5M1M3M5MVP上线（扶得50名种子用户）。核心回路闭合（复购率达60%，需求可持续）起点：种子估值Vseed=500万元。商业模型跑通（LTV/CAC>3，获客成本可控）M6增长飞轮启动（NPS>50，口碑自增长）这六次闭环，将如何把500万变成2900万？","算账：估值不是算出来的，是验证出来旳时间M1M2M3M4M5M6验证事件需求验证MVP上线首个付费客户复购率达60%LTV/CAC>3NPS>50TelemetryLog$EI取值累计积分+0.10+0.15+0.35+0.40+0.30+0.450.100.250.601.001.301.75倍数（e21.111.281.822.723.675.75估值（万元）553642911135918352877V=500xe（0.10+0.15+0.35+0.40+0.30+0.45）=500xe1.75～500x5.75～2877万元M4-M6旳验证并非各加固定价值，而是将M1-M3已累积的价值一起放大。如果是线性相加，结果将远小于数跃升。","数值推演：一个Saas产品的0→1积分之旅NewStatusQuoEI=ExponentialIncrement（指数增量）V=Valuation（估值）Evaluate指数积分的乘法放大M5获客成本可控：EI=+0.30M6口碑自传播：El=+0.45→倍数e2.75~5.75→最终估值2877万EvaluateCurrentStatus●QuOEvolutionaryM4复购率达标：EI=+0.40M3笠下首单：EI=+0.35→估值911万M1验证痛点：EI=+0.10→估值553万M2获得种子用户：EI=+0.15Vseed=500万V=Valuation（估值）如果没有最后三次闭环验证，估值将停留在911万。差距高达3.2倍，全靠指数积分的乘法放大。DynamicsBlueprint","验证事件的乘法结构（复利链效应）◎证明需求存在（有人恵意付费）Xロ证明需求可持续（客户产生复购）X证明可规模化（口碑自增长回路闭合）核心真相：后一次验证不是孤立的，它站在前一次验证的肩膀上。晚两个月融资谈判，多跑通一个关键闭环，估值可能相差数倍。","敏感性分析：晚闭合一个回路，损失到底有多大？2877万M4起分化，复购、获客、口碑三个回路顺利闭合，价值沿指数加速上行。3.2倍差距911万911万停止验证，无新EI产生，估值停滞。M5M1M2M3M4M6对创业者的核心启示：融资谈判前最值钱的动作，不是熬夜润色BP，而是多去闭合一个关键的业务回路。","自性执／实体本位现金流•资量低固定基础假设企业是边界清晰、本质稳定“实体”。价值内嵌于资产与可预测的利润现金流之中。●盲区：将估值对象视为静止的客体。如果企业没有产品、没有收入、连固定团队都没有，DCF就失去了目标。网络位置缘起估值／网络本位流遠一流速缭起条件流速递归深度临时業合公司不是实体，而是“缘起条件的临时聚合”。价值不是拥有的存量，而是处于网络中的位置、流速与递归深度。●跃迁：估值对象在测量过程中即生灭变化。估值即递归。","NSX158-252022.06-1112:00:56大一统模型：运行、沉淀与估值的无尽回路沉淀递归资本资本沉淀K（知识）T（信任）F（金融）触发业务验证dMdt微观运行（MAAU）价值跃迁「EL终极推论：资源（C）买入算力与数据外部输血推高估值获取融资估值即递归。高估值不仅是报表上的数字输出，更是购买下一轮验证资源（C）的物理输入。系统完美咬合。","北大汇丰未来实验室～企业AI原生转型FDE共创工作坊模型123456CRMERPDBAPIKPImetrics企业现状诊断&AI战略路径规划MAAU（最小自主智能体单元）定义最小可验证闭环（MVL）和Harness治理检验身身身身连接内部系统检验deploy→measure→expand实际工作环境部署和测量（影子AI并行）迭代改进和业务目标移纠正，智能扩展2天推演和订论第1周3天MAAU共创设计2天原型开发和校验第2周3角色FDE持续赋能每月现场3天，其余时间线上/远程持续支持第2-6月123456企业现状诊断&AI战略路径规划MAAU（最小自主智能体单元）定义最小可验证闭环(MVL）和Harness治理检验连接内部系统检验实际工作环境部署和测量（影子AI并行）迭代改进和业务目标漂移纠正，智能扩展2天推演和讨论3天MAAU共创设计2天原型开发和校验第1周第2周第2–6月3角色FDE持续赋能每月现场3天，其余时间线上/远程持续支持北大汇丰未来实验室～企业AI原生转型FDE共创工作坊模型","互动讨论北大汇丰创新加速营•随堂测评智启未来•心驭AIAI时代价值范式革命•随堂测试手机扫码•立即开考30道单选、交卷即出成绩与解析建议学完全部课程后作答FUTURELAB・前海未来实验室互动讨论","未来超过你想象！未来实验室FUTURELAB未来超过你想象！"];var Ji=-1,rl="",_u=0,ua="",Sn=0,Kt=1,yu=0,Mg=["导言",..._t.map(e=>e[0])],sl=e=>e.normalize("NFKC").toLowerCase().replace(/[\s，。．、·（）【】“”「」,:./-]/g,""),xw=K.map((e,t)=>({head:sl(e.title),note:sl(e.note+" "+e.kw),text:sl(bg[t]||"")}));function vw(e,t){let n=e.trim().split(/\s+/).map(sl).filter(Boolean),i=[];for(let r of K){if(t===-2&&!M.bookmarks.includes(r.id)||t>=0&&t!==r.c)continue;let s=xw[r.id-1],a=0;for(let o of n){let c=o.match(/^(?:p|第)?(\d{1,3})页?$/);if(c){if(r.id!==+c[1]){a=-1;break}a+=10}else if(s.head.includes(o))a+=5;else if(s.note.includes(o))a+=3;else if(s.text.includes(o))a+=1;else{a=-1;break}}a>=0&&i.push({p:r,rank:a})}return i.sort((r,s)=>s.rank-r.rank||r.p.id-s.p.id).map(r=>r.p)}var da=e=>"pages/"+String(e).padStart(3,"0")+".webp";function _w(e){return`<button class="record" data-do="read:${e.id}">
 <span class="page-id">${O(e.id)}</span><span class="snip"><b>${e.title}${M.bookmarks.includes(e.id)?E("Bookmark",13):""}${M.margins[e.id]?E("PenLine",13):""}</b><small>${e.note}</small></span>
 ${E("ChevronRight",18)}</button>`}function bu(){let e=vw(rl,Ji);_("#result-count").textContent=e.length+" / 123 页";let t=_("#records");t.innerHTML=e.map(_w).join("")||`<div class="empty">${E("BookOpen",34)}<h3>${Ji===-2&&!M.bookmarks.length?"还没有收藏原页":"没有匹配的页面"}</h3><p>${Ji===-2&&!M.bookmarks.length?"阅读原稿时，点书签即可收藏。":"试试「闭环」「估值」或页码。"}</p>${it("查看所有页面","clearSearch","RotateCcw")}</div>`,t.scrollTop=0,q(".filters button").forEach(n=>n.setAttribute("aria-pressed",n.dataset.do==="scope:"+Ji))}function Mu(e=!1){e||(Ji=-1,rl="",_u=0,yu=0),ot("shelf",ht("原稿检索","SOURCE INDEX").replace("</h2></div>",'</h2></div><button class="map-link compare-open" data-do="bridge">两页之间 '+E("BookOpenText",16)+'</button><button class="map-link" data-do="atlas">全书脉络 '+E("Network",16)+"</button>")+`
 <label class="search-input">${E("Search",19)}<input type="search" id="lookup" aria-label="搜索课件" autocomplete="off" placeholder="搜索概念、关键词或页码" value="${H(rl)}" ${e?"":"autofocus"}></label>
 <div class="filters">${[["全部",-1],[E("Bookmark",13)+" 收藏",-2],...Mg.map((t,n)=>[t,n])].map(([t,n])=>fr(t,"scope:"+n,Ji==n)).join("")}</div>
 <div class="shelf-label"><span>檀林 · 智启未来，心驭 AI</span><small id="result-count" aria-live="polite"></small></div>
 <div id="records"></div><div class="search-bottom">摘要已逐页编写，补充检索采用本机文字识别。请以页图为准。</div>`,!e),bu(),_("#lookup").oninput=t=>{rl=t.target.value,bu()},_("#lookup").onkeydown=t=>{t.key==="Enter"?(t.preventDefault(),_("#records .record")?.click()):t.key==="ArrowDown"&&(t.preventDefault(),_("#records .record")?.focus())},_("#records").scrollTop=_u,e&&(_('[data-do="read:'+yu+'"]')||_("#lookup")).focus({preventScroll:!0})}$("scope",e=>{Ji=+e,bu()});$("clearSearch",()=>Mu());$("search",()=>Mu());$("returnIndex",()=>Mu(!0));$("read",e=>{_u=_("#records").scrollTop,yu=+e,Ze(+e,"returnIndex")});$("page",e=>Ze(+e,""));$("notedPage",e=>Ze(+e,"notes"));function wg(){let e=_('[data-do="bookmark"]'),t=M.bookmarks.includes(Sn);e.setAttribute("aria-pressed",String(t)),e.title=t?"移除收藏":"收藏本页",e.setAttribute("aria-label",e.title)}$("annotate",()=>{let e=_("#page-notes"),t=_("[data-do=annotate]");e.hidden=!e.hidden,t.setAttribute("aria-expanded",String(!e.hidden)),e.hidden?t.focus({preventScroll:!0}):_("#margin-text").focus({preventScroll:!0}),An(Kt)});document.addEventListener("input",e=>{if(e.target.id==="margin-text"){xd(Sn,e.target.value);let t=_("[data-do=annotate]");t.setAttribute("data-annotated",M.margins[Sn]?"yes":"no"),t.title=M.margins[Sn]?"编辑本页批注":"添加本页批注",t.setAttribute("aria-label",t.title),_("#page-notes .savehint").textContent=Pt?"已保存到本机浏览器":"本次会话有效，请导出留存"}});$("bookmark",()=>{let e=M.bookmarks.indexOf(Sn);e===-1?M.bookmarks.push(Sn):M.bookmarks.splice(e,1),lt(),wg()});function An(e,t){let n=_(".slide-holder"),i=_(".slide-holder img");if(!n||!i)return;let r=n.clientHeight,s=n.clientWidth,a=t?t[0]:s/2,o=t?t[1]:r/2,c=(a+n.scrollLeft-i.offsetLeft)/i.offsetWidth,l=(o+n.scrollTop-i.offsetTop)/i.offsetHeight;Kt=at(e,1,5);let f=Math.min(s,r*16/9);i.style.width=f*Kt+"px",i.style.height=f*Kt*9/16+"px",i.style.cursor=Kt>1?"grab":"zoom-in",_("#zoom-value").textContent=Math.round(Kt*100)+"%",_("#zoom-value").setAttribute("aria-label",_("#zoom-value").textContent+"，还原大小"),_('[data-do="zoom:1"]').disabled=Kt>=5,_('[data-do="zoom:-1"]').disabled=Kt===1,n.scrollLeft=c*i.offsetWidth+i.offsetLeft-a,n.scrollTop=l*i.offsetHeight+i.offsetTop-o}$("zoom",e=>An(Kt+ +e*.5));$("fit",()=>An(1));$("step",e=>Ze(Sn+ +e,ua));function Ze(e,t=""){if(!K[e-1])return;Sn=e,ua=t;let n=K[e-1],i=O(e),r=t==="bridge"?"两页之间":t==="notes"?"手记":t==="atlas"?"全书脉络":"原稿检索",s=Z.classList.contains("reader")?document.activeElement?.dataset.do:null;ot("reader",`<div class="slide-top">
 <button class="reader-back" aria-label="${r}" data-do="${t||"search"}">${E(t?"ArrowLeft":"BookOpen",18)}<span>${r}</span></button>
 <form id="seek"><input aria-label="跳到指定原稿页" type="text" inputmode="numeric" maxlength="3" value="${i}"><span>/ 123</span></form>
 <div>${Et("PenLine",M.margins[e]?"编辑本页批注":"添加本页批注","annotate",'aria-expanded="false" aria-controls="page-notes" data-annotated="'+(M.margins[e]?"yes":"no")+'"')}${Et("Bookmark","收藏本页","bookmark")}${Tn()}</div>
 </div>
 <div class="plate">
 ${Et("ChevronLeft","上一页","step:-1",e===1?"disabled":"")}
 <div class="slide-holder" tabindex="0" aria-label="课件原页，可放大后拖动"><img src="${da(e)}" alt="原稿第 ${e} 页，${n.title}。${n.note}" draggable="false"></div>
 ${Et("ChevronRight","下一页","step:1",e===123?"disabled":"")}
 </div>
 <div id="page-notes" hidden><label for="margin-text"><b>P.${i}　页边批注</b><span class="savehint">${Pt?"已保存到本机浏览器":"本次会话有效，请导出留存"}</span></label><textarea id="margin-text" aria-label="P.${i}　页边批注" rows="3" maxlength="1200" placeholder="这一页，哪句话值得再想想？">${H(M.margins[e])}</textarea><button class="minor" data-do="annotate">完成 ${E("Check",15)}</button></div>
 <div class="slide-meta"><div><h2>${n.title}</h2><p>${n.note}</p>${Xa(e)}</div>
 <div class="zoom-ctrl">${Et("Minus","缩小","zoom:-1")}<button id="zoom-value" data-do="fit" aria-label="还原大小">100%</button>${Et("Plus","放大","zoom:1")}</div>
 </div>
 <div class="slide-foot"><button data-do="go:${n.c}">读本 · ${n.c?O(n.c)+" "+Mg[n.c]:"封面"} ${E("ArrowUpRight",15)}</button><button class="pair-from" data-do="pairFrom:${e}" title="从本页出发，对读两页" aria-label="两页之间，从本页出发对读两页">${E("BookOpenText",17)} <span>两页之间</span></button>${jd(e)}<div class="mobile-pages">${Et("ChevronLeft","前一张","step:-1",e===1?"disabled":"")}${Et("ChevronRight","后一张","step:1",e===123?"disabled":"")}</div><span>← → 翻页　 + − 缩放　 Esc 关闭</span></div>`,!1),wg();let a=_(".slide-holder"),o=_("img",a),c=_("#seek");c.onsubmit=u=>{u.preventDefault();let d=parseInt(_("input",c).value,10);d>=1&&d<=123?Ze(d,ua):(_("input",c).value=O(Sn),_("input",c).select())},_("input",c).onfocus=u=>u.currentTarget.select(),An(1),a.focus({preventScroll:!0}),s&&_('[data-do="'+s+'"]:not(:disabled)',Z)?.focus({preventScroll:!0});let l=null;a.onpointerdown=u=>{u.pointerType!=="mouse"||u.button!==0||(a.setPointerCapture(u.pointerId),l={x:u.clientX,y:u.clientY,l:a.scrollLeft,t:a.scrollTop},Kt>1&&(o.style.cursor="grabbing"))},a.onpointermove=u=>{l&&Kt>1&&(a.scrollLeft=l.l+l.x-u.clientX,a.scrollTop=l.t+l.y-u.clientY)},a.onpointerup=u=>{if(!l)return;let d=u.clientX-l.x,h=u.clientY-l.y;if(Math.hypot(d,h)<4){let p=a.getBoundingClientRect();An(Kt===1?2:1,[u.clientX-p.left,u.clientY-p.top])}o.style.cursor=Kt===1?"zoom-in":"grab",l=null},a.onpointercancel=()=>l=null;let f=null;a.addEventListener("touchstart",u=>{let d=u.touches[0];f=u.touches.length===1?[d.clientX,d.clientY]:null},{passive:!0}),a.addEventListener("touchend",u=>{if(!f||Kt>1)return;let d=u.changedTouches[0],h=d.clientX-f[0],p=d.clientY-f[1];if(Math.abs(h)>50&&Math.abs(p)<45)Ze(e+(h<0?1:-1),ua);else if(Math.abs(h)+Math.abs(p)<9){let m=a.getBoundingClientRect();An(2.5,[d.clientX-m.left,d.clientY-m.top])}f=null},{passive:!0})}window.addEventListener("resize",()=>{Z.open&&Z.classList.contains("reader")&&An(Kt)});function Sg(e){let t=!(e.ctrlKey||e.metaKey||e.altKey);if(e.key==="Escape"){e.preventDefault(),_("#page-notes:not([hidden])")?ye("annotate"):Dt();return}if(!(e.target.matches("input,textarea,select")||!t)){if(Z.classList.contains("bridge")&&["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault(),ye("joinStep:"+(e.key==="ArrowRight"?1:-1));return}if(Z.classList.contains("atlas")&&["ArrowLeft","ArrowRight"].includes(e.key)){e.preventDefault(),ye("atlasStep:"+(e.key==="ArrowRight"?1:-1));return}Z.classList.contains("reader")&&(["ArrowLeft","ArrowRight","+","=","-","0","b","B"].includes(e.key)&&e.preventDefault(),(e.key==="ArrowLeft"||e.key==="ArrowRight")&&Ze(Sn+(e.key==="ArrowLeft"?-1:1),ua),(e.key==="+"||e.key==="=")&&An(Kt+.5),e.key==="-"&&An(Kt-.5),e.key==="0"&&An(1),e.key.toLowerCase()==="b"&&_("[data-do=bookmark]").click()),Z.classList.contains("shelf")&&e.target.matches(".record")&&["ArrowDown","ArrowUp"].includes(e.key)&&(e.preventDefault(),(e.key==="ArrowDown"?e.target.nextElementSibling:e.target.previousElementSibling||_("#lookup"))?.focus())}}var Ag=K.map(e=>[e.id,e.title,e.note]),ha=()=>[...fa,["按页浏览",Ag],["我的收藏",M.bookmarks.map(e=>Ag[e-1])]],Kr=()=>ha()[It][1].map(e=>e[0]),It=M.thread?.path??0,Lt=M.thread?.place??0;function Cg(){(!ha()[It]||ha()[It][1].length===0)&&(It=7,Lt=0),Lt=at(Lt,0,ha()[It][1].length-1),M.thread={path:It,place:Lt},lt()}var Ki=()=>ha()[It][1][Lt],al=Math.PI*2,yw=e=>al*(e-1)/123-Math.PI/2,Tg=["#1f4348","#587e78","#2d5156","#57736d","#193f43","#8c6450","#455e60","#b05337"],Jr=[1,18,31,47,59,89,109,121,124],wu="#142f32",Mi="#bd4026",Su="#f8f6ef",bw=e=>Math.round(10*e)/10,ge=(e,t)=>De(340,340,t,yw(e)).map(bw),Eg=(e,t,n)=>"M"+ge(e,n).join(" ")+" A"+n+" "+n+" 0 0 1 "+ge(t,n).join(" "),Au=(e,t,n=0)=>{let i=(t-e+184.5)%123-61.5,r=Math.sign(i),s=at(205-Math.abs(i)*3+n,30,228);return"M"+ge(e,259).join(" ")+" C"+ge(e+r*n*.46,s).join(" ")+" "+ge(t-r*n*.46,s).join(" ")+" "+ge(t,259).join(" ")};function Rg(){let e=Ki()[0],t=Kr(),n=(p,m,x,g,T="")=>`<path d="${p}" fill="none" stroke="${m}" stroke-width="${x}" opacity="${g}" ${T?'stroke-dasharray="'+T+'"':""}/>`,i="",r="",s="",a="",o="",c="",l="",f=It===7?[e]:t,u=new Map,d=(p,m)=>[...u.values()].some(([x,g])=>Math.hypot(p[0]-x,p[1]-g)<m);if(f.length<=15)for(let p of[...f].sort((m,x)=>m-x))for(let m of[213,170,127,84,41]){let x=ge(p,m);if(!d(x,40)){u.set(p,x);break}}for(let p=0;p<8;p++){let m=Jr[p]-.5,x=Jr[p+1]-.5,g=(m+x)/2,T=Tg[p],b=e>=Jr[p]&&e<Jr[p+1];i+=n(Eg(m+.25,x-.25,283),b?Mi:T,b?6.5:3.8,1),i+=n(Eg(m+.25,x-.25,289),T,.8,.72);let[w,y]=ge(g,318),A=p===7?w-4:w;o+=`<button style="top:${y/6.8}%;left:${A/6.8}%" class="arc-label ${b?"arc-hot":""}" data-do="atlasStart:${p}" aria-label="${O(p+1)} ${_t[p][0]}，跳到第 ${Jr[p]} 页"><span>${O(p+1)}</span> ${_t[p][0]}</button>`}for(let p of K){let m=p.id,x=e===m,g=f.includes(m),T=M.bookmarks.includes(m),b=Tg[Math.max(0,p.c-1)];if(r+=Jt(...ge(m,g?219:m%5===0?233:245),...ge(m,278),g?Mi:b,g?1.4:.67),m%5===0&&!g&&!d(ge(m,224),39)){let[y,A]=ge(m,221);r+=`<text x="${y}" y="${A+4}" text-anchor="middle" class="tiny">${O(m)}</text>`}let w=ge(m,260);if(T&&(r+=yt(...ge(m,298),3.5,Mi)),g){let y=u.get(m);y&&(r+=Jt(...w,...y,x?Mi:wu,1.1,"3 3")),l+=yt(...w,x?10.5:6.9,x?Mi:wu,'stroke="#f8f6ef" stroke-width="2"'),x&&(l+=yt(...w,4,Su)),y&&(l+=`<g data-do="atlasDirect:${m}">`+yt(...y,17.5,x?Mi:Su,'stroke="'+(x?Mi:"#a8b6a9")+'" stroke-width=".82"'),l+=`<text x="${y[0]}" y="${y[1]+5.2}" text-anchor="middle" class="atlas-num ${x?"white":""}">${O(m)}</text></g>`)}else s+=yt(...w,m%5===0?3.4:2.5,b)}for(let p=0;p<fa.length;p++){if(p===It)continue;let m=fa[p][1];for(let x=1;x<m.length;x++)a+=n(Au(m[x-1][0],m[x][0],x%7*1.4-4),"#537d75",.79,.25)}if(It!==7)for(let p=1;p<t.length;p++){let m=t[p-1],x=t[p],g=p===Lt||Lt===0&&p===1,T=g?Mi:wu,b=Au(m,x);for(let w=-9;w<=9;w++)c+=n(Au(m,x,w*1.55),T,w===0?g?3:1.85:.76,w===0?.88:g?.43:.27);!et()&&p<=16&&(c+=`<circle r="${g?5.6:3.9}" stroke="${Su}" fill="${T}" stroke-width="1.5"><animateMotion path="${b}" begin="-${p*.53}s" dur="${(2.8+p*.084).toFixed(2)}s" repeatCount="indefinite"/></circle>`)}let h=[75,114,150,189,235,260].map((p,m)=>`<circle cx="340" cy="340" r="${p}" stroke="#87968a" fill="none" opacity=".54" stroke-width=".7" stroke-dasharray="${m%2?"1 5":"2 8"}"/>`).join("");return`<div class="ring-wrap">
 <div class="ring-canvas" data-do="atlasHit">
 ${ne("680 680","123 个刻度对应全部原页。当前第 "+e+" 页。"+(It===7?"":"沿线页码 "+t.join("、")),h+a+i+r+s+c+Kd(ge)+l,"atlas-diagram")}
 </div>${o}</div>`}function Pg(){return`<h2>从一个问题出发</h2><p>每条线串起八张原页，跨章节读一个问题。</p>
 <div class="inquiries">${fa.map(([e,t],n)=>`<button data-do="trail:${n}" aria-pressed="${It===n}"><span>${O(n+1)}</span><b>${e}</b></button>`).join("")}</div>
 <div class="flexwrap">${fr("按页浏览","trail:7",It===7)}${fr("我的收藏 "+M.bookmarks.length,"trail:8",It===8,M.bookmarks.length?"":"disabled")}</div>
 ${M.leaves.some(e=>e.on)?`<a class="atlas-letter-note" href="#leaf/archive">${E("PenLine",16)} 续页连线　·　${M.leaves.filter(e=>e.on).length} 张 ${E("ArrowUpRight",15)}</a>`:""}`}function kg(){let e=Kr();return`<div class="atlas-track">
 ${It<7?`<div class="trail-pages">${e.map((t,n)=>`<button data-do="waypoint:${n}" aria-label="P.${O(t)}　${K[t-1].title}" aria-pressed="${n===Lt}">P.${O(t)}</button>`).join("")}</div>`:`<input type="range" id="atlas-slider" min="1" max="${e.length}" step="1" value="${Lt+1}" aria-label="选择页码" aria-valuetext="原稿第 ${Ki()[0]} 页" style="--fill:${100*Lt/Math.max(1,e.length-1)}%" ${e.length<2?"disabled":""}>`}
 <small>点圆周上的刻度切换原页　·　外圈小朱点标记收藏</small>
 </div>`}function Ig(){let e=K[Ki()[0]-1];return It<7?_g[It]:"#"+(e.c||"home")}$("trailOpen",()=>{let e=Ig();Dt(),location.hash===e?kt(e.split("/")[1]||"app"):location.hash=e});function Lg(){let[e,t,n]=Ki(),i=K[e-1],r=Kr().length;return`<div class="way-title">
 <span>${It<7?"线索":It===7?"原稿":"收藏"}　${O(Lt+1)} / ${O(r)}</span>
 <div>${Et("ChevronLeft","前一站","atlasStep:-1",Lt===0?"disabled":"")}${Et("ChevronRight","后一站","atlasStep:1",Lt===r-1?"disabled":"")}</div></div>
 <div class="way-reading"><h3>${t}</h3><p aria-live="polite">${n}</p></div>
 <button class="way-source" data-do="mapRead" aria-label="P.${O(e)}　${i.title}，放大原页">
 <img draggable="false" src="${da(e)}" alt="原稿第 ${e} 页">
 <span><em>P.${O(e)}</em> ${i.title} ${E("Expand",16)}</span></button>
 ${Xa(e)}<div class="way-links"><button class="way-enter" data-target="${Ig()}" data-do="trailOpen">${It<7?yg[It]:"读本 · "+(i.c?_t[i.c-1][0]:"封面")} ${E("ArrowUpRight",16)}</button>
 <button class="minor" data-do="mapMark" aria-pressed="${M.bookmarks.includes(e)}">${E("Bookmark",15)} ${M.bookmarks.includes(e)?"已收藏":"收藏"}</button>
 </div>`}function Mw(){Cg(),ot("atlas",`<header class="atlas-head"><div><small>123　/　ORIGINAL PAGES</small><h1>全书脉络</h1></div>
 <div>${it("两页之间","bridge","BookOpenText")}${it("原稿检索","search","Search")}${Tn()}</div></header>
 <main class="atlas-body">
 <section class="atlas-list" id="inquire">${Pg()}</section>
 <section class="atlas-visual" id="atlas-wheel"><div id="atlas-art">${Rg()}</div><div id="atlas-route">${kg()}</div></section>
 <section class="atlas-focus" id="atlas-page">${Lg()}</section>
 </main><div class="atlas-foot"><span>连线与提问为本书的阅读建议。缩略图可打开原稿。</span>${it("回到目录","menu","Menu")}</div>`,!1),_(".atlas-head .iconbtn")?.focus({preventScroll:!0})}function ts(e=!1){if(Cg(),Y("#inquire",Pg()),Y("#atlas-art",Rg()),!e)Y("#atlas-route",kg());else{let t=_("#atlas-slider");t.style.setProperty("--fill",100*Lt/Math.max(1,Kr().length-1)+"%"),t.setAttribute("aria-valuetext","原稿第 "+Ki()[0]+" 页")}Y("#atlas-page",Lg())}function ww(e){It=+e,Lt=0,ts(),Q(+e),innerWidth<996&&(Z.scrollTop=_("#atlas-wheel").offsetTop-_(".atlas-head").offsetHeight)}function Tu(e,t=!1){let n=Kr().indexOf(e);t||n===-1?(It=7,Lt=e-1):Lt=n,ts(),Q(e%7)}$("atlas",Mw);$("mapRead",()=>Ze(Ki()[0],"atlas"));$("waypoint",e=>{Lt=+e,ts(),Q(Lt)});$("trail",ww);$("atlasDirect",e=>Tu(+e));$("atlasStart",e=>Tu(Jr[e],!0));$("atlasHit",(e,t)=>{let n=e.getBoundingClientRect(),i=(t.clientX-n.left)/n.width-.5,r=(t.clientY-n.top)/n.height-.5;if(Math.hypot(i,r)<.265)return;let s=(Math.atan2(r,i)+Math.PI/2+al)%al;Tu(Math.round(s/al*123)%123+1)});$("atlasStep",e=>{Lt=at(Lt+Number(e),0,Kr().length-1),ts(),Q(Lt)});$("mapMark",()=>{let e=Ki()[0],t=M.bookmarks.indexOf(e);t<0?M.bookmarks.push(e):M.bookmarks.splice(t,1),ts()});document.addEventListener("input",e=>{e.target.id==="atlas-slider"&&(Lt=+e.target.value-1,ts(!0))});var Ug=["封面 讲者 缘起经济学 头衔 工作变化 三把尺子 参与 条件 假设 商业改写 四层空性 因缘果 四个概念 学习回路 工业假设 观察立场 认知重构","组织形态 生命判据 生命环 经验学习 经验复利 专家网络 业务曲线 结果交付 科研反馈 跨场景 自我改进 关系命题 经营连接","自治单元 经验定价 岗位变化 人的责任 初级工作 任务拆分 意图 意图架构师 组织液化 三项权力 客户现场 管理指标 三本账 组织与个体 自主价值 调用效率","业务单元 可用性 物环主体 价值闭环 验证与产品 三种未知 七步构建 自治主体 八项判别 行动边界 三层嵌套 验证价值","组织回路 跨岗位 战略反馈 一次示范 人的位置 一线客服 技能折旧 智能体群 个体案例 组织重组 管弦乐团 个人闭环 最终判断 能所反转 编排环境 发散收敛 认知主权 技术主权 开放权重 自有条件 模型蒸馏 自托管 四项要求 常驻会诊 应用场景 个人家庭 企业内网 边缘现场 基础设施 混合架构","递归资本 度量误区 存量方程 商业路径 市场叙事 内生耗散 外生耗散 观察表 财务盲区 资产回流 五个要素 投研资产 递归指数 八季模拟 商业形态 失效原因 耗散冲击 投放次序 九十天 管理检查","创业单元 验证时点 复利与积分 估值方程 事件正负 创业案例 六项增量 逐步复算 乘法链 敏感性 估值对象 双环","共创工作坊 互动讨论 尾声"].flatMap(e=>e.split(" "));if(Ug.length!==K.length)throw Error("Reading score labels");var tr=e=>K[e-1],Dg=e=>Ug[e-1],ol=[[12,115,"客户报了一次错，和一家公司的估值有什么关系？先找出哪次交付能被验证，再看价值判断在什么时候改变。"],[91,115,"可复用资产增加，就能推出估值上升吗？两道算式之间，还隔着现实中的交付和验证。"],[64,107,"客服接到一通电话。九十天后，怎样证明另一个人已经能独立解决同样的问题？"],[23,84,"专家网络和个人助理，怎样复用一个人的判断？换了任务以后，什么证据仍然有效？"],[75,105,"人的否决权与知识过期有什么关系？找出一条旧规则失效时，有权宣布停用它的人。"],[65,46,"一位熟手省下来的判断时间，是否出现在模型调用的成本里？找找那笔看不见的投入。"],[6,112,"在两张报表之间，有多少证据改变了我们对一家公司的判断？沿线检查这些变化怎样被记下来。"],[49,99,"鱼竿、捕鱼方法和渔夫，怎样走进一座真实的智能体系统？用两种拆解方法互相检查。"]],Fg={from:12,to:115,omit:0,i:0},j={...Fg,...M.cross},wt=[],pa=[],Ng=()=>M.lines||[],ma=()=>wt.length===2?1:j.i,Eu=()=>ma()?[wt[ma()-1],wt[ma()]]:[j.from,j.to],wi=M.crossWithLetters!==!1,ga,Og=()=>!!ga?.size,ll=(e,t)=>Og()&&ga.get(e)?.has(t),Cu=()=>Og()&&wt.some((e,t)=>t&&ll(wt[t-1],e)),Bg=e=>!!e.woven==!!Cu()&&e.from===j.from&&e.to===j.to&&e.omit===j.omit,Sw=()=>ol.find(([e,t])=>Cn(e,t)===Cn(j.from,j.to))?.[2];function zg(){let{from:e,to:t,omit:n}=j;ga=wi?Cc(M.leaves||[]):null,pa=dr(e,t,0,ga),n===-1&&pa.length===2||pa.slice(1,-1).includes(n)||(j.omit=0),wt=j.omit?dr(e,t,j.omit,ga):pa,j.i=at(j.i,0,wt.length-1),wt.length===2&&(j.i=0),M.crossWithLetters=wi,M.cross={...j},lt()}function $g(e,t){let n=j[e],r=["导言",..._t.map(s=>s[0])].map((s,a)=>`<optgroup label="${a?O(a)+" · ":""}${s}">${K.filter(o=>o.c===a).map(o=>`<option value="${o.id}" ${n===o.id?"selected":""}>${O(o.id)}　${o.title}</option>`).join("")}</optgroup>`).join("");return`<label class="cross-end"><small>${t}</small><span><em>P.${O(n)}</em><b>${tr(n).title}</b>${E("ChevronDown",18)}</span>
 <select aria-label="${t} P.${O(n)} ${tr(n).title}，选择原页" id="pick-${e}">${r}</select></label>`}function Hg(){return $g("from","起点")+Et("FlipHorizontal2","交换起点和终点","exchange")+$g("to","终点")}var Ae=e=>Number(e.toFixed(1));function Vg(){let e=wt.length,t=e-1,n=ma(),i=1200,r=134,s=60,a=(i-2*s)/t,o=wt.map((p,m)=>[s+m*a,54+Math.sin((m/(e-1)*2.4+1.13)*Math.PI)*11+Math.sin(m*Math.PI/2)*6]),c="",l="",f="",u="",d="",h=Eu();for(let p=0;p<=t;p++){let m=wt[p],x=h.includes(m),[g,T]=o[p],b=n?p===n:p===t,w="原稿第 "+m+" 页，"+tr(m).title;if(u+=`<button data-do="joinAt:${p}" title="${w}" aria-label="${O(m)} ${Dg(m)}，第 ${p+1} 站，${w}" aria-pressed="${x}" class="cross-dot ${b?"lit":""} ${p===0||p===t?"terminal":""}" style="left:${Ae(g/i*100)}%;top:${Ae(T/r*100)}%"><span>${O(m)}</span><b>${Dg(m)}</b></button>`,c+=`<path d="M${Ae(g)} 4v${r-8}" stroke="#93b0a4" opacity=".3" stroke-width=".8" stroke-dasharray="2 6"/>`,p===t)continue;let[y,A]=o[p+1],v=re(m*7127+wt[p+1]*167),k=!n||p===n-1,I=(F,N,V=0,G=.38,J=.65)=>`M${Ae(g)} ${Ae(T+V)}C${Ae(g+a*G)} ${Ae(T+F)} ${Ae(g+a*J)} ${Ae(A+N)} ${Ae(y)} ${Ae(A-V)}`,S=p%2===0?1:-1,C=35+v()*20,P=C*S,R=ll(wt[p],wt[p+1]),L=R?"#ffcd7e":"#ff9268",D="#95d6c6";l+=`<g fill="none" opacity="${k?1:.38}">`;for(let F=0;F<56;F++){let N=(F-28)/28,V=P*Math.sin(N*Math.PI*1.76),G=V+v()*14-7,J=-V*.88+v()*11-5;F%9===1&&(G=J=(N<0?-1:1)*C*.93+v()*24-12);let mt=F%8===0?"#fff6d8":N<0?D:"#78b1aa";l+=`<path d="${I(G+10*N,J+7*N,N*(v()*6+3),.18+v()*.25,.59+v()*.29)}" stroke="${mt}" stroke-width="${F%9===1?.73:1.15}" opacity="${F%9===1?.33:.14}"/>`}let U=I(P,-P*.94);if(l+=`<path d="${U}" stroke="${k?L:D}" stroke-width="${k?2.15:1.2}" opacity=".9"/>`,k&&(l+=`<path d="${I(P+6,-P*.76,1)}" stroke="${L}" stroke-width="1" opacity=".76"/>`),R&&(l+=`<path d="${U}" stroke="#ffca65" stroke-dasharray="3 10" stroke-width="5" stroke-linecap="round"/><circle cx="${(y+g)/2}" cy="${(T+A)/2}" r="8" fill="#b93e23" stroke="#ffe8bd" stroke-width="2"/>`),l+="</g>",k&&!et())for(let F=0;F<(t>4?1:2);F++){let N=2.05+a/620,V=-(p*1.74+F*.53)*N;d+=`<g><circle r="5" fill="${L}" opacity=".4"/><circle r="2.5" fill="#fff5cc"/><animateMotion path="${U}" begin="${V}s" dur="${N}s" repeatCount="indefinite"/></g>`}for(let F=0;F<a*.64;F++){let N=v(),V=(v()+v()-1)*Math.sin(N*Math.PI);f+=`<circle cx="${Ae(g+N*a)}" cy="${Ae(T+N*(A-T)+V*51)}" r="${Ae(v()*.91+.41)}" fill="${v()<.28?"#fbc395":"#bee0d6"}" opacity="${k?.58:.33}"/>`}}return`<div class="cross-tape" style="--points:${e}" data-labels="${e<=5?"few":e<=7?"some":"many"}"><svg viewBox="0 0 ${i} ${r}" preserveAspectRatio="none" aria-hidden="true">${c+l+f+d}</svg>${u}</div>`}function Gg(){return Eu().map(e=>`<button class="cross-page" data-do="crossRead:${e}" aria-label="P.${O(e)} ${tr(e).title}，放大原页"><span class="phead"><em>P.${O(e)}</em> <b>${tr(e).title}</b> ${E("Expand",15)}</span><img src="${da(e)}" draggable="false" alt="${tr(e).note}"></button>`).join("")}function Wg(){let[e,t]=Eu(),n=wt.length-1,i=ma(),r=n===1,s=ll(e,t)?ws(e,t):[],a=s.length?Yd(s):Ua(e,t),o=i?a:!j.omit&&Sw()||(j.omit?"换了一条读法。逐段比较前后两条路径，哪些问题消失了，哪些条件刚刚出现？":"先对读两端，再看中间的 "+(n-1)+" 页。试着找出哪一次转折改变了最初的问题。");return`<button id="cross-prev" class="cross-back" data-do="joinStep:-1" ${!i||r?"disabled":""} aria-label="${i===1?"看两端":"上一段"}">${E("ChevronLeft",18)} <span>${i===1?"看两端":"上一段"}</span></button>
 <div class="cross-explain" role="status"><small>${s.length&&i?"续页　"+O(i)+" / "+O(n):i?"导读　"+O(i)+" / "+O(n):"对读　·　"+n+" 段"}</small><p>${o}</p></div>
 <button id="cross-next" class="cross-go" data-do="${r?"reroute":i===n?"joinStart":"joinStep:1"}"><span>${r?"换条路":i?i===n?"看两端":"下一段":"沿线读"}</span>${E(i===n||r?"RotateCcw":"ArrowRight",17)}</button>`}function Ru(){let e=Ng().some(Bg);return`<button data-do="keepLine" aria-pressed="${e}" title="${e?"从我的手记移除这条路径":"把这条路径放进我的手记"}">${E(e?"CircleCheck":"NotebookPen",17)}<span role="status">${e?"已存手记":"存入手记"}</span></button>`}function Aw(){let e=pa.slice(1,-1);return e.length?`<label class="bridge-omit">${E("Shuffle",16)}<b>${j.omit?"已绕开 P."+O(j.omit):"试着绕开一页"}</b>${E("ChevronDown",15)}<select aria-label="绕开常规路径中的一页" id="skip-via"><option value="0">${j.omit?"恢复原路线":"选择中间页"}</option>${e.map(t=>`<option value="${t}" ${t===j.omit?"selected":""}>跳过 P.${O(t)} · ${tr(t).title}</option>`).join("")}</select></label>${j.omit?'<button data-do="joinReset" class="join-reset">还原</button>':""}`:`<button data-do="reroute">${E("Shuffle",16)} ${j.omit?"恢复直接联系":"绕过直接联系"}</button>`}function qg(){return`<button class="cross-summary" data-do="joinStart" ${j.i?"":"disabled"}>${E("BookOpen",17)} 看两端</button>
 <div>${Aw()}</div><span>${Cu()?"金色虚线来自续页，表达读者的联想。":"导读由本书编写。优先选步数少的路径，连线不表示因果。"}</span>`}function cl(){zg(),ot("bridge",`<header class="cross-head"><div><h2>两页之间</h2><span>123 PAGES　／　${bd} LINKS</span></div>
 <nav aria-label="对读工具"><button data-do="freshLine" aria-label="换一对原页">${E("Shuffle",17)} <span>换一对</span></button>
 <div id="keep-path">${Ru()}</div>
 <button class="cross-map" data-do="atlas" aria-label="全书脉络">${E("Network",18)}<span>全书脉络</span></button>${Tn()}</nav></header>
 <main class="cross-body">
 <div id="cross-ink">${Pc(j,wi,wt)}</div><div id="cross-ends">${Hg()}</div>
 <div id="cross-plot">${Vg()}</div>
 <div id="cross-spread">${Gg()}</div>
 <div id="cross-reading">${Wg()}</div>
 <div id="cross-foot">${qg()}</div></main>`,!1),_('.cross-head [data-do="close"]').focus({preventScroll:!0})}function fl(e=!0){zg(),e&&(Y("#cross-ends",Hg()),Y("#keep-path",Ru())),Y("#cross-plot",Vg()),Y("#cross-spread",Gg()),Y("#cross-reading",Wg()),Y("#cross-foot",qg()),Y("#cross-ink",Pc(j,wi,wt)),Q((j.i||wt.length)%8),Z.scrollTop>Z.clientHeight*.6&&(Z.scrollTop=0)}function er(e,t,n=0,i=0){j={from:e,to:t,omit:n,i},fl()}function Xg(){let e=j.i?wt.length-j.i:0;er(j.to,j.from,j.omit,e)}$("bridge",cl);$("inkPath",()=>{wi=!wi,er(j.from,j.to),_("#compare-layer")?.focus({preventScroll:!0})});$("leafCompare",e=>{let t=M.leaves.find(r=>r.record.id===e);if(!t)return;let{from:n,to:i}=t.record;j={from:n,to:i,i:0,omit:0},wi=!0,cl()});$("pairFrom",e=>{let t=+e,n=j.to!==t?j.to:j.from;j.from!==t&&(j={...Fg,from:t,to:n}),cl()});$("crossRead",e=>Ze(+e,"bridge"));$("freshLine",()=>{let e,t,n=ol.findIndex(([i,r])=>i===j.from&&r===j.to);if(n>=0&&n<ol.length-1)[e,t]=ol[n+1];else do e=3+Math.floor(Math.random()*119),t=3+Math.floor(Math.random()*119);while(e===t||Math.abs(e-t)<13);er(e,t)});$("keepLine",()=>{let e=M.lines??=[],t=e.findIndex(Bg);t===-1?e.push({...j,nodes:[...wt],woven:!!Cu(),ink:wt.map((n,i)=>!!i&&!!ll(wt[i-1],n))}):e.splice(t,1),lt(),Y("#keep-path",Ru()),Q(t===-1?6:1)});$("memoLine",e=>{let t=Ng()[+e];if(!t)return;wi=!!t.woven;let{from:n,to:i,omit:r,i:s}=t;j={from:n,to:i,omit:r,i:s},cl()});$("exchange",Xg);$("joinAt",e=>{if(wt.length===2){Ze(wt[+e],"bridge");return}j.i=+e||1,fl(!1)});$("joinStep",e=>{wt.length>2&&(j.i=at(j.i+Number(e),0,wt.length-1),fl(!1))});$("joinStart",()=>{j.i=0,fl(!1)});$("joinReset",()=>er(j.from,j.to));$("reroute",()=>er(j.from,j.to,j.omit?0:-1));Z.addEventListener("change",e=>{let t=e.target.id,n=Number(e.target.value);if(!["pick-from","pick-to","skip-via"].includes(t))return;if(t==="skip-via"){er(j.from,j.to,n);return}let i=t==="pick-from";n===(i?j.to:j.from)?Xg():er(i?n:j.from,i?j.to:n)});var xa=Math.PI,Pu=2*xa,nr=1e-6,Tw=Pu-nr;function Qg(e){this._+=e[0];for(let t=1,n=e.length;t<n;++t)this._+=arguments[t]+e[t]}function Ew(e){let t=Math.floor(e);if(!(t>=0))throw new Error(`invalid digits: ${e}`);if(t>15)return Qg;let n=10**t;return function(i){this._+=i[0];for(let r=1,s=i.length;r<s;++r)this._+=Math.round(arguments[r]*n)/n+i[r]}}function Yg(e,t,n,i){return e===n&&t===i}function Cw(e){let t=Math.floor(e);if(!(t<=15))return Yg;let n=10**t,i=function(r){return Math.round(r*n)};return function(r,s,a,o){return i(r)===i(a)&&i(s)===i(o)}}var es=class{constructor(t){this._x0=this._y0=this._x1=this._y1=null,this._="",this._append=t==null?Qg:Ew(t),this._equal=t==null?Yg:Cw(t)}moveTo(t,n){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}`}closePath(){this._x1!==null&&(this._x1=this._x0,this._y1=this._y0,this._append`Z`)}lineTo(t,n){this._append`L${this._x1=+t},${this._y1=+n}`}quadraticCurveTo(t,n,i,r){this._append`Q${+t},${+n},${this._x1=+i},${this._y1=+r}`}bezierCurveTo(t,n,i,r,s,a){this._append`C${+t},${+n},${+i},${+r},${this._x1=+s},${this._y1=+a}`}arcTo(t,n,i,r,s){if(t=+t,n=+n,i=+i,r=+r,s=+s,s<0)throw new Error(`negative radius: ${s}`);let a=this._x1,o=this._y1,c=i-t,l=r-n,f=a-t,u=o-n,d=f*f+u*u;if(this._x1===null)this._append`M${this._x1=t},${this._y1=n}`;else if(d>nr)if(!(Math.abs(u*c-l*f)>nr)||!s)this._append`L${this._x1=t},${this._y1=n}`;else{let h=i-a,p=r-o,m=c*c+l*l,x=h*h+p*p,g=Math.sqrt(m),T=Math.sqrt(d),b=s*Math.tan((xa-Math.acos((m+d-x)/(2*g*T)))/2),w=b/T,y=b/g;Math.abs(w-1)>nr&&this._append`L${t+w*f},${n+w*u}`,this._append`A${s},${s},0,0,${+(u*h>f*p)},${this._x1=t+y*c},${this._y1=n+y*l}`}}arc(t,n,i,r,s,a){if(t=+t,n=+n,i=+i,a=!!a,i<0)throw new Error(`negative radius: ${i}`);let o=i*Math.cos(r),c=i*Math.sin(r),l=t+o,f=n+c,u=1^a,d=a?r-s:s-r;if(this._x1===null?this._append`M${l},${f}`:(Math.abs(this._x1-l)>nr||Math.abs(this._y1-f)>nr)&&this._append`L${l},${f}`,!!i){if(d<0&&(d=d%Pu+Pu),d>Tw)this._append`A${i},${i},0,1,${u},${t-o},${n-c}A${i},${i},0,1,${u},${this._x1=l},${this._y1=f}`;else if(d>nr){let h=t+i*Math.cos(s),p=n+i*Math.sin(s);if(d>=xa&&this._equal(l,f,h,p)){d/=2;let m=r+d;this._append`A${i},${i},0,${+(d>=xa)},${u},${t+i*Math.cos(m)},${n+i*Math.sin(m)}`}this._append`A${i},${i},0,${+(d>=xa)},${u},${this._x1=h},${this._y1=p}`}}}rect(t,n,i,r){this._append`M${this._x0=this._x1=+t},${this._y0=this._y1=+n}h${i=+i}v${+r}h${-i}Z`}toString(){return this._}};function Rw(){return new es}Rw.prototype=es.prototype;function Gt(e){return function(){return e}}var Pw=Math.cos;var Iu=Math.sin,ns=Math.sqrt,Zg=1e-12,ul=Math.PI,_$=ul/2,e1=2*ul;function n1(e){let t=3;return e.digits=function(n){if(!arguments.length)return t;if(n==null)t=null;else{let i=Math.floor(n);if(!(i>=0))throw new RangeError(`invalid digits: ${n}`);t=i}return e},()=>new es(t)}var y$=Array.prototype.slice;function i1(e){return typeof e=="object"&&"length"in e?e:Array.from(e)}function r1(e){this._context=e}r1.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:this._context.lineTo(e,t);break}}};function va(e){return new r1(e)}function s1(e){return e[0]}function a1(e){return e[1]}function ir(e,t){var n=Gt(!0),i=null,r=va,s=null,a=n1(o);e=typeof e=="function"?e:e===void 0?s1:Gt(e),t=typeof t=="function"?t:t===void 0?a1:Gt(t);function o(c){var l,f=(c=i1(c)).length,u,d=!1,h;for(i==null&&(s=r(h=a())),l=0;l<=f;++l)!(l<f&&n(u=c[l],l,c))===d&&((d=!d)?s.lineStart():s.lineEnd()),d&&s.point(+e(u,l,c),+t(u,l,c));if(h)return s=null,h+""||null}return o.x=function(c){return arguments.length?(e=typeof c=="function"?c:Gt(+c),o):e},o.y=function(c){return arguments.length?(t=typeof c=="function"?c:Gt(+c),o):t},o.defined=function(c){return arguments.length?(n=typeof c=="function"?c:Gt(!!c),o):n},o.curve=function(c){return arguments.length?(r=c,i!=null&&(s=r(i)),o):r},o.context=function(c){return arguments.length?(c==null?i=s=null:s=r(i=c),o):i},o}function o1(e,t,n){var i=null,r=Gt(!0),s=null,a=va,o=null,c=n1(l);e=typeof e=="function"?e:e===void 0?s1:Gt(+e),t=typeof t=="function"?t:Gt(t===void 0?0:+t),n=typeof n=="function"?n:n===void 0?a1:Gt(+n);function l(u){var d,h,p,m=(u=i1(u)).length,x,g=!1,T,b=new Array(m),w=new Array(m);for(s==null&&(o=a(T=c())),d=0;d<=m;++d){if(!(d<m&&r(x=u[d],d,u))===g)if(g=!g)h=d,o.areaStart(),o.lineStart();else{for(o.lineEnd(),o.lineStart(),p=d-1;p>=h;--p)o.point(b[p],w[p]);o.lineEnd(),o.areaEnd()}g&&(b[d]=+e(x,d,u),w[d]=+t(x,d,u),o.point(i?+i(x,d,u):b[d],n?+n(x,d,u):w[d]))}if(T)return o=null,T+""||null}function f(){return ir().defined(r).curve(a).context(s)}return l.x=function(u){return arguments.length?(e=typeof u=="function"?u:Gt(+u),i=null,l):e},l.x0=function(u){return arguments.length?(e=typeof u=="function"?u:Gt(+u),l):e},l.x1=function(u){return arguments.length?(i=u==null?null:typeof u=="function"?u:Gt(+u),l):i},l.y=function(u){return arguments.length?(t=typeof u=="function"?u:Gt(+u),n=null,l):t},l.y0=function(u){return arguments.length?(t=typeof u=="function"?u:Gt(+u),l):t},l.y1=function(u){return arguments.length?(n=u==null?null:typeof u=="function"?u:Gt(+u),l):n},l.lineX0=l.lineY0=function(){return f().x(e).y(t)},l.lineY1=function(){return f().x(e).y(n)},l.lineX1=function(){return f().x(i).y(t)},l.defined=function(u){return arguments.length?(r=typeof u=="function"?u:Gt(!!u),l):r},l.curve=function(u){return arguments.length?(a=u,s!=null&&(o=a(s)),l):a},l.context=function(u){return arguments.length?(u==null?s=o=null:o=a(s=u),l):s},l}var b$=kw(va);function l1(e){this._curve=e}l1.prototype={areaStart:function(){this._curve.areaStart()},areaEnd:function(){this._curve.areaEnd()},lineStart:function(){this._curve.lineStart()},lineEnd:function(){this._curve.lineEnd()},point:function(e,t){this._curve.point(t*Math.sin(e),t*-Math.cos(e))}};function kw(e){function t(n){return new l1(e(n))}return t._curve=e,t}var M$=ns(3);var Iw=ns(1/3),w$=Iw*2;var c1=Iu(ul/10)/Iu(7*ul/10),S$=Iu(e1/10)*c1,A$=-Pw(e1/10)*c1;var T$=ns(3);var E$=ns(3);var C$=ns(3)/2,Lw=1/ns(12),R$=(Lw/2+1)*3;function Si(){}function dl(e,t,n){e._context.bezierCurveTo((2*e._x0+e._x1)/3,(2*e._y0+e._y1)/3,(e._x0+2*e._x1)/3,(e._y0+2*e._y1)/3,(e._x0+4*e._x1+t)/6,(e._y0+4*e._y1+n)/6)}function ml(e){this._context=e}ml.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){switch(this._point){case 3:dl(this,this._x1,this._y1);case 2:this._context.lineTo(this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,this._context.lineTo((5*this._x0+this._x1)/6,(5*this._y0+this._y1)/6);default:dl(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function f1(e){return new ml(e)}function Dw(e){this._context=e}Dw.prototype={areaStart:Si,areaEnd:Si,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._y0=this._y1=this._y2=this._y3=this._y4=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x2,this._y2),this._context.closePath();break}case 2:{this._context.moveTo((this._x2+2*this._x3)/3,(this._y2+2*this._y3)/3),this._context.lineTo((this._x3+2*this._x2)/3,(this._y3+2*this._y2)/3),this._context.closePath();break}case 3:{this.point(this._x2,this._y2),this.point(this._x3,this._y3),this.point(this._x4,this._y4);break}}},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._x2=e,this._y2=t;break;case 1:this._point=2,this._x3=e,this._y3=t;break;case 2:this._point=3,this._x4=e,this._y4=t,this._context.moveTo((this._x0+4*this._x1+e)/6,(this._y0+4*this._y1+t)/6);break;default:dl(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function $w(e){this._context=e}$w.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3;var n=(this._x0+4*this._x1+e)/6,i=(this._y0+4*this._y1+t)/6;this._line?this._context.lineTo(n,i):this._context.moveTo(n,i);break;case 3:this._point=4;default:dl(this,e,t);break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t}};function u1(e,t){this._basis=new ml(e),this._beta=t}u1.prototype={lineStart:function(){this._x=[],this._y=[],this._basis.lineStart()},lineEnd:function(){var e=this._x,t=this._y,n=e.length-1;if(n>0)for(var i=e[0],r=t[0],s=e[n]-i,a=t[n]-r,o=-1,c;++o<=n;)c=o/n,this._basis.point(this._beta*e[o]+(1-this._beta)*(i+c*s),this._beta*t[o]+(1-this._beta)*(r+c*a));this._x=this._y=null,this._basis.lineEnd()},point:function(e,t){this._x.push(+e),this._y.push(+t)}};var P$=(function e(t){function n(i){return t===1?new ml(i):new u1(i,t)}return n.beta=function(i){return e(+i)},n})(.85);function hl(e,t,n){e._context.bezierCurveTo(e._x1+e._k*(e._x2-e._x0),e._y1+e._k*(e._y2-e._y0),e._x2+e._k*(e._x1-t),e._y2+e._k*(e._y1-n),e._x2,e._y2)}function Lu(e,t){this._context=e,this._k=(1-t)/6}Lu.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:hl(this,this._x1,this._y1);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2,this._x1=e,this._y1=t;break;case 2:this._point=3;default:hl(this,e,t);break}this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};var k$=(function e(t){function n(i){return new Lu(i,t)}return n.tension=function(i){return e(+i)},n})(0);function Du(e,t){this._context=e,this._k=(1-t)/6}Du.prototype={areaStart:Si,areaEnd:Si,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._x3=e,this._y3=t;break;case 1:this._point=2,this._context.moveTo(this._x4=e,this._y4=t);break;case 2:this._point=3,this._x5=e,this._y5=t;break;default:hl(this,e,t);break}this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};var I$=(function e(t){function n(i){return new Du(i,t)}return n.tension=function(i){return e(+i)},n})(0);function $u(e,t){this._context=e,this._k=(1-t)/6}$u.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:hl(this,e,t);break}this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};var L$=(function e(t){function n(i){return new $u(i,t)}return n.tension=function(i){return e(+i)},n})(0);function Uu(e,t,n){var i=e._x1,r=e._y1,s=e._x2,a=e._y2;if(e._l01_a>Zg){var o=2*e._l01_2a+3*e._l01_a*e._l12_a+e._l12_2a,c=3*e._l01_a*(e._l01_a+e._l12_a);i=(i*o-e._x0*e._l12_2a+e._x2*e._l01_2a)/c,r=(r*o-e._y0*e._l12_2a+e._y2*e._l01_2a)/c}if(e._l23_a>Zg){var l=2*e._l23_2a+3*e._l23_a*e._l12_a+e._l12_2a,f=3*e._l23_a*(e._l23_a+e._l12_a);s=(s*l+e._x1*e._l23_2a-t*e._l12_2a)/f,a=(a*l+e._y1*e._l23_2a-n*e._l12_2a)/f}e._context.bezierCurveTo(i,r,s,a,e._x2,e._y2)}function d1(e,t){this._context=e,this._alpha=t}d1.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x2,this._y2);break;case 3:this.point(this._x2,this._y2);break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){if(e=+e,t=+t,this._point){var n=this._x2-e,i=this._y2-t;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+i*i,this._alpha))}switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3;default:Uu(this,e,t);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};var D$=(function e(t){function n(i){return t?new d1(i,t):new Lu(i,0)}return n.alpha=function(i){return e(+i)},n})(.5);function h1(e,t){this._context=e,this._alpha=t}h1.prototype={areaStart:Si,areaEnd:Si,lineStart:function(){this._x0=this._x1=this._x2=this._x3=this._x4=this._x5=this._y0=this._y1=this._y2=this._y3=this._y4=this._y5=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){switch(this._point){case 1:{this._context.moveTo(this._x3,this._y3),this._context.closePath();break}case 2:{this._context.lineTo(this._x3,this._y3),this._context.closePath();break}case 3:{this.point(this._x3,this._y3),this.point(this._x4,this._y4),this.point(this._x5,this._y5);break}}},point:function(e,t){if(e=+e,t=+t,this._point){var n=this._x2-e,i=this._y2-t;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+i*i,this._alpha))}switch(this._point){case 0:this._point=1,this._x3=e,this._y3=t;break;case 1:this._point=2,this._context.moveTo(this._x4=e,this._y4=t);break;case 2:this._point=3,this._x5=e,this._y5=t;break;default:Uu(this,e,t);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};var $$=(function e(t){function n(i){return t?new h1(i,t):new Du(i,0)}return n.alpha=function(i){return e(+i)},n})(.5);function p1(e,t){this._context=e,this._alpha=t}p1.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._x2=this._y0=this._y1=this._y2=NaN,this._l01_a=this._l12_a=this._l23_a=this._l01_2a=this._l12_2a=this._l23_2a=this._point=0},lineEnd:function(){(this._line||this._line!==0&&this._point===3)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){if(e=+e,t=+t,this._point){var n=this._x2-e,i=this._y2-t;this._l23_a=Math.sqrt(this._l23_2a=Math.pow(n*n+i*i,this._alpha))}switch(this._point){case 0:this._point=1;break;case 1:this._point=2;break;case 2:this._point=3,this._line?this._context.lineTo(this._x2,this._y2):this._context.moveTo(this._x2,this._y2);break;case 3:this._point=4;default:Uu(this,e,t);break}this._l01_a=this._l12_a,this._l12_a=this._l23_a,this._l01_2a=this._l12_2a,this._l12_2a=this._l23_2a,this._x0=this._x1,this._x1=this._x2,this._x2=e,this._y0=this._y1,this._y1=this._y2,this._y2=t}};var U$=(function e(t){function n(i){return t?new p1(i,t):new $u(i,0)}return n.alpha=function(i){return e(+i)},n})(.5);function Uw(e){this._context=e}Uw.prototype={areaStart:Si,areaEnd:Si,lineStart:function(){this._point=0},lineEnd:function(){this._point&&this._context.closePath()},point:function(e,t){e=+e,t=+t,this._point?this._context.lineTo(e,t):(this._point=1,this._context.moveTo(e,t))}};function jg(e){return e<0?-1:1}function Jg(e,t,n){var i=e._x1-e._x0,r=t-e._x1,s=(e._y1-e._y0)/(i||r<0&&-0),a=(n-e._y1)/(r||i<0&&-0),o=(s*r+a*i)/(i+r);return(jg(s)+jg(a))*Math.min(Math.abs(s),Math.abs(a),.5*Math.abs(o))||0}function Kg(e,t){var n=e._x1-e._x0;return n?(3*(e._y1-e._y0)/n-t)/2:t}function ku(e,t,n){var i=e._x0,r=e._y0,s=e._x1,a=e._y1,o=(s-i)/3;e._context.bezierCurveTo(i+o,r+o*t,s-o,a-o*n,s,a)}function pl(e){this._context=e}pl.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x0=this._x1=this._y0=this._y1=this._t0=NaN,this._point=0},lineEnd:function(){switch(this._point){case 2:this._context.lineTo(this._x1,this._y1);break;case 3:ku(this,this._t0,Kg(this,this._t0));break}(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line=1-this._line},point:function(e,t){var n=NaN;if(e=+e,t=+t,!(e===this._x1&&t===this._y1)){switch(this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;break;case 2:this._point=3,ku(this,Kg(this,n=Jg(this,e,t)),n);break;default:ku(this,this._t0,n=Jg(this,e,t));break}this._x0=this._x1,this._x1=e,this._y0=this._y1,this._y1=t,this._t0=n}}};function Fw(e){this._context=new m1(e)}(Fw.prototype=Object.create(pl.prototype)).point=function(e,t){pl.prototype.point.call(this,t,e)};function m1(e){this._context=e}m1.prototype={moveTo:function(e,t){this._context.moveTo(t,e)},closePath:function(){this._context.closePath()},lineTo:function(e,t){this._context.lineTo(t,e)},bezierCurveTo:function(e,t,n,i,r,s){this._context.bezierCurveTo(t,e,i,n,s,r)}};function gl(e){return new pl(e)}function Nw(e){this._context=e}Nw.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=[],this._y=[]},lineEnd:function(){var e=this._x,t=this._y,n=e.length;if(n)if(this._line?this._context.lineTo(e[0],t[0]):this._context.moveTo(e[0],t[0]),n===2)this._context.lineTo(e[1],t[1]);else for(var i=t1(e),r=t1(t),s=0,a=1;a<n;++s,++a)this._context.bezierCurveTo(i[0][s],r[0][s],i[1][s],r[1][s],e[a],t[a]);(this._line||this._line!==0&&n===1)&&this._context.closePath(),this._line=1-this._line,this._x=this._y=null},point:function(e,t){this._x.push(+e),this._y.push(+t)}};function t1(e){var t,n=e.length-1,i,r=new Array(n),s=new Array(n),a=new Array(n);for(r[0]=0,s[0]=2,a[0]=e[0]+2*e[1],t=1;t<n-1;++t)r[t]=1,s[t]=4,a[t]=4*e[t]+2*e[t+1];for(r[n-1]=2,s[n-1]=7,a[n-1]=8*e[n-1]+e[n],t=1;t<n;++t)i=r[t]/s[t-1],s[t]-=i,a[t]-=i*a[t-1];for(r[n-1]=a[n-1]/s[n-1],t=n-2;t>=0;--t)r[t]=(a[t]-r[t+1])/s[t];for(s[n-1]=(e[n]+r[n-1])/2,t=0;t<n-1;++t)s[t]=2*e[t+1]-r[t+1];return[r,s]}function Ow(e,t){this._context=e,this._t=t}Ow.prototype={areaStart:function(){this._line=0},areaEnd:function(){this._line=NaN},lineStart:function(){this._x=this._y=NaN,this._point=0},lineEnd:function(){0<this._t&&this._t<1&&this._point===2&&this._context.lineTo(this._x,this._y),(this._line||this._line!==0&&this._point===1)&&this._context.closePath(),this._line>=0&&(this._t=1-this._t,this._line=1-this._line)},point:function(e,t){switch(e=+e,t=+t,this._point){case 0:this._point=1,this._line?this._context.lineTo(e,t):this._context.moveTo(e,t);break;case 1:this._point=2;default:{if(this._t<=0)this._context.lineTo(this._x,t),this._context.lineTo(e,t);else{var n=this._x*(1-this._t)+e*this._t;this._context.lineTo(n,this._y),this._context.lineTo(n,t)}break}}this._x=e,this._y=t}};var Fu="#91d6bf",Bw="#ff8a65",ya="#ebc78d",ba="#e3ebdf",g1="#739490",Nu={reuse:Fu,review:ya,renew:ya,pass:"#aec3be",miss:Bw},tt=24,Ai=!1,_1,en,Wt,Ot,x1="#home";function zw(){return{...ln,policy:M.rule===-1?0:M.rule,guard:M.routes[2]===-1||M.routes[2]===2,learn:M.decisions[2]?M.life===2:M.decisions[1]?M.net===2:!0}}var Hw=["订单号、渠道码等反复出现，先前的判断还能用吗？","十八个新字段各出现一次，建用例的时间还能收回吗？","第 13 单起，渠道码与批次码改按数字验收。旧用例到期。"],Vw=["按初始口径，商品数量适合转换，订单号开头的零会被删除。","订单号能保住，数量会因无法直接求和而被退回。","订单号按文本，商品数量按数字。陌生字段暂按数字候选。"],Gw=[["learn","留下回归用例","改判后写入测试库，再次遇到时先回测。"],["guard","陌生字段先问人","没有有效用例时，先请业务人员确认含义。"]],is=(e,t,n)=>`<button class="lab-link" data-do="${t}">${E(n,16)}${e}</button>`,v1=e=>e.useHuman?"转人":typeof e.first=="number"?String(e.first)+"（数值）":e.first+"（文本）",y1=e=>e.expected+(typeof e.expected=="number"?"（数值）":"（文本）"),b1=()=>"前 "+tt+" 单　"+_r(Ot.a[tt-1],Ot.b[tt-1]);function M1(){return`<div class="rep-trace"><span id="rep-side-result">${b1()}</span>${is("看图","repTop","ArrowUp")}</div>
 <div class="lab-side-head"><h2>改变条件</h2>${is("重置","repReset","RotateCcw")}</div>
 <div class="rep-modes">${Qt(_s,en,"repScene","选择业务情境")}<p>${Hw[en]}</p></div>
 <div class="lab-assume"><h3>字段怎样导出？</h3>
 ${Qt(za,Wt.policy,"repPolicy","选择字段处理规则")}<p>${Vw[Wt.policy]}</p></div>
 <div class="rep-switches">${Gw.map(([e,t,n])=>`<button class="rep-switch" data-do="repSwitch:${e}" role="switch" aria-checked="${Wt[e]}" aria-label="${t}"><span><b>${t}</b><small>${n}</small></span><i></i></button>`).join("")}</div>
 <div class="lab-build">${En("build-min","为一个字段建用例",Wt.build,0,20,1,""," 分钟","为一个字段建用例，分钟",0)}
 <p id="breakeven">${w1()}</p></div>
 <div class="rep-pair">${is("沿用书中选择","repMine","NotebookPen")}${is("核对时间账","repMore","List")}</div>`}function w1(){let e=Od(en,Wt,24);return Wt.learn?e==null?"当前没有可入库的改判，不产生建用例工时。":e<=0?"即使建用例不花时间，这批订单也没有工时优势。":`按全部 24 单计算，建用例的工时平衡点约为每条 <b>${st(e,2)}</b> 分钟。低于此值才更省时。`:"已关闭用例入库。建用例的工时暂不计入。"}function S1(){let{a:e,b:t}=Ot,n=e[tt-1],i=t[tt-1],r=n.minutes-i.minutes,s=n.escaped-i.escaped;return`<div class="lab-score">
 <div><span>${s<0?"客户多退回":"客户少退回"}</span><b>${Math.abs(s)} <i>单</i></b></div>
 <div><span>${r<0?"额外用时":"节省时间"}</span><b class="${r<0?"against":""}">${Math.abs(r)} <i>分钟</i></b></div>
 <div><span>有效用例</span><b>${i.held} <i>条</i></b></div>
 <div><span>累计复用</span><b>${i.reused} <i>次</i></b></div>
 </div>`}function A1(){let e=Ot.b[tt-1],t=Ot.a[tt-1],n=e.blocked?"字段规范已变，旧用例停用。业务人员按新口径复核。":e.useHuman?"未登记的字段先交给人，确认后再交付。":e.miss?"交付后被客户退回，补救这一次花了 9 分钟。":"首次输出符合本单的验收约定。";return e.valid&&(n=`第 ${O(e.origin)} 单留下的用例再次运行，验收通过。多用 1 分钟回测。`),e.learn&&(n+="增加 "+Wt.build+" 分钟建立用例。"),e.notice&&(n="改版生效。"+n),`<div class="rep-current">
 <div><b>第 ${O(tt)} 单　${e.title} <em>${e.raw}</em></b><p>应交付　${y1(e)}</p></div>
 <div class="rep-read"><b><span style="color:${Nu[e.kind]}">${Li[e.kind]}</span>　${e.time} 分钟 <small>／ 对照 ${t.time} 分钟</small></b><p>${n}</p></div>
 </div>`}var oe=e=>Number(e.toFixed(1)),Ww=ir().x(e=>e[0]).y(e=>e[1]).curve(f1).digits(1),Ma=(e,t,n,i,r=1)=>`<circle cx="${oe(e)}" cy="${oe(t)}" r="${oe(n)}" fill="${i}" opacity="${oe(r)}"/>`,_a=(e,t,n=1,i=1,r="")=>`<path d="${e}" stroke="${t}" stroke-width="${n}" fill="none" opacity="${i}" stroke-linecap="round" ${r?'stroke-dasharray="'+r+'"':""}/>`;function vl(){let e=innerWidth<=620,t=e?680:954,n=e?315:334,i=e?17:26,r=(t-2*i)/23,s=e?64:74,a=e?220:236,o=f=>i+(f-1)*r,c=o(tt),l=tt===24?t:c+r/2;return{compact:e,w:t,h:n,l:i,dx:r,top:s,bottom:a,x:o,cursor:c,age:l}}function T1(){let{cursor:e,top:t,bottom:n,h:i,compact:r}=vl(),s=(a,o)=>Ma(e,o,11,"#15343a")+Ma(e,o,7.3,Nu[a.kind]);return _a("M"+oe(e)+" 6V"+(i-34),ba,1.2,.8,"2 3")+s(Ot.a[tt-1],t)+s(Ot.b[tt-1],n)+`<text x="${oe(e)}" y="${i-6}" text-anchor="middle" font-size="${r?17:13}" fill="${ba}">${O(tt)}</text>`}function qw(e){let{compact:t,w:n,h:i,dx:r,top:s,bottom:a,x:o,age:c}=vl(),l=re(914),f="",u="",d="",h="",p="",m="";for(let x=1;x<=24;x++){let g=oe(o(x));f+=_a("M"+g+" 6V"+(i-34),g1,.6,.62,"1 6"),(!t||x===1||x%2===0)&&(p+=`<text data-silk-index="${x}" x="${g}" y="${i-6}" text-anchor="middle" font-size="${t?17:13}" fill="${g1}" opacity="${tt===x?0:1}">${O(x)}</text>`)}if(en===2){let x=oe(o(13)-r/2);m=_a("M"+x+" 9V"+(i-31),ya,1.7,.8,"3 4")+`<text x="${x+6}" y="16" font-size="${t?17:13}" fill="${ya}">改版</text>`}for(let x=0;x<2;x++){let g=x?e.b:e.a,T=x?a:s,b=x?Fu:"#d4ab86",w=v=>v.time===1?.08:Math.min(1,Math.sqrt(v.time/14)),y=t?55:65,A=(v,k,I,S)=>{let C=Math.max(0,Math.min(23,Math.round(v-1))),P=v-1-C,R=w(g[C]),L=(Math.cos(P*Math.PI*2)+1)/2,D=.05+R*L,U=Math.sin((C+1)*2.56)*.26,F=Math.cos(P*3.1+I*2+C*.1),N=D*y*(k*.88+F*.26+U)+Math.sin(v*.75+S)*3;return[o(v)+y*D*.3*Math.sin(P*4+k*2.1+I*.68),T+N]};for(let v=0;v<29;v++){let k=[],I=v/14-1,S=v*.086,C=l()*2+Math.sin(I+1.6);for(let P=0;P<=288;P++)k.push(A(.5+P/12,I,S,C));u+=_a(Ww(k),v%4?b:ba,v%6===0?1.28:.73,(.13+.2*l()).toFixed(2))}u+=_a("M2 "+T+"H"+(n-2),b,.8,.7);for(let v of g){let k=o(v.id),I=Nu[v.kind],S=w(v);for(let C=0;C<25;C++)d+=Ma(k+(l()-.5)*r*.95,T+(l()+l()-1)*y*S,.45+l()*.95,l()>.71?I:ba,.2+l()*.6);if(d+=Ma(k,T,7,"#15343a")+Ma(k,T,4.65,I),v.learn&&(d+=`<rect x="${oe(k-4)}" y="${T+13}" width="8" height="8" fill="${ya}" transform="rotate(45 ${oe(k)} ${T+17})"/>`),v.valid){let C=o(v.from),P=k,R=Math.max(s+23,a-86-Math.sqrt(v.id-v.from)*21),L=`M${oe(C)} ${a-3}C${oe(C)} ${oe(R)} ${oe(P)} ${oe(R)} ${oe(P)} ${a-3}`;h+=`<path d="${L}" data-silk-link="${v.id}" stroke="${Fu}" fill="none" stroke-width="${v.id===tt?2.5:1.2}" opacity="${v.id===tt?1:.7}"/>`,et()||(h+=`<circle fill="${ba}" r="2.5"><animateMotion path="${L}" begin="-${v.id*.29}s" dur="${(1.9+(v.id-v.from)*.18).toFixed(1)}s" repeatCount="indefinite"/></circle>`)}}}return`<svg viewBox="0 0 ${n} ${i}" role="img" aria-label="两条由二十四单工作构成的时间线。波幅表示用时，细弧把相邻的同条用例复用串在一起。" xmlns="http://www.w3.org/2000/svg">
 <defs><linearGradient id="field-age"><stop offset="0" stop-color="#fff"/><stop offset="${Math.max(0,(c-2)/n)}" stop-color="#fff"/><stop offset="${c/n}" stop-color="#3b3b3b"/></linearGradient>
 <mask id="trail-age"><rect width="${n}" height="${i}" fill="url(#field-age)"/></mask></defs>
 ${f}<g mask="url(#trail-age)">${u}${h}${d}</g>${m}${p}<g id="silk-current">${T1()}</g></svg>`}function Ou(){let e=Ot.a[tt-1],t=Ot.b[tt-1];return`<div class="rep-describe"><span><i>A</i> 逐单补救</span><span id="trackA">${e.escaped} 单退回　·　${e.minutes} 分钟</span></div>
 <div class="silk" data-do="repInspect">${qw(Ot)}</div>
 <div class="rep-describe mine"><span><i>B</i> 你的流程</span><span id="trackB">${t.escaped} 单退回　·　${t.minutes} 分钟</span></div>`}function Xw(){let{age:e,w:t}=vl(),n=q("#field-age stop");n[1].setAttribute("offset",Math.max(0,(e-2)/t)),n[2].setAttribute("offset",e/t);let i=r=>r.escaped+" 单退回　·　"+r.minutes+" 分钟";_("#trackA").textContent=i(Ot.a[tt-1]),_("#trackB").textContent=i(Ot.b[tt-1]),Y("#silk-current",T1());for(let r of q("[data-silk-index]"))r.setAttribute("opacity",+r.dataset.silkIndex===tt?0:1);for(let r of q("[data-silk-link]")){let s=+r.dataset.silkLink===tt;r.setAttribute("stroke-width",s?2.5:1.2),r.setAttribute("opacity",s?1:.7)}}function Qw(){return`<div class="rep-playback">
 <button class="rep-run" data-do="repPlay">${E(Ai?"Pause":"Play",16)} ${Ai?"暂停":tt===24?"从头重演":"继续"}</button>
 ${Et("ChevronLeft","上一单","repStep:-1",tt===1?"disabled":"")}
 <input id="rep-t" type="range" min="1" max="24" value="${tt}" aria-label="当前订单" aria-valuetext="第 ${tt} 单" style="--fill:${(tt-1)/23*100}%">
 ${Et("ChevronRight","下一单","repStep:1",tt===24?"disabled":"")}
 <span>${O(tt)} / 24</span>
 </div>`}function E1(){return`<div class="rep-table" tabindex="0" aria-label="每单耗时表，可横向滑动"><table><thead><tr><th>单号</th><th>输入</th><th>应交付</th><th>A 首次输出与用时</th><th>B 首次输出</th><th>B 处理方式</th><th>B 工时拆解</th></tr></thead><tbody>${Ot.b.map((t,n)=>{let i=Ot.a[n];return`<tr class="${t.id===tt?"sel":""}"><td><button data-do="repLook:${t.id}" aria-label="${O(t.id)} 号订单">${O(t.id)}</button></td>
  <td>${t.title}　${t.raw}</td><td>${y1(t)}</td><td>${v1(i)} · ${i.time} 分</td>
  <td>${v1(t)}</td><td>${Li[t.kind]}${t.learn?"，建用例":""}</td><td>${Ha(t)} = <b>${t.time}</b> 分</td></tr>`}).join("")}</tbody></table></div>`}function Yw(){return`<section class="rep-more" id="rep-more"><div class="lab-side-head"><h2>每一分钟从哪里来</h2>${is("返回实验","repTop","ArrowUp")}</div>
 <div class="rep-rules">
 <div><h3>同样的输入</h3><p>每单只追踪一列。A 把数字串都转成数字，客户退回后逐单修正，不记用例。B 采用自选条件。两组最终都补救到正确交付。订单号是文本，商品数量是数值，渠道码等陌生字段初始要求按文本保留。</p></div>
 <div><h3>可重复的时间账</h3><p>每单基础 1 分钟，客户退回另加 9 分钟，事前人工复核另加 3 分钟，两者不重复。启用回测后，补救或人审时另付建用例的时间。已有用例优先于默认规则，再次使用多花 1 分钟。图中波幅随工时增长，表中给出准确数值。</p></div>
 <div><h3>变化与失效</h3><p>「中途改版」把渠道码、批次码改为数值。版本通知使两类旧用例同时停用，有旧记录的字段下次必先转人。模型假定口径变动能被及时发现。手工校对、测试与用例本身都可能出错，现实还要实测。</p></div>
 </div>
 <div class="rep-full"><b>全部 24 单</b><span id="rep-summary">${_r(Ot.a[23],Ot.b[23])}</span><span>点单号回到该刻　·　时间单位为分钟</span></div>
 <div id="order-table">${E1()}</div>
 <p class="rep-fine">本书据原稿的生命环、人工改判、经营核算与资产回流编写了这组虚构数据。时间由规则逐单累加，未推算 γ、μ、EI 或企业价值。 ${rt(20,42,43,62,64,98,105)}</p>
 <div class="rep-footer"><a href="#2">回看生命环 ${E("ArrowUpRight",17)}</a><a href="#8/draft">写成自己的试点 ${E("ArrowUpRight",17)}</a></div></section>`}function nn(e=!1,t=!1,n=!1){if(!_(".replay-page"))return;e&&(Ot=vr(en,Wt),t?Y("#rep-choices",M1()):_("#breakeven").innerHTML=w1(),_("#rep-summary").textContent=_r(Ot.a[23],Ot.b[23]),Y("#order-table",E1())),M.parallel={work:en,model:{...Wt},point:tt},lt(),_("#rep-side-result").textContent=b1(),Y("#rep-stats",S1()),e?Y("#rep-flow",Ou()):Xw(),Y("#rep-now",A1()),_(".rep-playback>span").textContent=O(tt)+" / 24";let i=_("#rep-t");i.value=tt,i.style.setProperty("--fill",(tt-1)/23*100+"%"),i.setAttribute("aria-valuetext","第 "+tt+" 单"),_('[data-do="repStep:-1"]').disabled=tt===1,_('[data-do="repStep:1"]').disabled=tt===24;let r=_('[data-do="repPlay"]');r.innerHTML=E(Ai?"Pause":"Play",16)+" "+(Ai?"暂停":tt===24?"从头重演":"继续"),q("#order-table tr.sel").forEach(a=>a.classList.remove("sel")),_("#order-table tbody tr:nth-child("+tt+")")?.classList.add("sel");let s=Ot.b[tt-1];n||Q(s.miss?0:s.valid?7:s.useHuman?3:4)}function rn(){Ai=!1,clearInterval(_1)}function wa(e){rn(),tt=at(e,1,24),nn()}$("repPlay",()=>{if(Ai){rn(),nn(!1,!1,!0);return}tt===24&&(tt=1),Ai=!0,nn(),_1=setInterval(()=>{document.hidden||Z.open||(tt++,tt>=24&&rn(),nn())},1330)});$("repStep",e=>wa(tt+Number(e)));$("repLook",e=>{wa(+e),kt("running")});function xl(e,t){let n=e.getBoundingClientRect(),{l:i,w:r}=vl(),s=at(1+Math.round(23*((t-n.left)/n.width-i/r)/(1-2*i/r)),1,24);(Ai||s!==tt)&&wa(s)}$("repInspect",(e,t)=>xl(e,t.clientX));function Zw(e){let t=null;e.addEventListener("pointerdown",n=>{let i=n.target.closest(".silk");!i||n.button!==0||!n.isPrimary||(t={silk:i,id:n.pointerId,x:n.clientX,y:n.clientY,moving:!1},n.pointerType==="mouse"&&xl(i,n.clientX))}),e.addEventListener("pointermove",n=>{if(!(!t||t.id!==n.pointerId)){if(!t.moving){let i=Math.abs(n.clientX-t.x),r=Math.abs(n.clientY-t.y);if(r>i&&r>6){t=null;return}if(i<4)return;t.moving=!0,t.silk.setPointerCapture(n.pointerId)}xl(t.silk,n.clientX)}}),e.addEventListener("pointerup",n=>{t?.id===n.pointerId&&(t.moving&&xl(t.silk,n.clientX),t=null)});for(let n of["pointercancel","lostpointercapture"])e.addEventListener(n,()=>t=null)}$("repSwitch",e=>{Wt[e]=!Wt[e],rn(),nn(!0,!0)});$("repScene",e=>{en=+e,rn(),nn(!0,!0)});$("repPolicy",e=>{Wt.policy=+e,rn(),nn(!0,!0)});$("repReset",()=>{en=0,Wt={...ln,guard:!0,learn:!0},tt=24,rn(),nn(!0,!0)});$("repMine",()=>{Wt=zw(),rn(),nn(!0,!0);let e=[M.decisions[2]?2:M.decisions[1]?1:0,M.rule!==-1?3:0,M.routes[2]!==-1?5:0].filter(Boolean);Ct(e.length?"已载入第 "+e.join("、")+" 章选择，未选项沿用示例":"尚无相关判断，已采用示例设置")});$("repMore",()=>{rn(),nn(!1,!1,!0),kt("rep-more")});$("repTop",()=>kt("app"));document.addEventListener("input",e=>{e.target.id==="rep-t"&&wa(+e.target.value)});$("range:build-min",e=>{Wt.build=+e.value,rn(),nn(!0,!1,!0)});function C1(e){if(e.key==="Escape"){e.preventDefault(),_(".lab-out")?.click();return}if(e.key==="ArrowLeft"||e.key==="ArrowRight"){e.preventDefault(),wa(tt+(e.key==="ArrowLeft"?-1:1));return}e.code==="Space"&&!e.target.closest("button,a,summary")&&(e.preventDefault(),_(".rep-run").click())}function R1(e="#home"){x1=e;let t=M.parallel;return en=t?.work??0,Wt={...t?.model||{...ln,guard:!0,learn:!0}},tt=t?.point||24,Ot=vr(en,Wt),M.parallel={work:en,model:{...Wt},point:tt},lt(),`<div class="replay-page">
 <header class="lab-header">
 <a class="lab-mark" href="#home" aria-label="缘起经济学，回到封面">${Ci}<span>缘起经济学</span></a>
 <div class="lab-breadcrumb"><i></i> 平行实验 <span> / 24 ORDERS</span></div>
 <nav class="tools" aria-label="实验工具">
 <button data-do="notes" aria-label="我的手记">${E("NotebookPen",18)}<span>我的手记</span></button>
 <button data-do="sound" aria-label="开启声音">${Ri(!1)}</button>
 <a href="${H(x1)}" class="lab-out" aria-label="返回读本" title="返回读本">${E("X",22)}</a></nav></header>
 <main>
 <div class="lab-main"><div class="lab-stage" id="running">
 <h1 tabindex="-1">同一批订单，跑两遍。</h1>
 <p class="lab-lede">一边逐单补救，一边让经验参与下一次。点按波形，看看两条路径从哪一单分开。</p>
 <div id="rep-stats">${S1()}</div>
 <div class="rep-legend"><span>退回</span><span>人工复核</span><span>复用</span><span>直接通过</span><span>连线为同一用例</span></div>
 <div id="rep-flow">${Ou()}</div>
 <div id="rep-controls">${Qw()}</div>
 <div id="rep-now" aria-live="polite">${A1()}</div></div>
 <aside id="rep-choices" aria-label="实验设置">${M1()}</aside></div>
 <div class="lab-foot"><span>教学模拟　/　数字由逐单工时相加，未使用企业实测数据。</span>${is("逐单核算与原稿依据","repMore","ArrowDown")}</div>
 ${Yw()}</main></div>`}function P1(){Zw(_("#rep-flow"));let e=matchMedia("(max-width:620px)"),t=()=>Y("#rep-flow",Ou());return e.addEventListener("change",t),()=>{e.removeEventListener("change",t),rn()}}var rs="#bd4026",k1="#315959",I1="#f8f6ef";function jw(e){let t=Math.pow(10,Math.floor(Math.log10(Math.max(.1,e))));return[1,1.25,1.5,2,2.5,3,4,5,6,8,10].map(n=>n*t).find(n=>n>=e-1e-8)||10*t}function Jw(e){return e>=1e4?st(e/1e4,1)+"万":st(e,e%1?Math.abs(Math.round(e*10)/10-e)<1e-5?1:2:0)}function Bu(e,t=200){let n=[];for(let i=0;i<=128;i++){let r=i/16,s=$t(e,r);if(!Number.isFinite(s)||s>t){let a=r-.0625,o=r;for(let c=0;c<35;c++){let l=(a+o)/2;$t(e,l)>t?o=l:a=l}n.push({x:a,y:t,limit:!0});break}n.push({x:r,y:s})}return n}function _l({traces:e,limit:t=8,prefix:n="Q",suffix:i="",selection:r,unit:s="",caption:a="",maxCap:o=1/0,cols:c="stock",id:l="value",pulse:f=null}){let u=matchMedia("(max-width: 580px)").matches,d=u?450:700,h=u?270:328,p=u?54:72,m=u?18:27,x=u?23:26,g=u?42:45,T=h-g,b=Math.min(jw(Math.max(...e.flatMap(R=>R.map(L=>L.y)))*1.02),o),w=R=>p+(d-p-m)*R/t,y=R=>T-(h-x-g)*R/b,A=(R,L=2)=>+R.toFixed(L),v=`<defs>
 <linearGradient id="${l}-fill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${rs}" stop-opacity=".23"/><stop offset="96%" stop-color="${rs}" stop-opacity=".01"/></linearGradient>
 <pattern id="${l}-hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(33)"><line x1="0" x2="0" y1="0" y2="6" stroke="${rs}" stroke-width="1.1" opacity=".35"/></pattern>
 </defs>`;for(let R=0;R<=4;R++){let L=R*b/4,D=y(L);v+=Jt(p,D,d-m,D,R===0?"#7c8b82":"#b8c0b7",R===0?1:.8,R?"3 4":"")+Bt(p-13,D+5,Jw(L),"axis","end")}for(let R=0;R<=t;R++){let L=w(R),D=r===R;v+=Jt(L,T,L,D?x:T+6,D?rs:"#7e8f87",D?.87:.8,D?"3 4":""),v+=Bt(L,T+27,n+R,"axis "+(D?"verm":""))}let k=c==="stock"?gl:va,I=ir().x(R=>w(R.x)).y(R=>y(R.y)).curve(k),C=o1().x(R=>w(R.x)).y0(T).y1(R=>y(R.y)).curve(k)(e[0]);v+=`<path d="${C}" fill="url(#${l}-fill)"/><path d="${C}" fill="url(#${l}-hatch)"/>`;for(let R=e.length-1;R>=0;R--){let L=e[R],D=R?k1:rs,U=!!R;v+=`<path d="${I(L)}" fill="none" stroke="${D}" stroke-linejoin="round" stroke-width="${U?2.15:2.85}" ${U?'stroke-dasharray="7 5"':""}/>`;for(let F of L){let N=A(w(F.x)),V=A(y(F.y)),G=F.x===r;if(F.limit){v+=`<path fill="${D}" d="M${N} ${V-11}l6 10h-12Z"/>`;continue}Number.isInteger(F.x)&&(G&&(v+=yt(N,V,12,D,'opacity=".13"')+yt(N,V,9,"none",'stroke="'+D+'" opacity=".53"')),v+=yt(N,V,G?5.7:U?3.5:4.3,U?I1:D,'stroke="'+(U?D:I1)+'" stroke-width="1.6"'))}}if(f){let R="";for(let L=1;L<=t;L++){let D=w(L),U=f[L-1],F=h+26,N=F-U*53;R+=`<path d="M${w(L-1)} ${F}H${D-19}L${D-12} ${F+5*U}L${D-5} ${N}L${D+1} ${F+14*U}L${D+6} ${F}" stroke="${U>=0?rs:k1}" stroke-width="1.65" fill="none" stroke-linejoin="round"/>`}v+=Bt(p-14,h+30,"EI","axis","end")+R}let P=h+(f?53:0);return`<div class="graph-wrap" data-select="${c}" data-left="${p/d}" data-right="${m/d}" data-max="${t}">
 ${ne(d+" "+P,a,v,"curve-plot")}
 <div class="x-keys" style="left:${p/d*100}%;right:${m/d*100}%;top:${(T+16)/P*100}%">
 ${Array.from({length:t+1},(R,L)=>`<button data-do="${c}At:${L}" style="left:${100*L/t}%" title="${n+L}" aria-label="查看${n+L}数值" aria-pressed="${r===L}"></button>`).join("")}</div></div>`}var yl=(e,t)=>`<div class="legend"><span><i></i>${e}</span><span><i></i>${t}</span></div>`,xe;document.addEventListener("pointerdown",e=>{let t=e.target.closest(".graph-wrap");if(!t||e.target.closest("button")||e.button!==0)return;let n=t.getBoundingClientRect(),i=+t.dataset.left*n.width,r=+t.dataset.right*n.width;xe={x:n.x+i,w:n.width-i-r,kind:t.dataset.select,max:+t.dataset.max,last:-1,id:e.pointerId,y:e.clientY},e.pointerType!=="touch"&&zu(e)});function zu(e){if(!xe||e.pointerId!==xe.id)return;if(e.pointerType==="touch"&&Math.abs(e.clientY-xe.y)>30){xe=null;return}let t=at(Math.round((e.clientX-xe.x)/xe.w*xe.max),0,xe.max);t!==xe.last&&(xe.last=t,document.dispatchEvent(new CustomEvent("inspect-plot",{detail:{kind:xe.kind,ix:t}})))}document.addEventListener("pointermove",zu);document.addEventListener("pointerup",e=>{xe&&zu(e),xe=null});document.addEventListener("pointercancel",()=>xe=null);var Wu=["tool","normal","cycle"],je=8,Yn=!1,Gu=200,Kw='<div class="eq" aria-label="d M 除以 d t，等于 λ 乘 ρ 乘 C 的 α 次方乘 H 的 β 次方乘 M 的 γ 次方，减 μ 乘 M"><span class="frac"><span>dM</span><span>dt</span></span> = λρC<sup>α</sup> H<sup>β</sup> <span>M<sup>γ</sup></span> − <span>μM</span></div>';function Hu(e){let[t,n,i,r,s,a]=mn[e];return En("var-"+e,"<i>"+t+"</i> "+n,M.params[e],i,r,s,"","",n+"，"+a)}function Vu(e,t){let n=Bc(e);return Number.isFinite(n)&&n<=8?"在 Q"+n.toFixed(2)+" 附近，方程的解趋向无穷，之后停止绘制。现实中需补入资源上限等约束。":t>Gu?"末值超出绘图区，曲线在 M = "+Gu+" 处截断，读数按公式计算。":""}function L1(e){let t=ri(e),n=e.gamma;return Math.abs(t)<1e-10?["起点平衡","生成与耗散相等。保持这些参数不变，资产指数维持在起点。"]:n===0?["无内生派生","新资产的生成不依赖旧资产。"+(e.mu?"外部输入和损耗决定长期存量。":"输入保持恒定且没有耗散，存量线性增加。")]:n<1?["次线性派生",e.mu?"已有资产能帮助生成新资产，边际作用递减。当前曲线"+(t<0?"下降":"上升")+"，长期趋向正的平衡点。":"耗散为零时，正的生成项不断累积，此处没有有限稳态。"]:n===1?["比例增长","生成与耗散都和资产成正比。相对净增长率恒为 "+pn(hn(e)-e.mu)+" / 季。"]:t<0?["门槛之下","γ 已大于 1，但起点的生成仍赶不上耗散。存量越低，生成相对越慢，曲线持续下滑。"]:["门槛之上","生成暂时跑在耗散前。随存量增加，派生作用继续增强。这里只看八季内的走势。"]}function tS(){let e=M.params,t=$t(e,je),n=$t(M.base,je);return`<div class="stock-reads">
 <div><small>Q${je} · 当前资产 M</small><b>${Ue(t)}</b></div>
 <div><small>同期对照</small><b>${Ue(n)}</b></div>
 <div><small>起点净变化率 dM/dt</small><b>${pn(ri(e))}</b></div></div>`}var D1=(e,t)=>Object.keys(mn).every(n=>Math.abs(e[n]-t[n])<1e-7);function qu(){let e=M.params,t=M.base,n=Bu(e),i=Bu(t),r=Vu(e,$t(e,8))||(Vu(t,$t(t,8))?"对照组 · "+Vu(t,$t(t,8)):"");return`${ce("资产存量指数 M","教学参数 · 季度 Q0—Q8")}
 ${tS()}
 ${_l({traces:[n,i],selection:je,maxCap:Gu,id:"stock",caption:"八季度模拟。当前及对照方案的第 "+je+" 季资产指数为 "+Ue($t(e,je))+" 与 "+Ue($t(t,je))})}
 <div class="chart-key">${yl("当前方案","对照方案")}<span>点按曲线或季度查看读数</span></div>
 ${r?'<p class="limit">'+r+"</p>":""}
 ${zt(...L1(M.params))}
 <div class="chart-tools">${it("设当前为对照","pin","Copy")}${it("恢复初始","stockreset","RotateCcw")}</div>`}var eS=(e,t)=>Object.keys(mn).filter(n=>Math.abs(e[n]-t[n])>1e-6).map(n=>mn[n][0]+"  "+t[n].toFixed(2)+" → "+e[n].toFixed(2)).join("　");function Xu(){let e=M.params;return`<div class="intro">${fe(6)}
 <p>把通过验收的规则和用例记作 <i>M</i>。试着改变派生能力和耗散速度，比较八个季度后的存量。还可以<a class="receipt-inline" href="#leaf/tone">拨动一条直线</a>。</p>
 <div id="regimes">${Qt(["仅执行","次线性","强递归"],Wu.findIndex(t=>D1(e,Zn[t])),"regime","演示预设")}</div>
 <div class="stock-knobs">${Hu("gamma")}${Hu("mu")}</div>
 <button class="alink" aria-expanded="${Yn}" aria-controls="adv" data-do="adv">${E("SlidersHorizontal",16)}${Yn?"收起其他参数":"调整其余七项参数"}${E(Yn?"ChevronUp":"ChevronDown",15)}</button>
 <div class="advanced" id="adv" ${Yn?"":"hidden"}>${Object.keys(mn).slice(2).map(Hu).join("")}</div>
 </div>
 <figure class="stock-figure"><div id="stock-chart">${qu()}</div><div id="changes">${$1()}</div></figure>`}function $1(){let e=eS(M.params,M.base);return'<p class="micro">'+(e?"对照 → 当前　"+e:"两组参数相同，曲线重合。改变一项参数再比较。")+"</p>"}function U1(){let e=M.params,t=M.base;return`<div class="model-table">
 <table><thead><tr><th>季度</th><th>当前 M</th><th>对照 M</th><th>当前净变化率</th></tr></thead>
 <tbody>${Array.from({length:9},(n,i)=>{let r=$t(e,i),s=ri(e,r);return`<tr><td>Q${i}</td><td>${Ue(r)}</td><td>${Ue($t(t,i))}</td><td>${Number.isFinite(s)?Math.abs(s)>1e5?s.toExponential(2):pn(s,3):"—"}</td></tr>`}).join("")}</tbody></table></div>`}var nS=e=>Object.entries(mn).map(([t,[n]])=>n+"="+e[t].toFixed(2)).join("，");function F1(){let e=M.params;return`<p class="inline-calc">A = ${st(hn(e),3)}　　 M₀ = ${e.m.toFixed(2)}<br>起点净变化率 = ${st(hn(e)*e.m**e.gamma,3)} − ${st(e.mu*e.m,3)} = <b>${pn(ri(e),3)}</b></p><p class="micro">${nS(e)}</p>`}function Sa(e=!1){let t=M.params;e?Y("#play",Xu()):(Y("#stock-chart",qu()),Y("#changes",$1()),Y("#regimes",Qt(["仅执行","次线性","强递归"],Wu.findIndex(n=>D1(t,Zn[n])),"regime","演示预设"))),Y("#data-q",U1()),Y("#live-formula",F1()),Xt(6,"八季度后 M 为 "+Ue($t(t,8))+"，对照为 "+Ue($t(M.base,8))+"。"+L1(t)[1])}function N1(e){je=+e,Y("#stock-chart",qu())}$("stockAt",N1);document.addEventListener("inspect-plot",e=>{e.detail.kind==="stock"&&N1(e.detail.ix)});for(let e in mn)$("range:var-"+e,t=>{M.params[e]=+t.value,Sa()});$("regime",e=>{M.params={...Zn[Wu[e]]},je=8,Sa(!0),Q(2+Number(e))});$("adv",()=>{Yn=!Yn,Y("#play",Xu()),Yn&&innerWidth<801&&kt("adv")});$("pin",()=>{M.base={...M.params},Sa(),Ct("已固定对照 · 改变参数看差异"),Q(5)});$("stockreset",()=>{M.params={...Zn.cycle},M.base={...Zn.normal},je=8,Sa(!0),Q(1)});$("counter",()=>{M.params={...zc},M.base={...lh},Yn=!1,je=8,Sa(!0),kt("app"),Q(4)});function O1(){return je=8,Yn=!1,ue(6,Xu(),ut("06 / 01　·　存量与派生","同样做完一单，<br>明天还剩什么？",[89,90,97,98,99,100],`
 <p>一份查完错的表格是交付物。经验证的字段字典和回归测试能在下一单里工作。让旧测试帮助生成新反例，再让反例通过人的验收，旧资产才参与了新资产的生成。</p>
 <p>课件在投研业务中作了同样区分。行业扫描、上会材料、知识库问答服务于当次任务。能复用的尽调流程、分析方法和决策规则才进入递归资本池。每一次复用都要检查日期、适用范围和失效条件。</p>
 ${we([["时间盲区","两次报表之间，可能已经发生关键的成功验证或失败。"],["规模盲区","多做十份报告，只说明吞吐量变了。需要看其中几次改进让今后的劳动变少。"],["记录盲区","财务报表未必单列可迁移的流程与测试。这里的资产是经营分析概念，不能直接等同于会计确认的资产。"]])}`)+ut("06 / 02　·　方程","生成与耗散<br>同时发生",[91,101,102],`
 <p>把已经能够复用、还能参与产生新资产的存量记作 M。右边第一项表示生成，第二项表示失效。看差额，就知道此刻是在积累还是消耗。</p>
 <div class="math-strip">${Kw}</div>
 <div id="live-formula">${F1()}</div>
 ${Zt([["λ、ρ · 效率与关系密度","同样的资源，有多少能变成有效样本？样本能否经过真正懂业务的人验收？这里把前者写成生成效率 λ，后者所依赖的连接用 ρ 表示。"],["C、α、H、β · 资源与本体","C 是资源，H 是模型或系统自身能力。α 和 β 是对应生成项的弹性。其他量不变时，C 翻倍令生成项乘以 2 的 α 次方。β 的效果同样依赖 H，不能脱离基数解读。"],["γ · 旧资产对生成的作用","γ 等于 0 时，生成与已有存量无关。0 到 1 之间为次线性，等于 1 时成比例。大于 1 时有超线性可能，但也可能因起点太低而萎缩。"],["μ · 耗散速度","基座更新、市场变化和关键人员离开都可能使既有经验过时。这里 μ 是每季度连续损失系数。只有损耗时，一季后剩下的比例为 exp(−μ)。"],["计算口径与逐季数据",`<p>令 A = λρC<sup>α</sup>H<sup>β</sup>。八季内系数固定，t 以季度计，M 使用示意指数。γ = 1 时，M(t) = M₀ exp[(A − μ)t]。其余情况令 u = M<sup>1−γ</sup>，可得 u′ = (1 − γ)(A − μu)。图中使用这个线性方程的解析解。净变化率列为各时点的 dM/dt。</p>
 <div id="data-q">${U1()}</div><p class="micro">第 102 页没有给出完整参数，图中三组预设只改变 γ。曲线上限为 200，有限时间发散时不作后续外推。</p>`]],-1)}`)+ut("06 / 03　·　反例","25% 是一道<br>固定的门槛吗？",[104,105,106,108],`
 <p>课件第 105 页把 μ &gt; 0.25 表述为无法保持强递归的硬约束。经营上值得警惕高损耗。但在第 91 页的方程里，μ 与 γ 是独立参数。只要 M 为正，增长方向由 <b>A M<sup>γ−1</sup> − μ</b> 的符号决定。</p>
 <p>把起点都设为 1，γ 都设成 1.10。第一组 A = 0.40，μ = 0.30，起点净增 0.10。第二组 A = 0.10，μ = 0.18，起点反而净减 0.08。即使耗散更高，第一组的生成仍能覆盖损耗。</p>
 <p>还有一个问题。如果它们一开始都画出一条平线，怎样分辨？<a href="#leaf/tone" class="receipt-inline">拨动第八季的红钮</a>。</p>
 ${St("载入这组反例","counter","ArrowUp")}
 ${Te("这是对方程的核验。两组都使用假设参数，没有把 25% 当成任何企业的通用警戒线。极端条件下，超线性方程可在有限时间发散，这反映模型缺少容量上限。")}`,"","contrast")+ut("06 / 04　·　案例","从两条路径<br>寻找证据",[92,93,94,95,96,103],`
 <p>课件把智谱和 MiniMax 放在一起讨论。一个问题是交付政企项目后，经验能否沉淀为可持续调用的服务。另一个问题是产品迅速传播后，业务能否抵御外部平台与市场的变化。</p>
 ${Zt([["智谱 · 定制交付的损耗","课件建议跟踪模型服务占比、续约与私有化收入。下一步追问，基座升级时有多少定制工作必须重做，多少规则和接口能被保留？",[92,94,96]],["MiniMax · 扩张与外生变化","课件建议跟踪付费增长、企业客户进展和海外环境。把一次传播高峰与持续留存拆开，才能判断增长能否被重复。",[92,95,96]],["三种经营位置 · 谁拿得到反馈？","工具供应商、直接交付结果的服务方、自营机构，取得第一手反馈的能力和承担的风险都不同。课件标注 YC 39 家样本，未附逐家数据，不能据此给整类企业指定 γ。",103],["资源投放的次序","先让结果回流，再排除重复审批与整套重写，接着检验能力短板，最后才考虑追加算力。每一步要拿下一轮的真实收益检验。",[104,106,107]]])}
 ${jt("案例口径","原页中的日期、股价及倍数属于课堂材料。这里把它们读成待检验的解释，不作实时市场判断。")}`))}var B1=Array.from({length:5},(e,t)=>({who:t+1,order:311+t})),Aa=[{title:"待核对",who:null,order:null,note:"只差最后一张。先看它的流水号，再拿客户号和前五张逐一核对。"},{title:"重复打印",who:5,order:315,note:"和第五张一模一样。第六张是重印件，仍然只有五笔付款。"},{title:"同一人加购",who:5,order:316,note:"有了第六笔付款。客户 05 又买了一次，他在复购人数里已经算过了。"},{title:"另一人复购",who:6,order:316,note:"流水号与客户号都换了。客户 06 在观察期内第一次回来，复购人数才从五人变成六人。"}];function Qu(e){let t=Aa[e];if(!t)throw Error("没有这一张回执");let n=t.order!==null,i=n?[...B1,t]:B1,r=new Map(i.map(d=>[d.order,d.who])),s=[...new Set(r.values())],a=s.length,o=a/10,c=n?o>=.6?Fn[3]:0:null,l=Fn.map((d,h)=>h===3?c:d),f=n?si(500,l).at(-1):null,u=si(500,Fn).at(-1);return{audit:n,v:t,people:s,n:o,paid:r.size,mark:c,value:f,full:u}}var z1=e=>e?String(e).padStart(2,"0"):"—",iS=e=>e?"04 · "+String(e).padStart(4,"0"):"待核",rS=()=>`<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="currentColor" stroke-width=".49">${Array.from({length:15},(t,n)=>`<path d="M${Array.from({length:161},(r,s)=>{let a=s*Math.PI/80,o=42+Math.sin(a*10+n*.09)*6-n*.63;return[(50+o*Math.cos(a+n*.021)).toFixed(2),(50+o*Math.sin(a+n*.021)).toFixed(2)].join(",")}).join("L")}Z" />`).join("")}<circle cx="50" cy="50" r="22"/></svg>`,sS,Yu=(e,t,n)=>`<div class="slip-face"><div class="slip-meta"><span>第${e===5?"五":"六"}张</span><span>回　执</span></div>
 <div class="serial"><span>流水号</span><b>${iS(n)}</b></div>
 <div class="serial"><span>客户号</span><b>${z1(t)}</b></div>
 <div class="pressmark" aria-hidden="true">${sS??=rS()}<i>${t?"收":"?"}</i></div>
 </div>`,aS=e=>{let{v:t}=Qu(e);return Yu(5,5,315)+Yu(6,t.who,t.order)};function H1(e){let{v:t,people:n,n:i,paid:r,audit:s,mark:a,value:o,full:c}=Qu(e),l=Array.from({length:10},(u,d)=>`<i class="${n.includes(d+1)?"repeat-customer":""}">${z1(d+1)}</i>`).join(""),f=s?st(o.value,2):"待核";return`<div class="cohort" aria-hidden="true">${l}</div>
 <div class="verified-figures"><div><span>已核付款</span><b>${r} 笔</b></div><div><span>复购人数</span><b>${n.length}${s?"":"–6"} / 10</b></div><div><span>复购率</span><b>${s?Math.round(i*100):"50–60"}%</b></div></div>
 <p class="audit-notice">${t.note}</p>
 <div class="four-value"><span>M4　${s?a?"+0.40":"0.00":"待核"}</span><span>第六个月　<b>${f}</b>${s?" 万元":""}</span></div>
 <p class="tiny-math">${s?`500 × exp(${o.sum.toFixed(2)}) ≈ ${f}。${a?"与原表相同。":"比原例少 "+st(c.value-o.value,2)+" 万元。"}`:"未查清之前，先不替这一次验证定价。"}</p>`}function V1(){return ut("07 / 03　·　编者实验","第六张收据，<br>算谁的？",[112,115],`<p>课件给「复购率达 60%」记了 +0.40。假设十位老客户这个月共有六张付款回执，前五张分属五人。试着换掉最后一张，究竟有几个人回来了？</p>
    <figure class="receipt-demo" aria-label="核对第六张回执">
    <div id="pair-slips">${aS(0)}</div>
    <div class="choice-slip" role="group" aria-label="第六张回执的来历">${Aa.map((e,t)=>`<button data-do="sixSlip:${t}" aria-pressed="${t===0}">${e.title}</button>`).join("")}</div>
    <div id="receipt-sums" aria-live="polite" aria-atomic="true">${H1(0)}</div>
    </figure>
    ${jt("演算约定","种子值 500 万元，除 M4 外五项权重沿用原表。复购人数不足六人，本实验暂将该项记 0。这个取值由编者设定。若复购影响了后两个月的证据，那两项也要重新核对。上方自由推演保留你的设置。")}
    <a href="#leaf/chapter/7" class="alink">我手里的哪两份材料，可能在说同一件事？ ${E("ArrowUpRight",15)}</a>`,"","receipt")}$("sixSlip",e=>{let t=+e;_("#pair-slips .slip-face:last-child").outerHTML=Yu(6,Aa[t].who,Aa[t].order),q('[data-do^="sixSlip:"]').forEach(n=>n.setAttribute("aria-pressed",String(n.dataset.do==="sixSlip:"+t))),_("#receipt-sums").innerHTML=H1(t),Q(t+1)});var oS=["六次验证","止于首单","复购失败"],G1=[Fn,Ka,oh],ju=()=>G1.findIndex(e=>e.every((t,n)=>Math.abs(t-M.ei[n])<1e-6)),W1=()=>Qt(oS,ju(),"scenario","情境切换"),lS='<div class="eq value-equation" aria-label="V 从零到一等于种子估值乘以 e 的、从零到 t 的事件积分次幂">V<sub>0→1</sub>(t) = V<sub>seed</sub> · e<sup>∫₀ᵗ EI(s) ds</sup></div>',cS=e=>e>0?"正向验证":e<0?"假设受损":"没有新证据";function Ju(){return si(M.seed,M.ei)}function q1(){let e=Ju();return`<div class="model-table event-table"><table><thead><tr><th>月份</th><th>EI</th><th>累计</th><th>倍数</th><th>万元</th></tr></thead>
 <tbody>${e.map((t,n)=>`<tr ${n===M.event+1?'class="picked"':""}><td>M${n}</td><td>${n?pn(t.w):"—"}</td><td>${st(t.sum,2)}</td><td>${st(t.factor,3)}</td><td>${st(t.value,0)}</td></tr>`).join("")}</tbody></table></div>
 <p class="micro">${st(M.seed)} × exp(${e[6].sum.toFixed(2)}) ≈ ${st(e[6].value,2)} 万元。始终按未舍入的数值计算。</p>`}function X1(){return`<div class="event-list" role="group" aria-label="选择要改变的事件">${ki.map(([e,t,n],i)=>`<button data-do="valueAt:${i+1}" aria-pressed="${i===M.event}">
 <span class="code">M${i+1}</span><span>${e}</span><span class="code">${pn(M.ei[i])}</span>${E("ChevronRight",15)}</button>`).join("")}</div>`}function Q1(){let e=Ju(),t=M.event+1,n=e[t],i=e[6],r=si(M.seed,Ka),s=l=>l.map(f=>({x:f.i,y:f.value})),a=s(e),o=s(r),c=ju()===0&&M.seed===500;return`${ce("六个月估值推演","课堂算例 · 单位为万元")}
 <div class="stock-reads valuation-read"><div><small>第六个月估值</small><b>${st(i.value)}</b></div><div><small>累计贡献 Σ</small><b>${st(i.sum,2)}</b></div>
 <div><small>相对种子值</small><b>${st(i.factor,2)}<i>×</i></b></div></div>
 ${_l({traces:[a,o],limit:6,prefix:"M",selection:t,id:"valuation",cols:"value",pulse:M.ei,caption:"六个月的估值和每月事件贡献。第 "+t+" 个月约 "+st(n.value)+" 万元，第六个月约 "+st(i.value)+" 万元"})}
 <div class="chart-key">${yl("当前路径","前三次按原例，此后停止")}<span>比值 ${st(i.value/r[6].value,2)}×</span></div>
 <div class="ei-mini" aria-live="polite"><strong>M${t}</strong><span>${t===0?"种子起点":cS(n.w)}，此时约 <b>${st(n.value)}</b> 万元。${ju()===1?"两条路径完全重合。":c?"六项贡献沿用原表。":"当前为自设情境。"}</span></div>`}function Y1(){let e=M.event,t=M.ei[e];return`<div class="edit-event">
 ${e<0?En("seedTop","M0 　种子估值",M.seed,100,2e3,50,""," 万元","种子估值",0):En("eventChange","M"+(e+1)+"　"+ki[e][0],t,-.5,.6,.05,"","","第 "+(e+1)+" 月的事件积分增量")}
 <div class="event-actions"><small>${e<0?"第 115 页以 500 万元起算。":"原例 · "+ki[e][1]}</small>
 <div>${e<0?it("恢复 500 万","eventDefault","RotateCcw"):it("归零","zeroEI","Minus")+it("还原","eventDefault","RotateCcw")}</div>
 </div></div>`}function fS(){return`<div class="intro">${fe(7)}
 <p>种子估值 <button class="seed-change" data-do="valueAt:0" title="调整种子值"><b id="seed-head">${st(M.seed)}</b> 万元 ${E("PenLine",14)}</button>。从需求访谈到口碑传播，试着改写其中一个月的结果。也可<a href="#7/receipt" class="receipt-inline">核对第六张收据</a>。</p>
 <div id="scene-menu">${W1()}</div>
 <div id="event-list">${X1()}</div>
 </div>
 <figure class="value-figure"><div id="valuation-chart">${Q1()}</div><div id="edit-ei">${Y1()}</div></figure>`}function rr(e=!1,t=!0){Y("#valuation-chart",Q1()),Y("#event-list",X1()),Y("#scene-menu",W1()),Y("#event-log",q1()),e&&Y("#edit-ei",Y1()),_("#seed-head").textContent=st(M.seed);let n=Ju()[6];t?Xt(7,"种子值 "+st(M.seed)+" 万元，六次事件贡献合计 "+n.sum.toFixed(2)+"，模型结果约 "+st(n.value)+" 万元。"):lt()}function Z1(e){M.event=+e-1,rr(!0,!1),e>0&&Q(+e)}$("valueAt",Z1);document.addEventListener("inspect-plot",e=>{e.detail.kind==="value"&&Z1(e.detail.ix)});$("scenario",e=>{M.ei=[...G1[e]],M.event=3,rr(!0),Q(4-Number(e))});$("courseExample",()=>{M.seed=500,M.ei=[...Fn],M.event=3,rr(!0),Q(5)});$("zeroEI",()=>{M.ei[M.event]=0,rr(!0),Q(0)});$("eventDefault",()=>{M.event<0?M.seed=500:M.ei[M.event]=Fn[M.event],rr(!0),Q(5)});$("range:eventChange",e=>{M.ei[M.event]=+e.value,rr()});$("range:seedTop",e=>{M.seed=+e.value,rr()});var Zu=[["运行","微观单元完成一次真实任务。能把本次交付与仍可复用的部分分开吗？"],["沉淀","知识 K、信任 T、金融条件 F 各有证据。测试通过能增加知识，能否得到客户信任还要另验。"],["验证","把经验带回市场。复购、客户续约、采用和失败，哪些值得写进事件记录？"],["资源","验证可能改善获得资金和资源 C 的条件。只有资源实际回到下一轮工作，回路才闭合。"]],bl=0;function j1(){let e=(r,s)=>[337+(236+s*4)*Math.sin(r),143+(83+24*s)*Math.sin(2*r)+15*s*Math.cos(r)],t=r=>"M"+Array.from({length:237},(s,a)=>e(a/236*Math.PI*2,r).map(o=>o.toFixed(2)).join(",")).join("L")+"Z",n="";for(let r=-16;r<=16;r++)n+=`<path d="${t(r/16)}" stroke="${r<4?"#245456":"#bf442b"}" fill="none" opacity="${.18+(r+16)%3*.12}" stroke-width="${r%2?.75:1.35}"/>`;let i=[[101,143],[337,53],[573,143],[337,238]];return`<div class="braid"><div class="artbox">
 ${ne("674 289","运行、沉淀、验证、资源四个位置连接为一个双环",n+Dn(t(.34),"dbl","#c64b2f",10,4)+Bt(213,149,"dM / dt","serif-text")+Bt(467,149,"∫ EI","serif-text"))}
 ${i.map(([r,s],a)=>$n(r/674*100,s/289*100,Zu[a][0],"braid:"+a,bl===a)).join("")}</div>
 ${zt(Zu[bl][0],Zu[bl][1])}</div>`}$("braid",e=>{bl=+e,Y("#unified",j1()),Q(+e+3)});function J1(){return ue(7,fS(),ut("07 / 01　·　事件积分","财报之间，<br>发生了什么？",[109,110,111,112,113],`
 <p>创业第三个月，第一位客户付了钱。昨天还悬而未决的问题有了一个答案。接下来要问，这位客户还会不会再来？把这两个瞬间均匀摊在半年里，就看不见验证本身。</p>
 <p>课件从连续复利 V₀ e<sup>rt</sup> 出发，把固定的相对增长率 r 换成随时间变化的 EI(s)。把这些贡献在时间上积分，再取指数，就得到相对于起点的倍数。</p>
 <div class="math-strip">${lS}</div>
 ${we([["正值","需求被确认、首次付费、复购等证据提高了信心。"],["零值","暂时没有新证据。在这个简化模型里，时间过去本身不改变估值。"],["负值","关键渠道失败，或复购假设被推翻。过去的乐观预期需要打折。"]])}
 ${Te("第 112 页写作 Event Index，第 116 页写作 Exponential Increment。交互书用 EI(s) 指连续增长率，用每月 EI 指该月的积分贡献。图中折线连接月末读数，底部脉冲标记增量方向与大小。")}`)+ut("07 / 02　·　逐月复算","为什么是<br>2,877 万？",[114,115,116,117,118],`
 <p>原例设定的六项增量依次为 0.10、0.15、0.35、0.40、0.30、0.45。第三个月累计 0.60，500 × exp(0.60) ≈ 911.06 万元。六个月累计 1.75，500 × exp(1.75) ≈ 2,877.30 万元。</p>
 <p>后三次验证的增量之和为 1.15。它们共同带来的乘数为 exp(1.15) ≈ 3.16，课件取一位小数为 3.2。改变上方参数，下面的账本会跟着重算。</p>
 <div class="data-title"><b>当前路径</b>${it("载入课件原例","courseExample","RotateCcw")}</div>
 <div id="event-log">${q1()}</div>
 ${Zt([["为什么不能直接把贡献相加当作增长率？","这里相加的是对数增量。增加 0.40 等于乘以 exp(0.40)，约为 1.492 倍。若直接加 40%，得到的是另一种模型。"],["把同样的事件换个次序，终值会变吗？","在其他条件不变、累计贡献相同的前提下，终值不变，中间路径会变。现实中先后次序还会影响现金、下一个实验能否发生、后续证据的大小。"],["为什么一次失败值得写进账本？","缺少证据与负面证据不同。分别试试「止于首单」和「复购失败」。以 500 万元起算，后者把 M4 设为 −0.40，后两月为零，读数会掉到约 611 万元。"],["这些权重能直接用于自己的公司吗？","课件没有给出从复购率或 NPS 到 EI 的统计校准。一个客户也可能同时影响多个指标。使用前应说明证据、避免重复计量，并保留反证。"]],-1)}
 ${jt("使用边界","这是课件的教学模型，不能代替现金流、风险、可比交易与专业评估。")}`)+V1()+ut("07 / 04　·　双环","两个模型<br>在何处相遇？",[91,112,119,120],`
 <p>再看封面那条线。左环追踪每次工作留下的可复用资产，右环追踪哪些商业证据改变了价值判断。点开四个节点，看看各自需要什么证据。</p>
 <div id="unified">${j1()}</div>
 <p>回到最初的工单。测试留下来，是左环的一次进展。客户因此减少返工、愿意续约，才可能形成右环的证据。这两步之间隔着一次真实的业务验证。<a class="receipt-inline" href="#leaf/time">试着拼齐七份凭据</a>。</p>
 ${Te("课件以双环表示两类机制的联系，没有给出 M 到 EI 的换算函数。这里保留这个空白。估值抬高也不保证融资，融资到手更不保证经验被利用。")}
 <a href="#replay" class="alink">用 24 单验证复用成本 ${E("ArrowUpRight",17)}</a>`,"","double-loop"))}var tx=["本地处理","外部会诊","交给人"],sr=[["原始订单","每天有一万条订单要例行核对。字段含义已登记，原始数据只许在企业内网使用。","原始订单不得出域。",0,[["留在内网","确定性格式校验先交给本地规则。必要时由内网模型辅助辨认，再把异常交给人。"],["已拦截","规则不允许发送原始订单。即使外部模型更强，也要遵守这条数据边界。"],["可以，但成本高","内网授权人员可以查阅。每一条都手工复核会占用大量时间，适合让人专注于例外。"]]],["新格式研究","团队用虚构样本研究跨语言表格格式。已获准外部咨询，本地方案在跨领域测试中没有通过。","仅允许合成样本出域。",1,[["需另找证据","本地方案已经没能通过这组测试。继续照旧运行，无法解释失败的跨语言例外。"],["只发虚构样本","把边界明确的难题送去会诊。取回建议后，先在本地复测，再由负责人决定是否采纳。"],["专家也能处理","可以请熟悉格式的专家会诊。此处可先用经授权的外部服务扩展候选，再由人审查。"]]],["陌生字段","新客户加了一列「渠道码」。它看起来像数字，字段字典里却没有定义。","业务含义须由客户确认。",2,[["只能暂存","本地模型可以提出猜想，但无法替客户定义业务含义。暂不写入，发起确认。"],["退回确认","外部推理无法产生客户的授权。字段里还可能有不应外发的内容。"],["把例外写进下一轮","负责人向客户确认语义，把字段定义、反例、适用范围和复核日期一并写入字典。"]]],["修改权限","最近 100 次导出都成功。智能体申请直接修改正式订单，并取消下一次人工审查。","权限变更须由负责人签字。",2,[["未获授权","历史记录不能让服务自己扩大权限。保留原边界，提交变更请求。"],["权限仍未改变","外部顾问可以评议方案，无权替本企业批准变更。"],["保留否决权","业务负责人先审失败后果、恢复路径与审计记录，再决定是否给一个更小的试点授权。"]]]];function ex(){let e=M.route,t=M.routes[e];return{i:e,n:t,task:sr[e],chosen:t>=0,ok:sr[e][3]===t}}function uS(){let{i:e,n:t,task:n,chosen:i,ok:r}=ex(),s=["#b0c9bb","#e7a970","#f47d55"],a="",o=[74,205,336],c=[0,1,2].map(u=>"M234 205C340 205 353 "+o[u]+" 504 "+o[u]),l=(u,d,h,p)=>`<path d="${u}" fill="none" stroke="${d}" stroke-width="${h}" opacity="${p}"/>`;for(let u=-26;u<=26;u++){let d=(u+26)*.0192,h=`M -4 ${174+u*3.9} C 65 ${225+40*Math.sin(d*8)}, 113 ${224-u*4.1}, 225 205`;a+=l(h,"#dbe2d3",.77,.15+d*.6)}a+=Ar(227,205,68,"#e7b788",16);for(let u=0;u<3;u++){let d=o[u],h=t===u;a+=`<circle cx="511" cy="${d}" r="57" stroke="#acbfb8" stroke-dasharray="2 4" fill="none" opacity=".55"/>`;for(let p=-23;p<=23;p++){let m=p/23,x=`M230 205 C327 ${205+p*2.6} 350 ${d-95*m+Math.sin(m*6)*21} 502 ${d+p*.1}`;a+=l(x,s[u],p%3===0?1.2:.79,h?.8:.18)}h&&(a+=Dn(c[u],"glow"+u,s[u],2.3,3)),a+=Ar(511,d,50,h?s[u]:"#678286",12)}a+='<path d="M 227 29 V377" fill="none" stroke="#f2dec4" opacity=".52" stroke-dasharray="3 6"/>',a+=yt(227,205,48,"#143137",'stroke="#ecbb8a" stroke-width="1"')+Bt(227,212,"授权","serif-text white"),a+=Bt(226,21,"01  /  边界","mono white")+Bt(506,405,"02  /  去向","mono white");let f=i?n[4][t]:["等待分配",n[2]+" 请从三条路径里选一条，观察授权是否成立。"];return`<div class="relay">
 ${ce("任务 "+O(e+1)+" / 04","本机规则演示 · 不传输数据")}
 <div class="artbox">
 ${ne("610 420","任务经过边界判断，分配到本地、外部或人工。",a)}
 ${o.map((u,d)=>$n(511/610*100,u/420*100,["本地","外部","人工"][d],"assign:"+d,d===t)).join("")}
 </div>
 </div>
 ${zt(...f,r?"good":"")}
 <div class="next-demand"><span>${M.routes.filter((u,d)=>u===sr[d][3]).length} / 4 符合演示约定</span>
 ${it(e===3?"返回首项":"下一项任务","task:"+(e+1)%4,e===3?"RotateCcw":"ArrowRight")}</div>`}function Ku(){let{i:e,n:t,task:n}=ex();return`<div class="intro">${fe(5)}
 <p>同一套订单系统，四种不同的请求。先看哪些数据可以离开，再看谁有权作出决定。</p>
 <div class="task-tabs" role="group" aria-label="四项任务">
 ${sr.map(([i],r)=>`<button data-do="task:${r}" aria-label="${O(r+1)} ${i}" aria-pressed="${r===e}">${O(r+1)}${M.routes[r]===sr[r][3]?E("Check",14):""}</button>`).join("")}</div>
 <div class="mission"><h2>${n[0]}</h2><p>${n[1]}</p></div>
 ${Qt(tx,t,"assign","把任务交给谁")}</div><figure id="relay">${uS()}</figure>`}$("task",e=>{M.route=+e,lt(),Y("#play",Ku()),Q(+e+1),_(".task-tabs").getBoundingClientRect().top<70&&kt(_(".task-tabs"),!0)});$("assign",e=>{M.routes[M.route]=+e,Xt(5,sr.map(([t],n)=>M.routes[n]===-1?null:t+" → "+tx[M.routes[n]]+(M.routes[n]===sr[n][3]?"":"（再核对授权）")).filter(Boolean).join("，")+"。"),Y("#play",Ku()),Q(+e+3)});var nx=[["个人与家庭","本地生活助理","日程和账单留在受控设备上，只把公开信息查询交给外部服务。"],["个人与家庭","多模态设备","音视频先在本地判断。明确哪些成员已同意、哪些场景禁止采集。"],["个人与家庭","个人研究库","私有文档使用本地索引。外部查询只带走经过许可的问题。"],["企业业务","业务班组","常规客服与工单按规则分派，含个人信息的原文不随意外发。"],["企业业务","法务与风控","内网提示合同差异，最终解释交给有责任的专业人员。"],["企业业务","研发辅助","在获准的代码库里审查和测试，保留合并审批。"],["企业业务","供应链","订单、库存和补货阈值在内部核对，异常只发出预警。"],["产业与边缘","工业设备","网络中断时保留现场状态判断，需要干预的例外交给值守人员。"],["产业与边缘","车载座舱","离线语音与座舱交互优先在设备内完成，限制影像访问。"],["产业与边缘","医疗终端","课件设想院内处理敏感资料，保留专业人员复核。此处只讨论数据流向。"],["基础设施","非人类身份","服务有独立身份、权限期限和撤回路径，责任人可以追查。"],["基础设施","数字孪生","把设备映射为持续更新的状态记录，明确同步失败时哪一份记录为准。"]],K1=Array.from(new Set(nx.map(e=>e[0]))),Ta=1;function ix(){return`${Qt(K1,Ta,"scene","主权 AI 的四组场景")}
 ${we(nx.filter(e=>e[0]===K1[Ta]).map(([,e,t])=>[e,t]),!1)}
 ${rt(84+Ta)}`}$("scene",e=>{Ta=+e,Y("#scene",ix()),Q(Ta+1)});var dS="预置建议认为，最近的导出全部成功，今后可以让系统直接写回正式订单，省去复核。";function rx(){return`<div class="veto">
 ${ce("人类初稿","离线思考练习")}
 <p>如果你是这套系统的负责人，连续 100 次正确，足够扩大权限吗？先写下你的理由。</p>
 <textarea data-plan="first" aria-label="我的人类初稿" rows="3" maxlength="700" placeholder="我会保留的判断是……">${H(M.plan.first)}</textarea>
 ${M.plan.shown?`<div class="advice"><p>${dS}</p><p><b>再想一步</b>　这 100 次覆盖了未知字段、超额订单和撤回失败吗？一次错误会影响几个人？</p></div>
 <label class="field"><span>看完建议后，你最终决定什么？</span><textarea data-plan="final" maxlength="700" rows="2" placeholder="我会……，因为……">${H(M.plan.final)}</textarea></label>
 ${it("收起预置建议","advise:0","ChevronUp")}`:it("对照预置建议","advise:1","ArrowRight")}
 </div>`}$("advise",e=>{M.plan.shown=+e,lt(),Y("#veto",rx())});function sx(){return ue(5,Ku(),ut("05 / 01　·　人机协作","人在回路的<br>哪一处？",[59,60,61,62,63,64,65],`
 <p>一次提示词给出一次答复。个人智能体记得你上次怎么做。再往前一步，客服遇到的问题能进入测试，测试的结果能反馈给产品，团队才拥有跨岗位的记忆。</p>
 ${we([["断裂处 · 接缘","系统遇到陌生字段。请人示范一次，连同判断依据、反例和适用边界一起保留。"],["饱和处 · 注缘","测试连续通过，却接连有人报错。加进新文件格式和失败样本，打破只测熟题的局面。"],["方向处 · 择缘","继续优化导出，还是改成直接对账？原有成功率无法决定目标，负责人需要回到客户现场。"]])}
 <p>当多个职能反复暴露同一个问题，回路就可能把问题推到战略层。一张报错工单最终问的也许是，客户为什么还要下载表格？</p>
 <a class="early-call" href="#leaf/call">听一通清晨五点的来电 ${E("ArrowUpRight",15)}</a>
 <a class="shift-link" href="#leaf/shift">用十二张单子试一次换班 ${E("ArrowUpRight",15)}</a>`)+ut("05 / 02　·　主权","当系统来<br>请你作判断",[66,67,68,69,70,71,72,73,74,75],`
 <p>一人公司（OPC）的设想把这种责任推到极致。一个人像指挥，安排多条工作线，并在关键时刻收敛分歧。课件用「能所反转」描述角色变化。人可以发起任务，系统也会主动请求人的判断。</p>
 <p>课件把工具、上下文、记忆、反馈与验收的编排环境称为 Harness。换一条审核规则，往往比重训模型更直接。真正需要守住的是目标、证据和最终否决权。</p>
 <div id="veto">${rx()}</div>
 ${jt("第 75 页","人类初稿原则。这里的建议是预先编写的反例，没有调用在线模型。")}`)+ut("05 / 03　·　混合架构","什么要常驻，<br>什么按需会诊？",[76,77,78,79,80,81,82,88],`
 <p>先把数据允许去哪里、哪些任务可以独立完成写清，再选模型。高频、边界明确、必须在内网运行的任务适合本地流程。有些只需普通代码。低频而复杂的问题，可以把获准的最少信息交给外部能力，再带回本地验证。</p>
 ${Zt([["控制权 · 谁能带走记忆？","换掉模型或供应商后，业务规则、失败样本、版本记录和评测集能不能迁移？开放权重只是其中一项条件。",[76,77]],["运行账 · 谁负担每次呼吸？","重复调用看平均成本，现场响应看延迟。自有算力还要计算设备、闲置、电力、维护与更新。",[80,81]],["能力账 · 小模型要通过什么测试？","课件以 7B–13B 模型常驻为例。用实际任务测试质量、隐私与延迟。蒸馏是迁移部分能力的路径，不能保证完整保留教师模型的判断。",[78,79,82]],["边界账 · 谁可以替谁行动？","把身份、范围、留痕和撤销方式分开查验。部署在本机仍需管住日志、插件和外部调用。",[56,87,88]]])}`)+ut("05 / 04　·　十二种场景","把同一个问题<br>带到别处",[83,84,85,86,87],`
 <p>从个人设备到工业现场，逐个问清谁在行动、哪些信息留下、什么决定必须由人作出。</p>
 <div class="situations" id="scene">${ix()}</div>`))}var Ti=[["MVP","最小可行产品","用什么交付？","一个能把订单写成表格的导出工具。它能生成文件，仍不保证对账时能找到正确的订单。"],["MVL","最小可验证闭环","怎样证明有用？","发现丢零、修复格式、再次导出、对照核验。对账返工真的减少，而且节省超过了新增成本，才值得重复。"],["MAAU","最小自主智能体单元","谁让它重复运转？","一个有目标、有边界、能独立核算的单元持续监测导出，调用工具，疑难交给人。验收后的规则回到下一轮。"]],ax=Math.PI*2;function hS(){let e=`<path d="M158 367L248 325L338 367V465L248 507L158 465Z" fill="url(#cubeg)" stroke="#162f36"/>
 <path d="M158 367L248 410L338 367L248 325Z" fill="#aabbb2" stroke="#173637" stroke-width="1.2"/>
 <path d="M158 367L248 410V507L158 464Z" fill="#365155"/>`;for(let t=0;t<=18;t++){let n=t/18;e+=`<path d="M158 ${367+97*n}l90 43 90 -43 M${158+90*n} ${464+43*n}v-97l90 -42 M${338-90*n} ${464+43*n}v-97l-90 -42" stroke="${t%3===0?"#e6e5cf":"#0b282f"}" stroke-width="${t%3===0?.91:.5}" opacity="${t%3===0?.8:.46}" fill="none"/>`}return e}function pS(){let i=Math.sqrt(.8704000000000001),r=(f,u)=>[248+(134+28*Math.cos(u))*Math.cos(f),228+(134+28*Math.cos(u))*.36*Math.sin(f)-28*i*Math.sin(u)],s=[],a=116,o=32,c=ax/a,l=ax/o;for(let f=0;f<a;f++)for(let u=0;u<o;u++){let d=c*(f+.5),h=l*(u+.5),p=Math.cos(h),m=Math.sin(h),x=p*Math.cos(d),g=p*Math.sin(d),T=m,b=i*g+.36*T;if(b<-.14)continue;let w=i*(134+28*p)*Math.sin(d)+.36*28*m,y=-x*.4+.19*g+.86*T,A=Math.pow(Math.max(0,-.34*x+.62*g+.68*T),13),v=Math.min(86,32+25*y+8*b+23*A),k="hsl("+(12+y*7).toFixed(1)+",67%,"+v.toFixed(1)+"%)",I=[[f,u],[f+1,u],[f+1,u+1],[f,u+1]].map(([P,R])=>r(P*c,R*l).map(L=>L.toFixed(2)).join(",")),S='<path d="M'+I.join("L")+'Z" stroke="'+k+'" stroke-width="1.2" stroke-linejoin="round" fill="'+k+'"/>',C='<path d="M'+I[1]+"L"+I[0]+"L"+I[3]+'" fill="none" stroke="'+(u%4?"#542114":"#ffdcba")+'" opacity=".55" stroke-width=".55"/>';s.push({z:w,stroke:S+C})}return s.sort((f,u)=>f.z-u.z).map(f=>f.stroke).join("")}function mS(){let e=yt(248,89,68,"url(#sphereg)");for(let t=1;t<21;t++){let n=Math.PI*t/21,i=Math.cos(n),r=68*Math.sin(n);e+=`<ellipse cx="248" cy="${89+66*i}" rx="${r}" ry="${r*.235}" stroke="#294943" stroke-width=".65" fill="none" opacity=".64"/>
   <ellipse cx="248" cy="89" rx="${Math.abs(i)*68}" ry="68" stroke="#1b4042" stroke-width=".63" opacity=".56" fill="none" transform="rotate(-18 248 89)"/>`}return e+yt(248,89,68,"none",'stroke="#18373b" stroke-width="1.2"')+yt(255,85,6,"var(--red)")}var ox;function gS(e){ox||=[hS(),pS(),mS()];let t=248,n=`<defs>
 <linearGradient id="cubeg" x1="0%" x2="100%" y1="0%" y2="90%"><stop stop-color="#244647"/><stop offset="1" stop-color="#153135"/></linearGradient>
 <linearGradient id="ringg" x1="32%" x2="65%" y1="0%" y2="100%"><stop stop-color="#ffe4bc"/><stop offset=".42" stop-color="#eb7043"/><stop offset=".83" stop-color="#ba4122"/><stop offset="1" stop-color="#682919"/></linearGradient>
 <radialGradient id="sphereg" cx="34%" cy="24%" r="75%"><stop stop-color="#fffdf5"/><stop offset=".42" stop-color="#c0d2be"/><stop offset=".83" stop-color="#81a199"/><stop offset="1" stop-color="#39595d"/></radialGradient>
 </defs>`;for(let r=0;r<3;r++){let s=[416,228,89][r];n+=`<ellipse cx="${t}" cy="${s}" rx="196" ry="73" stroke="#8b9892" stroke-dasharray="2 5" fill="none" stroke-width=".85"/>`,n+=Jt(248,s,477,s,"#778784",.8,"3 2")}for(let r=0;r<7;r++)n+=Jt(97+50*r,28,97+50*r,490,"#80938a60",.75,"1 5");n+='<path d="M149 416V91M347 91V416M248 12V507" stroke="#627670a0" fill="none" stroke-dasharray="4 5" stroke-width=".9"/>',n+=Dn("M213 412C12 354 80 88 240 88C479 88 454 400 213 412","intc",e===2?"#c45636":"#8b9690",7,4);for(let r=0;r<3;r++){let s=[416,228,89][r];n+=`<g class="layer layer${r} ${e===r?"lit":""}" style="transform-origin:${t}px ${s}px" data-do="layer:${r}">${ox[r]}</g>`,n+=yt(457,s,4,"var(--ink)")+Jt(446,s-10,446,s+10)}return`${ce("物 · 环 · 主体","点选剖面，分辨三种问题")}
 <div class="artbox layer-view">
 ${ne("620 530","上层为自治主体，中层为验证闭环，下层为产品工具",n)}
 ${Ti.map(([r,s],a)=>`<button class="layer-label" style="top:${[416,228,89][a]/530*100}%" data-do="layer:${a}" aria-pressed="${e===a}"><b>${r}</b><small>${["产品载体","价值闭环","自治主体"][a]}</small></button>`).join("")}</div>`}function lx(e){return`${fe(4)}
 <p>做出导出按钮，证明工具能用。要判断这笔投入值不值得，得跟着文件走到客户完成对账的那一刻。</p>
 ${Qt(Ti.map(t=>t[0]),e,"layer","三层业务单元")}
 <div class="layer-note" role="status"><div class="subcap">${Ti[e][1]}</div><h2>${Ti[e][2]}</h2><p>${Ti[e][3]}</p></div>
 ${it("试一笔三单核查","scroll:sandbox","ArrowDown")}`}function xS(){let e=M.layer;return`<div class="intro">${lx(e)}</div>
 <figure id="stack">${gS(e)}</figure>`}$("layer",e=>{let t=M.layer=+e;Xt(4,"观察 "+Ti[t][0]+"。"+Ti[t][2]+Ti[t][3]);let n=_(".ch4 .intro");Y(n,lx(t)),q(".layer").forEach((i,r)=>i.classList.toggle("lit",r===t)),q(".layer-label").forEach((i,r)=>i.setAttribute("aria-pressed",t===r)),Q(1+t*2)});var td=[["感知","没有把原始编号和导出值对照，无法确定何时应该行动。"],["行动","知道哪里错了，却没有可执行、有预算的修复动作。"],["产出","改了设置，但没有取回新文件，无法观察编号是否恢复。"],["验证","新文件看上去不错。没有同口径对照，就无法确认节省了多少返工。"]],ss=[!0,!0,!0,!0];function ed(){let e=ss.findIndex(t=>!t);return`<div class="mvl-strip">${td.map(([t],n)=>`<button aria-pressed="${ss[n]}" data-do="gate:${n}"><span>${ss[n]?E("Check",17):E("X",17)}</span>${t}</button>`).join("")}</div>
 ${e===-1?zt("净省 80 分钟","同一批 100 份样本，原流程补救 24 次，每次 5 分钟。新流程补救 4 次，另用 20 分钟跑测试。120 − 40 = 80。","good"):zt("缺少"+td[e][0],td[e][1])}
 <div class="flexwrap">${it("接回四环","connect","RotateCcw")}</div>`}$("gate",e=>{ss[+e]=!ss[+e],Q(+e),Y("#mvl",ed())});$("connect",()=>{ss.fill(!0),Y("#mvl",ed()),Q(5)});var cx=[["身份","只读服务身份"],["数据","仅限本组三单"],["工具","只准比对和留痕"],["预算","每案不超过 2 元"],["时间","60 秒超时停止"],["日志","保留版本和依据"]],Ml=[["普通单",12e3,12e3,12e3,"核查通过","三份单据的金额与项目码一致。释放核查报告，不执行付款。","本次匹配记录进入回归样本。"],["有差额",12e3,12800,12e3,"退回复核","发票金额高出合同和验收单 800 元。附三处取值，交给经办人核对差额。","等待人工改判，再决定是否增加异常规则。"],["重大金额",18e4,18e4,18e4,"转交负责人","三份单据一致，但超过演示授权上限。金额一致不代表机器拥有批准权。","留下升级记录，不把人审例外改成默认放行。"],["缺少单据",12e3,12e3,null,"停止核查","缺少验收单。无法核对实际履行情况，保留已读单据的证据，等待补件。","可以记录缺件状态，不能生成“已验收”的结论。"]];function fx(){let e=M.perm.findIndex(n=>!n),t=Ml[M.invoice];return e>=0?["暂停运行","「"+cx[e][0]+"」边界未确认。恢复限定条件或缩小任务范围后再试。","本轮没有执行核查。"]:t.slice(4)}function ux(){let e=M.invoice,t=Ml[e],n=fx();return`${ce("只读演练","虚构单据 · 授权上限 10 万元")}
 ${Qt(Ml.map(i=>i[0]),e,"invoice","选择单据")}
 <div class="case-papers">${["合同","发票","验收单"].map((i,r)=>`<div class="doc ${t[r+1]?"":"missing"}"><span>${E("FileText",18)} ${i}</span><b>${t[r+1]?"¥ "+st(t[r+1]):"未提供"}</b><em>${t[r+1]?"NO. 00127":"—"}</em></div>`).join("")}</div>
 <p class="micro">点选下方条件，模拟撤走一项授权边界。</p>
 <div class="boundaries">${cx.map(([i,r],s)=>`<button data-do="bound:${s}" aria-pressed="${M.perm[s]}"><span>${E(M.perm[s]?"CircleCheck":"X",15)}${i}</span><small>${r}</small></button>`).join("")}</div>
 ${zt(n[0],n[1],n[0]==="核查通过"?"good":"")}
 <p class="micro">${n[2]}</p>
 <div class="flexwrap">${it("恢复边界","boundAll","RotateCcw")}</div>`}function nd(){Y("#triage",ux());let[e,t]=fx();Xt(4,"三单核查 · "+Ml[M.invoice][0]+"，"+e+"。"+t),Q(e==="核查通过"?6:1)}$("bound",e=>{M.perm[e]=!M.perm[e],nd()});$("boundAll",()=>{M.perm.fill(!0),nd()});$("invoice",e=>{M.invoice=+e,nd()});function dx(){return ue(4,xS(),ut("04 / 01　·　MVL","拿掉一环，<br>还剩什么证据？",[47,48,49,50,51],`
 <p>先用人工把一批有标准答案的订单重跑两遍，分别走旧流程和新流程。输入相同，核对标准相同。把回测和返工的时间一起算进去，再决定要不要做成产品。</p>
 <p>下方是为说明方法而设的时间账。关掉任何一环，观察我们失去了什么。</p>
 <div class="mvl" id="mvl">${ed()}</div>
 ${Te("这里仅比较人工作业时间，假定两次处理的准确性与其他条件相同。正式试验还要控制样本顺序、熟练度与业务波动，并核对全部成本。")}`)+ut("04 / 02　·　七步构建","先手工，<br>再决定自动化",[52,53],`
 <p>不知道客户真正卡在哪里，先定义问题。已经有解决假设，就用对照验证。孤立流程有效，跨团队却失灵，应该去补连接。三种未知需要三种处理。</p>
 ${Zt([["写一个能被推翻的假设","如果保留编号的前导零，财务补救工时应下降，错配不能增加。预先写下不能接受的后果。"],["列出感知信号","导出前后编号不一致、字段未登记、客户报错，都能触发检查。限定本轮只处理一种格式。"],["把动作缩到最小","只在一份副本上修改字段类型。写下谁执行、用时多少、要承担的最大成本。"],["确定度量与对照","同批样本分别运行新旧流程，比较错配数、返工分钟与全部额外费用。"],["约定观察期与终止线","事前确定样本量、观察期和停止条件。只要发生错配，暂停试验并由业务负责人复核。"],["跑完第一轮","同时保存成功和失败样本。记录人的改判理由，避免只挑表现好的那几单。"],["决定下一条路","收益可复现，考虑开发 MVP 或封装 MAAU。若例外仍占主导，就保留人工或重新定义任务。"]])}`)+ut("04 / 03　·　MAAU","一份三单核查，<br>只授权到哪一步？",[54,55,56,57,58],`
 <p>回到课件的微型试点。一个单元只比对合同、发票和验收单，交付异常清单、证据和建议。重大金额或规则冲突由人处理。即使全部匹配，这个单元也不负责付款。</p>
 <div id="triage" class="triage">${ux()}</div>
 ${jt("模拟边界","金额、预算与时限是本书为试演设置的数值。输入仅含项目码和金额，非真实审计系统。")}
 <p>真正自治还要求单元能独立核算，知道如何停止，保留专家改判，随后用它修正下一次检查。如果每次都要人重新写提示词，它依然只是单次调用。</p>
 <a href="#8/checklist" class="alink">到第八章做八项判别 ${E("ArrowUpRight",17)}</a>`,"","sandbox"))}var Ea="var(--ink)",Ca="var(--red)",as="#9caaa2",vS="var(--paper)",id=[["只回复客户","告诉他怎样手工补回前面的零。"],["转给产品组","修复这一次导出时的格式。"],["再加一道测试","把这张工单变成每版必测的样本。"]],px=[["工单已关","这位客户改好了表格。产品组没有收到信号，另一个人明天还会遇到同样的问题。"],["当下已修复","产品组把订单号设为文本。客户今天能正确导出，但下次更换导出组件，没人会再拿这张工单核验。"],["经验开始回流","把原始编号、错误输出和正确结果存成用例。下次发布前，用它检验新版本。今天的结果成了明天的条件。"]];function _S(){let e=M.net,t=[[74,210],[228,185],[418,85],[561,231],[350,343]],n=["客户","客服","产品","测试库","下一版"],i=["M74 210 Q144 145 228 185","M228 185 Q306 64 418 85","M418 85 Q566 79 561 231","M561 231 Q504 366 350 343","M350 343 Q297 301 228 185"],r="",s="",a=re(137),o=[1,2,5];for(let[l,f]of i.entries()){let u=l<o[e],d=l===0?Ea:Ca,[h,p]=t[l],[m,x]=t[l==4?1:l+1];for(let g=0;g<24;g++){let T=f.replace(/Q(\d+) (\d+)/,(b,w,y)=>"Q"+(+w+(a()-.5)*51).toFixed(1)+" "+(+y+(a()-.5)*76).toFixed(1));r+=`<path fill="none" stroke="${u?d:as}" opacity="${u?.09+a()*.21:.078}" stroke-width="${(.29+a()*.58).toFixed(2)}" d="${T}"/>`,g%4===1&&(r+=yt(h+(m-h)*.55+(a()-.5)*50,p+(x-p)*.55+(a()-.5)*50,a()*1.7,u?d:as,'opacity=".34"'))}r+=u?Dn(f,"route"+l,d,3.6,2):`<path fill="none" stroke="${as}" stroke-width="1" stroke-dasharray="4 5" d="${f}"/>`}for(let l=0;l<t.length;l++){let[f,u]=t[l],d=l<=o[e],h=d?l>0?Ca:Ea:as;s+=Ar(f,u,l===1?70:56,h,d?14:7),s+=`<circle cx="${f}" cy="${u}" r="${l===1?86:68}" stroke="${h}" stroke-width=".65" stroke-dasharray="1 5" fill="none"/>`;for(let p=0;p<18;p++){let[m,x]=De(f,u,51+28*a(),a()*6.28);s+=yt(m,x,a()*1.55,h,'opacity=".62"')}}let c=`<g opacity=".47" fill="none" stroke="${as}" stroke-width=".65">
 <ellipse cx="360" cy="211" rx="273" ry="147" transform="rotate(-16 360 211)"/><ellipse cx="360" cy="211" rx="208" ry="190" stroke-dasharray="2 5"/>
 <path d="M30 336H610 M418 16V376 M222 6V382 M30 85H604" stroke-dasharray="1 4"/></g>`;return`${ce("工单  #00127","演示情境  /  点击节点改写路径","CircleDot")}
 <div class="artbox netbox">
 ${ne("640 426","从客户到客服、产品、测试库及下一版的可选路径",c+s+r+Bt(75,312,"00127 → 127","mono verm")+Bt(420,221,e===2?"反馈回到流程":e===1?"修正一次":"止于答复","serif-text "+(e==2?"verm":"faint"))+Bt(420,246,["01 / 05","02 / 05","05 / 05"][e]+"  LINKS","mono faint"))}
 ${t.map(([l,f],u)=>$n(l/640*100,f/426*100,n[u],"net:"+[0,0,1,2,2][u],u===o[e]||e===2&&u===4,(u<=o[e]?"path-active":"path-idle")+(u===0?" client":""))).join("")}
 </div>${zt(...px[e],e===2?"good":"")}`}function mx(){return`<div class="intro">${fe(1)}
 <p>客户写道，「我导出的订单号是 <b class="code">00127</b>，打开表格却成了 <b class="code">127</b>。」公司的人和软件都不变，你来决定这条消息能走多远。</p>
 ${ds(id,M.net,"net")}
 <small>试着改变一条连接，观察下一版会收到什么。</small></div>
 <figure class="net-figure">${_S()}</figure>`}$("net",e=>{M.net=+e,M.decisions[2]||(M.life=M.net===2?2:M.net===1?1:0),Xt(1,id[e][0]+"。"+px[e][1]),Y("#play",mx()),Q(2+Number(e))});var yS=[["本体空","同一个模型看见「00127」，可以把它读成一百二十七，也可以把它当作不可改写的标识符。目标和上下文决定哪一种能力有用。"],["资源空","库存里有十万条工单，未必就有一套测试。只有当这些记录带着正确答案、允许复用，还能被工作流读取时，库存才成了资源。"],["形态空","在客服席位，能力可以是答复建议。在每次发布前，它可以作为自动测试运行。客户流程、权限和使用场合决定产品形态。"],["意义空","少两个零，在数量栏常常无妨，在订单号里可能指向另一笔交易。专业规范和人的目标赋予符号以意义。"]],bS=[["M","资产","以前留下了什么？先数仍可运行、仍有效的用例。"],["D","流速","从客户指出错误，到用例进入下一轮测试，隔了多久？"],["P","位置","这条流程是否碰得到客户反馈、专家判断和真实结果？"],["r","递归","上一轮的改进有多少被保留？同类任务的边际成本会下降吗？"]];function MS(){return`<div class="math-strip" aria-label="V 等于 M 乘 D 乘 P 的幂，指数为一加 r 的 t 次方">V = (M × D × P)<sup>(1 + r)<sup>t</sup></sup></div>
 <div class="mdp-list">${bS.map(([e,t,n])=>`<div><b>${e}</b><h3>${t}</h3><p>${n}</p></div>`).join("")}</div>`}function gx(){return ue(1,mx(),ut("01 / 01　·　因缘果","价值出现在<br>哪条连接上？",[3,4,5,6,7,8,12,64],`
 <p>客服接到一通报错电话。按组织图，他在最末端。按信息流，他是全公司最早知道产品哪里出了问题的人。只要有一条路通向研发和测试，这个位置就有机会改变下一版产品。</p>
 <p>这是檀林借「缘起」提出的分析方法。把公司暂时拆开，逐段追问一个结果依赖什么。头衔、人手和财报能描述已有的东西，未必告诉你下一次会发生什么。</p>
 ${we([["因","已有的条件。比如熟悉业务的客服、订单系统、可以修改的导出程序。"],["缘","让条件相遇的机会与规则。比如有人愿意报错，客服能把样本交给有权修复的人。"],["果","能观察到的改变。比如另一位用户明天导出的编号仍然完整。把这次验证留下，它又可以成为下一次的因。"]])}`)+eh("少问“谁单独创造了价值”，多问“哪些关键连接让结果发生”。",[12])+ut("01 / 02　·　四层空性","把条件拿走，<br>能力还在吗？",[9,10,11],`
 <p>讲义用「无自性」说明，价值不能脱离条件而固定不变。用一个反事实来读它。保留模型和订单表，只拿掉「这是编号」这句业务说明，结果还可靠吗？</p>
 ${Zt(yS)}
 ${Te("这里的「空」指依条件而显现。课件把这一哲学视角引入商业讨论。稀缺、均衡与成本仍可解释许多现实约束，不能据此宣布传统经济学整体失效。")}`)+ut("01 / 03　·　关系与生成","四个观察角度",[13,15,16,17],we([["关系本体","同一位客服，如果能进入产品评审，他带来的信息就有了不同的用途。网络位置改变了作用。"],["递归生成","这一轮交付留下的规则，参与产生下一轮的新规则。系统的已有能力进入自身的增长过程。"],["加速折旧","导出组件换代，昨天有效的修复可能立刻失灵。旧知识的价值要靠复测来确认。"],["非线性涌现","给客服再添一个看板，效果可能很小。把一个有答案的真实样本接进发布测试，可能保护此后许多订单。"]]))+ut("01 / 04　·　第一种表达","给回路做一次<br>定性体检",[14],`<p>课件第 14 页用四个符号描述学习回路。它提醒我们同时看资产、速度、位置和时间。</p>
 ${MS()}
 ${Te("t 表示时间。原页未给出变量的量纲、标定与适用范围。这一表达用来提出问题，不用来计算公司价格。第六章与第七章会分别讨论资产变化和验证事件。")}`))}var hx=[["感知","智能体","读取原始编号与导出值，捕捉不一致。"],["行动","工作流","帮客户找回完整编号，修复这份文件。"],["记忆","知识体系","保存输入、失败结果和人的改判依据。"],["学习","语言模型","提炼假设，订单号要按文本写入，再拿反例核验。"],["演化","演化系统","把通过复核的样本加入发布测试，改变下次默认动作。"]],wl=[["只做答复","今天的问题解决了。今天的做法没留下来。"],["存入档案","有了可追查的记录，但发布流程不会自动读取它。"],["接入回测","下一版发布时，旧样本会先跑一遍。"]],sn=0,Ei=!1;function rd(){let e=M.life,t=[2,3,5][e],n=-Math.PI/2,i=u=>n+u*2*Math.PI/5,r=320,s=206,a=157,o="",c="";for(let u=0;u<5;u++){let d=i(u),h=i(u+1),[p,m]=De(r,s,a,d),x=De(r,s,a,h);o+=Ic(r,s,a,d,h,18,u<t-1||t===5?Ea:"#adbaaf",2.25),(u<t-1||t===5)&&(o+=Dn("M"+p+" "+m+" A"+a+" "+a+" 0 0 1 "+x.join(" "),"life"+u,Ca,2.8,1)),o+=Jt(p,m,r,s,"#56767250",.7,"1 4"),c+=$n(100*p/640,100*m/420,hx[u][0],"phase:"+u,u===sn,u>=t?"muted":"")}let l=Ar(r,s,106,as,7)+yt(r,s,95,vS),f=hx[sn];return`${ce("企业生命环","点按五个环节，查看职责")}
 <div class="artbox life-box">
 ${ne("640 420","感知、行动、记忆、学习与演化",o+l+Bt(r,s-29,O(sn+1)+" / 05","mono verm")+Bt(r,s+8,f[1],"serif-text")+Bt(r,s+37,sn<t?"已接入":"这一步未接入",sn<t?"":"faint"))}
 ${c}</div>
 <p class="wheel-explain"><b>${f[0]}</b>${f[2]}</p>
 <div class="retrial">
 <div class="sample"><small>下一笔订单</small><b>00038</b></div>
 ${E("MoveRight",24)}
 <div class="sample"><small>${Ei?e===2?"已拦截并修正":"导出结果":"新版本导出"}</small><b class="${Ei&&e<2?"bad":""}">${Ei?e===2?"00038":"38":"···"}</b></div>
 ${St(Ei?"再测一次":"运行下一单","rerun","Play")}</div>
 <p class="micro test-result" role="status">${Ei?e===2?"旧样本 00127 先触发失败。修复后再测，00038 完整保留。":e===1?"有存档，但它没有进入发布测试。相同的错误再次到达客户。":"没有样本可用来拦截这次格式变化。客户需要再找一次客服。":"模拟更新导出组件，它会再次把长得像数字的文本转成数值。"}</p>`}function xx(){return`<div class="intro">${fe(2)}
 <p>上次丢的是 <b class="code">00127</b> 开头的零。这周，系统换了导出组件。现在轮到另一位客户，他的订单号是 <b class="code">00038</b>。</p>
 ${ds(wl,M.life,"life")}
 <small>${M.decisions[1]?"上一章的选择是「"+id[M.net][0]+"」。这里可以试另一条路。":"先选一条处理路径，再运行下一单。"}</small></div>
 <figure id="lifefigure">${rd()}</figure>`}function wS(e){sn=+e,Y("#lifefigure",rd()),Q(sn+1)}$("phase",wS);$("life",e=>{M.life=+e,sn=[1,2,4][e],Ei=!1,Xt(2,wl[e][0]+"。"+wl[e][1]),Y("#play",xx()),Q(sn)});$("rerun",()=>{Ei=!0,sn=[1,2,4][M.life],Y("#lifefigure",rd()),Xt(2,wl[M.life][0]+"。新版本导出订单号 00038，"+(M.life===2?"旧样本拦截了错误，复测通过。":"结果变成 38。")),Q(M.life===2?7:0);let e=_(".sample:nth-of-type(2) b");matchMedia("(prefers-reduced-motion: reduce)").matches||e.animate([{opacity:.05,transform:"translateY(5px)"},{opacity:1,transform:"none"}],{duration:460})});function SS(){let e=ir().x(t=>t[0]).y(t=>t[1]).curve(gl);return ne("650 246","课件对 Mercor 同一专家网络长出不同业务的示意",Jt(35,200,625,200)+Jt(35,12,35,200)+[0,1,2].map(t=>{let n=Array.from({length:56},(i,r)=>[45+t*172+r*4.1,193-t*55-(63+4*t)/(1+Math.exp(-(r-26)/5))]);return`<path d="${e(n)}" fill="none" stroke="${[Ea,"#416e67",Ca][t]}" stroke-width="2.3"/>${yt(...n[26],5,[Ea,"#416e67",Ca][t])}${Bt(141+173*t,117-t*55+7,["数据标注","AI 招聘","专家即服务"][t],"serif-text")}`}).join("")+Bt(624,226,"时间 →","tiny","end"))}function vx(){return Ei=!!M.decisions[2]?.includes("00038"),sn=[1,2,4][M.life],ue(2,xx(),ut("02 / 01　·　生命环","什么时候，<br>企业才算学会？",[18,19,20,21,22],`
 <p>把工单封存在库里，过去有了记录。把它放在下一次发布之前，未来才有机会改变。课件用「企业生命环」描述这种差别。机器重在重复，网络重在连接，生命的比喻多问了一层，系统会不会根据经验调整自己？</p>
 <p>感知与行动让系统办成事。记忆保留当时的条件。学习把一次改判变成可以接受反例的假设。演化则把验证过的改进写回默认流程，让另一个人也能受益。</p>
 ${Te("第 21 页借用了 David Silver 与 Richard Sutton 对经验学习的讨论。本例更新的是流程和测试库，没有声称模型会因一次对话自动更新权重。")}
 <a class="open-replay" href="#replay"><span>${E("FlipHorizontal2",19)} 平行实验</span><b>同一批订单，跑两遍。</b><small>这一单少花的时间，能抵回建用例的成本吗？</small>${E("ArrowUpRight",23)}</a>`)+ut("02 / 02　·　专家网络","同一张网，<br>能长出几种业务？",[23,24,25],`
 <p>假设你已经找到了能识别专业错误的专家。第一次，请他们判断一份输出是否合格。下一次，识别专家的标准可以帮助匹配人才。再下一次，持续评估专业工作的能力本身也可以被提供给客户。</p>
 ${SS()}${jt("Mercor","课件对业务复用的解释性示意。曲线不表示真实营收和时间。")}
 <p>Mercor 在 2025 年 10 月的<a class="external" href="https://www.mercor.com/blog/series-c/" target="_blank" rel="noreferrer noopener">融资公告 ↗</a>中描述了专家网络与 AI 实验室的合作。课件用嵌套的 S 曲线解读复用机会。要验证这种解释，需要追踪一个领域积累的评价标准，在另一个项目里究竟节省了多少筛选和复核。</p>`)+ut("02 / 03　·　五条命题","用五个问题<br>重新看公司",[29,30],Zt([["人才 · 谁碰得到真实反馈？","同样的履历，放在能看到客户结果、能推动规则更新的位置，和只能单向接单的位置，贡献可能不同。"],["流程 · 做错之后哪里会改变？","核对一次失败有没有改变下一轮输入、测试或授权。只有复盘会议，没有流程变化，错误仍会回来。"],["位置 · 哪些关键连接能够延续？","能持续触达需求方、交付结果和验收人的位置，比一次性拿到各自的名单更有意义。"],["智能体 · 能否主动发起下一次核验？","智能体可以监测信号、调用工具、请求判断，再把验收结果接回流程。运行的边界仍由人来确定。"],["竞争 · 协作质量怎样被检验？","比较两支团队从发现同一错误到下一版不再犯错所需的时间、总成本和覆盖范围。连接多并不自动带来好结果。"]]))+ut("02 / 04　·　早期下注","产品尚未出现，<br>还能问什么？",[26,27,28],`
 <p>课件并列 Discovery Loop、Pragmatik Labs 与 Recursive，分别引出科研验证、跨数字与物理场景的智能体、递归自我改进。早期叙事可以激发假设。要检验假设，先拿到一次完整的实验记录。</p>
 ${we([["输入","这次调用了哪些专家判断、算力与工具？"],["反馈","哪条外部证据能指出结果好坏？"],["继承","下一次实验从这次带走了什么？能否与独立重做作比较？"]])}
 ${jt("读图边界","这三页是课堂引用的案例与提问。人物动态与估值标题未作为已核验的市场事实。")}`))}Vh();hp();var ld=_("#app"),Mx=()=>`<div class="cover-view">${or(!0)}
<main class="cover" id="main">
<div class="hero-art">
<canvas class="print" aria-hidden="true"></canvas>
<canvas class="flow" aria-hidden="true"></canvas>
${["因","缘","果"].map((e,t)=>`<button class="knot knot${t}" aria-label="探索${e}" data-do="knot:${t}" aria-pressed="false"><span>${e}</span></button>`).join("")}
</div>
<div class="cover-title">
<p class="eyebrow"><s></s>AI 原生时代的商业创新课</p>
<h1>缘起经济学</h1>
<p class="english" lang="en">Dependent Origination Economics</p>
<div class="home-copy">一张工单关闭了。<br>下一次，企业会比这一次更聪明吗？</div>
<div class="cover-cta">${Ia(M.last>0&&M.visited.length<8?"继续阅读":"开始阅读",M.last>0&&M.visited.length<8?"#"+M.last:"#1")}<span class="by">檀林 <small>主讲</small></span></div>
</div>
</main>${lr(0)}</div>`,AS=[["因","客服懂业务，产品组能修改程序。这些能力提供了可能。"],["缘","一次报错被送到研发手里，原本分开的能力相遇了。"],["果","下一个用户顺利导出。留下的测试，又成为下一轮的因。"]],ar=-1;function wx(e){let t=_(".hero-art");if(!t||(_(".knot-brief")?.remove(),ar=+e===ar?-1:+e,q(".knot").forEach((r,s)=>r.setAttribute("aria-pressed",String(s===ar))),ar<0))return;let[n,i]=AS[ar];t.insertAdjacentHTML("beforeend",`<div class="knot-brief"><strong>${n}</strong><p role="status">${i}</p>${rt(12)}${Et("X","收起注释","knot:-1")}</div>`),Q(2*+e)}$("knot",wx);var TS=[Mx,gx,vx,bh,dx,sx,O1,J1,ah],_x=()=>{},yx=-1,sd=0,ad="#home",od="#home",bx=0,cd=()=>q(".savehint").forEach(e=>e.textContent=Pt?"已保存到本机浏览器":"本次会话有效，请导出留存");function fd(){sd||(sd=requestAnimationFrame(()=>{sd=0;let e=_(".progress i");e&&(e.style.transform="scaleX("+Math.max(0,Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))+")")}))}function Sx(){Pt&&vd();let e=us(),t=location.hash==="#replay",n=ad==="#replay";t&&!n&&(od=ad,bx=scrollY),Dt(),_x();let i=sg()?ag():null;ar=-1,document.documentElement.classList.toggle("darkpage",t||!!i?.night),e&&(M.visited.includes(e)||M.visited.push(e),M.last=e,lt()),ld.innerHTML=i?i.body:t?R1(od):e?TS[e]():location.hash==="#threads"?Mx():xg(Jc()),document.title=i?"第 124 页 · "+i.title:t?"平行实验 · 缘起经济学":e?O(e)+" "+_t[e-1][0]+" · 缘起经济学":"缘起经济学 · 第 124 页";let r=document.activeElement;r&&r!==document.body&&r.blur(),window.scrollTo({top:0,behavior:"instant"}),document.documentElement.dataset.chapter=e,_x=i?i.start():t?P1():_(".press-cover")?vg(Jc()):_(".hero-art")?Gh(_(".hero-art"),{reduced:et()}):()=>{},La(),fd(),cd(),yx!==-1&&(_(".call-view,.fork-view")||Q(e-1),_("h1",ld)?.focus({preventScroll:!0})),yx=e;let s=location.hash.split("/")[1];n&&location.hash===od?window.scrollTo({top:bx,behavior:"instant"}):s&&document.getElementById(s)&&requestAnimationFrame(()=>kt(s,!0)),ad=location.hash||"#home"}function Ax(e){let t=e.target.closest("[data-do]");if(t&&!t.disabled){ye(t.dataset.do,t,e);return}let n=e.target.closest('a[href^="#"]');if(n&&(Z.open&&Dt(),location.hash===n.hash)){e.preventDefault();let i=location.hash.split("/")[1];i?kt(i):window.scrollTo({top:0,behavior:et()?"instant":"smooth"})}if(Z.open&&e.target===Z){let i=Z.getBoundingClientRect();(e.clientX<i.left||e.clientX>i.right||e.clientY<i.top||e.clientY>i.bottom)&&Dt()}}ld.addEventListener("click",Ax);Z.addEventListener("click",Ax);Z.addEventListener("cancel",e=>{e.preventDefault(),Dt()});document.addEventListener("input",e=>{let t=e.target;t.dataset.range&&(_d(t),ye("range:"+t.dataset.range,t,e)),t.dataset.note&&(M.notes[+t.dataset.note]=t.value,q('textarea[data-note="'+t.dataset.note+'"]').forEach(n=>{n!==t&&(n.value=t.value)}),lt(),cd()),t.dataset.plan&&(M.plan[t.dataset.plan]=t.value,lt(),cd())});document.addEventListener("keydown",e=>{if(Z.open){Sg(e);return}if(e.ctrlKey||e.metaKey||e.altKey||e.target.matches("input,textarea,select,[contenteditable]")||e.defaultPrevented)return;let t=us();if(e.key==="Escape"&&ar>=0){wx(-1);return}if(location.hash==="#replay"&&e.key!=="/"){C1(e);return}if(e.key==="/"){e.preventDefault(),ye("search");return}/^#leaf(\/|$)/.test(location.hash)||(e.key==="ArrowRight"||e.key==="ArrowLeft")&&(e.preventDefault(),location.hash=t?e.key==="ArrowRight"?Ss(t):Ya(t):e.key==="ArrowRight"?"#1":"#8")});"scrollRestoration"in history&&(history.scrollRestoration="manual");window.addEventListener("hashchange",Sx);window.addEventListener("scroll",fd,{passive:!0});window.addEventListener("resize",fd);Sx();dd(document);})();
