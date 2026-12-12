"use strict";
const {test}=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
for(const p of ["step-focus-data","step-focus-model"])require("../"+p+".js");
const M=globalThis.TAIKU_STEP_FOCUS;
class Element{
 constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.handlers={};this.className="";this.textContent="";this.style={};this.dataset={};this.hidden=false;this.open=false;this.disabled=false;this.focused=false;this.scrolled=false;this.id="";this.classList={contains:c=>this.className.split(/\s+/).includes(c)}}
 append(...xs){this.children.push(...xs)} appendChild(e){this.append(e);return e} replaceChildren(...xs){this.children=xs}
 set innerHTML(v){this.children=[];this.html=v}
 get firstElementChild(){return this.children[0]||null}
 contains(e){return e===this||this.children.some(x=>x.contains(e))}
 setAttribute(k,v){this.attrs[k]=v} removeAttribute(k){delete this.attrs[k];if(k==="href")delete this.href}
 addEventListener(k,h){this.handlers[k]=h} click(){if(!this.disabled)this.handlers.click?.()}
 focus(){this.focused=true} scrollIntoView(){this.scrolled=true}
 querySelectorAll(s){return all(this).filter(e=>e.classList.contains(s.slice(1)))}
}
const all=e=>[e,...e.children.flatMap(all)],group=(r,l)=>all(r).find(e=>e.attrs["aria-label"]===l),read=p=>fs.readFileSync(p,"utf8");
const config=e=>({id:e.id,steps:e.steps.map(s=>({title:s.title})),advices:e.issues.map(i=>({problem:i.label}))});
function mountView(parent,skill,options={}){const scope={TAIKU_STEP_FOCUS:M};new Function("globalThis","document",read("step-focus-view.js"))(scope,{createElement:t=>new Element(t),getElementById:id=>all(parent).find(e=>e.id===id)});return scope.TAIKU_STEP_FOCUS_VIEW.mount(parent,skill,options)}
test("every skill has compact stages, bounded paging and exact direct links",()=>{for(const e of M.entries()){let selected=null,detail=-1;const root=mountView(new Element("main"),config(e),{onChange:s=>{selected=s},onStepDetail:i=>{detail=i;return true}});assert.equal(root.children[0].textContent,"いま見る動き");const page=group(root,"前後の段階"),phases=group(root,"観察する段階");assert(page.children[0].disabled);assert.equal(phases.children.length,e.steps.length);for(let i=0;i<e.steps.length;i++){phases.children[i].click();assert.equal(selected.index,i);assert.equal(phases.children[i].attrs["aria-pressed"],"true");assert.equal(all(root).find(x=>x.className==="sf-study-link").href,M.view(selected).study.href);all(root).find(x=>x.className==="sf-step-detail").click();assert.equal(detail,i)}assert(page.children[1].disabled);page.children[0].click();assert.equal(selected.index,e.steps.length-2)}});
test("every issue selects a valid stage, preserves selection on remount, and restores normal step choice",()=>{for(const e of M.entries())for(const i of e.issues){let selected=null;const r=mountView(new Element("main"),config(e),{onChange:s=>{selected=s}});group(r,"つまずき").children[i.id].click();assert.equal(selected.issue,i.id);assert.equal(selected.index,i.step);const restored=mountView(new Element("main"),config(e),{initialState:selected,onChange:s=>{selected=s}});assert.equal(group(restored,"観察する段階").children[i.step].attrs["aria-pressed"],"true");assert.equal(group(restored,"つまずき").children[i.id].attrs["aria-pressed"],"true");assert.equal(all(restored).find(x=>x.className==="sf-issue-status").hidden,false);group(restored,"観察する段階").children[i.step].click();assert.equal(selected.issue,null);assert(all(restored).find(x=>x.className==="sf-issue-status").hidden)}});
test("invalid and cross-skill initial selections fall back and stale configurations stay rejected",()=>{const e=M.entries()[0],p=new Element("main");for(const state of [null,{skillId:e.id,index:99,issue:null},M.initial(M.entries()[1].id)]){const r=mountView(p,config(e),{initialState:state});assert.equal(group(r,"観察する段階").children[0].attrs["aria-pressed"],"true")}assert.equal(mountView(p,{...config(e),steps:[]}),null)});
test("straddle comparison survives remounts and resets for a new stage",()=>{
 const e=M.entries().find(x=>x.id==="mat-kaikyaku");let selected=null;
 const make=initialState=>mountView(new Element("main"),config(e),{initialState,onChange:s=>{selected=s}});
 const root=make();group(root,"観察する段階").children[3].click();
 group(root,"開脚前転の位置関係").children[1].click();
 assert.equal(selected.comparison,"outside");
 const restored=make(selected);
 assert.equal(group(restored,"開脚前転の位置関係").children[1].attrs["aria-pressed"],"true");
 assert.match(all(restored).find(x=>x.className==="sf-position-text").textContent,/脚の外側/);
 group(restored,"観察する段階").children[2].click();
 group(restored,"観察する段階").children[3].click();
 assert.equal(group(restored,"開脚前転の位置関係").children[0].attrs["aria-pressed"],"true");
 assert.equal(selected.comparison,"inside");
 const invalid=make({...selected,comparison:"unknown"});
 assert.equal(group(invalid,"開脚前転の位置関係").children[0].attrs["aria-pressed"],"true");
});
test("point descriptions are visible text outside the decorative diagram",()=>{
 const e=M.entries().find(x=>x.id==="mat-toritsu"),root=mountView(new Element("main"),config(e));
 const words=[];
 for(const index of [1,3]){
  group(root,"観察する段階").children[index].click();
  const preview=all(root).find(x=>x.className==="sf-preview");
  const description=preview.children.find(x=>x.className==="sf-preview-description");
  assert(description&&!description.hidden);assert.notEqual(description.attrs["aria-hidden"],"true");
  assert.equal(description.textContent,M.view(M.transition(M.initial(e.id),{type:"step",index})).visual.description);
  assert.equal(preview.children.find(x=>x.className==="sf-preview-board").attrs["aria-hidden"],"true");
  words.push(description.textContent);
 }
 assert.notEqual(words[0],words[1]);
});
test("actual engine layout preserves opened folds and selection on rebuild, restores print state and supports incompatible fallback",()=>{
 const source=read("skill-engine.js"),a=source.indexOf("    let printStates=null;"),b=source.indexOf("    /* ---- ①完成",a);assert(a>=0&&b>a);
 const e=M.entries().find(x=>x.id==="mat-kaikyaku"),skill={...config(e),rubric:[],troubles:[1]};
 const setup=(enabled)=>{const root=new Element("main"),scope={TAIKU_STEP_FOCUS_VIEW:{mount(p,s,o){return enabled?mountView(p,s,o):null}}},document={createElement:t=>new Element(t),getElementById:id=>all(root).find(e=>e.id===id),activeElement:null},window={handlers:{},addEventListener(k,h){this.handlers[k]=h}},el=(t,c)=>{const x=new Element(t);x.className=c||"";return x},basic=()=>el("div","section"),steps=()=>{const p=basic();for(let i=0;i<e.steps.length;i++){const c=el("div","legacy-card");c.id="legacy-step-"+i;p.append(c)}return p};const make=new Function("root","SKILL","document","window","globalThis","el","buildGoal","buildSteps","buildCheck","buildRubric","buildAIAdvisor","buildVideoRecord","buildTroubles","buildRecord","let observationState=null,folds=new Map();\n"+source.slice(a,b)+"\nreturn {render,reveal};");return {root,document,window,engine:make(root,skill,document,window,scope,el,basic,steps,basic,basic,basic,basic,basic,basic)}};
 const {root,document,window,engine}=setup(true);engine.render({focusObservation:true});const fold=id=>all(root).find(x=>x.className==="skill-fold"&&x.dataset.section===id);
 const heading=all(root).find(x=>x.classList.contains("sf-panel")).firstElementChild;assert(heading.focused&&heading.scrolled);assert.equal(heading.tabIndex,-1);
 assert(all(root).some(x=>x.classList.contains("sf-panel")),"navigator mounted");assert(!fold("steps").open,"steps closed");assert(!fold("record").open,"record closed");
 group(root,"観察する段階").children[3].click();all(root).find(x=>x.className==="sf-step-detail").click();assert(fold("steps").open,"selected step expands");assert(document.getElementById("legacy-step-3").focused);assert(document.getElementById("legacy-step-3").scrolled);
 group(root,"詳しい教材と記録").children[3].click();assert(fold("record").open);
 group(root,"開脚前転の位置関係").children[1].click();
 engine.render();assert(fold("steps").open&&fold("record").open);assert.equal(group(root,"観察する段階").children[3].attrs["aria-pressed"],"true");
 assert.equal(group(root,"開脚前転の位置関係").children[1].attrs["aria-pressed"],"true");assert(!all(root).find(x=>x.classList.contains("sf-panel")).firstElementChild.focused);
 fold("steps").open=false;engine.render();assert(!fold("steps").open);
 window.handlers.beforeprint();assert(all(root).filter(x=>x.className==="skill-fold").every(x=>x.open));window.handlers.afterprint();assert(!fold("steps").open&&fold("record").open);
 const fallback=setup(false);fallback.engine.render({focusObservation:true});assert(all(fallback.root).filter(x=>x.className==="skill-fold").every(x=>x.open));assert(!group(fallback.root,"詳しい教材と記録"));assert(all(fallback.root).find(x=>x.className==="skill-fold").firstElementChild.focused);assert.notEqual(all(fallback.root).find(x=>x.className==="skill-fold").firstElementChild.tabIndex,-1)
});
test("safety gate, record keys, old links and unreleased art protections remain",()=>{const engine=read("skill-engine.js"),view=read("step-focus-view.js"),css=read("common.css");assert(engine.includes("先生と確認して教材・記録を開く"));assert(engine.includes("root.replaceChildren(notice)"));assert(engine.includes("TaiikuNavi.save(skillId, state)"));assert(engine.includes("TaiikuNavi.clear(skillId)"));assert(engine.includes("observationState = null;"));assert(engine.includes("aria-pressed="));assert(engine.includes('window.addEventListener("beforeprint"'));assert(view.includes("initialState"));assert(view.includes("options.onChange"));assert(view.includes("options.onStepDetail"));assert(view.includes("supplement.hidden=!r.movie"));assert(!view.includes("localStorage"));assert(!view.includes("assets/step-art/"));assert(css.includes(".skill-fold-title:focus-visible"));assert(css.includes(".sf-phase-grid"));assert(read("sw.js").includes(read("index.html").match(/name="taiiku-build" content="([^"]+)"/)[1]));new vm.Script(engine);new vm.Script(view)});
