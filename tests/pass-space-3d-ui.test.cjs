"use strict";
const {test}=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs");
for(const n of ["ball-data","learning-route-model","pass-space-model"])require("../"+n+".js");
const M=globalThis.TAIKU_PASS_SPACE;
const source=fs.readFileSync("pass-space-view.js","utf8");
class E{
 constructor(tag,doc){this.tag=tag;this.doc=doc;this.children=[];this.attrs={};this.events={};this.style={};this.dataset={};this._text="";this.open=false;this.hidden=false;this.disabled=false;this.isConnected=true;}
 get textContent(){return this._text+this.children.map(x=>x.textContent).join("")}set textContent(v){this._text=String(v);this.children=[]}
 append(...ns){for(const n of ns){n.parent=this;this.children.push(n)}}setAttribute(k,v){this.attrs[k]=String(v)}addEventListener(k,f){(this.events[k]??=[]).push(f)}
 removeEventListener(k,f){this.events[k]=(this.events[k]||[]).filter(x=>x!==f)}
 fire(k,detail={}){return Promise.all((this.events[k]||[]).map(f=>f({target:this,preventDefault(){},...detail})))}
 click(){return this.disabled?Promise.resolve():this.fire("click")}
 remove(){this.isConnected=false;if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this);}
}
const walk=n=>[n,...n.children.flatMap(walk)],button=(n,label)=>walk(n).find(e=>e.tag==="button"&&e.textContent===label);
function setup({mode="ok",webgl=true}={}){
 const doc=new E("document");doc.hidden=false;doc.createElement=t=>new E(t,doc);doc.querySelector=()=>({content:"20261213-v59a-3d1"});
 const win=new E("window"),host=new E("div",doc),frames=new Map(),stats={loads:0,creates:0,disposes:0,draws:0,states:[],canvases:[]};
 let serial=0,resolveLoad=null,lost=null;
 function module(){return {create(canvas,{onLost}){stats.creates++;stats.canvases.push(canvas);lost=onLost;if(mode==="create-error")throw Error("synthetic unsupported GPU");return {draw(v){stats.draws++;stats.states.push(v);if(mode==="draw-error")throw Error("synthetic draw failure");return {triangles:180,calls:20};},dispose(){stats.disposes++;}}}}}
 async function load(href){stats.loads++;stats.href=href;if(mode==="load-error")throw Error("synthetic missing file");if(mode==="delayed")return new Promise(r=>{resolveLoad=()=>r(module())});return module();}
 const scoped={TAIKU_PASS_SPACE:M};
 const patched=source.replace('import("./pass-space-renderer.mjs?v="+encodeURIComponent(build))','load("./pass-space-renderer.mjs?v="+encodeURIComponent(build))');
 new Function("globalThis","document","window","load","WebGL2RenderingContext","requestAnimationFrame","cancelAnimationFrame","MutationObserver","ResizeObserver",patched)(scoped,doc,win,load,webgl?function(){}:undefined,f=>{frames.set(++serial,f);return serial;},id=>frames.delete(id),undefined,undefined);
 const root=scoped.TAIKU_PASS_SPACE_VIEW.mount(host,"ball-j-basket",8);root.open=true;
 return {root,doc,win,stats,flush(){const pending=[...frames.values()];frames.clear();pending.forEach(f=>f());},lose(){lost("synthetic context lost");},resolve(){resolveLoad?.();},nodes:tag=>walk(root).filter(e=>e.tag===tag)};
}
test("no 3D resource load until explicitly opened; camera and 2D share answer",async()=>{
 const h=setup(),r=h.root;assert.equal(h.stats.loads,0);assert.equal(h.nodes("canvas").length,0);
 await button(r,"受ける場所 B").click();await button(r,"守備 B").click();await button(r,"重なる").click();await button(r,"確かめる").click();assert(r.textContent.includes("予想と同じ結果"));
 await button(r,"3Dで見る").click();h.flush();assert.equal(h.stats.loads,1);assert.equal(h.stats.creates,1);assert.equal(h.nodes("canvas").length,1);assert.equal(h.stats.states.at(-1).result.answer,"overlap");
 await button(r,"ボール側から").click();h.flush();assert.equal(h.stats.states.at(-1).camera.view,"sender");await button(r,"右に回す").click();h.flush();assert.equal(h.stats.states.at(-1).camera.yaw,30);await button(r,"拡大 ＋").click();h.flush();assert.equal(h.stats.states.at(-1).camera.zoom,1.2);
 await h.nodes("canvas")[0].fire("keydown",{key:"Home"});h.flush();assert.equal(h.stats.states.at(-1).camera.view,"top");assert.equal(h.stats.states.at(-1).camera.zoom,1);
 await button(r,"標準").click();h.flush();assert.equal(h.stats.states.at(-1).camera.quality,"standard");
 const old=h.nodes("canvas")[0];await button(r,"2Dで見る").click();assert.equal(h.stats.disposes,1);assert.equal(h.nodes("canvas").length,0);assert(r.textContent.includes("予想と同じ結果"));
 await button(r,"3Dで見る").click();h.flush();assert.notEqual(h.nodes("canvas")[0],old);assert.equal(h.stats.creates,2);
 h.lose();assert.equal(h.nodes("canvas").length,0);assert.equal(h.stats.disposes,2);assert(r.textContent.includes("synthetic context lost"));
 await button(r,"3Dで見る").click();h.flush();r.open=false;await r.fire("toggle");assert.equal(h.nodes("canvas").length,0);assert.equal(h.stats.disposes,3);
});
test("unsupported, failed imports, GPU creation and draw failures use functional 2D",async()=>{for(const opts of [{webgl:false},{mode:"load-error"},{mode:"create-error"},{mode:"draw-error"}]){const h=setup(opts),r=h.root;await button(r,"3Dで見る").click();h.flush();assert.equal(h.nodes("canvas").length,0);assert(r.textContent.includes("2D"));await button(r,"離れる").click();await button(r,"確かめる").click();assert(r.textContent.includes("重なります"));assert(!button(r,"3Dで見る").disabled);if(opts.webgl===false)assert.equal(h.stats.loads,0);}});
test("cancel pending module and hide/dismiss rendering; no stale canvas",async()=>{const h=setup({mode:"delayed"}),r=h.root,p=button(r,"3Dで見る").click();await button(r,"2Dで見る").click();h.resolve();await p;h.flush();assert.equal(h.stats.creates,0);assert.equal(h.nodes("canvas").length,0);const ready=setup();await button(ready.root,"3Dで見る").click();ready.flush();const before=ready.stats.draws;ready.doc.hidden=true;await button(ready.root,"右に回す").click();ready.flush();assert.equal(ready.stats.draws,before);ready.doc.hidden=false;await ready.doc.fire("visibilitychange");ready.flush();assert.equal(ready.stats.draws,before+1);await ready.win.fire("pagehide",{persisted:true});assert.equal(ready.nodes("canvas").length,0);assert.equal(ready.stats.disposes,1);});

test("projection and temporary comparison survive 3D and failure; evidence is only shown after checking",async()=>{
const h=setup(),r=h.root,find=cls=>walk(r).find(e=>e.className===cls);
assert(button(r,"今の配置を比較用に残す").disabled);assert(find("pass-space-measure").hidden);assert(find("pass-space-nearest").hidden);
await button(r,"重なる").click();await button(r,"確かめる").click();assert(!find("pass-space-measure").hidden);assert(!find("pass-space-nearest").hidden);
await button(r,"今の配置を比較用に残す").click();assert(find("pass-space-comparison").textContent.includes("同じ配置"));
await button(r,"守備 C").click();assert(find("pass-space-measure").hidden);assert(button(r,"今の配置を比較用に残す").disabled);assert(find("pass-space-comparison").textContent.includes("次の配置を予想"));assert.equal(find("pass-space-projection-token defender").style.left,"25%");
await button(r,"離れる").click();await button(r,"確かめる").click();const text=find("pass-space-comparison").textContent;
assert(text.includes("前：受 A・守 A"));assert(text.includes("今：受 A・守 C"));assert(text.includes("2.00"));
await button(r,"3Dで見る").click();h.flush();assert.equal(h.stats.states.at(-1).comparison.after.defender,"C");assert.equal(find("pass-space-comparison").textContent,text);
await button(r,"ボール側から").click();h.flush();assert.equal(find("pass-space-comparison").textContent,text);
await h.nodes("canvas")[0].fire("keydown",{key:"="});h.flush();assert.equal(h.stats.states.at(-1).camera.zoom,1.2);
h.lose();assert.equal(find("pass-space-comparison").textContent,text);assert.equal(h.nodes("canvas").length,0);
await button(r,"比較を解除").click();assert(find("pass-space-comparison").textContent.includes("まだ比較用"));assert(button(r,"比較を解除").disabled);
await button(r,"今の配置を比較用に残す").click();await button(r,"最初から試す").click();assert(find("pass-space-comparison").textContent.includes("まだ比較用"));assert(find("pass-space-measure").hidden);
});

test("all three missions require checking before advancing and retain the original comparison",async()=>{
  const h=setup(),r=h.root,find=cls=>walk(r).find(e=>e.className===cls);
  const titles=["受ける場所だけを変える","守備の場所だけを変える","結果が同じ配置を見比べる"];
  for(const title of titles){await button(r,title).click();assert(button(r,"前の配置を残して次へ").disabled);assert(button(r,"今の配置を比較用に残す").disabled);assert(find("pass-space-measure").hidden);
    await button(r,"まだわからない").click();await button(r,"確かめる").click();assert(!button(r,"前の配置を残して次へ").disabled);assert(button(r,"今の配置を比較用に残す").disabled);
    await button(r,"前の配置を残して次へ").click();assert(button(r,"前の配置を残して次へ").hidden);assert(find("pass-space-measure").hidden);assert(find("pass-space-comparison").textContent.includes("次の配置を予想"));
    await button(r,"まだわからない").click();await button(r,"確かめる").click();const comparison=find("pass-space-comparison").textContent;assert(comparison.includes("前：")&&comparison.includes("今："));assert(button(r,"今の配置を比較用に残す").disabled);
    await button(r,"3Dで見る").click();h.flush();assert(h.stats.states.at(-1).comparison.different);assert.equal(find("pass-space-comparison").textContent,comparison);await button(r,"2Dで見る").click();assert.equal(find("pass-space-comparison").textContent,comparison);}
  await button(r,"守備 A").click();assert.equal(button(r,"自由に試す").attrs["aria-pressed"],"true");
  await button(r,"3Dで見る").click();h.flush();await r.fire("pass-space-suspend");assert.equal(h.nodes("canvas").length,0);assert(!r.open);assert.equal(h.stats.disposes,4);
});
