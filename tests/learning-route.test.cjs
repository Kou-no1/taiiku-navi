"use strict";
const {test}=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs");
for(const name of ["portal-data","apparatus-data","movement-data","ball-data","more-data","catalog-model","practice-data","practice-records-model","measure-model","learning-route-model","reflection-model"])require("../"+name+".js");
const L=globalThis.TAIKU_LEARNING_ROUTE,C=globalThis.TAIKU_CATALOG,R=globalThis.TAIKU_REFLECTION;
const parse=href=>new URL(href,"https://example.test/taiiku-navi/");

test("grade context agrees with the existing curriculum stages and exact per-card grades",()=>{
  for(const stage of C.stages){
    assert.deepEqual(L.grades({stage:stage.id}),stage.grades);
    for(const grade of stage.grades){assert.equal(L.stage(grade),stage.id);assert.equal(L.label(grade),C.label(grade))}
  }
  for(const card of C.cards)for(let grade=1;grade<=9;grade++){
    assert.equal(L.match(grade,card),card.grades.includes(grade)?grade:0,card.id);
  }
  for(const value of [undefined,null,{},[],true,false,"",0,10,-1,1.5,"invalid",Infinity,NaN]){
    assert.equal(L.grade(value),0);assert.equal(L.stage(value),null);assert.equal(L.label(value),"");
  }
  const card={grades:[0,4,4,10,"4",null]};assert.deepEqual(L.grades(card),[4]);assert.deepEqual(card.grades,[0,4,4,10,"4",null]);
  assert.deepEqual(L.grades({stage:"unknown"}),[]);
});

test("all 195 detailed cards keep their identity and receive only a supported selected grade",()=>{
  const cards=C.cards.filter(card=>card.kind==="card");assert.equal(cards.length,195);
  for(const card of cards)for(let grade=1;grade<=9;grade++){
    const href=L.material(card,grade),actual=parse(href),original=parse(card.href);
    assert.equal(actual.pathname,original.pathname,card.id);
    for(const [key,value] of original.searchParams)assert.equal(actual.searchParams.get(key),value,card.id+" "+key);
    assert.equal(actual.searchParams.get("grade"),card.grades.includes(grade)?String(grade):null,card.id+" grade "+grade);
    assert.equal(actual.hash,original.hash);
  }
});

test("links preserve exact observation parameters and anchors without duplicating grade",()=>{
  const card={stage:"e34"},href="apparatus.html?skill=m-forward&focus=hands&example=shoulder#detail";
  const first=L.withGrade(href,4,card),second=L.withGrade(first,"4",card),url=parse(first);
  assert.equal(first,second);assert.equal(url.hash,"#detail");assert.equal(url.searchParams.getAll("grade").length,1);
  assert.equal(url.searchParams.get("skill"),"m-forward");assert.equal(url.searchParams.get("focus"),"hands");assert.equal(url.searchParams.get("example"),"shoulder");
  assert.equal(L.withGrade(href,6,card),href);
  for(const external of ["https://example.test/track", "//example.test/track", "javascript:alert(1)", "../outside.html", "#detail"]){
    assert.equal(L.withGrade(external,4,card),external);
  }
  assert.equal(parse(L.withGrade("movement.html?activity=move-h-longrope&tech=long-rope",6,{stage:"e56"})).searchParams.get("tech"),"long-rope");
});

test("worksheet and material round trips preserve supported grades across all detailed cards",()=>{
  for(const card of C.cards.filter(card=>card.kind==="card"))for(const grade of card.grades){
    const sheet=R.sheet(card.id,grade),worksheet=parse(R.worksheetHref(card.id,grade)),material=parse(sheet.href);
    assert.equal(sheet.grade,grade);assert.equal(material.searchParams.get("grade"),String(grade));
    assert.equal(worksheet.searchParams.get("card"),card.id);assert.equal(worksheet.searchParams.get("grade"),String(grade));assert.equal(worksheet.hash,"#sheet");
    assert.equal(material.pathname,parse(card.href).pathname);
  }
  const profile=globalThis.TAIKU_PRACTICE.profiles.find(p=>p.id==="front-roll"),target="apparatus:"+profile.choices[0].targetId;
  assert(C.cards.some(c=>c.id===target));
  assert.equal(parse(R.worksheetHref(target,4)).searchParams.get("grade"),null);
  const front=C.cards.find(c=>c.id==="apparatus:m-forward");
  assert.equal(R.sheet(front.id,9).grade,0);assert.equal(parse(R.sheet(front.id,9).href).searchParams.get("grade"),null);
});

test("catalog return context keeps valid grade and domain and ignores unsupported inputs",()=>{
  for(let grade=1;grade<=9;grade++)for(const domain of C.domains){
    const url=parse(L.catalogHref(grade,domain.id));
    assert.equal(url.searchParams.get("grade"),String(grade));assert.equal(url.searchParams.get("domain"),domain.id);assert.equal(url.hash,"#learn");
  }
  assert.equal(L.catalogHref(0,"all"),"index.html#learn");
  assert.equal(L.catalogHref("invalid","<script>"),"index.html#learn");
  const source=fs.readFileSync("learning-route-model.js","utf8");
  assert(!/localStorage|sessionStorage|fetch\s*\(|XMLHttpRequest/.test(source));
});
