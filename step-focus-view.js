(()=>{"use strict";
const M=globalThis.TAIKU_STEP_FOCUS;
function add(p,t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;p.append(e);return e}
function btn(p,l,fn){const e=add(p,"button","",l);e.type="button";e.addEventListener("click",fn);return e}
function group(p,label){const e=add(p,"div","sf-buttons");e.setAttribute("role","group");e.setAttribute("aria-label",label);return e}
function mount(parent,skill){if(!M.compatible(skill))return null;let s=M.initial(skill.id);const root=add(parent,"section","section sf-panel");root.setAttribute("aria-label","ステップ観察ナビ");add(root,"h2","section-title","どこを見る？ ステップ観察ナビ");add(root,"p","","困っていることを選ぶか、見たい場面を選ぼう。");const issues=group(root,"つまずき"),phases=group(root,"観察する段階"),v=M.view(s);const ib=v.issues.map(x=>[x.id,btn(issues,x.label,()=>change({type:"issue",id:x.id}))]),pb=v.steps.map(x=>[x.index,btn(phases,(x.index+1)+"｜"+x.title,()=>change({type:"step",index:x.index}))]);const panel=add(root,"div","sf-focus");panel.setAttribute("role","status");const tag=add(panel,"small",""),title=add(panel,"h3",""),cue=add(panel,"p","sf-cue"),desc=add(panel,"p",""),diagram=add(panel,"div","sf-position");diagram.hidden=true;
const example=group(panel,"開脚前転の位置関係");example.hidden=true;let comparison="inside";
const compButtons=[["inside",btn(example,"脚の間に両手",()=>{comparison="inside";drawDiagram()})],["outside",btn(example,"脚の外側に両手",()=>{comparison="outside";drawDiagram()})]];
const compText=add(panel,"p","sf-position-text");compText.hidden=true;
const go=btn(root,"この段階の詳しい説明へ",()=>{const target=document.getElementById("legacy-step-"+s.index);if(target){target.focus({preventScroll:true});target.scrollIntoView({block:"start"})}});
const studyLink=add(root,"a","sf-study-link");studyLink.hidden=true;
const link=add(root,"a","sf-link","学年別の観察教材を開く →");link.href=v.cardHref;add(root,"p","sf-notice",v.notice);
function drawDiagram(){const show=M.view(s).step.id==="mat-kaikyaku:04";diagram.hidden=!show;example.hidden=!show;compText.hidden=!show;diagram.replaceChildren();if(!show)return;
add(diagram,"span","sf-center","体の中央");for(const [name,x,y,cls] of [["左足",24,68,"foot"],["右足",76,68,"foot"],["左手",comparison==="inside"?43:12,40,"hand"],["右手",comparison==="inside"?57:88,40,"hand"]]){const m=add(diagram,"span","sf-marker "+cls,name);m.style.left=x+"%";m.style.top=y+"%"}for(const [id,b] of compButtons)b.setAttribute("aria-pressed",String(id===comparison));compText.textContent=(comparison==="inside"?"両脚の間、股の近くに両手を着く指導例の位置関係。":"両手が脚の外側にある例。資料の股の近くの着手と比べよう。")+" これは位置の模式図で、手幅・距離や実技姿勢の見本ではありません。"}
function change(a){s=M.transition(s,a);comparison="inside";render()}
function render(){const v=M.view(s);for(const [id,b] of ib)b.setAttribute("aria-pressed",String(id===s.issue));for(const [id,b] of pb)b.setAttribute("aria-pressed",String(id===s.index));tag.textContent="STEP "+(s.index+1)+" / "+v.steps.length;title.textContent=v.step.title;cue.textContent="注目："+v.step.cue;desc.textContent="先生の見本や資料で、この場面を確かめよう。";studyLink.hidden=!v.study;if(v.study){studyLink.href=v.study.href;studyLink.textContent=v.study.label+" →"}else{studyLink.removeAttribute("href");studyLink.textContent=""}drawDiagram()}
render();return root}
globalThis.TAIKU_STEP_FOCUS_VIEW={mount};
})();