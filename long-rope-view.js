(()=>{"use strict";const M=globalThis.TAIKU_LONG_ROPE;
function add(p,t,c,x){const el=document.createElement(t);if(c)el.className=c;if(x!==undefined)el.textContent=x;p.append(el);return el}
function button(p,text,fn){const b=add(p,"button","",text);b.type="button";b.addEventListener("click",fn);return b}
function mount(parent){let state=M.initial();const root=add(parent,"section","long-rope-board");root.setAttribute("aria-label","長なわ・八の字の観察ボード");add(root,"p","eyebrow","WATCH / THINK");add(root,"h4","","長なわ・八の字　動きを見つけよう");add(root,"p","small","模式図の場面を切り替え、回し手・待機・入口・出口の関係を話し合おう。実技の動画やタイミングの見本ではありません。");
const controls=add(root,"div","long-rope-controls no-print"),steps=add(controls,"div","long-rope-buttons");steps.setAttribute("role","group");steps.setAttribute("aria-label","観察する場面");const stepButtons=M.steps().map(s=>[s.id,button(steps,s.title,()=>change({type:"step",value:s.id}))]);
const sides=add(controls,"div","long-rope-buttons");sides.setAttribute("role","group");sides.setAttribute("aria-label","入口の例");const sideButtons=[["left",button(sides,"左から入る例",()=>change({type:"entry",value:"left"}))],["right",button(sides,"右から入る例",()=>change({type:"entry",value:"right"}))]];
let routePass=0;
const routeFigure=add(root,"figure","long-rope-route");routeFigure.tabIndex=-1;routeFigure.setAttribute("aria-label","八の字の道すじ");
add(routeFigure,"h5","","八の字の道すじを上から見る");
const passBar=add(routeFigure,"div","long-rope-buttons no-print");passBar.setAttribute("role","group");passBar.setAttribute("aria-label","通る道すじ");
const passButtons=[button(passBar,"① 回し手A側から",()=>{routePass=0;turnAnswer=null;drawRoute();drawTurn();drawMotion()}),button(passBar,"② 回し手B側から",()=>{routePass=1;turnAnswer=null;drawRoute();drawTurn();drawMotion()})];
const routeCanvas=add(routeFigure,"div","long-rope-route-canvas");
const routeCaption=add(routeFigure,"figcaption","small");routeCaption.setAttribute("aria-live","polite");
const routeNotice=add(routeFigure,"p","small");
const cueGrid=add(routeFigure,"div","long-rope-cues");for(const c of M.observationCues()){const tile=add(cueGrid,"div","long-rope-cue");add(tile,"strong","",c.title);add(tile,"p","",c.text)}
const sources=add(routeFigure,"details","long-rope-route-refs");add(sources,"summary","","先生向け：参考資料");for(const r of M.route(state).sources){const a=add(sources,"a","",r.title);a.href=r.url;a.target="_blank";a.rel="noopener noreferrer";a.referrerPolicy="no-referrer"}
function svg(parent,tag,attrs,text){const e=document.createElementNS("http://www.w3.org/2000/svg",tag);for(const [k,v] of Object.entries(attrs||{}))e.setAttribute(k,String(v));if(text!==undefined)e.textContent=text;parent.append(e);return e}
function drawRoute(){const v=M.route(state,routePass);for(const [i,b] of passButtons.entries())b.setAttribute("aria-pressed",String(i===routePass));routeCanvas.replaceChildren();const s=svg(routeCanvas,"svg",{viewBox:"0 0 320 320","aria-hidden":"true"}),x=p=>18+p.x*2.84,y=p=>18+p.y*2.84,points=ps=>ps.map(p=>x(p)+","+y(p)).join(" ");
svg(s,"rect",{x:4,y:4,width:312,height:312,rx:16,fill:"#eef5f8",stroke:"#829ca8"});
svg(s,"line",{x1:x(v.turners[0]),y1:y(v.turners[0]),x2:x(v.turners[1]),y2:y(v.turners[1]),stroke:"#526e80","stroke-width":3,"stroke-dasharray":"6 5"});
// Draw both paths, then the selected pass on top. No rope path is inferred.
for(const p of [...v.passes].sort((a,b)=>Number(a.active)-Number(b.active))){const col=p.active?"#176480":"#73848c";svg(s,"polyline",{points:points(p.outside),fill:"none",stroke:col,"stroke-width":p.active?5:3,"stroke-dasharray":"7 5","stroke-linecap":"round","stroke-linejoin":"round"});svg(s,"polyline",{points:points(p.travel),fill:"none",stroke:col,"stroke-width":p.active?6:3,"stroke-linecap":"round","stroke-linejoin":"round"});
const [a,b,c]=p.travel,arrow={x:b.x+(c.x-b.x)*.58,y:b.y+(c.y-b.y)*.58},angle=Math.atan2(y(c)-y(b),x(c)-x(b))*180/Math.PI;svg(s,"path",{d:"M -9 -7 L 2 0 L -9 7",transform:"translate("+x(arrow)+" "+y(arrow)+") rotate("+angle+")",fill:"none",stroke:col,"stroke-width":3,"stroke-linecap":"round","stroke-linejoin":"round"});svg(s,"circle",{cx:x(a),cy:y(a),r:12,fill:"white",stroke:col,"stroke-width":2});svg(s,"text",{x:x(a),y:y(a)+5,"text-anchor":"middle","font-weight":"bold","font-size":13,fill:"#173c59"},String(p.id+1))}
for(const [i,t] of v.turners.entries()){svg(s,"circle",{cx:x(t),cy:y(t),r:14,fill:"#173c59",stroke:"#fff","stroke-width":2});svg(s,"text",{x:x(t),y:y(t)+5,"text-anchor":"middle","font-weight":"bold","font-size":14,fill:"white"},i===0?"A":"B")}
svg(s,"circle",{cx:x(v.center),cy:y(v.center),r:10,fill:"#fff",stroke:"#173c59","stroke-width":2});svg(s,"circle",{cx:x(v.highlight),cy:y(v.highlight),r:7,fill:"#e2a329",stroke:"#173c59","stroke-width":2});
routeCaption.textContent=v.description;routeNotice.textContent=v.notice;
}
const motionPanel=add(root,"section","long-rope-motion");motionPanel.setAttribute("aria-label","動き・縄の回し方・回し手のリズム");
add(motionPanel,"h5","","動きとなわのリズム");motionPanel.tabIndex=-1;
const motionTabs=add(motionPanel,"div","long-rope-buttons no-print");motionTabs.setAttribute("role","group");motionTabs.setAttribute("aria-label","見比べる内容");
let motionTab="body",motionStep="run",ropeMode="kaburi",ropeIndex=0,rhythmCase="aligned",rhythmBeat=0,rhythmAnswer=null;
const motionTabBtns=[["body",button(motionTabs,"動きの流れ",()=>{motionTab="body";drawMotion()})],["rope",button(motionTabs,"なわの回し方",()=>{motionTab="rope";drawMotion()})],["rhythm",button(motionTabs,"回し手のリズム",()=>{motionTab="rhythm";drawMotion()})]];
const bodyPanel=add(motionPanel,"div","lr-motion-body"),ropePanel=add(motionPanel,"div","lr-motion-rope");
const bodyBar=add(bodyPanel,"div","long-rope-buttons no-print");bodyBar.setAttribute("role","group");bodyBar.setAttribute("aria-label","走る・跳ぶ・抜けるの場面");
const bodyBtns=M.motionSteps().map((c,i)=>[c.id,button(bodyBar,(i+1)+" "+c.label,()=>{motionStep=c.id;drawMotion()})]);
const bodyMap=add(bodyPanel,"div","lr-motion-canvas");bodyMap.setAttribute("aria-hidden","true");
const bodyStatus=add(bodyPanel,"p","lr-motion-status");bodyStatus.setAttribute("role","status");
const bodyNote=add(bodyPanel,"p","small");
const ropeBar=add(ropePanel,"div","long-rope-buttons no-print");ropeBar.setAttribute("role","group");ropeBar.setAttribute("aria-label","回し方");
const modeBtns=M.ropeModes().map(c=>[c.id,button(ropeBar,c.label,()=>{ropeMode=c.id;ropeIndex=0;drawMotion()})]);
const ropeMap=add(ropePanel,"div","lr-motion-canvas");ropeMap.setAttribute("aria-hidden","true");
const ropeStatus=add(ropePanel,"p","lr-motion-status");ropeStatus.setAttribute("role","status");
const frameBar=add(ropePanel,"div","long-rope-buttons no-print");frameBar.setAttribute("role","group");frameBar.setAttribute("aria-label","なわの観察コマ");
button(frameBar,"← 前のコマ",()=>{ropeIndex=(ropeIndex+3)%4;drawMotion()});button(frameBar,"次のコマ →",()=>{ropeIndex=(ropeIndex+1)%4;drawMotion()});button(frameBar,"最初のコマ",()=>{ropeIndex=0;drawMotion()});
const ropeNote=add(ropePanel,"p","small");
const rhythmPanel=add(motionPanel,"div","lr-rhythm-panel");
add(rhythmPanel,"h5","","二人のリズムを見比べよう");
const rhythmBar=add(rhythmPanel,"div","long-rope-buttons no-print");rhythmBar.setAttribute("role","group");rhythmBar.setAttribute("aria-label","回し手のリズムの例");
const rhythmBtns=M.rhythmCases().map(c=>[c.id,button(rhythmBar,c.label,()=>{if(rhythmCase!==c.id){rhythmCase=c.id;rhythmBeat=0;rhythmAnswer=null}drawMotion()})]);
const rhythmGrid=add(rhythmPanel,"div","lr-rhythm-grid");
const beatBar=add(rhythmPanel,"div","long-rope-buttons no-print");beatBar.setAttribute("role","group");beatBar.setAttribute("aria-label","観察する拍");
const beatBtns=Array.from({length:4},(_,i)=>button(beatBar,(i+1)+"拍目",()=>{rhythmBeat=i;drawMotion()}));
const rhythmStatus=add(rhythmPanel,"p","lr-rhythm-status");rhythmStatus.setAttribute("role","status");
add(rhythmPanel,"p","lr-rhythm-question","4拍を通して、二人の動きはどうなっている？");
const rhythmAnswers=add(rhythmPanel,"div","long-rope-buttons no-print");rhythmAnswers.setAttribute("role","group");rhythmAnswers.setAttribute("aria-label","リズムの比較問題");
const rhythmAnswerBtns=M.rhythmView(rhythmCase,rhythmBeat).choices.map(c=>[c.id,button(rhythmAnswers,c.label,()=>{rhythmAnswer=c.id;drawMotion()})]);
const rhythmFeedback=add(rhythmPanel,"p","lr-rhythm-feedback");rhythmFeedback.setAttribute("role","status");
const rhythmNotice=add(rhythmPanel,"p","small");
const rhythmRefs=add(rhythmPanel,"details","long-rope-route-refs");add(rhythmRefs,"summary","","先生向け：リズムの参考資料");for(const r of M.rhythmView(rhythmCase,0).sources){const a=add(rhythmRefs,"a","",r.title);a.href=r.url;a.target="_blank";a.rel="noopener noreferrer";a.referrerPolicy="no-referrer"}
function drawRhythm(){
 const v=M.rhythmView(rhythmCase,rhythmBeat,rhythmAnswer);
 for(const [id,b] of rhythmBtns)b.setAttribute("aria-pressed",String(id===rhythmCase));
 for(const [i,b] of beatBtns.entries())b.setAttribute("aria-pressed",String(i===rhythmBeat));
 for(const [id,b] of rhythmAnswerBtns)b.setAttribute("aria-pressed",String(id===rhythmAnswer));
 rhythmGrid.replaceChildren();
 const table=add(rhythmGrid,"table","lr-rhythm-table");const caption=add(table,"caption","","4拍の動きの目印");
 const header=add(add(table,"thead"),"tr");add(header,"th","","回し手").scope="col";
 for(let i=0;i<4;i++){const th=add(header,"th",i===rhythmBeat?"current":"",(i+1)+"拍");th.scope="col"}
 const tbody=add(table,"tbody");
 for(const row of v.rows){const tr=add(tbody,"tr");add(tr,"th","",row.label).scope="row";for(const cell of row.cells){const td=add(tr,"td",cell.active?"current":"");const mark=add(td,"span","lr-rhythm-mark"+(cell.value===null?" stopped":""),cell.label);if(cell.active)mark.setAttribute("aria-label","選択中の拍："+cell.label)}}
 rhythmStatus.textContent=v.status;
 rhythmFeedback.textContent=v.feedback?(v.feedback.match?"動きの違いを見つけたね！ ":"二人の4拍をもう一度比べよう。 ")+v.feedback.text:"例を選び、二人の数字の並びを見比べよう。";
 rhythmNotice.textContent=v.notice;
}
const motionRefs=add(motionPanel,"details","long-rope-route-refs");add(motionRefs,"summary","","先生向け：動きと回し方の参考資料");for(const r of M.motionReferences()){const a=add(motionRefs,"a","",r.title);a.href=r.url;a.target="_blank";a.rel="noopener noreferrer";a.referrerPolicy="no-referrer"}
function drawMotion(){
 for(const [id,b] of motionTabBtns)b.setAttribute("aria-pressed",String(id===motionTab));
 bodyPanel.hidden=motionTab!=="body";ropePanel.hidden=motionTab!=="rope";rhythmPanel.hidden=motionTab!=="rhythm";
 if(motionTab==="body"){
 const v=M.motionView(state,routePass,motionStep);
 for(const [id,b] of bodyBtns)b.setAttribute("aria-pressed",String(id===motionStep));
 bodyMap.replaceChildren();const s=svg(bodyMap,"svg",{viewBox:"0 0 320 230","aria-hidden":"true"}),x=p=>22+p.x*2.76,y=p=>18+p.y*1.94;
 svg(s,"rect",{x:4,y:4,width:312,height:222,rx:12,fill:"#eef5f8",stroke:"#829ca8"});
 svg(s,"line",{x1:x(v.turners[0]),y1:y(v.turners[0]),x2:x(v.turners[1]),y2:y(v.turners[1]),stroke:"#73848c","stroke-width":3,"stroke-dasharray":"5 5"});
 svg(s,"polyline",{points:v.positions.map(p=>x(p)+","+y(p)).join(" "),fill:"none",stroke:"#176480","stroke-width":6,"stroke-linecap":"round"});
 for(const [i,t] of v.turners.entries()){svg(s,"circle",{cx:x(t),cy:y(t),r:13,fill:"#173c59",stroke:"white","stroke-width":2});svg(s,"text",{x:x(t),y:y(t)+4,"text-anchor":"middle","font-size":12,"font-weight":"bold",fill:"white"},i===0?"A":"B")}
 for(const [i,p] of v.positions.entries()){svg(s,"circle",{cx:x(p),cy:y(p),r:p.active?22:17,fill:p.active?"#e2a329":"white",stroke:"#173c59","stroke-width":p.active?3:2});svg(s,"text",{x:x(p),y:y(p)+5,"text-anchor":"middle","font-size":15,"font-weight":"bold",fill:"#173c59"},String(i+1))}
 svg(s,"text",{x:160,y:215,"text-anchor":"middle","font-size":13,fill:"#173c59"},"入口 → 中央付近 → 出口");
 bodyStatus.textContent=v.step.label+"｜"+v.step.foot+"。"+v.step.detail;
 bodyNote.textContent=v.notice;
 }else if(motionTab==="rope"){
 const v=M.rotationView(state,ropeMode,ropeIndex);
 for(const [id,b] of modeBtns)b.setAttribute("aria-pressed",String(id===ropeMode));
 ropeMap.replaceChildren();const s=svg(ropeMap,"svg",{viewBox:"0 0 320 270","aria-hidden":"true"}),x=p=>25+p.x*2.7,y=p=>22+p.y*2.16;
 svg(s,"rect",{x:4,y:4,width:312,height:262,rx:12,fill:"#eef5f8",stroke:"#829ca8"});
 svg(s,"ellipse",{cx:160,cy:130,rx:81,ry:69,fill:"none",stroke:"#8da2ad","stroke-width":3,"stroke-dasharray":"5 5"});
 svg(s,"circle",{cx:160,cy:130,r:5,fill:"#526e80"});
 svg(s,"text",{x:160,y:35,"text-anchor":"middle","font-size":13,"font-weight":"bold",fill:"#173c59"},"上");
 svg(s,"text",{x:160,y:228,"text-anchor":"middle","font-size":13,"font-weight":"bold",fill:"#173c59"},"下");
 const near=v.points.find(p=>p.id==="near"),far=v.points.find(p=>p.id==="far");
 svg(s,"text",{x:x(near),y:53,"text-anchor":"middle","font-size":12,"font-weight":"bold",fill:"#173c59"},"入口側");
 svg(s,"text",{x:x(far),y:53,"text-anchor":"middle","font-size":12,fill:"#526e80"},"反対側");
 const ax=x(near)+(v.entry==="left"?-29:29),down=v.entryMotion==="down",start=down?92:167,end=down?167:92;
 svg(s,"line",{x1:ax,y1:start,x2:ax,y2:end,stroke:"#176480","stroke-width":4,"stroke-linecap":"round"});
 svg(s,"path",{d:"M "+(ax-8)+" "+(end+(down?-11:11))+" L "+ax+" "+end+" L "+(ax+8)+" "+(end+(down?-11:11)),fill:"none",stroke:"#176480","stroke-width":4,"stroke-linecap":"round","stroke-linejoin":"round"});
 for(const p of v.points)svg(s,"circle",{cx:x(p),cy:y(p),r:p.active?10:4,fill:p.active?"#ac5726":"#8da2ad",stroke:"white","stroke-width":2});
 svg(s,"text",{x:160,y:251,"text-anchor":"middle","font-size":12,fill:"#173c59"},"縄の一部分の位置（断面の模式図）");
 ropeStatus.textContent=v.label+"｜"+v.direction+"。 "+(v.index+1)+"/4コマ："+v.current.label+" → "+v.next.label;
 ropeNote.textContent=v.notice;
 }else{drawRhythm()}
}
const turnPanel=add(root,"section","long-rope-turn-panel");turnPanel.setAttribute("aria-label","次の人との順番を考える");
add(turnPanel,"h5","","次の人はどうする？");
const turnBar=add(turnPanel,"div","long-rope-buttons no-print");turnBar.setAttribute("role","group");turnBar.setAttribute("aria-label","前の人の場面");
let turnCase="center",turnAnswer=null;
const turnBtns=M.turnCases().map(c=>[c.id,button(turnBar,c.title,()=>{if(turnCase!==c.id){turnCase=c.id;turnAnswer=null}drawTurn()})]);
const turnMap=add(turnPanel,"div","long-rope-turn-canvas");turnMap.setAttribute("aria-hidden","true");
const turnStatus=add(turnPanel,"p","long-rope-turn-status");turnStatus.setAttribute("role","status");
const turnChoiceBar=add(turnPanel,"div","long-rope-buttons no-print");turnChoiceBar.setAttribute("role","group");turnChoiceBar.setAttribute("aria-label","次の人の行動");
const turnChoices=M.turnView(state,routePass,turnCase).choices.map(c=>[c.id,button(turnChoiceBar,c.label,()=>{turnAnswer=c.id;drawTurn()})]);
const turnFeedback=add(turnPanel,"p","long-rope-turn-feedback");turnFeedback.setAttribute("role","status");
const turnNotice=add(turnPanel,"p","small");
function drawTurn(){
 const v=M.turnView(state,routePass,turnCase,turnAnswer);
 for(const [id,b] of turnBtns)b.setAttribute("aria-pressed",String(id===turnCase));
 for(const [id,b] of turnChoices)b.setAttribute("aria-pressed",String(id===turnAnswer));
 turnMap.replaceChildren();
 const s=svg(turnMap,"svg",{viewBox:"0 0 320 260","aria-hidden":"true"}),x=p=>26+p.x*2.68,y=p=>20+p.y*2.2,points=ps=>ps.map(p=>x(p)+","+y(p)).join(" ");
 svg(s,"rect",{x:3,y:3,width:314,height:254,rx:12,fill:"#eef5f8",stroke:"#829ca8"});
 svg(s,"rect",{x:110,y:47,width:100,height:166,rx:18,fill:"#e2e9ed",stroke:"#8ca0ab","stroke-dasharray":"4 4"});
 svg(s,"line",{x1:x(v.turners[0]),y1:y(v.turners[0]),x2:x(v.turners[1]),y2:y(v.turners[1]),stroke:"#536a78","stroke-width":2,"stroke-dasharray":"4 4"});
 svg(s,"polyline",{points:points(v.travel),fill:"none",stroke:"#176480","stroke-width":5,"stroke-linejoin":"round","stroke-linecap":"round"});
 svg(s,"polyline",{points:points(v.outside),fill:"none",stroke:"#73848c","stroke-width":3,"stroke-dasharray":"6 4","stroke-linecap":"round"});
 for(const [i,p] of v.turners.entries()){svg(s,"circle",{cx:x(p),cy:y(p),r:13,fill:"#173c59",stroke:"white","stroke-width":2});svg(s,"text",{x:x(p),y:y(p)+4,"text-anchor":"middle","font-size":12,"font-weight":"bold",fill:"white"},i===0?"A":"B")}
 for(const [p,fill,label] of [[v.previous,"#a35420","前"],[v.next,"#176480","次"]]){svg(s,"circle",{cx:x(p),cy:y(p),r:15,fill,stroke:"white","stroke-width":2});svg(s,"text",{x:x(p),y:y(p)+5,"text-anchor":"middle","font-size":14,"font-weight":"bold",fill:"white"},label)}
 const where={center:"中央",exit:"出口へ移動中",outside:"活動範囲の外"}[v.previous.place];
 turnStatus.textContent="前の人："+where+" ／ 合図："+(v.signal?"確認した例":"まだ確認していない例")+" ／ 次の人：入口の外";
 turnFeedback.textContent=v.feedback?(v.feedback.match?"場面を見分けられたね。":"前の人の位置と合図をもう一度見よう。")+v.feedback.text:"前の人と回し手の様子を見て、次の行動を選ぼう。";
 turnNotice.textContent=v.notice;
}
const figure=add(root,"figure","long-rope-figure"),map=add(figure,"div","long-rope-map");map.setAttribute("aria-hidden","true");add(map,"div","long-rope-zone","活動する場所");add(map,"div","long-rope-axis");const markers=add(map,"div","long-rope-markers");const caption=add(figure,"figcaption","small");caption.setAttribute("aria-live","polite");
const learning=add(root,"div","long-rope-learning"),title=add(learning,"strong"),focus=add(learning,"p"),question=add(learning,"p","long-rope-question");
const issue=add(root,"div","long-rope-issue");add(issue,"h5","","うまくいかないときは？");const choices=add(issue,"div","long-rope-buttons no-print");choices.setAttribute("role","group");choices.setAttribute("aria-label","つまずきから考える");const taskButtons=M.tasks().map(t=>[t.id,button(choices,t.title,()=>change({type:"task",value:t.id}))]);const advice=add(issue,"p","long-rope-advice");
const safety=add(root,"p","safety small");button(controls,"最初から",()=>change({type:"reset"}));figure.tabIndex=-1;globalThis.TAIKU_LONG_ROPE_PRACTICE_VIEW?.mount(root,phase=>{change({type:"step",value:phase});routeFigure.focus({preventScroll:true});routeFigure.scrollIntoView({block:"start"});},()=>{motionTab="rhythm";drawMotion();motionPanel.focus({preventScroll:true});motionPanel.scrollIntoView({block:"start"});});
function change(action){state=M.transition(state,action);if(action.type==="reset"){routePass=0;turnCase="center";turnAnswer=null;motionTab="body";motionStep="run";ropeMode="kaburi";ropeIndex=0;rhythmCase="aligned";rhythmBeat=0;rhythmAnswer=null}if(action.type==="entry")turnAnswer=null;render()}
function render(){const v=M.view(state);for(const [id,b] of stepButtons)b.setAttribute("aria-pressed",String(id===state.step));for(const [id,b] of sideButtons)b.setAttribute("aria-pressed",String(id===state.entry));for(const [id,b] of taskButtons)b.setAttribute("aria-pressed",String(id===state.task));markers.replaceChildren();for(const p of v.positions){const marker=add(markers,"div","long-rope-marker "+p.kind,p.label);marker.style.left=p.x+"%";marker.style.top=p.y+"%"}caption.textContent=v.description+" 黄色の「注目」は"+v.step.role+"。";title.textContent=v.step.title+"｜"+v.step.role;focus.textContent=v.step.focus;question.textContent="考えよう："+v.step.question;advice.textContent=v.task?v.task.idea:"困っていることを選んで、次に先生と確認することを考えよう。";safety.textContent=v.warning;drawRoute();drawTurn();drawMotion()}render();return root}
globalThis.TAIKU_LONG_ROPE_VIEW={mount};
})();