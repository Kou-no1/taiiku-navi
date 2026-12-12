"use strict";
const {test}=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs");
for(const name of ["portal-data","apparatus-data","movement-data","ball-data","more-data","catalog-model","practice-data","practice-records-model","learning-route-model","grade-guide-model"])require("../"+name+".js");
const C=globalThis.TAIKU_CATALOG,R=globalThis.TAIKU_PRACTICE_RECORDS,M=globalThis.TAIKU_GRADE_GUIDE;

class Element{
  constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.attrs={};this.events={};this.value="";this._text="";this.style={setProperty(){}};const classes=new Set();this.classList={add:c=>classes.add(c),contains:c=>classes.has(c),toggle(c,on){if(on===undefined)on=!classes.has(c);if(on)classes.add(c);else classes.delete(c);return on}}}
  set textContent(value){this._text=String(value);this.children=[]}
  get textContent(){return this._text+this.children.map(c=>c.textContent).join("")}
  append(e){this.children.push(e)}
  replaceChildren(){this.children=[];this._text=""}
  setAttribute(key,value){this.attrs[key]=String(value)}
  addEventListener(type,fn){(this.events[type]??=[]).push(fn)}
  click(){for(const fn of this.events.click||[])fn({target:this})}
  focus(){} scrollIntoView(){}
}

function mount(search,raw){
  const e=Object.fromEntries([...fs.readFileSync("index.html","utf8").matchAll(/\bid="([^"]+)"/g)].map(m=>[m[1],new Element("div")]));
  e.reflectionEntry.href="reflection.html";
  const stored={
    [C.favoriteKey]:JSON.stringify({schemaVersion:1,ids:[C.cards[0].id]}),
    [R.key]:JSON.stringify(R.empty()),
    "unrelated-record":"keep-this"
  };
  if(raw!==undefined)stored[M.key]=typeof raw==="string"?raw:JSON.stringify(raw);
  const before=JSON.stringify(stored),calls={reads:[],writes:[],removals:[]};
  const storage={getItem(key){calls.reads.push(key);return stored[key]??null},setItem(key,value){calls.writes.push(key);stored[key]=value},removeItem(key){calls.removals.push(key);delete stored[key]}};
  const doc={getElementById:id=>e[id],createElement:tag=>new Element(tag),body:new Element("body")};
  const run=name=>new Function("document","location","localStorage","confirm",fs.readFileSync(name,"utf8"))(doc,{search},storage,()=>true);
  run("hub.js");const hubHref=e.reflectionEntry.href;run("grade-guide.js");
  return {e,hubHref,calls,selected:()=>e.guideGrades.children.find(b=>b.attrs["aria-pressed"]==="true")?.dataset.grade||null,
    unchanged(){assert.equal(JSON.stringify(stored),before);assert.deepEqual(calls.writes,[]);assert.deepEqual(calls.removals,[]);assert.deepEqual(calls.reads,[C.favoriteKey,R.key,M.key])}};
}

test("restored grades fill the header route and preserve a valid URL domain without changing records",()=>{
  for(let grade=1;grade<=9;grade++){
    const ui=mount("",M.selectGrade(grade));assert.equal(ui.hubHref,"reflection.html");
    assert.equal(ui.selected(),String(grade));assert.equal(ui.e.reflectionEntry.href,"reflection.html?grade="+grade);ui.unchanged();
  }
  for(const search of ["?domain=track","?grade=invalid&domain=track","?grade=10&domain=track"]){
    const ui=mount(search,M.selectTopic(4,"e34-apparatus"));
    assert.equal(ui.selected(),"4");assert.equal(ui.e.reflectionEntry.href,"reflection.html?grade=4&domain=track");ui.unchanged();
  }
  const unknown=mount("?domain=outside",M.selectGrade(4));assert.equal(unknown.e.reflectionEntry.href,"reflection.html?grade=4");unknown.unchanged();
});

test("an explicit valid URL grade keeps the portal's exact grade and domain route",()=>{
  for(const search of ["?grade=6&domain=track","?grade=6","?grade=6&domain=outside"]){
    const ui=mount(search,M.selectTopic(4,"e34-apparatus"));
    assert.equal(ui.selected(),"6");assert.equal(ui.e.reflectionEntry.href,ui.hubHref);ui.unchanged();
  }
});

test("absent, empty or unreadable saved grades leave the existing header route and original data intact",()=>{
  for(const raw of [undefined,M.empty(),"{broken",{schemaVersion:1,grade:10,unitId:null},{schemaVersion:2,grade:4,unitId:null}]){
    const ui=mount("?domain=track",raw);assert.equal(ui.selected(),null);
    assert.equal(ui.e.reflectionEntry.href,"reflection.html?domain=track");assert.equal(ui.e.reflectionEntry.href,ui.hubHref);ui.unchanged();
  }
  const ui=mount("?grade=6&domain=track","{broken");assert.equal(ui.selected(),"6");assert.equal(ui.e.reflectionEntry.href,ui.hubHref);ui.unchanged();
});

test("choosing a grade still updates the header link without saving unless memory is enabled",()=>{
  const ui=mount("?domain=track",M.empty());ui.e.guideGrades.children.find(b=>b.dataset.grade==="4").click();
  assert.equal(ui.selected(),"4");assert.equal(ui.e.reflectionEntry.href,"reflection.html?grade=4");ui.unchanged();
});
