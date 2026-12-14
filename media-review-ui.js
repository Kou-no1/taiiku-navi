(()=>{"use strict";
const C=globalThis.TAIKU_CATALOG,M=globalThis.TAIKU_MEDIA,$=id=>document.getElementById(id),root=$("mediaReviewPanel");if(!root||!M)return;
function add(parent,tag,text,cls){const n=document.createElement(tag);if(text!==undefined)n.textContent=text;if(cls)n.className=cls;parent.append(n);return n;}
function button(parent,text,fn){const n=add(parent,"button",text);n.type="button";n.addEventListener("click",fn);return n;}
function field(parent,label,tag="input",type="text"){const l=add(parent,"label",label),n=add(l,tag);if(tag==="input")n.type=type;return n;}
function status(s){$("mediaReviewStatus").textContent=s;}
const items=$("mediaReviewItems"),editor=$("mediaReviewEditor"),filter=$("mediaReviewFilter");
let active=null,dirty=false;
const states={reachability:"リンク先に到達",playback:"動画を再生",embedding:"埋め込みの動作"};
const summary=M.summary();$("mediaReviewSummary").textContent="登録 "+summary.registered+" / "+summary.total+" 本｜再生の確認記録 "+summary.playbackConfirmed+" 本｜場面の確認記録 "+summary.sceneConfirmed+" 本";
const table=add($("mediaReviewCoverage"),"table");const head=add(table,"thead"),h=add(head,"tr");for(const t of ["学年","詳細教材","動画対応","場面確認"])add(h,"th",t).scope="col";
const body=add(table,"tbody");for(const r of M.coverage()){const tr=add(body,"tr");add(tr,"th",C.label(r.grade)).scope="row";for(const n of [r.materials,r.linked,r.sceneConfirmed])add(tr,"td",String(n));}
// Optional dashboard, independent of the existing candidate editor.
function mountDomainCoverage(){
  const grades=$("mediaDomainGrades"),rows=$("mediaDomainRows"),details=$("mediaDomainDetails");
  if(!grades||!rows||!details||!M.coverageMatrix)return;
  const matrix=M.coverageMatrix(),labels={"scene-record":"場面確認記録あり","video-pending":"動画リンクあり・場面確認待ち","reference-only":"資料リンクのみ","missing-reference":"資料リンク未登録"};
  let current=1,selected=null;const buttons=[];
  for(let n=1;n<=9;n++){const b=button(grades,C.label(n),()=>{current=n;selected=null;draw()});buttons.push([n,b]);}
  function draw(){for(const [n,b] of buttons)b.setAttribute("aria-pressed",String(n===current));rows.replaceChildren();details.replaceChildren();
    for(const r of matrix.filter(x=>x.grade===current)){const d=C.domains.find(x=>x.id===r.domain),card=add(rows,"article",undefined,"media-domain-card");
      add(card,"h4",d.title+"｜"+r.total+" 教材");
      if(!r.total){add(card,"p","登録された詳細教材なし（配当・選択領域は学校で確認）","small");continue;}
      add(card,"p","場面確認 "+r.sceneConfirmed+" ／ 動画確認待ち "+r.videoPending);
      add(card,"p","資料のみ "+r.referenceOnly+" ／ 資料未登録 "+r.missingReference);
      const b=button(card,"教材を確認",()=>{selected=r.domain;show()});b.setAttribute("aria-pressed",String(selected===r.domain));b.dataset.domain=r.domain;
    }
  }
  function show(){details.replaceChildren();for(const card of rows.children){const b=Array.from(card.children).find(n=>n.dataset?.domain);if(b)b.setAttribute("aria-pressed",String(b.dataset.domain===selected));}
    const d=C.domains.find(x=>x.id===selected),heading=add(details,"h4",C.label(current)+"・"+d.title+" の詳細教材");heading.tabIndex=-1;
    for(const r of M.coverageDetails(current,selected)){const a=add(details,"article",undefined,"media-domain-card"),l=add(a,"a",r.title+" →");l.href=globalThis.TAIKU_LEARNING_ROUTE?.withGrade(r.href,current,{grades:[current]})||r.href;
      add(a,"p",labels[r.status],"small");
      if(r.status==="video-pending")add(a,"p",r.playback==="confirmed"?"再生確認記録あり（該当場面待ち）":r.playback==="failed"?"再生できなかった記録あり":"再生未確認","small");
      if(!r.hasReference)add(a,"p","出典資料リンクなし","small");
      for(const s of r.references){const link=add(a,"a",s.title);link.href=s.url;link.target="_blank";link.rel="noopener noreferrer";link.referrerPolicy="no-referrer";}
    }
    heading.focus({preventScroll:true});
  }
  draw();
}
mountDomainCoverage();
function renderItems(){items.replaceChildren();const q=C.normalize(filter.value).trim();for(const v of C.videos.filter(v=>C.normalize(v.title+" "+v.provider+" "+C.gradesText(v.grades)).includes(q))){const b=button(items,C.gradesText(v.grades)+" "+v.title,()=>select(v.id));b.setAttribute("aria-pressed",String(v.id===active));}if(!items.children.length)add(items,"p","該当動画はありません。");}
filter.addEventListener("input",renderItems);
function select(id){if(id===active)return;if(dirty&&!window.confirm("入力中の確認メモを破棄して動画を切り替えますか？"))return;
  const v=M.review(id);if(!v)return;active=id;dirty=false;editor.replaceChildren();renderItems();status("");
  const title=add(editor,"h3",v.title);title.tabIndex=-1;
  add(editor,"p",v.provider+"／"+C.gradesText(v.grades)+"／"+(v.year||"公開年未確認"));
  add(editor,"p",M.label(id),"small");
  const source=add(editor,"a","外部動画を開く");source.href=v.url;source.target="_blank";source.rel="noopener noreferrer";source.referrerPolicy="no-referrer";
  add(editor,"p","確認対象URL： "+v.url,"small");
  add(editor,"p","候補メモは公開状態に反映されません。実際に確認したことだけ入力し、児童名・個人情報は記載しないでください。","small");
  const form=add(editor,"div",undefined,"media-review-form"),date=field(form,"確認日","input","date"),env=field(form,"確認した端末・ブラウザ等");env.maxLength=160;
  const values={},notes={};
  for(const [key,label] of Object.entries(states)){const set=add(form,"fieldset"),legend=add(set,"legend",label);const row=add(set,"div",undefined,"filters");values[key]="unverified";const buttons=[];
    for(const [value,text] of [["unverified","未確認"],["confirmed","確認できた"],["failed","確認できなかった"]]){const b=button(row,text,()=>{values[key]=value;dirty=true;for(const x of buttons)x.b.setAttribute("aria-pressed",String(x.value===value));});buttons.push({value,b});b.setAttribute("aria-pressed",String(value==="unverified"));}
    notes[key]=field(set,"具体的な確認メモ","textarea");notes[key].maxLength=500;
  }
  const sceneBox=add(form,"fieldset");add(sceneBox,"legend","教材・学年ごとの場面（任意）");
  add(sceneBox,"p","再生できたことを確認した場合のみ選択。時間位置は実際に測った場合だけ入力します。","small");
  const chosen=add(sceneBox,"div",undefined,"filters"),choices=[{id:null,grade:null,b:button(chosen,"場面は未確認",()=>pick(null,null))}];let cardId=null,grade=null;
  function pick(id,n){cardId=id;grade=n;dirty=true;for(const c of choices)c.b.setAttribute("aria-pressed",String(c.id===id&&c.grade===n));}
  choices[0].b.setAttribute("aria-pressed","true");
  for(const id of v.related){const c=C.cards.find(x=>x.id===id);if(!c)continue;for(const n of c.grades.filter(n=>v.grades.includes(n))){const b=button(chosen,C.label(n)+" "+c.title,()=>pick(id,n));b.setAttribute("aria-pressed","false");choices.push({id,grade:n,b});}}
  const sceneNote=field(sceneBox,"実際に見えた事実・教材との対応","textarea");sceneNote.maxLength=500;
  const start=field(sceneBox,"開始位置（秒・任意）","input","number"),end=field(sceneBox,"終了位置（秒・任意）","input","number");for(const i of [start,end]){i.min="0";i.max="86400";i.step="0.1";}
  form.addEventListener("input",()=>{dirty=true;status("入力中：まだ書き出していません。");});
  button(editor,"確認候補をJSONで書き出す",()=>{try{
    const evidence={};for(const key of Object.keys(states)){if(values[key]!=="unverified")evidence[key]={status:values[key],checkedAt:date.value,environment:env.value,note:notes[key].value};else if(notes[key].value.trim())throw Error(states[key]+"の確認結果を選んでください。");}
    const scenes=cardId?[{cardId,grade,checkedAt:date.value,environment:env.value,note:sceneNote.value,startSec:start.value===""?null:Number(start.value),endSec:end.value===""?null:Number(end.value)}]:[];
    if(!cardId&&(sceneNote.value.trim()||start.value!==""||end.value!==""))throw Error("場面の対象教材と学年を選んでください。");
    const draft=M.candidate({schemaVersion:1,kind:"media-review-candidate",videoId:id,url:v.url,evidence,scenes});
    const href=URL.createObjectURL(new Blob([JSON.stringify(draft,null,2)],{type:"application/json"})),a=document.createElement("a");a.href=href;a.download="taiiku-media-review-"+id.replace(/:/g,"-")+".json";document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(href),1000);dirty=false;status("確認候補を出力しました。公開状態・端末内の既存記録は変更していません。");
  }catch(e){status("書き出せません： "+e.message);}});
  title.focus();
}
renderItems();
})();
