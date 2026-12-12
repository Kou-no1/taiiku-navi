"use strict";
const {test}=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs");
for(const name of ["portal-data","apparatus-data","movement-data","practice-data","learning-route-model","practice-model","practice-records-model"])require("../"+name+".js");
const D=globalThis.TAIKU_PRACTICE,M=globalThis.TAIKU_PRACTICE_MODEL,R=globalThis.TAIKU_PRACTICE_RECORDS,L=globalThis.TAIKU_LEARNING_ROUTE;
const read=name=>fs.readFileSync(name,"utf8"),walk=e=>[e,...e.children.flatMap(walk)];

class Element{
  constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.handlers={};this.dataset={};this.className="";this.id="";this.value="";this.files=[];this.checked=false;this.disabled=false;this.hidden=false;this._text="";this.classList={toggle(){},add(){},remove(){}}}
  set textContent(value){this._text=String(value);this.children=[]}
  get textContent(){return this._text+this.children.map(e=>e.textContent).join("")}
  append(...children){for(const e of children){e.parentElement=this;this.children.push(e)}}
  replaceChildren(...children){this.children=[];this._text="";this.append(...children)}
  setAttribute(key,value){this.attrs[key]=String(value)}
  addEventListener(type,fn){(this.handlers[type]??=[]).push(fn)}
  emit(type){return Promise.all((this.handlers[type]||[]).map(fn=>fn({target:this})))}
  click(){return this.disabled?Promise.resolve():this.emit("click")}
  focus(){} scrollIntoView(){}
  querySelector(selector){return walk(this).slice(1).find(e=>e.tag===selector)||null}
}

function mount(raw){
  const e=Object.fromEntries([...read("practice.html").matchAll(/\bid="([^"]+)"/g)].map(m=>[m[1],new Element("div")]));
  for(const [id,node] of Object.entries(e))node.id=id;
  const stored={"unrelated-record":"keep-this"};
  if(raw!==undefined)stored[R.key]=typeof raw==="string"?raw:JSON.stringify(raw);
  const before=JSON.stringify(stored),control={accept:true,writeFails:false,confirmations:[],attempts:[],writes:[]};
  const document={body:new Element("body"),createElement:tag=>new Element(tag),getElementById:id=>e[id]||Object.values(e).flatMap(walk).find(node=>node.id===id)||null};
  const location={search:"?id=front-roll&grade=4"},initialLocation=JSON.stringify(location);
  const storage={getItem:key=>stored[key]??null,setItem(key,value){control.attempts.push(key);if(control.writeFails)throw Error("storage unavailable");control.writes.push(key);stored[key]=value},removeItem(){throw Error("unexpected remove")}};
  const scope={TAIKU_PRACTICE:D,TAIKU_PRACTICE_MODEL:M,TAIKU_PRACTICE_RECORDS:R,TAIKU_LEARNING_ROUTE:L};
  new Function("globalThis","document","location","localStorage","window","confirm",read("practice.js"))(scope,document,location,storage,{addEventListener(){},print(){}},message=>{control.confirmations.push(message);return control.accept});
  const nodes=()=>walk(e.content),button=label=>nodes().find(n=>n.tag==="button"&&n.textContent===label),groups=()=>nodes().filter(n=>n.className==="choice-grid no-print"),checks=()=>nodes().filter(n=>n.tag==="input"&&n.type==="checkbox");
  const state=()=>{
    const [issues,nexts]=groups(),outcome=nodes().find(n=>n.className==="next-step outcome");
    return {choice:issues.children.find(n=>n.attrs["aria-pressed"]==="true")?.dataset.id||null,checks:checks().filter(n=>n.checked).map(n=>n.value),next:nexts.children.find(n=>n.attrs["aria-pressed"]==="true")?.dataset.id||null,status:walk(outcome).find(n=>n.attrs.role==="status").textContent,saveDisabled:button("この課題を端末に保存").disabled};
  };
  return {e,stored,before,control,state,location,initialLocation,
    choice:id=>groups()[0].children.find(n=>n.dataset.id===id).click(),
    next:id=>groups()[1].children.find(n=>n.dataset.id===id).click(),
    async check(id,on=true){const n=checks().find(n=>n.value===id);n.checked=on;await n.emit("change")},
    close:()=>button("一覧へ").click(),
    async open(id){const p=M.get(id);await e.groupBtns.children.find(n=>n.dataset.id===p.group).click();const card=e.cards.children.find(n=>n.children.some(c=>c.tag==="h3"&&c.textContent===p.title));await walk(card).find(n=>n.tag==="button").click()},
    save:()=>button("この課題を端末に保存").click(),
    async import(value){const text=typeof value==="string"?value:JSON.stringify(value);e.importPractice.files=[{size:text.length,text:async()=>text}];await e.importPractice.emit("change")},
    clear:()=>e.clearPractice.click()
  };
}

const selection=ui=>{const {choice,checks,next}=ui.state();return {choice,checks,next}},empty={choice:null,checks:[],next:null};
function saved(choice="c1",checks=["observed"],next="teacher"){
  return R.put(R.empty(),"front-roll",choice,checks,next,"2026-12-12T00:00:00Z");
}

test("unsaved choices survive the list and other guides without crossing profile boundaries or persisting",async()=>{
  const ui=mount();
  await ui.choice("c2");await ui.check("observed");await ui.next("watch");
  const front=selection(ui);await ui.close();await ui.open("back-roll");
  assert.deepEqual(selection(ui),empty);
  await ui.choice("c3");await ui.check("reflected");await ui.next("rest");
  const back=selection(ui);await ui.close();await ui.open("front-roll");
  assert.deepEqual(selection(ui),front);assert.match(ui.state().status,/画面内の選択を戻しました/);
  await ui.open("back-roll");assert.deepEqual(selection(ui),back);
  assert.deepEqual(ui.control.attempts,[]);assert.equal(JSON.stringify(ui.stored),ui.before);assert.equal(JSON.stringify(ui.location),ui.initialLocation);
});

test("partial choices and check-only edits restore while untouched saved records keep their original status",async()=>{
  const partial=mount();await partial.check("observed");await partial.next("rest");await partial.close();await partial.open("front-roll");
  assert.deepEqual(selection(partial),{choice:null,checks:["observed"],next:"rest"});assert(partial.state().saveDisabled);assert.match(partial.state().status,/画面内/);
  const ui=mount(saved("c2",["observed"],"watch"));
  await ui.close();await ui.open("front-roll");assert.match(ui.state().status,/前回保存した課題/);
  await ui.check("reflected");await ui.close();await ui.open("front-roll");
  assert.deepEqual(selection(ui),{choice:"c2",checks:["observed","reflected"],next:"watch"});assert.match(ui.state().status,/画面内/);
  assert.equal(JSON.stringify(ui.stored),ui.before);assert.deepEqual(ui.control.attempts,[]);
});

test("successful explicit save clears only that guide's draft and later changes remain separate from its saved record",async()=>{
  const ui=mount();await ui.choice("c2");await ui.check("observed");await ui.next("watch");
  await ui.open("back-roll");await ui.choice("c3");await ui.next("rest");
  const back=selection(ui);await ui.open("front-roll");await ui.save();
  assert.deepEqual(ui.control.writes,[R.key]);assert.equal(ui.stored["unrelated-record"],"keep-this");
  const value=JSON.parse(ui.stored[R.key]);assert.deepEqual(Object.keys(value).sort(),["lastId","records","schemaVersion"]);assert.equal(R.latest(value).record.choiceId,"c2");
  await ui.close();await ui.open("front-roll");assert.match(ui.state().status,/前回保存した課題/);
  await ui.check("reflected");await ui.close();await ui.open("front-roll");assert.match(ui.state().status,/画面内/);
  assert.deepEqual(JSON.parse(ui.stored[R.key]).records["front-roll"].checks,["observed"]);
  await ui.open("back-roll");assert.deepEqual(selection(ui),back);assert.match(ui.state().status,/画面内/);
});

test("a failed save keeps the screen state and never describes it as a saved draft on reopening",async()=>{
  const ui=mount(saved("c2",["observed"],"watch"));ui.control.writeFails=true;
  await ui.save();assert.match(ui.state().status,/保存できません/);
  await ui.close();await ui.open("front-roll");
  assert.deepEqual(selection(ui),{choice:"c2",checks:["observed"],next:"watch"});assert.match(ui.state().status,/画面内/);
  assert.deepEqual(ui.control.attempts,[R.key]);assert.deepEqual(ui.control.writes,[]);assert.equal(JSON.stringify(ui.stored),ui.before);
});

test("unreadable original records stay protected and cannot discard a screen draft through clear",async()=>{
  const ui=mount("{broken-record");await ui.choice("c2");await ui.check("observed");await ui.next("watch");await ui.save();
  await ui.clear();assert.match(ui.e.recordStatus.textContent,/元データは削除しません/);
  await ui.close();await ui.open("front-roll");
  assert.deepEqual(selection(ui),{choice:"c2",checks:["observed"],next:"watch"});assert.match(ui.state().status,/画面内/);
  assert.deepEqual(ui.control.confirmations,[]);assert.deepEqual(ui.control.attempts,[]);assert.equal(JSON.stringify(ui.stored),ui.before);
});

test("cancelled or invalid import preserves drafts, but confirmed replacement cannot restore older selections",async()=>{
  const ui=mount(saved());await ui.choice("c3");await ui.check("reflected");await ui.next("compare");
  const front=selection(ui);await ui.open("back-roll");await ui.choice("c2");await ui.next("rest");const back=selection(ui);
  ui.control.accept=false;await ui.import(saved("c2",[],"watch"));await ui.import("{not-json");
  await ui.open("front-roll");assert.deepEqual(selection(ui),front);await ui.open("back-roll");assert.deepEqual(selection(ui),back);assert.equal(JSON.stringify(ui.stored),ui.before);
  ui.control.accept=true;await ui.import(saved("c2",[],"watch"));
  assert.deepEqual(selection(ui),empty);await ui.open("front-roll");assert.deepEqual(selection(ui),{choice:"c2",checks:[],next:"watch"});assert.match(ui.state().status,/前回保存した課題/);
  await ui.open("back-roll");assert.deepEqual(selection(ui),empty);assert.deepEqual(ui.control.writes,[R.key]);
});

test("cancelled clear keeps drafts while confirmed clear discards every profile's former screen state",async()=>{
  const ui=mount(saved());await ui.choice("c3");await ui.next("compare");const front=selection(ui);
  await ui.open("back-roll");await ui.choice("c2");await ui.next("rest");const back=selection(ui);
  ui.control.accept=false;await ui.clear();await ui.open("front-roll");assert.deepEqual(selection(ui),front);await ui.open("back-roll");assert.deepEqual(selection(ui),back);assert.equal(JSON.stringify(ui.stored),ui.before);
  ui.control.accept=true;await ui.clear();assert.deepEqual(selection(ui),empty);await ui.open("front-roll");assert.deepEqual(selection(ui),empty);assert.deepEqual(JSON.parse(ui.stored[R.key]),R.empty());assert.deepEqual(ui.control.writes,[R.key]);
});

test("failed clear retains the saved record snapshot and unsaved choices across reopening",async()=>{
  const original=saved(),ui=mount(original);
  await ui.choice("c3");await ui.check("observed",false);await ui.check("reflected");await ui.next("compare");
  const draft=selection(ui);ui.control.writeFails=true;await ui.clear();
  assert.match(ui.e.recordStatus.textContent,/端末の記録を消去できませんでした/);
  assert.deepEqual(selection(ui),draft);assert.match(ui.e.savedCount.textContent,/^1 件/);
  assert.equal(JSON.stringify(ui.stored),ui.before);assert.deepEqual(ui.control.writes,[]);
  await ui.close();await ui.open("front-roll");assert.deepEqual(selection(ui),draft);assert.match(ui.state().status,/画面内/);
  // Saving another guide must still merge with the original in-memory record.
  ui.control.writeFails=false;await ui.open("back-roll");await ui.choice("c2");await ui.next("rest");await ui.save();
  const value=JSON.parse(ui.stored[R.key]);assert.deepEqual(value.records["front-roll"],original.records["front-roll"]);assert(value.records["back-roll"]);
  await ui.open("front-roll");assert.deepEqual(selection(ui),draft);assert.match(ui.state().status,/画面内/);
});

test("import into protected storage replaces only screen choices and marks the new values as unsaved",async()=>{
  const ui=mount("{broken-record");await ui.choice("c3");await ui.next("compare");
  await ui.open("back-roll");await ui.choice("c2");await ui.next("rest");
  await ui.import(saved("c1",["chosen"],"teacher"));assert.deepEqual(selection(ui),empty);
  await ui.open("front-roll");assert.deepEqual(selection(ui),{choice:"c1",checks:["chosen"],next:"teacher"});assert.match(ui.state().status,/画面内/);
  await ui.open("back-roll");assert.deepEqual(selection(ui),empty);assert.deepEqual(ui.control.attempts,[]);assert.equal(JSON.stringify(ui.stored),ui.before);
});
