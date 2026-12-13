(()=>{
"use strict";
const M=globalThis.TAIKU_SCENE_MEDIA,$=id=>document.getElementById(id),root=$("sceneMediaReview");if(!M||!root)return;
const plans=M.plans(),buttons=$("sceneMediaChoices"),editor=$("sceneMediaEditor"),status=$("sceneMediaStatus");
function add(p,t,c,x){const n=document.createElement(t);if(c)n.className=c;if(x!==undefined)n.textContent=x;p.append(n);return n}
function button(p,t,fn){const b=add(p,"button","",t);b.type="button";b.addEventListener("click",fn);return b}
function field(p,label,type){const l=add(p,"label","",label),n=add(l,"input");n.type=type;return n}
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,"0")).join("");
function download(data,name){const u=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:"application/json"})),a=document.createElement("a");a.href=u;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000);}
let epoch=0,dirty=false,urls=[],selected=null;
function clear(){epoch++;for(const u of urls)URL.revokeObjectURL(u);urls=[];editor.replaceChildren();}
const rows=[];
function open(p,s){if(selected===p.practiceId+":"+s.id)return;if(dirty&&!window.confirm("未保存の候補を破棄して切り替えますか？"))return;clear();dirty=false;selected=p.practiceId+":"+s.id;for(const [key,b] of rows)b.setAttribute("aria-pressed",String(key===selected));
  const b=M.brief(p.practiceId,s.id),h=add(editor,"h3","",p.title+"｜"+s.label+"｜"+s.focus);h.tabIndex=-1;add(editor,"p","safety",b.notice);add(editor,"p","small","旧候補："+p.previous+"（上書きしません）");add(editor,"p","",s.observation);
  if(b.prompt)add(editor,"pre","scene-media-prompt",b.prompt);
  button(editor,"制作指示をJSON保存",()=>download(b,"taiiku-"+p.practiceId+"-"+s.id+"-brief.json"));
  if(s.hold){status.textContent="制作保留の場面です。画像登録・採用はできません。";h.focus();return;}
  add(editor,"p","small","原画PNGと対応するWebPをこの端末で照合します。画像はアップロードされません。候補メモの出力は公開承認ではありません。");
  const form=add(editor,"div","scene-media-form"),rev=field(form,"候補の版","number"),generation=field(form,"生成ID（実際の生成記録）","text"),date=field(form,"制作日","date"),alt=field(form,"実際に見える内容の代替テキスト","text");
  rev.min=String(p.version);rev.max="999";rev.step="1";rev.value=String(p.version);generation.maxLength=160;alt.maxLength=300;
  const files={},previews={};
  for(const [kind,label,mime] of [["original","原画PNG","image/png"],["web","Web用画像WebP","image/webp"]]){
    const file=field(form,label,"file");file.accept=mime;const preview=add(form,"div","scene-media-preview");previews[kind]=preview;
    let sequence=0;
    file.addEventListener("change",async()=>{const ticket=++sequence,token=epoch,f=file.files?.[0];delete files[kind];preview.replaceChildren();dirty=true;status.textContent="照合中…";if(!f){status.textContent="画像を選んでください。";return;}
      try{if(f.type!==mime||f.size>16*1024*1024||!crypto?.subtle||!globalThis.createImageBitmap)throw Error("画像形式・サイズ・端末の照合機能を確認してください。");const bitmap=await createImageBitmap(f),width=bitmap.width,height=bitmap.height;bitmap.close();const sha256=hex(await crypto.subtle.digest("SHA-256",await f.arrayBuffer()));if(token!==epoch||ticket!==sequence)return;
        files[kind]={sha256,bytes:f.size,width,height,mime};const u=URL.createObjectURL(f);urls.push(u);const im=add(preview,"img");im.src=u;im.alt=label+"の未監修候補";add(preview,"p","small",width+" × "+height+" px｜"+sha256);status.textContent="画像を照合しました。両方の内容を目視で確かめてください。";
      }catch(e){if(token===epoch&&ticket===sequence)status.textContent="照合できません："+e.message;}
    });
  }
  const checks=add(form,"fieldset");add(checks,"legend","","教師・制作者の確認観点");const checksById={};
  for(const c of M.criteria()){const l=add(checks,"label"),i=add(l,"input");i.type="checkbox";checksById[c.id]=i;add(l,"span","",c.title);}
  const noteLabel=add(form,"label","","確認・修正メモ（個人情報なし）"),note=add(noteLabel,"textarea");note.maxLength=1000;
  const checkedAt=field(form,"確認日","date");
  form.addEventListener("input",()=>{dirty=true;});
  function build(){return M.candidate({schemaVersion:1,kind:"scene-media-candidate",releaseAuthorized:false,practiceId:p.practiceId,sceneId:s.id,revision:Number(rev.value),source:"GPT Images",generationId:generation.value,generatedAt:date.value,alt:alt.value,original:files.original,web:files.web});}
  function exportRecord(decision){try{const data=M.reviewMemo(build(),Object.keys(checksById).filter(k=>checksById[k].checked),note.value,decision,checkedAt.value);download(data,"taiiku-"+p.practiceId+"-"+s.id+"-review.json");dirty=false;status.textContent="確認メモを保存しました。採用・公開はしていません。";}catch(e){status.textContent=e.message;}}
  button(form,"制作候補JSONを保存",()=>{try{download(build(),"taiiku-"+p.practiceId+"-"+s.id+"-candidate.json");status.textContent="候補を保存しました。確認メモは別途保存してください。";}catch(e){status.textContent=e.message;}});
  for(const [d,t] of [["needs-review","確認途中を保存"],["revise","要修正メモを保存"],["review-complete","確認完了メモを保存"]])button(form,t,()=>exportRecord(d));
  status.textContent="原画とWeb用画像を選択してください。";h.focus();
}
for(const p of plans)for(const s of p.scenes){const key=p.practiceId+":"+s.id,b=button(buttons,p.title+"｜"+s.label+(s.hold?"（制作保留）":""),()=>open(p,s));rows.push([key,b]);b.setAttribute("aria-pressed","false");}
const count=M.summary();$("sceneMediaSummary").textContent=count.profiles+"技能・"+count.scenes+"場面｜制作保留 "+count.held+"｜採用・配備記録 "+count.published;
window.addEventListener("pagehide",clear);
})();
