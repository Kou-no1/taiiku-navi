(()=>{
"use strict";
const M=globalThis.TAIKU_PASS_SPACE;
function add(p,t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;p.append(e);return e}
function btn(p,t,fn){const b=add(p,"button","",t);b.type="button";b.addEventListener("click",fn);return b}
function link(p,t,href){const a=add(p,"a","pass-space-link",t);a.href=href;return a}
function group(p,name){const g=add(p,"div","pass-space-buttons");g.setAttribute("role","group");g.setAttribute("aria-label",name);return g}
const labels={top:"真上から",oblique:"ななめから",sender:"ボール側から"};
const point=(x,z)=>({left:((x+6)/12*100)+"%",top:((z+4)/8*100)+"%"});
function mount(parent,id,grade=0){
  if(!M?.supports(id))return null;let state=M.initial(id,grade),adapter=null,epoch=0,mode="2d",observer=null,resize=null,pointer=new Map(),lastPinch=null,raf=0,canvas=null;
  const root=add(parent,"details","pass-space no-print");root.id="pass-space";root.tabIndex=-1;add(root,"summary","","立体で考える｜パスコースの見え方");
  add(root,"p","pass-space-lead","同じ配置でも、真上とボール側からでは見え方が違います。守備の位置を変え、直線との重なりを予想して確かめよう。");
  add(root,"p","small","模式コートと役割の目印です。実際の競技寸法・人体・ボールの軌道・パスの成功率を表しません。実技と安全は先生が判断します。");
  const missionBox=add(root,"section","pass-space-missions");add(missionBox,"h4","","比較ミッション");add(missionBox,"p","small","自由に配置を変えても、ミッションを選んでも学習できます。");const missionButtons=group(missionBox,"比較する課題"),missionStatus=add(missionBox,"p","small");missionStatus.setAttribute("role","status");let activeMission=null,missionPhase=null;const missionRows=[];for(const m of M.missions())missionRows.push([m.id,btn(missionButtons,m.title,()=>chooseMission(m.id))]);missionRows.push([null,btn(missionButtons,"自由に試す",()=>chooseMission(null))]);const missionNext=btn(missionBox,"前の配置を残して次へ",()=>nextMission());
  const ui=add(root,"div","pass-space-grid"),main=add(ui,"div","pass-space-main"),side=add(ui,"div","pass-space-side");
  const tools=group(main,"表示方式"),two=btn(tools,"2Dで見る",()=>set2D()),three=btn(tools,"3Dで見る",()=>start3D());
  const surface=add(main,"div","pass-space-surface"),flat=add(surface,"div","pass-space-flat");flat.setAttribute("role","img");flat.setAttribute("aria-label","真上から見た模式図。位置と結果は文章でも表示します。");
  const lane=add(flat,"span","pass-space-lane"),measure=add(flat,"span","pass-space-measure"),nearest=add(flat,"span","pass-space-nearest"),s=add(flat,"span","pass-space-token sender","送"),t=add(flat,"span","pass-space-token receiver","受"),d=add(flat,"span","pass-space-token defender","守"),ring=add(flat,"span","pass-space-ring");
  function makeCanvas(){const c=add(surface,"canvas","pass-space-canvas");c.tabIndex=0;c.setAttribute("role","img");c.setAttribute("aria-label","模式コートの3D表示。矢印で回転、プラスとマイナスで拡大縮小、Homeで視点リセット。下のボタンでも操作できます。");for(const name of ["pointerdown","pointermove","pointerup","pointercancel","lostpointercapture"])c.addEventListener(name,gesture);c.addEventListener("keydown",keyCamera);return c;}
  add(main,"p","small","● 送＝ボールを送る側　● 受＝受ける側　■ 守＝守備　円の輪＝判定範囲　黄線＝床に投影した考える直線。確かめると最短距離の白線・点も表示します。");
  const front=add(main,"details","pass-space-projection");add(front,"summary","","ボール側からの位置を比べる（2D補助図）");add(front,"p","small","送る側から受ける側への向きを基準に、左右の位置だけを重ねて比べる図です。行を分けて表示しています。奥行き・高さ・見える範囲・実際の視野は表しません。真上の図と合わせて考えます。");
  const strips=add(front,"div","pass-space-strips"),projectionRows={};for(const [key,label,cls,mark] of [["receiver","受ける側","receiver","受"],["defender","守備","defender","守"]]){const row=add(strips,"div","pass-space-strip");add(row,"p","small",label);const track=add(row,"div","pass-space-projection-track");add(track,"span","pass-space-center");const icon=add(track,"span","pass-space-projection-token "+cls,mark);projectionRows[key]=icon;}
  const axis=add(front,"div","pass-space-projection-axis");add(axis,"span","","左");add(axis,"span","","直線の方向");add(axis,"span","","右");const projectionText=add(front,"p","small");projectionText.setAttribute("role","status");
  const renderStatus=add(main,"p","small");renderStatus.setAttribute("role","status");const camera=add(main,"div","pass-space-camera");camera.hidden=true;const views=group(camera,"見る視点"),viewButtons=Object.keys(labels).map(v=>[v,btn(views,labels[v],()=>change({type:"view",value:v}))]);
  const rotate=group(camera,"回転・拡大・リセット");btn(rotate,"左に回す",()=>change({type:"rotate",delta:-30}));btn(rotate,"右に回す",()=>change({type:"rotate",delta:30}));btn(rotate,"拡大 ＋",()=>change({type:"zoom",factor:1.2}));btn(rotate,"縮小 −",()=>change({type:"zoom",factor:1/1.2}));btn(rotate,"視点リセット",()=>change({type:"resetView"}));
  const quality=group(camera,"画質"),qbuttons=[["low","軽量"],["standard","標準"]].map(([v,t])=>[v,btn(quality,t,()=>change({type:"quality",value:v}))]);
  add(side,"h4","","1. 配置を変える");const receiver=group(side,"受ける側の位置"),rb=["A","B"].map(v=>[v,btn(receiver,"受ける場所 "+v,()=>change({type:"receiver",value:v}))]);const defenders=group(side,"守備の位置"),db=["A","B","C"].map(v=>[v,btn(defenders,"守備 "+v,()=>change({type:"defender",value:v}))]);
  const positions=add(side,"p","pass-space-positions");positions.setAttribute("aria-live","polite");
  add(side,"h4","","2. 予想する");add(side,"p","","この直線は、守備の円の範囲と重なる？");
  const pg=group(side,"予想"),pb=[["overlap","重なる"],["apart","離れる"],["unsure","まだわからない"]].map(([v,t])=>[v,btn(pg,t,()=>change({type:"predict",value:v}))]);
  const reveal=btn(side,"確かめる",()=>change({type:"reveal"}));reveal.className="pass-space-primary";
  const result=add(side,"p","pass-space-result");result.setAttribute("role","status");
  const compare=add(side,"section","pass-space-compare");add(compare,"h5","","配置を変えて比べる");add(compare,"p","small","確かめた配置を一つだけ画面内に残し、次の配置と見比べます。保存や成績の記録はしません。");const compareButtons=group(compare,"比較用の配置"),remember=btn(compareButtons,"今の配置を比較用に残す",()=>change({type:"remember"})),clear=btn(compareButtons,"比較を解除",()=>change({type:"clearReference"}));const comparison=add(compare,"p","pass-space-comparison");comparison.setAttribute("role","status");
  add(side,"h4","","3. 説明する");add(side,"p","","どの位置を変えた？ 真上からとボール側では、何が見えやすかった？ 直線の重なりだけで実際のパスの成否は決められないよ。");
  const next=group(side,"次の学習");const v=M.view(state);link(next,"振り返りシート",v.reflection);link(next,"いつもの作戦ボード（2D）",v.board);btn(next,"最初から試す",()=>change({type:"reset"}));
  function press(list,key){for(const [v,b] of list)b.setAttribute("aria-pressed",String(v===key))}
  function dispose3D(){epoch++;pointer.clear();lastPinch=null;if(raf){cancelAnimationFrame(raf);raf=0;}resize?.disconnect();resize=null;const old=adapter;adapter=null;try{old?.dispose();}catch(e){}canvas?.remove();canvas=null;flat.hidden=false;camera.hidden=true;mode="2d";}
  function setText(el,value){if(el.textContent!==value)el.textContent=value;}
  function set2D(message="2Dで学習できます。配置と判定は3Dと同じです。"){const restoreFocus=canvas&&document.activeElement===canvas;dispose3D();setText(renderStatus,message);three.disabled=false;update();if(restoreFocus&&root.open&&typeof three.focus==="function")three.focus({preventScroll:true});}
  function draw(){raf=0;if(!adapter||mode!=="3d"||!root.open||document.hidden||!root.isConnected)return;
    try{const stats=adapter.draw(M.view(state));root.dataset.triangles=String(stats.triangles);root.dataset.drawCalls=String(stats.calls);if(Number.isFinite(stats.pixelRatio))root.dataset.pixelRatio=String(stats.pixelRatio);if(Number.isFinite(stats.width))root.dataset.bufferWidth=String(stats.width);if(Number.isFinite(stats.height))root.dataset.bufferHeight=String(stats.height);setText(renderStatus,"3D："+labels[state.view]+"｜"+(state.quality==="low"?"軽量":"標準")+"｜自動回転なし");}catch(e){set2D("3Dを表示できません。2Dで同じ課題を続けられます。");}}
  function schedule(){if(adapter&&!raf&&root.open&&!document.hidden)raf=requestAnimationFrame(draw)}
  async function start3D(){if(mode==="3d"||mode==="loading")return;const token=++epoch;mode="loading";three.disabled=true;renderStatus.textContent="3Dを読み込んでいます。2Dの学習は続けられます。";update();
    try{const build=document.querySelector('meta[name="taiiku-build"]')?.content||"";if(!/^[0-9]{8}-v[0-9a-z-]+$/.test(build))throw Error("版情報が不正");if(typeof WebGL2RenderingContext==="undefined")throw Error("WebGL2未対応");
      const mod=await import("./pass-space-renderer.mjs?v="+encodeURIComponent(build));if(token!==epoch)return;if(!root.isConnected||!root.open){set2D();return;}
      canvas=makeCanvas();adapter=mod.create(canvas,{onLost:message=>{if(token===epoch)set2D(message);}});mode="3d";flat.hidden=true;camera.hidden=false;three.disabled=false;if(typeof ResizeObserver==="function"){resize=new ResizeObserver(schedule);resize.observe(canvas);}update();schedule();
    }catch(e){if(token===epoch)set2D("この端末では3Dを利用できません。2Dで同じ課題を続けられます。");}}
  function chooseMission(id){activeMission=id?M.mission(id):null;missionPhase=activeMission?"before":null;state=M.transition(state,{type:"clearReference"});if(activeMission)state=M.transition(state,{type:"layout",...activeMission.before});update();}
  function nextMission(){if(!activeMission||missionPhase!=="before"||!state.revealed)return;state=M.transition(state,{type:"remember"});state=M.transition(state,{type:"layout",...activeMission.after});missionPhase="after";update();}
  function change(a){if(["receiver","defender","clearReference","reset","remember"].includes(a.type)){activeMission=null;missionPhase=null;}state=M.transition(state,a);update();}
  function update(){const v=M.view(state);press(missionRows,activeMission?.id??null);missionNext.hidden=!activeMission||missionPhase!=="before";missionNext.disabled=!state.revealed;setText(missionStatus,activeMission?(missionPhase==="before"?"場面1／2：":"場面2／2：")+activeMission.question+(state.revealed&&missionPhase==="after"?" 前後の違いを、自分の言葉で説明しよう。":" まず予想して確かめよう。"):"自由に試す：場所を選んで予想・観察しよう。");press(rb,state.receiver);press(db,state.defender);press(pb,state.prediction);press(viewButtons,state.view);press(qbuttons,state.quality);two.setAttribute("aria-pressed",String(mode!=="3d"));three.setAttribute("aria-pressed",String(mode==="3d"));
    for(const [el,p] of [[s,v.sender],[t,v.receiver],[d,v.defender],[ring,v.defender]])Object.assign(el.style,point(p.x,p.z));
    // CSS segment uses the same physical aspect ratio (12:8), independent of screen width.
    function line(el,from,to){const dx=to.x-from.x,dz=to.z-from.z;Object.assign(el.style,point(from.x,from.z),{width:Math.hypot(dx,dz)/12*100+"%",transform:"translateY(-50%) rotate("+Math.atan2(dz,dx)*180/Math.PI+"deg)"});}
    line(lane,v.sender,v.receiver);measure.hidden=nearest.hidden=!v.result;if(v.result){line(measure,v.defender,v.result.nearest);Object.assign(nearest.style,point(v.result.nearest.x,v.result.nearest.z));}
    for(const key of ["receiver","defender"])projectionRows[key].style.left=(50+v.projection[key].lateral/v.projection.range*50)+"%";
    const offset=v.projection.defender.lateral,sideName=Math.abs(offset)<1e-8?"直線と同じ左右位置":offset<0?"直線より左":"直線より右";setText(projectionText,"守備の中心は "+sideName+"。左右の位置だけの比較です。"+(v.result?" 横方向のずれ："+Math.abs(offset).toFixed(2)+" 区画。":""));
    const pos="送る側 ("+v.sender.x+", "+v.sender.z+")、受ける側 "+state.receiver+" ("+v.receiver.x+", "+v.receiver.z+")、守備 "+state.defender+" ("+v.defender.x+", "+v.defender.z+")。円の半径 "+v.radius+"。単位は模型の区画です。";if(positions.textContent!==pos)positions.textContent=pos;
    reveal.disabled=state.prediction===null;setText(result,v.result?v.result.text+" 円の中心と直線の最短距離は "+v.result.distance.toFixed(2)+" 区画（円の半径 "+v.radius+"）。"+(state.prediction==="unsure"?"":state.prediction===v.result.answer?" 予想と同じ結果です。":" 予想との違いを考えよう。")+" 別の配置でも確かめよう。":"予想を選ぶと、同じ座標から求めた結果を確かめられます。");
    remember.disabled=!v.result||!!activeMission;clear.disabled=!v.reference;const describe=o=>"受 "+o.receiver+"・守 "+o.defender+"（"+(o.answer==="overlap"?"重なる":"離れる")+"、最短距離 "+o.distance.toFixed(2)+" 区画）";setText(comparison,v.comparison?"前："+describe(v.comparison.before)+" ／ 今："+describe(v.comparison.after)+"。"+(v.comparison.different?" どの位置を変えると結果が変わったか、または変わらなかったか、説明しよう。":" 同じ配置です。別の配置を試そう。"):v.reference?"前："+describe(v.reference)+"。次の配置を予想して確かめよう。":"まだ比較用の配置はありません。");
    schedule();
  }
  function gesture(e){if(!adapter)return;const prev=pointer.get(e.pointerId);if(e.type==="pointerdown"){if(pointer.size>=2&&!pointer.has(e.pointerId))return;lastPinch=null;pointer.set(e.pointerId,{x:e.clientX,y:e.clientY});try{canvas?.setPointerCapture?.(e.pointerId)}catch(error){}return}if(e.type==="pointerup"||e.type==="pointercancel"||e.type==="lostpointercapture"){pointer.delete(e.pointerId);lastPinch=null;return}if(!prev)return;pointer.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointer.size===2){const [a,b]=[...pointer.values()],dist=Math.hypot(a.x-b.x,a.y-b.y);if(lastPinch>0&&dist>0)change({type:"zoom",factor:Math.min(4,Math.max(.25,dist/lastPinch))});lastPinch=dist;}else if(pointer.size===1){change({type:"rotate",delta:Math.max(-180,Math.min(180,(e.clientX-prev.x)*.4))});}}
  function keyCamera(e){const a={ArrowLeft:{type:"rotate",delta:-15},ArrowRight:{type:"rotate",delta:15},"+":{type:"zoom",factor:1.2},"=":{type:"zoom",factor:1.2},"-":{type:"zoom",factor:1/1.2},Home:{type:"resetView"}}[e.key];if(a){e.preventDefault();change(a)}}
  const visible=()=>{if(!document.hidden)schedule();};
  const cleanup=e=>{if(e?.persisted){set2D("ページに戻ったら必要に応じて3Dを開いてください。");return;}dispose3D();observer?.disconnect();document.removeEventListener("visibilitychange",visible);window.removeEventListener("pagehide",cleanup);};
  root.addEventListener("toggle",()=>{if(!root.open)set2D();});root.addEventListener("pass-space-suspend",()=>{root.open=false;set2D();});document.addEventListener("visibilitychange",visible);window.addEventListener("pagehide",cleanup);
  if(typeof MutationObserver==="function"){observer=new MutationObserver(()=>{if(!root.isConnected)cleanup();});observer.observe(parent,{childList:true,subtree:true});}
  renderStatus.textContent="はじめは2D。3Dは必要なときだけ開けます。";update();return root;
}
globalThis.TAIKU_PASS_SPACE_VIEW={mount};
})();
