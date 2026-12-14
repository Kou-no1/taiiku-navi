(()=>{
"use strict";
const M=globalThis.TAIKU_GUIDED_LEARNING;
function add(p,t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;p.append(e);return e}
function btn(p,t,fn){const b=add(p,"button","",t);b.type="button";b.addEventListener("click",fn);return b}
function link(p,t,href,external=false){const a=add(p,"a","guided-link",t);a.href=href;if(external){a.target="_blank";a.rel="noopener noreferrer";a.referrerPolicy="no-referrer"}return a}
function group(p,name){const e=add(p,"div","guided-choices");e.setAttribute("role","group");e.setAttribute("aria-label",name);return e}
function mount(parent,id,grade=0){
  if(!M.get(id))return null;
  let state=M.initial(id,grade);const p=M.get(id),say=(low,junior)=>p.low?low:junior,root=add(parent,"section","guided-learning no-print");root.id="learner-observation";root.tabIndex=-1;root.setAttribute("aria-label",p.title+say("の がくしゅう","の学習"));
  add(root,"p","guided-kicker",p.ageLabel+say(" の がくしゅう"," の学習"));
  add(root,"h4","",p.title);add(root,"p","guided-safety",p.shortSafety);
  const nav=group(root,say("がくしゅうの じゅんばん","学習の流れ")),v=M.view(state),navBtns=[];
  for(const s of v.steps){const b=btn(nav,s.label,()=>go(s.id));navBtns.push([s.id,b])}
  const heading=add(root,"h5","guided-heading");heading.tabIndex=-1;
  const prompt=add(root,"p","guided-prompt"),area=add(root,"div","guided-area"),status=add(root,"p","guided-status");status.setAttribute("role","status");status.setAttribute("aria-live","polite");
  const controls=add(root,"div","guided-controls"),prev=btn(controls,say("まえへ","前へ"),()=>move(-1)),next=btn(controls,say("つぎへ","次へ"),()=>move(1));
  link(controls,say("ふりかえり シート","振り返りシート"),v.worksheet);
  if(v.tools.length){const tools=add(root,"div","guided-tool-links");add(tools,"h5","","観察・比較に使う道具");add(tools,"p","small","道具は別タブで開きます。この画面の選択は自動転送しません。");if(v.toolNote)add(tools,"p","small",v.toolNote);for(const t of v.tools)link(tools,t.label,t.href,true);}
  add(root,"p","small",say("えらんだことは この がめんだけ。ほかの がめんに うつると きえるよ。うまい・へたの はんていは しないよ。","選択はこの画面内だけのメモです。別の教材・ページには保存されません。運動の上手・下手や成績を判定しません。"));
  if(p.source){const refs=add(root,"details","guided-source");add(refs,"summary","",say("せんせいと しりょうを みる","先生と参考資料を確認する"));link(refs,p.source.title,p.source.url,true);add(refs,"p","small",p.hasVideo?"種目全体の参考動画リンクは下の資料欄にあります。該当場面・実再生は先生が事前に確認してください。":"この教材には専用動画が登録されていません。先生の見本や資料を使います。");add(refs,"p","small","指導内容は監修前の学習例です。")}
  const selected=[];
  function choiceGroup(list,kind,label){const g=group(area,label);for(const o of list){const b=btn(g,o.label,()=>{state=M.transition(state,{type:kind,value:o.id});update()});selected.push({kind,id:o.id,b});}}
  function update(){const d=M.view(state);for(const [id,b] of navBtns)b.setAttribute("aria-pressed",String(id===state.step));for(const o of selected)o.b.setAttribute("aria-pressed",String(state[o.kind]===o.id));const i=d.steps.findIndex(x=>x.id===state.step);prev.disabled=i===0;next.disabled=i===d.steps.length-1;
    if(state.step==="observe")status.textContent=d.selectedExample?.text||say("みえたことを ひとつ えらぼう。わからなければ せんせいに きこう。","観察する場面を選び、見えた事実を根拠にしよう。");
    if(state.step==="choose")status.textContent=d.selectedChoice?.text||say("じぶんに あうことを せんせいと えらぼう。","観察の根拠をもとに先生・仲間と課題を選ぼう。");
    if(state.step==="reflect")status.textContent=(d.selectedFeeling?say("きょう： ","観察の振り返り： ")+d.selectedFeeling.label+"。":say("きょうの きもちを えらぼう。","観察結果を振り返ろう。"))+(d.selectedNext?say(" つぎ： "," 次の課題： ")+d.selectedNext.label+"。":say(" つぎの ことも えらべるよ。"," 次に確かめることも選べます。"));
  }
  function render(focus=false){const d=M.view(state);area.replaceChildren();selected.length=0;
    if(state.step==="observe"){heading.textContent=say("なにを みる？","どの場面を観察する？");prompt.textContent=d.observe;add(area,"p","",d.examplePrompt);choiceGroup(d.examples,"example",say("みえた ばめん","観察する場面"));}
    if(state.step==="choose"){heading.textContent=say("なにを してみる？","根拠から課題を選ぶ");prompt.textContent=d.practice;choiceGroup(d.choices,"choice",say("じぶんの かだい","選ぶ課題"));}
    if(state.step==="reflect"){heading.textContent=say("なにに きづいた？","観察した事実と次の課題");prompt.textContent=d.reflect;choiceGroup(d.feelings,"feeling",say("きょうの ふりかえり","観察の振り返り"));add(area,"h6","",say("つぎは どうする？","次に何を確かめる？"));choiceGroup(d.nexts,"next",say("つぎの いっぽ","次の課題"));}
    update();if(focus)heading.focus({preventScroll:true});
  }
  function go(id){if(id===state.step)return;state=M.transition(state,{type:"step",value:id});render(true);}
  function move(n){const d=M.view(state),i=d.steps.findIndex(x=>x.id===state.step)+n;if(d.steps[i])go(d.steps[i].id);}
  render();return root;
}
// Preserve the detailed card's existing print view even when the disclosure is closed.
let printPanel=null;
window.addEventListener("beforeprint",()=>{const p=document.getElementById("guided-detail");if(p&&!p.open){p.open=true;printPanel=p;}});
window.addEventListener("afterprint",()=>{if(printPanel){printPanel.open=false;printPanel=null;}});
globalThis.TAIKU_GUIDED_LEARNING_VIEW={mount};
})();
