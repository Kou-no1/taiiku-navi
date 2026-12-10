(()=>{"use strict";const M=globalThis.TAIKU_APPARATUS_FOCUS;
function add(p,t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;p.append(e);return e}
function btn(p,l,fn){const e=add(p,"button","",l);e.type="button";e.addEventListener("click",fn);return e}
function group(p,l){const e=add(p,"div","af-actions no-print");e.setAttribute("role","group");e.setAttribute("aria-label",l);return e}
function press(rows,v){for(const [id,b] of rows)b.setAttribute("aria-pressed",String(id===v))}
function mount(parent,card){let s=M.initial(card);const root=add(parent,"section","af-panel");root.setAttribute("aria-label","器械運動の観察ポイント");add(root,"p","eyebrow","LOOK / COMPARE");const title=add(root,"h4"),goal=add(root,"p","af-callout"),topicBar=group(root,"観察する内容"),topics=M.view(s).topics.map(x=>[x.id,btn(topicBar,x.label,()=>change({type:"topic",value:x.id}))]);topicBar.hidden=topics.length===1;const examples=group(root,"比べる例"),fig=add(root,"figure","af-figure"),map=add(fig,"div","af-map"),caption=add(fig,"figcaption","small");map.setAttribute("aria-hidden","true");caption.setAttribute("aria-live","polite");
const question=add(root,"p","af-question"),answers=group(root,"資料の確認問題"),feedback=add(root,"p","af-callout");feedback.setAttribute("role","status");add(root,"h5","","困っていることから考える");const issues=group(root,"困っていること"),tip=add(root,"p","af-callout");tip.setAttribute("role","status");add(root,"h5","","次にどうする？");const nextBar=group(root,"次の行動"),next=add(root,"p","af-callout");const refs=add(root,"div","af-refs");const notice=add(root,"p","safety small");btn(group(root,"操作"),"最初に戻す",()=>change({type:"reset"}));
let exBtns=[],anBtns=[],issueBtns=[],nextBtns=[];
function rows(p,items,type){p.replaceChildren();return items.map(x=>[x.id,btn(p,x.label,()=>change({type,value:x.id}))])}
function mark(p,label,x,y,cls){const d=add(p,"div","af-marker "+cls,label);d.style.left=x+"%";d.style.top=y+"%";return d}
function draw(e){map.replaceChildren();map.className="af-map af-"+e.diagram;
if(e.diagram==="grip"){const box=add(map,"div","af-grip-box");add(box,"strong","",e.direction);add(box,"div","af-bar-horizontal");add(box,"p","",e.thumb);add(box,"small","","向きの言葉と教師の見本を対応させる")}
else if(e.diagram==="distance"){mark(map,"鉄棒",25,36,"bar");mark(map,"腹部",e.x,e.y,"body");add(map,"p","af-map-note","横から見た二つの注目点（間隔の例）")}
else{add(map,"div","af-mat-label","前へ ↑");mark(map,"左肩",30,72,"shoulder");mark(map,"右肩",70,72,"shoulder");mark(map,"左手",e.points[0],29,"hand");mark(map,"右手",e.points[1],29,"hand");add(map,"div","af-mat-guide");add(map,"p","af-map-note","上から見た位置関係の例")}}
function change(a){s=M.transition(s,a);render(a.type==="topic"||a.type==="reset")}
function render(full){const v=M.view(s);title.textContent=v.title;goal.textContent=v.goal;press(topics,s.topic);if(full){exBtns=rows(examples,v.examples,"example");anBtns=rows(answers,v.answers,"answer");issueBtns=rows(issues,v.issues,"issue");nextBtns=rows(nextBar,v.nextOptions,"next");refs.replaceChildren();for(const x of v.sources){const a=add(refs,"a","",x.title);a.href=x.url;a.target="_blank";a.rel="noopener noreferrer";a.referrerPolicy="no-referrer"}}
press(exBtns,s.example);press(anBtns,s.answer);press(issueBtns,s.issue);press(nextBtns,s.next);draw(v.example);caption.textContent=v.example.explain;question.textContent=v.question;feedback.textContent=v.feedback?(v.feedback.match?"資料と合っているね。":"資料の例と比べよう。")+v.feedback.text:"資料に対応する考え方を選ぼう。";tip.textContent=v.issue||"困っていることを選ぼう。";next.textContent="次の行動："+(v.next||"まだ選んでいません");notice.textContent=v.notice}
render(true);return root}
globalThis.TAIKU_APPARATUS_FOCUS_VIEW={mount};
})();