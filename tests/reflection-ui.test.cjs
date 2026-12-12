const {test}=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs");
for(const p of ["portal-data","apparatus-data","movement-data","ball-data","more-data","catalog-model","practice-data","practice-records-model","measure-model","learning-route-model","reflection-model"])require("../"+p+".js");
const M=globalThis.TAIKU_REFLECTION,R=globalThis.TAIKU_PRACTICE_RECORDS;
class E{constructor(tag){this.tag=tag;this.children=[];this.dataset={};this.attrs={};this.events={};this.style={setProperty(){}};this.value="";this._text="";this.className="";this.disabled=false;this.hidden=false;this.focusCalls=0;this.scrollCalls=0;this.classList={toggle:()=>true}}get textContent(){return this._text+this.children.map(c=>c.textContent).join("")}set textContent(v){this._text=String(v);this.children=[]}append(e){e.parentElement=this;this.children.push(e)}replaceChildren(){this.children=[];this._text=""}setAttribute(k,v){this.attrs[k]=String(v)}addEventListener(k,fn){(this.events[k]??=[]).push(fn)}emit(k,init={}){const event={target:this,button:0,defaultPrevented:false,preventDefault(){this.defaultPrevented=true},...init};for(const fn of this.events[k]||[])fn(event);return event}click(init={}){if(!this.disabled)return this.emit("click",init)}focus(){this.focusCalls++}scrollIntoView(){this.scrollCalls++}}
test("reflection UI reads only after confirmation, preserves choices and never writes storage",()=>{const ids=[...fs.readFileSync("reflection.html","utf8").matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]),e=Object.fromEntries(ids.map(id=>[id,new E("div")]));e.sheet.hidden=e.recordPanel.hidden=true;e.hide.disabled=true;const now="2026-12-09T00:00:00Z",d={};d[M.sources[0].key]=JSON.stringify({schemaVersion:1,records:{"e12-body":{checked:["見た"],updatedAt:now}}});d[M.sources[1].key]=JSON.stringify({schemaVersion:1,records:{"m-forward":{checks:["気づいた"],updatedAt:now}}});d[R.key]=JSON.stringify(R.put(R.empty(),"front-roll","c1",["observed"],"rest",now));d[M.sources[3].key]=JSON.stringify({schemaVersion:1,records:[{mode:"counter",activity:"move-h-longrope",count:10,at:now},{mode:"counter",activity:"自由計測",count:20,at:now}]});let reads=0,writes=0,accept=false,prints=0,pagehide;const before=JSON.stringify(d),doc={getElementById:id=>e[id],createElement:t=>new E(t),body:new E("body")},storage={getItem:k=>{reads++;return d[k]??null},setItem(){writes++},removeItem(){writes++}},win={addEventListener:(k,fn)=>{if(k==="pagehide")pagehide=fn},print(){prints++}};
new Function("document","location","window","localStorage","confirm",fs.readFileSync("reflection.js","utf8"))(doc,{search:"?card=apparatus%3Am-forward&grade=4"},win,storage,()=>accept);
assert.equal(reads,0);assert(e.recordPanel.hidden);assert.equal(e.sheetTitle.textContent,"前転");assert(e.sheetContext.textContent.includes("小4（対象："));
e.sheetChecks.children[0].click();e.sheetNexts.children[3].click();assert(e.sheetStatus.textContent.includes("1項目"));const same=e.picker.children.find(x=>x.textContent.includes("前転ふり返りシート")&&!x.textContent.includes("開脚"));assert(same);same.click();assert(e.sheetStatus.textContent.includes("1項目"));e.print.click();assert.equal(prints,1);
e.load.click();assert.equal(reads,0);accept=true;e.load.click();assert.equal(reads,4);assert.equal(e.records.children.length,2);e.grades.children[0].click();e.domains.children[0].click();assert.equal(e.records.children.length,5);e.recordTypes.children.find(x=>x.dataset.source==="measure").click();assert.equal(e.records.children.length,2);e.hide.click();assert(e.recordPanel.hidden);assert.equal(e.records.children.length,0);e.load.click();pagehide();assert(e.recordPanel.hidden);assert.equal(writes,0);assert.equal(JSON.stringify(d),before)});

function page(search="?card=apparatus%3Am-forward&grade=4"){
  const ids=[...fs.readFileSync("reflection.html","utf8").matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);
  const e=Object.fromEntries(ids.map(id=>[id,new E("div")]));
  e.sheet.hidden=e.recordPanel.hidden=true;e.hide.disabled=true;
  const now="2026-12-09T00:00:00Z",data={
    [M.sources[1].key]:JSON.stringify({schemaVersion:1,records:{"m-forward":{checks:["気づいた"],updatedAt:now}}}),
    [M.sources[3].key]:JSON.stringify({schemaVersion:1,records:[{mode:"counter",activity:"move-h-longrope",count:10,at:now}]})
  };
  const original=JSON.stringify(data),calls={reads:0,writes:0,confirms:[]};let accept=false;
  const doc={getElementById:id=>e[id],createElement:t=>new E(t),body:new E("body")};
  const storage={getItem(k){calls.reads++;return data[k]??null},setItem(){calls.writes++},removeItem(){calls.writes++}};
  new Function("document","location","window","localStorage","confirm",fs.readFileSync("reflection.js","utf8"))(
    doc,{search},{addEventListener(){},print(){}},storage,message=>{calls.confirms.push(message);return accept}
  );
  return {e,calls,confirm(value){accept=value},load(){accept=true;e.load.click();assert.equal(calls.reads,4)},unchanged(){assert.equal(calls.writes,0);assert.equal(JSON.stringify(data),original)}};
}
function choose(e,root,key,value){const b=e[root].children.find(x=>x.dataset[key]===String(value));assert(b);b.click()}
function dirty(e){choose(e,"sheetChecks","id","watched");choose(e,"sheetNexts","id","rest")}
function snapshot(e){return {
  title:e.sheetTitle.textContent,context:e.sheetContext.textContent,status:e.sheetStatus.textContent,material:e.sheetMaterial.href,
  backHref:e.catalogBack.href,backLabel:e.catalogBack.textContent,hidden:e.sheet.hidden,query:e.query.value,
  checks:e.sheetChecks.children.map(b=>[b.dataset.id,b.attrs["aria-pressed"]]),nexts:e.sheetNexts.children.map(b=>[b.dataset.id,b.attrs["aria-pressed"]]),
  grades:e.grades.children.map(b=>b.attrs["aria-pressed"]),domains:e.domains.children.map(b=>b.attrs["aria-pressed"]),
  types:e.recordTypes.children.map(b=>b.attrs["aria-pressed"]),records:e.records.textContent,
  focus:e.sheet.focusCalls,scroll:e.sheet.scrollCalls
}}
function worksheet(e,id){
  const a=e.records.children.flatMap(row=>row.children).find(x=>x.tag==="a"&&x.textContent==="振り返りシート"&&new URL(x.href,"https://example.test/").searchParams.get("card")===id);
  assert(a,"expected worksheet link for "+id);return a;
}
function otherSheetPage(){
  const h=page();dirty(h.e);choose(h.e,"grades","grade",6);choose(h.e,"domains","domain","all");h.load();return h;
}

test("footstep sheet cancellation preserves choices, next step, filters and back routes",()=>{
  const h=otherSheetPage(),{e,calls}=h,a=worksheet(e,"movement:move-h-longrope");
  e.query.value="長縄";e.query.emit("input");
  const before=snapshot(e),href=a.href,confirms=calls.confirms.length,reads=calls.reads;
  h.confirm(false);const event=a.click();
  assert.equal(event.defaultPrevented,true);assert.equal(calls.confirms.length,confirms+1);
  assert.match(calls.confirms.at(-1),/画面内の選択をやり直して/);
  assert.deepEqual(snapshot(e),before);assert.equal(a.href,href);assert.equal(calls.reads,reads);h.unchanged();
});

test("accepted footstep sheet switch updates validated grade, domain and routes without storage access",()=>{
  const h=otherSheetPage(),{e,calls}=h,a=worksheet(e,"movement:move-h-longrope"),target=M.sheet("movement:move-h-longrope",6);
  const confirms=calls.confirms.length,reads=calls.reads,focus=e.sheet.focusCalls,scroll=e.sheet.scrollCalls;
  assert.equal(a.href,M.worksheetHref(target.id,6));
  h.confirm(true);assert.equal(a.click().defaultPrevented,true);
  assert.equal(calls.confirms.length,confirms+1);assert.equal(e.sheetTitle.textContent,target.title);
  assert.match(e.sheetContext.textContent,/小6（対象：/);assert.equal(e.sheetMaterial.href,target.href);
  assert.equal(e.grades.children.find(b=>b.attrs["aria-pressed"]==="true").dataset.grade,"6");
  assert.equal(e.domains.children.find(b=>b.attrs["aria-pressed"]==="true").dataset.domain,target.domain);
  assert.equal(e.catalogBack.href,globalThis.TAIKU_LEARNING_ROUTE.catalogHref(6,target.domain));assert.equal(e.catalogBack.textContent,"小6の教材一覧へ");
  assert(e.sheetChecks.children.every(b=>b.attrs["aria-pressed"]==="false"));assert(e.sheetNexts.children.every(b=>b.attrs["aria-pressed"]==="false"));
  assert.match(e.sheetStatus.textContent,/0項目/);assert.equal(e.sheet.focusCalls,focus+1);assert.equal(e.sheet.scrollCalls,scroll+1);
  assert.equal(calls.reads,reads);h.unchanged();
});

test("same-card same-grade footstep sheet link keeps choices and focuses without confirmation",()=>{
  const h=page(),{e,calls}=h;dirty(e);h.load();
  const a=worksheet(e,"apparatus:m-forward"),before=snapshot(e),confirms=calls.confirms.length,reads=calls.reads,href=a.href;
  h.confirm(false);assert.equal(a.click().defaultPrevented,true);
  assert.equal(calls.confirms.length,confirms);assert.deepEqual(snapshot(e),{...before,focus:before.focus+1,scroll:before.scroll+1});
  assert.equal(a.href,href);assert.equal(calls.reads,reads);h.unchanged();
});

test("same-card different-grade footstep sheet link still asks before resetting choices",()=>{
  const h=page(),{e,calls}=h;dirty(e);choose(e,"grades","grade",0);h.load();
  const a=worksheet(e,"apparatus:m-forward"),before=snapshot(e),confirms=calls.confirms.length,reads=calls.reads;
  assert.equal(new URL(a.href,"https://example.test/").searchParams.has("grade"),false);
  h.confirm(false);assert.equal(a.click().defaultPrevented,true);assert.equal(calls.confirms.length,confirms+1);assert.deepEqual(snapshot(e),before);
  h.confirm(true);assert.equal(a.click().defaultPrevented,true);assert.equal(calls.confirms.length,confirms+2);
  assert.equal(e.sheetTitle.textContent,"前転");assert.equal(e.sheetContext.textContent.includes("（対象："),false);
  assert(e.sheetChecks.children.every(b=>b.attrs["aria-pressed"]==="false"));assert(e.sheetNexts.children.every(b=>b.attrs["aria-pressed"]==="false"));
  assert.equal(e.catalogBack.href,globalThis.TAIKU_LEARNING_ROUTE.catalogHref(0,"apparatus"));assert.equal(calls.reads,reads);h.unchanged();
});

test("modified and non-primary footstep link clicks retain native href and leave the sheet unchanged",()=>{
  const h=otherSheetPage(),{e,calls}=h,a=worksheet(e,"movement:move-h-longrope"),before=snapshot(e),href=a.href;
  const confirms=calls.confirms.length,reads=calls.reads;h.confirm(false);
  for(const init of [{ctrlKey:true},{metaKey:true},{shiftKey:true},{altKey:true},{button:1},{button:2},{defaultPrevented:true}]){
    const event=a.click(init);assert.equal(event.defaultPrevented,!!init.defaultPrevented);
    assert.equal(a.href,href);assert.deepEqual(snapshot(e),before);assert.equal(calls.confirms.length,confirms);
  }
  assert.equal(calls.reads,reads);h.unchanged();
});

test("ordinary picker buttons retain their existing cancel and accept confirmation behavior",()=>{
  const h=page(),{e,calls}=h;dirty(e);
  const button=e.picker.children.find(b=>b.attrs["aria-pressed"]==="false");assert(button);
  const title=button.children.find(x=>x.tag==="strong").textContent,before=snapshot(e),confirms=calls.confirms.length;
  h.confirm(false);button.click();assert.equal(calls.confirms.length,confirms+1);assert.deepEqual(snapshot(e),before);
  h.confirm(true);button.click();assert.equal(calls.confirms.length,confirms+2);assert.equal(e.sheetTitle.textContent,title);
  assert(e.sheetChecks.children.every(b=>b.attrs["aria-pressed"]==="false"));assert(e.sheetNexts.children.every(b=>b.attrs["aria-pressed"]==="false"));
  assert.equal(e.catalogBack.href,before.backHref);assert.equal(calls.reads,0);h.unchanged();
});
