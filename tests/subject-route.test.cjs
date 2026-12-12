"use strict";
const {test}=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs");
for(const file of ["apparatus-data","movement-data","ball-data","practice-data","learning-route-model","apparatus-focus-model","vault-contact-model"])require("../"+file+".js");
const R=globalThis.TAIKU_LEARNING_ROUTE;
const subjects=[
  {name:"apparatus",data:globalThis.TAIKU_APPARATUS,param:"skill",domain:()=>"apparatus"},
  {name:"movement",data:globalThis.TAIKU_MOVEMENT,param:"activity",domain:c=>["rope","body"].includes(c.group)?"body":"track"},
  {name:"ball",data:globalThis.TAIKU_BALL,param:"activity",domain:()=>"ball"}
];
const all=e=>[e,...e.children.flatMap(all)];
class Element{
  constructor(tag,document){
    this.tag=tag;this.document=document;this.children=[];this.dataset={};this.attrs={};this.events={};this._text="";this.id="";this.className="";this.value="";this.hidden=false;this.disabled=false;this.scrolled=0;
    this.style={setProperty(k,v){this[k]=v}};
    this.classList={add:c=>{if(!this.className.split(/\s+/).includes(c))this.className+=" "+c},remove:c=>{this.className=this.className.split(/\s+/).filter(x=>x!==c).join(" ")},toggle:c=>{const on=!this.className.split(/\s+/).includes(c);on?this.classList.add(c):this.classList.remove(c);return on}};
  }
  get textContent(){return this._text+this.children.map(e=>e.textContent).join("")}
  set textContent(value){this._text=String(value);this.children=[]}
  append(...elements){for(const e of elements){e.parentElement=this;this.children.push(e)}}
  appendChild(e){this.append(e);return e}
  replaceChildren(...elements){this.children=[];this._text="";this.append(...elements)}
  setAttribute(k,v){this.attrs[k]=String(v)}
  addEventListener(k,fn){(this.events[k]??=[]).push(fn)}
  click(){if(!this.disabled)for(const fn of this.events.click||[])fn({target:this})}
  focus(){this.document.activeElement=this}
  scrollIntoView(){this.scrolled++}
  querySelector(selector){return all(this).slice(1).find(e=>e.tag===selector)||null}
}
function launch(subject,search){
  const html=fs.readFileSync(subject.name+".html","utf8"),document={activeElement:null},nodes={};
  const root=new Element("body",document);document.body=root;
  document.createElement=tag=>new Element(tag,document);
  for(const match of html.matchAll(/<([a-z][a-z0-9-]*)\b([^>]*?)\bid="([^"]+)"([^>]*)>/g)){
    const e=document.createElement(match[1]);e.id=match[3];e.hidden=/\bhidden\b/.test(match[2]+match[4]);nodes[e.id]=e;root.append(e);
  }
  document.getElementById=id=>all(root).find(e=>e.id===id)||null;
  const stored={"manabitane:taiiku-navi:apparatus-observations:v1":JSON.stringify({schemaVersion:1,records:{"m-forward":{checks:["見た"],updatedAt:"2026-12-12T00:00:00Z"}}})};
  const before=JSON.stringify(stored);let writes=0;
  const storage={getItem:k=>stored[k]??null,setItem(k,v){writes++;stored[k]=v},removeItem(k){writes++;delete stored[k]}};
  const panels=[];
  const mount=(name)=>(parent,card,request)=>{const e=document.createElement("section");e.dataset.view=name;e.request=request;parent.append(e);panels.push(e);return e};
  const scope={TAIKU_APPARATUS:globalThis.TAIKU_APPARATUS,TAIKU_MOVEMENT:globalThis.TAIKU_MOVEMENT,TAIKU_BALL:globalThis.TAIKU_BALL,TAIKU_PRACTICE:globalThis.TAIKU_PRACTICE,TAIKU_LEARNING_ROUTE:R,
    TAIKU_APPARATUS_FOCUS:globalThis.TAIKU_APPARATUS_FOCUS,TAIKU_APPARATUS_FOCUS_VIEW:{mount:mount("apparatus")},
    TAIKU_VAULT_CONTACT:globalThis.TAIKU_VAULT_CONTACT,TAIKU_VAULT_CONTACT_VIEW:{mount:mount("vault")}};
  const window={addEventListener(){},print(){}};
  new Function("globalThis","document","window","location","localStorage","confirm",fs.readFileSync(subject.name+".js","utf8"))(scope,document,window,{search},storage,()=>true);
  return {document,nodes,panels,links:()=>all(nodes.detail).filter(e=>e.tag==="a"),unchanged(){assert.equal(writes,0);assert.equal(JSON.stringify(stored),before)}};
}
function url(href){return new URL(href,"https://test.invalid/")}
function reflection(page){return page.links().find(e=>e.textContent==="今日のふり返りシートをつくる")}
test("each subject loads the route helper before its page script and keeps its portal anchor",()=>{
  for(const {name} of subjects){
    const html=fs.readFileSync(name+".html","utf8");
    assert(html.includes('<a id="catalogBack" href="index.html">総合ポータル</a>'));
    const helper=html.indexOf('<script defer src="learning-route-model.js"></script>');
    assert(helper>=0&&helper<html.indexOf('<script defer src="'+name+'.js"></script>'));
  }
});
test("every subject card opens in view and passes only its matching grade to return, practice and reflection links",()=>{
  let count=0;
  for(const subject of subjects)for(const card of subject.data.cards){
    const grade=R.grades(card).at(-1),page=launch(subject,"?"+subject.param+"="+encodeURIComponent(card.id)+"&grade="+grade);
    assert.equal(page.nodes.detail.hidden,false,card.id);
    assert.equal(page.document.activeElement,page.nodes.detail,card.id);
    assert.equal(page.nodes.detail.scrolled,1,card.id);
    assert.equal(page.nodes.catalogBack.textContent,R.label(grade)+"の教材一覧へ");
    const back=url(page.nodes.catalogBack.href);
    assert.equal(back.searchParams.get("grade"),String(grade));assert.equal(back.searchParams.get("domain"),subject.domain(card));assert.equal(back.hash,"#learn");
    const sheet=url(reflection(page).href);
    assert.equal(sheet.searchParams.get("card"),subject.name+":"+card.id);assert.equal(sheet.searchParams.get("grade"),String(grade));assert.equal(sheet.hash,"#sheet");
    const profile=globalThis.TAIKU_PRACTICE.profiles.find(p=>p.type===subject.name&&p.cardId===card.id);
    const practice=page.links().find(e=>e.textContent==="つまずき別の練習ナビをひらく");
    assert.equal(Boolean(practice),Boolean(profile));
    if(practice){const href=url(practice.href);assert.equal(href.searchParams.get("id"),profile.id);assert.equal(href.searchParams.get("grade"),String(grade))}
    page.unchanged();count++;
  }
  assert.equal(count,121);
});
test("grade-only entry chooses its stage without forcing a detail, and stage changes discard incompatible grades",()=>{
  for(const subject of subjects){
    const page=launch(subject,"?grade=6");
    assert(page.nodes.detail.hidden);assert.equal(page.document.activeElement,null);
    assert.equal(page.nodes.stageBtns.children.find(e=>e.dataset.id==="e56").attrs["aria-pressed"],"true");
    page.nodes.stageBtns.children.find(e=>e.dataset.id==="e56").click();
    assert.equal(url(page.nodes.catalogBack.href).searchParams.get("grade"),"6");
    page.nodes.cards.children.find(e=>e.tag==="button").click();
    assert.equal(url(reflection(page).href).searchParams.get("grade"),"6");
    page.nodes.stageBtns.children.find(e=>e.dataset.id==="e12").click();
    assert.equal(page.nodes.catalogBack.textContent,"総合ポータル");
    assert.equal(page.nodes.catalogBack.href,"index.html");
    page.nodes.cards.children.find(e=>e.tag==="button").click();
    assert.equal(url(reflection(page).href).searchParams.get("grade"),null);
    page.unchanged();
  }
});
test("mismatched and invalid grades never leak into a card's next route",()=>{
  for(const subject of subjects){
    const card=subject.data.cards.find(c=>c.stage==="e34");
    for(const grade of ["6","oops","0","10"]){
      const page=launch(subject,"?"+subject.param+"="+encodeURIComponent(card.id)+"&grade="+grade);
      assert.equal(page.nodes.catalogBack.textContent,"総合ポータル");
      assert.equal(url(reflection(page).href).searchParams.get("grade"),null);
      for(const link of page.links())if(link.href.startsWith("practice.html"))assert.equal(url(link.href).searchParams.get("grade"),null);
      page.unchanged();
    }
    const explicit=launch(subject,"?stage=e12&grade=6");
    assert.equal(explicit.nodes.stageBtns.children.find(e=>e.dataset.id==="e12").attrs["aria-pressed"],"true");
    assert.equal(explicit.nodes.catalogBack.textContent,"総合ポータル");
  }
});
test("movement return links follow rope/body and track groups as the selection changes",()=>{
  const subject=subjects.find(s=>s.name==="movement"),page=launch(subject,"?activity=move-h-longrope&grade=6");
  assert.equal(url(page.nodes.catalogBack.href).searchParams.get("domain"),"body");
  const track=subject.data.cards.find(c=>c.stage==="e56"&&subject.domain(c)==="track");
  page.nodes.groupBtns.children.find(e=>e.dataset.id===track.group).click();
  assert(page.nodes.detail.hidden);assert.equal(url(page.nodes.catalogBack.href).searchParams.get("domain"),"track");
  page.nodes.groupBtns.children.find(e=>e.dataset.id==="all").click();
  assert.equal(url(page.nodes.catalogBack.href).searchParams.get("domain"),null);
  page.nodes.cards.children.find(e=>e.tag==="button").click();
  assert.notEqual(url(page.nodes.catalogBack.href).searchParams.get("domain"),null);
  all(page.nodes.detail).find(e=>e.tag==="button"&&e.textContent==="とじる").click();
  assert.equal(url(page.nodes.catalogBack.href).searchParams.get("domain"),null);
  page.unchanged();
});
test("apparatus's exact observation requests still take focus before the general detail",()=>{
  for(const query of ["?skill=m-forward&grade=4&focus=mat&example=shoulder","?skill=v-open&grade=4&focus=vault&phase=contact&example=far"]){
    const page=launch(subjects[0],query),requested=page.panels.find(panel=>panel.request);
    assert(requested);assert.equal(page.document.activeElement,requested);assert.equal(requested.scrolled,1);assert.equal(page.nodes.detail.scrolled,0);
    assert.equal(url(reflection(page).href).searchParams.get("grade"),"4");page.unchanged();
  }
});
