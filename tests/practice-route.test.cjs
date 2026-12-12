"use strict";
const {assertScriptBefore}=require("./helpers/html-assets.cjs");
const {test}=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm");
for(const name of ["portal-data","apparatus-data","movement-data","practice-data","learning-route-model","practice-model","practice-records-model"])require("../"+name+".js");
const D=globalThis.TAIKU_PRACTICE,M=globalThis.TAIKU_PRACTICE_MODEL,L=globalThis.TAIKU_LEARNING_ROUTE,R=globalThis.TAIKU_PRACTICE_RECORDS;
const read=name=>fs.readFileSync(name,"utf8"),url=href=>new URL(href,"https://example.test/taiiku-navi/"),grade=href=>url(href).searchParams.get("grade");

test("all practice routes retain a matching grade and exact activity context",()=>{
  for(const p of D.profiles)for(let g=1;g<=9;g++){
    const card=M.getCard(p.type,p.cardId),valid=L.match(g,card),expected=valid?String(valid):null;
    assert.equal(M.gradeFor(p,g),valid);
    assert.equal(grade(M.href(p.type,p.cardId,g)),expected);
    const compare=url(M.compareHref(p,g));
    assert.equal(compare.searchParams.get("grade"),expected);
    assert.equal(compare.searchParams.get(p.type==="apparatus"?"skill":"movement"),p.cardId);
    const measure=M.measureHref(p,g);
    if(measure){assert.equal(grade(measure),expected);assert.equal(url(measure).searchParams.get("activity"),p.cardId);assert.equal(url(measure).searchParams.get("mode"),card.tool)}
    const reflection=url(M.reflectionHref(p,g));
    assert.equal(reflection.searchParams.get("card"),p.type+":"+p.cardId);
    assert.equal(reflection.searchParams.get("grade"),expected);
    assert.equal(reflection.hash,"#sheet");
    const catalog=url(M.catalogHref(p,g));
    assert.equal(catalog.searchParams.get("grade"),expected);
    assert.equal(catalog.searchParams.get("domain"),p.type==="apparatus"?"apparatus":["rope","body"].includes(card.group)?"body":"track");
    assert.equal(catalog.hash,"#learn");
    for(const choice of p.choices){
      const related=M.getCard(p.type,choice.targetId),relatedGrade=L.match(valid,related);
      assert.equal(grade(M.href(p.type,choice.targetId,valid)),relatedGrade?String(relatedGrade):null);
    }
  }
});

test("invalid grades and lower-grade related tasks do not acquire the current grade",()=>{
  const p=M.get("front-roll");
  assert.equal(M.href("apparatus","m-forward",4),"apparatus.html?skill=m-forward&grade=4");
  assert.equal(M.href("apparatus","m-yuri",4),"apparatus.html?skill=m-yuri");
  assert.equal(M.href("apparatus","not-a-card",4),null);
  for(const value of [null,undefined,0,10,-1,3.5,"bad","<script>",Infinity]){
    assert.equal(M.gradeFor(p,value),0);
    assert.equal(grade(M.compareHref(p,value)),null);
    assert.equal(grade(M.reflectionHref(p,value)),null);
    assert.equal(grade(M.catalogHref(p,value)),null);
  }
});

test("older consumers without the route helper keep their existing URLs",()=>{
  const scope={TAIKU_PRACTICE:D,TAIKU_APPARATUS:globalThis.TAIKU_APPARATUS,TAIKU_MOVEMENT:globalThis.TAIKU_MOVEMENT,TAIKU_DATA:globalThis.TAIKU_DATA};
  vm.runInNewContext(read("practice-model.js"),scope);
  const old=scope.TAIKU_PRACTICE_MODEL;
  for(const p of D.profiles){
    assert.equal(old.href(p.type,p.cardId),M.href(p.type,p.cardId));
    assert.equal(old.compareHref(p),M.compareHref(p));
    assert.equal(old.measureHref(p),M.measureHref(p));
  }
  const html=read("practice.html");
  assertScriptBefore(html,"learning-route-model.js","practice-model.js");
  assert(html.includes('id="catalogBack"'));
});

class Element{
  constructor(tag){this.tag=tag;this.children=[];this.attrs={};this.handlers={};this.dataset={};this.className="";this.id="";this.value="";this.checked=false;this.disabled=false;this.hidden=false;this._text="";this.classList={toggle(){}}}
  set textContent(text){this._text=String(text);this.children=[]}
  get textContent(){return this._text+this.children.map(e=>e.textContent).join("")}
  append(...children){for(const e of children){e.parentElement=this;this.children.push(e)}}
  replaceChildren(...children){this.children=[];this._text="";this.append(...children)}
  setAttribute(key,value){this.attrs[key]=String(value)}
  addEventListener(type,fn){(this.handlers[type]??=[]).push(fn)}
  emit(type){for(const fn of this.handlers[type]||[])fn({target:this})}
  click(){if(!this.disabled)this.emit("click")}
  focus(){} scrollIntoView(){}
  querySelector(selector){return all(this).slice(1).find(e=>e.tag===selector)||null}
}
const all=e=>[e,...e.children.flatMap(all)];
function mount(search,saved){
  const elements=Object.fromEntries([...read("practice.html").matchAll(/\bid="([^"]+)"/g)].map(m=>[m[1],new Element("div")]));
  for(const [id,e] of Object.entries(elements))e.id=id;
  const stored=saved?{[R.key]:JSON.stringify(saved)}:{},before=JSON.stringify(stored),writes=[];
  const document={body:new Element("body"),createElement:tag=>new Element(tag),getElementById:id=>elements[id]||Object.values(elements).flatMap(all).find(e=>e.id===id)||null};
  const localStorage={getItem:key=>stored[key]??null,setItem(key,value){writes.push(key);stored[key]=value},removeItem(key){writes.push(key);delete stored[key]}};
  const scope={TAIKU_PRACTICE:D,TAIKU_PRACTICE_MODEL:M,TAIKU_PRACTICE_RECORDS:R,TAIKU_LEARNING_ROUTE:L};
  new Function("globalThis","document","location","localStorage","window",read("practice.js"))(scope,document,{search},localStorage,{addEventListener(){},print(){}});
  return {elements,document,stored,before,writes};
}

test("detail and resume route through the active card without changing saved practice records",()=>{
  const saved=R.put(R.empty(),"front-roll","c2",["observed"],"watch","2026-12-12T00:00:00Z");
  for(const [search,expectedGrade] of [["?id=front-roll&grade=4","4"],["?resume=1&grade=4","4"],["?id=front-roll&grade=2",null],["?id=front-roll&grade=bad",null]]){
    const ui=mount(search,saved),content=ui.elements.content;
    assert.equal(grade(ui.document.getElementById("practiceReflection").href),expectedGrade);
    assert.equal(url(ui.document.getElementById("practiceReflection").href).searchParams.get("card"),"apparatus:m-forward");
    assert.equal(url(ui.document.getElementById("practiceReflection").href).hash,"#sheet");
    assert.equal(grade(ui.elements.catalogBack.href),expectedGrade);
    assert.equal(url(ui.elements.catalogBack.href).searchParams.get("domain"),"apparatus");
    assert.equal(grade(all(content).find(e=>e.tag==="a"&&e.textContent==="手元の動画2本で観察する").href),expectedGrade);
    assert.equal(grade(all(content).find(e=>e.tag==="a"&&e.textContent==="元の学習教材へ").href),expectedGrade);
    const choice=all(content).find(e=>e.className==="choice-grid no-print");
    choice.children[0].click();
    const related=all(content).find(e=>e.attrs["aria-label"]==="先生と確認する関連課題を開く");
    assert.equal(related.href,"apparatus.html?skill=m-yuri","related task must not inherit a grade outside the active profile");
    assert.deepEqual(ui.writes,[]);
    assert.equal(JSON.stringify(ui.stored),ui.before);
  }
});
