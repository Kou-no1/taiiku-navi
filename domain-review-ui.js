(function boot(doc,model,host){
"use strict";
const entries=JSON.parse(doc.getElementById("registry").textContent),R=model.reviewCore(entries),records=new Map(),dirty=new Set(),cards=new Map(),out=doc.getElementById("export"),summary=doc.getElementById("summary"),input=doc.getElementById("import-memo"),importStatus=doc.getElementById("import-status");
const labels={"needs-review":"確認途中","revise":"修正が必要","review-complete":"確認完了（公開承認ではない）"};
function update(){const complete=[...records.values()].filter(r=>r.decision==="review-complete").length;summary.textContent="確認メモ "+records.size+"件 / 確認完了 "+complete+"件 / 未記録の変更 "+dirty.size+"件。公開承認は行いません。";out.disabled=!records.size||dirty.size>0}
for(const card of doc.querySelectorAll("[data-id]")){
 const id=card.dataset.id,status=card.querySelector(".record"),inputs=[...card.querySelectorAll('input[type="checkbox"]')],note=card.querySelector("textarea");cards.set(id,{status,inputs,note});
 const changed=()=>{records.delete(id);dirty.add(id);status.textContent="未記録（変更後）";update()};
 for(const x of inputs)x.addEventListener("change",changed);note.addEventListener("input",changed);
 for(const b of card.querySelectorAll("[data-decision]"))b.addEventListener("click",()=>{try{const r=R.make(id,inputs.filter(x=>x.checked).map(x=>x.value),b.dataset.decision,note.value,new Date().toISOString());records.set(id,r);dirty.delete(id);status.textContent=labels[r.decision];update()}catch(e){status.textContent=e.message}});
}
for(const b of doc.querySelectorAll("[data-open]"))b.addEventListener("click",()=>doc.getElementById(b.dataset.open).showModal());
for(const b of doc.querySelectorAll("[data-close]"))b.addEventListener("click",()=>doc.getElementById(b.dataset.close).close());
let generation=0;
if(input&&importStatus)input.addEventListener("change",async()=>{
 const token=++generation,file=input.files?.[0];input.value="";if(!file)return;
 try{
  if(file.size>1024*1024)throw Error("確認メモは1MB以内です");
  const raw=await file.text();if(token!==generation)return;
  const memo=R.validate(JSON.parse(raw));
  if(!memo.records.length)throw Error("確認メモに記録がありません");
  if(memo.records.some(r=>!cards.has(r.id)))throw Error("画面と確認メモの領域が一致しません");
  if((records.size||dirty.size)&&!host.confirm("現在の画面の確認メモと未記録の変更を、読み込んだメモで置き換えますか？")){importStatus.textContent="読み込みを取り消しました。";return}
  const next=new Map(memo.records.map(r=>[r.id,r]));
  for(const [id,card] of cards){const r=next.get(id);for(const x of card.inputs)x.checked=!!r&&r.checks.includes(x.value);card.note.value=r?.note||"";card.status.textContent=r?labels[r.decision]:"未記録"}
  records.clear();for(const r of memo.records)records.set(r.id,r);dirty.clear();update();
  importStatus.textContent=memo.records.length+"件を復元しました。公開承認は行いません。";
 }catch(e){if(token===generation)importStatus.textContent="復元できません："+e.message+"。現在の入力は保持しました。"}
});
out.addEventListener("click",()=>{if(!records.size||dirty.size)return;const v=R.bundle([...records.values()]),url=host.URL.createObjectURL(new host.Blob([JSON.stringify(v,null,2)],{type:"application/json"})),a=doc.createElement("a");a.href=url;a.download="taiiku-domain-review-memo.json";a.click();host.setTimeout(()=>host.URL.revokeObjectURL(url),1000)});
update();
})(document,globalThis.TAIKU_DOMAIN_REVIEW,globalThis);
