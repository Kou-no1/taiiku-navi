"use strict";
const {test}=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),vm=require("node:vm"),path=require("node:path");
for(const n of ["portal-data","apparatus-data","movement-data","ball-data","more-data","catalog-model","media-review-registry","media-model"])require("../"+n+".js");
const C=globalThis.TAIKU_CATALOG,M=globalThis.TAIKU_MEDIA,id="apparatus:mid-mat",url=C.videos.find(v=>v.id===id).url,d="2026-12-12";
const source=n=>fs.readFileSync(path.join(__dirname,"..",n),"utf8");
test("accepted evidence is scoped to the exact card and grade",()=>{
  const record={schemaVersion:1,kind:"media-review-candidate",videoId:id,url,evidence:{playback:{status:"confirmed",checkedAt:d,environment:"synthetic",note:"test only"}},scenes:[{cardId:"apparatus:m-forward",grade:4,checkedAt:d,environment:"synthetic",note:"test only",startSec:1,endSec:2}]};
  const r={...globalThis.TAIKU_MEDIA_REVIEW,[id]:{kind:"media-review-accepted",url,candidate:record,approval:{decision:"accepted",checkedAt:d,note:"test only"}}},g={TAIKU_CATALOG:C,TAIKU_MEDIA_REVIEW:r};
  vm.runInNewContext(source("media-model.js"),g);const m=g.TAIKU_MEDIA;
  assert.equal(m.sceneFor("apparatus:m-forward",4).startSec,1);assert.equal(m.sceneFor("apparatus:m-forward",3),null);assert.equal(m.sceneFor("apparatus:m-back",4),null);
  assert.equal(m.summary().sceneConfirmed,1);assert.equal(M.summary().sceneConfirmed,0);assert.equal(m.coverage().find(x=>x.grade===4).sceneConfirmed,1);assert.equal(m.coverage().find(x=>x.grade===3).sceneConfirmed,0);
});
test("candidate editor validates, exports drafts only and protects unsaved edits in simulated DOM",()=>{
  const downloads=[],blobs=[];
  class Node{constructor(tag){this.tagName=tag;this.children=[];this.attributes={};this.events={};this.value="";this.textContent="";}append(...ns){for(const n of ns){n.parent=this;this.children.push(n)}}replaceChildren(){this.children=[]}setAttribute(k,v){this.attributes[k]=v}addEventListener(k,f){this.events[k]=f}click(){this.events.click?.();if(this.tagName==="a"&&this.download)downloads.push(this.download)}focus(){this.focused=true}remove(){if(this.parent)this.parent.children=this.parent.children.filter(x=>x!==this)}}
  const ids=Object.fromEntries(["mediaReviewPanel","mediaReviewItems","mediaReviewEditor","mediaReviewFilter","mediaReviewStatus","mediaReviewSummary","mediaReviewCoverage"].map(id=>[id,new Node("div")]));
  const document={getElementById:id=>ids[id]||null,createElement:t=>new Node(t),body:new Node("body")};
  let confirmResult=false,confirmCount=0;const window={confirm:()=>{confirmCount++;return confirmResult}};
  class MockBlob{constructor(data){this.data=data}}
  const URL={createObjectURL:b=>{blobs.push(JSON.parse(b.data.join("")));return "blob:synthetic"},revokeObjectURL:()=>{}};
  vm.runInNewContext(source("media-review-ui.js"),{TAIKU_CATALOG:C,TAIKU_MEDIA:M,document,window,URL,Blob:MockBlob,setTimeout:f=>f()});
  const walk=n=>[n,...n.children.flatMap(walk)],editor=ids.mediaReviewEditor;
  const button=(root,t)=>walk(root).find(n=>n.tagName==="button"&&n.textContent===t);
  assert.equal(ids.mediaReviewItems.children.length,28);assert.equal(walk(ids.mediaReviewCoverage).filter(n=>n.tagName==="tr").length,10);
  button(ids.mediaReviewItems,"小3・小4 マット運動").click();assert(walk(editor).some(n=>n.tagName==="a"&&n.href===url));
  const exp=()=>button(editor,"確認候補をJSONで書き出す").click();exp();assert.equal(downloads.length,0);
  const inputs=walk(editor).filter(n=>n.tagName==="input"),notes=walk(editor).filter(n=>n.tagName==="textarea"),sets=walk(editor).filter(n=>n.tagName==="fieldset");
  inputs[0].value=d;inputs[1].value="synthetic";notes[1].value="test playback";button(sets[1],"確認できた").click();button(sets[3],"小4 前転").click();notes[3].value="test scene";inputs[2].value="2";exp();assert.equal(downloads.length,0);
  inputs[3].value="4";notes[0].value="未選択のメモ";exp();assert.equal(downloads.length,0);notes[0].value="";exp();assert.equal(downloads.length,1);assert.equal(blobs[0].kind,"media-review-candidate");assert.equal(blobs[0].scenes[0].grade,4);assert.equal(blobs[0].scenes[0].endSec,4);assert.equal(M.summary().playbackConfirmed,0);
  notes[1].value="changed";walk(editor).find(n=>n.className==="media-review-form").events.input();button(ids.mediaReviewItems,"小1・小2 マットを使った運動遊び").click();assert.equal(confirmCount,1);assert(walk(editor).some(n=>n.tagName==="h3"&&n.textContent==="マット運動"));
  confirmResult=true;button(ids.mediaReviewItems,"小1・小2 マットを使った運動遊び").click();assert.equal(confirmCount,2);assert(walk(editor).some(n=>n.tagName==="h3"&&n.textContent==="マットを使った運動遊び"));assert.equal(downloads.length,1);assert.equal(M.summary().sceneConfirmed,0);
});
