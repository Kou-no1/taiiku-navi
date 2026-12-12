(()=>{"use strict";
const M=globalThis.TAIKU_STEP_FOCUS;
function add(p,t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;p.append(e);return e}
function btn(p,l,fn){const e=add(p,"button","",l);e.type="button";e.addEventListener("click",fn);return e}
function group(p,label){const e=add(p,"div","sf-buttons");e.setAttribute("role","group");e.setAttribute("aria-label",label);return e}

// v53: compact observation preview, derived from the existing study link.
function drawPreview(parent,p){
  parent.replaceChildren();
  parent.hidden=!p;
  if(!p)return;
  add(parent,"figcaption","sf-preview-title",p.title);
  if(p.kind==="points"){
    const board=add(parent,"div","sf-preview-board");
    board.setAttribute("aria-hidden","true");
    add(board,"div","sf-preview-axis",p.axis);
    add(board,"div","sf-preview-center");
    for(const pt of p.points){
      const dot=add(board,"span","sf-preview-dot "+pt.role,pt.short);
      dot.style.left=(10+pt.x*.8)+"%";dot.style.top=(14+pt.y*.72)+"%";
    }
    const accessible=p.points.map(pt=>pt.label).join("・");
    add(parent,"p","sf-preview-legend",p.legend+"（"+accessible+"）");
    if(p.description)add(parent,"p","sf-preview-description",p.description);
  }else if(p.kind==="sequence"){
    const line=add(parent,"ol","sf-preview-sequence");
    for(const [i,label] of p.labels.entries()){
      const li=add(line,"li",i===p.active?"active":"");
      if(i===p.active)li.setAttribute("aria-current","step");
      add(li,"span","sf-preview-number",String(i+1));
      add(li,"strong","",label);
    }
  }else if(p.kind==="parts"){
    const parts=add(parent,"div","sf-preview-parts");
    for(const pt of p.items)add(parts,"span","sf-preview-part "+pt.role,pt.label);
    add(parent,"p","sf-preview-legend","支える部位の組み合わせ");
  }else if(p.kind==="grip"){
    const box=add(parent,"div","sf-preview-grip");
    add(box,"strong","",p.direction);
    add(box,"div","sf-preview-bar");
    add(box,"p","",p.thumb);
  }else if(p.kind==="facts"){
    const rows=add(parent,"div","sf-preview-facts");
    for(const item of p.items){
      const row=add(rows,"div","sf-preview-fact");
      add(row,"span","",item.label);add(row,"strong","",item.text);
    }
  }
  add(parent,"p","sf-preview-note","観察する位置や場面の模式表示。実際の姿勢・距離・タイミングの見本ではありません。");
}

function mount(parent,skill,options={}){if(!M.compatible(skill))return null;const restore=options.initialState?.skillId===skill.id&&M.valid(options.initialState);let s=restore?{...options.initialState}:M.initial(skill.id);const root=add(parent,"section","section sf-panel");root.setAttribute("aria-label","ステップ観察ナビ");add(root,"h2","section-title","いま見る動き");const v=M.view(s);const panel=add(root,"div","sf-focus");panel.setAttribute("role","status");const tag=add(panel,"small","sf-stage-tag"),title=add(panel,"h3",""),cue=add(panel,"p","sf-cue"),diagram=add(panel,"div","sf-position");diagram.hidden=true;
const example=group(panel,"開脚前転の位置関係");example.hidden=true;let comparison=restore&&v.step.id==="mat-kaikyaku:04"&&s.comparison==="outside"?"outside":"inside";
const compButtons=[["inside",btn(example,"脚の間に両手",()=>chooseComparison("inside"))],["outside",btn(example,"脚の外側に両手",()=>chooseComparison("outside"))]];
const compText=add(panel,"p","sf-position-text");compText.hidden=true;
const previewFigure=add(panel,"figure","sf-preview");
const studyLink=add(root,"a","sf-study-link");studyLink.hidden=true;
const paging=group(root,"前後の段階");paging.className+=" sf-paging";
const prev=btn(paging,"← 前の段階",()=>change({type:"step",index:s.index-1})),next=btn(paging,"次の段階 →",()=>change({type:"step",index:s.index+1}));
const phases=group(root,"観察する段階");phases.className+=" sf-phase-grid";
const pb=v.steps.map(x=>{const b=btn(phases,"",()=>change({type:"step",index:x.index}));add(b,"strong","sf-number",String(x.index+1));add(b,"span","sf-mini-cue",x.cue);b.setAttribute("aria-label",(x.index+1)+"｜"+x.title+"｜"+x.cue);return [x.index,b]});
const go=btn(root,"この段階の詳しい説明・記録へ",()=>{if(options.onStepDetail?.(s.index))return;const target=document.getElementById("legacy-step-"+s.index);if(target){target.focus({preventScroll:true});target.scrollIntoView({block:"start"})}});go.className="sf-step-detail";
const issuePanel=add(root,"details","sf-issue-fold");add(issuePanel,"summary","","うまくいかないときは？");
const issues=group(issuePanel,"つまずき"),ib=v.issues.map(x=>[x.id,btn(issues,x.label,()=>{change({type:"issue",id:x.id});panel.tabIndex=-1;panel.focus({preventScroll:true});panel.scrollIntoView({block:"nearest"})})]);issuePanel.open=s.issue!==null;
const issueStatus=add(root,"p","sf-issue-status");issueStatus.setAttribute("role","status");issueStatus.hidden=true;
const link=add(root,"a","sf-link","学年別の観察教材を開く →");link.href=v.cardHref;
const media=add(root,"section","sf-media");media.setAttribute("aria-label","先生と見本を観察する");add(media,"h3","","見本・動画を確認する");const watchFocus=add(media,"p","sf-media-focus");const sourceLink=add(media,"a","sf-media-link"),sourceInfo=add(media,"p","sf-media-note");const supplement=add(media,"details","sf-media-supplement");add(supplement,"summary","","補足：旧課程の種目全体動画");const movieLink=add(supplement,"a","sf-media-link");for(const a of [movieLink,sourceLink]){a.target="_blank";a.rel="noopener noreferrer";a.referrerPolicy="no-referrer"}const movieInfo=add(supplement,"p","sf-media-note");
function renderMedia(r){media.hidden=!r;if(!r)return;watchFocus.textContent="いま見るところ："+r.focus;movieLink.hidden=!r.movie;if(r.movie){movieLink.href=r.movie.url;movieLink.textContent="▶ "+r.movie.title+"（旧課程・種目全体の外部動画）";movieInfo.textContent=r.movie.provider+"／"+r.movie.publishedYear+"年。"+r.movie.scope+"。"+r.notice}else{movieLink.removeAttribute("href");movieLink.textContent="";movieInfo.textContent=r.notice}sourceLink.href=r.source.url;sourceLink.textContent="技別動画資料を開く"+(r.source.page?"（"+r.source.page+"ページ目）":"");sourceInfo.textContent="2023年の資料で「"+r.source.indexLabel+"」を探そう。資料内の技をクリック、またはQRコードで視聴できます。個別のリンク先・再生は未確認です。";supplement.hidden=!r.movie}add(root,"p","sf-notice",v.notice);
function drawDiagram(){const show=M.view(s).step.id==="mat-kaikyaku:04";diagram.hidden=!show;example.hidden=!show;compText.hidden=!show;diagram.replaceChildren();if(!show)return;
add(diagram,"span","sf-center","体の中央");for(const [name,x,y,cls] of [["左足",24,68,"foot"],["右足",76,68,"foot"],["左手",comparison==="inside"?43:12,40,"hand"],["右手",comparison==="inside"?57:88,40,"hand"]]){const m=add(diagram,"span","sf-marker "+cls,name);m.style.left=x+"%";m.style.top=y+"%"}for(const [id,b] of compButtons)b.setAttribute("aria-pressed",String(id===comparison));compText.textContent=(comparison==="inside"?"両脚の間、股の近くに両手を着く指導例の位置関係。":"両手が脚の外側にある例。資料の股の近くの着手と比べよう。")+" これは位置の模式図で、手幅・距離や実技姿勢の見本ではありません。"}
// Keep comparison choice only in the parent page's observation state, alongside the stage.
function chooseComparison(value){comparison=value;options.onChange?.({...s,comparison});drawDiagram()}
function change(a){s=M.transition(s,a);comparison="inside";options.onChange?.({...s,comparison});render()}
function render(){const v=M.view(s);for(const [id,b] of ib)b.setAttribute("aria-pressed",String(id===s.issue));for(const [id,b] of pb)b.setAttribute("aria-pressed",String(id===s.index));tag.textContent="STEP "+(s.index+1)+" / "+v.steps.length;title.textContent=v.step.title;cue.textContent="注目："+v.step.cue;prev.disabled=s.index===0;next.disabled=s.index===v.steps.length-1;issueStatus.hidden=s.issue===null;issueStatus.textContent=s.issue===null?"":"選んだつまずき："+(v.issues.find(x=>x.id===s.issue)?.label||"");studyLink.hidden=!v.study;if(v.study){studyLink.href=v.study.href;studyLink.textContent=v.study.label+" →"}else{studyLink.removeAttribute("href");studyLink.textContent=""}renderMedia(v.references);drawDiagram();drawPreview(previewFigure,v.step.id==="mat-kaikyaku:04"?null:v.visual)}
render();return root}
globalThis.TAIKU_STEP_FOCUS_VIEW={mount};
})();
