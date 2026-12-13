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
  const root=add(parent,"details","pass-space no-print");add(root,"summary","","立体で考える｜パスコースの見え方");
  add(root,"p","pass-space-lead","同じ配置でも、真上とボール側からでは見え方が違います。守備の位置を変え、直線との重なりを予想して確かめよう。");
  add(root,"p","small","模式コートと役割の目印です。実際の競技寸法・人体・ボールの軌道・パスの成功率を表しません。実技と安全は先生が判断します。");
  const ui=add(root,"div","pass-space-grid"),main=add(ui,"div","pass-space-main"),side=add(ui,"div","pass-space-side");
  const tools=group(main,"表示方式"),two=btn(tools,"2Dで見る",()=>set2D()),three=btn(tools,"3Dで見る",()=>start3D());
  const surface=add(main,"div","pass-space-surface"),flat=add(surface,"div","pass-space-flat");flat.setAttribute("role","img");flat.setAttribute("aria-label","真上から見た模式図。位置と結果は文章でも表示します。");
  const lane=add(flat,"span","pass-space-lane"),s=add(flat,"span","pass-space-token sender","送"),t=add(flat,"span","pass-space-token receiver","受"),d=add(flat,"span","pass-space-token defender","守"),ring=add(flat,"span","pass-space-ring");
  function makeCanvas(){const c=add(surface,"canvas","pass-space-canvas");c.tabIndex=0;c.setAttribute("role","img");c.setAttribute("aria-label","模式コートの3D表示。矢印で回転、プラスとマイナスで拡大縮小、Homeで視点リセット。下のボタンでも操作できます。");for(const name of ["pointerdown","pointermove","pointerup","pointercancel","lostpointercapture"])c.addEventListener(name,gesture);c.addEventListener("keydown",keyCamera);return c;}
  add(main,"p","small","● 送＝ボールを送る側　● 受＝受ける側　■ 守＝守備　円の輪＝判定範囲　線＝床に投影した考える直線");
  const renderStatus=add(main,"p","small");renderStatus.setAttribute("role","status");const camera=add(main,"div","pass-space-camera");camera.hidden=true;const views=group(camera,"見る視点"),viewButtons=Object.keys(labels).map(v=>[v,btn(views,labels[v],()=>change({type:"view",value:v}))]);
  const rotate=group(camera,"回転・拡大・リセット");btn(rotate,"左に回す",()=>change({type:"rotate",delta:-30}));btn(rotate,"右に回す",()=>change({type:"rotate",delta:30}));btn(rotate,"拡大 ＋",()=>change({type:"zoom",factor:1.2}));btn(rotate,"縮小 −",()=>change({type:"zoom",factor:1/1.2}));btn(rotate,"視点リセット",()=>change({type:"resetView"}));
  const quality=group(camera,"画質"),qbuttons=[["low","軽量"],["standard","標準"]].map(([v,t])=>[v,btn(quality,t,()=>change({type:"quality",value:v}))]);
  add(side,"h4","","1. 配置を変える");const receiver=group(side,"受ける側の位置"),rb=["A","B"].map(v=>[v,btn(receiver,"受ける場所 "+v,()=>change({type:"receiver",value:v}))]);const defenders=group(side,"守備の位置"),db=["A","B","C"].map(v=>[v,btn(defenders,"守備 "+v,()=>change({type:"defender",value:v}))]);
  const positions=add(side,"p","pass-space-positions");positions.setAttribute("aria-live","polite");
  add(side,"h4","","2. 予想する");add(side,"p","","この直線は、守備の円の範囲と重なる？");
  const pg=group(side,"予想"),pb=[["overlap","重なる"],["apart","離れる"],["unsure","まだわからない"]].map(([v,t])=>[v,btn(pg,t,()=>change({type:"predict",value:v}))]);
  const reveal=btn(side,"確かめる",()=>change({type:"reveal"}));reveal.className="pass-space-primary";
  const result=add(side,"p","pass-space-result");result.setAttribute("role","status");
  add(side,"h4","","3. 説明する");add(side,"p","","どの位置を変えた？ 真上からとボール側では、何が見えやすかった？ 直線の重なりだけで実際のパスの成否は決められないよ。");
  const next=group(side,"次の学習");const v=M.view(state);link(next,"振り返りシート",v.reflection);link(next,"いつもの作戦ボード（2D）",v.board);btn(next,"最初から試す",()=>change({type:"reset"}));
  function press(list,key){for(const [v,b] of list)b.setAttribute("aria-pressed",String(v===key))}
  function dispose3D(){epoch++;pointer.clear();lastPinch=null;if(raf){cancelAnimationFrame(raf);raf=0;}resize?.disconnect();resize=null;const old=adapter;adapter=null;try{old?.dispose();}catch(e){}canvas?.remove();canvas=null;flat.hidden=false;camera.hidden=true;mode="2d";}
  function set2D(message="2Dで学習できます。配置と判定は3Dと同じです。"){dispose3D();renderStatus.textContent=message;three.disabled=false;update();}
  function draw(){raf=0;if(!adapter||mode!=="3d"||!root.open||document.hidden||!root.isConnected)return;
    try{const stats=adapter.draw(M.view(state));root.dataset.triangles=String(stats.triangles);root.dataset.drawCalls=String(stats.calls);renderStatus.textContent="3D："+labels[state.view]+"｜"+(state.quality==="low"?"軽量":"標準")+"｜自動回転なし";}catch(e){set2D("3Dを表示できません。2Dで同じ課題を続けられます。");}}
  function schedule(){if(adapter&&!raf&&root.open&&!document.hidden)raf=requestAnimationFrame(draw)}
  async function start3D(){if(mode==="3d"||mode==="loading")return;const token=++epoch;mode="loading";three.disabled=true;renderStatus.textContent="3Dを読み込んでいます。2Dの学習は続けられます。";update();
    try{const build=document.querySelector('meta[name="taiiku-build"]')?.content||"";if(!/^[0-9]{8}-v[0-9a-z-]+$/.test(build))throw Error("版情報が不正");if(typeof WebGL2RenderingContext==="undefined")throw Error("WebGL2未対応");
      const mod=await import("./pass-space-renderer.mjs?v="+encodeURIComponent(build));if(token!==epoch||!root.isConnected||!root.open)return;
      canvas=makeCanvas();adapter=mod.create(canvas,{onLost:message=>{if(token===epoch)set2D(message);}});mode="3d";flat.hidden=true;camera.hidden=false;three.disabled=false;if(typeof ResizeObserver==="function"){resize=new ResizeObserver(schedule);resize.observe(canvas);}update();schedule();
    }catch(e){if(token===epoch)set2D("この端末では3Dを利用できません。2Dで同じ課題を続けられます。");}}
  function change(a){state=M.transition(state,a);update();}
  function update(){const v=M.view(state);press(rb,state.receiver);press(db,state.defender);press(pb,state.prediction);press(viewButtons,state.view);press(qbuttons,state.quality);two.setAttribute("aria-pressed",String(mode!=="3d"));three.setAttribute("aria-pressed",String(mode==="3d"));
    for(const [el,p] of [[s,v.sender],[t,v.receiver],[d,v.defender],[ring,v.defender]])Object.assign(el.style,point(p.x,p.z));
    // CSS segment uses the same physical aspect ratio (12:8), independent of screen width.
    const dx=v.receiver.x-v.sender.x,dz=v.receiver.z-v.sender.z;
    Object.assign(lane.style,point(v.sender.x,v.sender.z),{width:Math.hypot(dx,dz)/12*100+"%",transform:"translateY(-50%) rotate("+Math.atan2(dz,dx)*180/Math.PI+"deg)"});
    const pos="送る側 ("+v.sender.x+", "+v.sender.z+")、受ける側 "+state.receiver+" ("+v.receiver.x+", "+v.receiver.z+")、守備 "+state.defender+" ("+v.defender.x+", "+v.defender.z+")。円の半径 "+v.radius+"。単位は模型の区画です。";if(positions.textContent!==pos)positions.textContent=pos;
    reveal.disabled=state.prediction===null;result.textContent=v.result?v.result.text+" 円の中心と直線の最短距離は "+v.result.distance.toFixed(2)+" 区画（円の半径 "+v.radius+"）。"+(state.prediction==="unsure"?"":state.prediction===v.result.answer?" 予想と同じ結果です。":" 予想との違いを考えよう。")+" 別の配置でも確かめよう。":"予想を選ぶと、同じ座標から求めた結果を確かめられます。";
    schedule();
  }
  function gesture(e){if(!adapter)return;const prev=pointer.get(e.pointerId);if(e.type==="pointerdown"){pointer.set(e.pointerId,{x:e.clientX,y:e.clientY});try{canvas?.setPointerCapture?.(e.pointerId)}catch(error){}return}if(e.type==="pointerup"||e.type==="pointercancel"||e.type==="lostpointercapture"){pointer.delete(e.pointerId);lastPinch=null;return}if(!prev)return;pointer.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pointer.size===2){const [a,b]=[...pointer.values()],dist=Math.hypot(a.x-b.x,a.y-b.y);if(lastPinch>0&&dist>0)change({type:"zoom",factor:Math.min(4,Math.max(.25,dist/lastPinch))});lastPinch=dist;}else if(pointer.size===1){change({type:"rotate",delta:Math.max(-180,Math.min(180,(e.clientX-prev.x)*.4))});}}
  function keyCamera(e){const a={ArrowLeft:{type:"rotate",delta:-15},ArrowRight:{type:"rotate",delta:15},"+":{type:"zoom",factor:1.2},"-":{type:"zoom",factor:1/1.2},Home:{type:"resetView"}}[e.key];if(a){e.preventDefault();change(a)}}
  const visible=()=>{if(!document.hidden)schedule();};
  const cleanup=e=>{if(e?.persisted){set2D("ページに戻ったら必要に応じて3Dを開いてください。");return;}dispose3D();observer?.disconnect();document.removeEventListener("visibilitychange",visible);window.removeEventListener("pagehide",cleanup);};
  root.addEventListener("toggle",()=>{if(!root.open)set2D();});document.addEventListener("visibilitychange",visible);window.addEventListener("pagehide",cleanup);
  if(typeof MutationObserver==="function"){observer=new MutationObserver(()=>{if(!root.isConnected)cleanup();});observer.observe(parent,{childList:true,subtree:true});}
  renderStatus.textContent="はじめは2D。3Dは必要なときだけ開けます。";update();return root;
}
globalThis.TAIKU_PASS_SPACE_VIEW={mount};
})();
