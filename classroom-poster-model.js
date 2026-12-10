(()=>{"use strict";
const C=globalThis.TAIKU_CATALOG,P=globalThis.TAIKU_POSTER,R=globalThis.TAIKU_PRACTICE,M=globalThis.TAIKU_PRACTICE_MODEL,A=globalThis.TAIKU_CARD_ART_MODEL;
const SOURCES={apparatus:globalThis.TAIKU_APPARATUS,movement:globalThis.TAIKU_MOVEMENT,ball:globalThis.TAIKU_BALL,more:globalThis.TAIKU_MORE};
const MAX=24,FORMATS=[{id:"a3",label:"A3横・掲示用"},{id:"a4",label:"A4縦・手元用"}],KINDS=["all","activity","practice"];
const baseCards=C.cards.filter(c=>c.kind==="card"),cardById=id=>baseCards.find(c=>c.id===id),profileById=id=>R.profiles.find(p=>p.id===id),domain=id=>C.domains.find(d=>d.id===id),gradeText=gs=>C.gradesText(gs);
const sourceCard=c=>{const [type,id]=c.id.split(":");return SOURCES[type]?.cards.find(v=>v.id===id)};
const plainSafety="先生が器具・マット・補助・活動場所を確認する。単独で回転・逆さ姿勢・跳躍を行わない。痛みや不安があれば中止し、見学も選ぶ。";
function entries(){return [...R.profiles.map(p=>{const c=cardById(p.type+":"+p.cardId),d=domain(c.domain);return {id:"practice:"+p.id,kind:"practice",title:p.title,reading:c.reading,domain:d.id,domainTitle:d.title,grades:[...c.grades],href:"practice.html?id="+encodeURIComponent(p.id),summary:p.aim}}),...baseCards.map(c=>({id:c.id,kind:"activity",title:c.title,reading:c.reading,domain:c.domain,domainTitle:domain(c.domain).title,grades:[...c.grades],href:c.href,summary:c.summary}))]}
function get(id){const row=entries().find(e=>e.id===id);if(!row)return null;
if(row.kind==="practice"){const id0=id.slice(9),p=P.poster(id0),profile=profileById(id0),card=cardById(profile.type+":"+profile.cardId),visual=p.visuals[0];return {...row,grade:gradeText(row.grades),aim:p.aim,observe:p.phases.map(x=>({label:x.label,text:x.text})),tasks:p.choices.map(x=>({label:x.issue,text:x.action})),question:"今日、見つけたことと次に確かめたいことは？",safety:p.safety,review:p.review,visual:visual?{path:visual.web.path,alt:visual.alt,width:visual.web.width,height:visual.web.height,caption:"生成イラスト・台帳上の公開条件確認済み。実演映像ではありません。"}:null,imageStatus:p.status,sourceIds:[],cardHref:card.href}}
const c=cardById(id),data=sourceCard(c),asset=A?.published(id),v=asset?.detail||asset?.thumbnail;return {...row,grade:gradeText(row.grades),aim:data.focus,observe:[{label:"見る・知る",text:data.observe},{label:"考える",text:data.question},{label:"学習する",text:data.practice}],tasks:[],question:data.question,safety:data.safety||plainSafety,review:"教師が学年・活動場所・用具・資料・体調を確認。掲示前に内容を確認してください。",visual:v?{path:v.path,alt:asset.alt,width:v.width,height:v.height,caption:"種目識別用の生成イラスト。実技の見本ではありません。"}:null,imageStatus:asset?"台帳上の公開条件確認済み":"確認済み画像なし・文字教材",sourceIds:[...(data.sourceIds||[data.sourceId].filter(Boolean))],cardHref:c.href}}
function filter({kind="all",grade=0,domain:domainId="all",q=""}={}){if(!KINDS.includes(kind)||!Number.isInteger(grade)||grade<0||grade>9||(domainId!=="all"&&!domain(domainId)))return [];const terms=C.normalize(q).trim().split(/\s+/).filter(Boolean);return entries().filter(e=>(kind==="all"||kind===e.kind)&&(grade===0||e.grades.includes(grade))&&(domainId==="all"||e.domain===domainId)&&terms.every(t=>C.normalize([e.title,e.reading,e.domainTitle,e.summary].join(" ")).includes(t)))}
function select(ids){if(!Array.isArray(ids))return [];const allowed=new Set(entries().map(e=>e.id));return [...new Set(ids)].filter(id=>allowed.has(id)).slice(0,MAX)}
function priority(){return select(P.priority.map(id=>"practice:"+id))}
function initial(id){const direct=typeof id==="string"&&get(id)?id:typeof id==="string"&&profileById(id)?"practice:"+id:null;return {ids:direct?[direct]:priority(),format:"a3",illustrated:true}}
function valid(s){return !!s&&Array.isArray(s.ids)&&JSON.stringify(s.ids)===JSON.stringify(select(s.ids))&&FORMATS.some(f=>f.id===s.format)&&typeof s.illustrated==="boolean"}
function transition(s,a){if(!valid(s)||!a)throw Error("掲示カードの選択が不正です");switch(a.type){
case "toggle":if(!get(a.id))throw Error("教材が不正です");return {...s,ids:s.ids.includes(a.id)?s.ids.filter(x=>x!==a.id):select([...s.ids,a.id])};
case "add":if(!Array.isArray(a.ids))throw Error("追加教材が不正です");return {...s,ids:select([...s.ids,...a.ids])};
case "replace":if(!Array.isArray(a.ids))throw Error("教材リストが不正です");return {...s,ids:select(a.ids)};
case "move":{const i=s.ids.indexOf(a.id),j=i+a.delta;if(i<0||![-1,1].includes(a.delta)||j<0||j>=s.ids.length)return s;const ids=[...s.ids];[ids[i],ids[j]]=[ids[j],ids[i]];return {...s,ids}}
case "format":if(!FORMATS.some(f=>f.id===a.value))throw Error("用紙が不正です");return {...s,format:a.value};
case "illustrated":if(typeof a.value!=="boolean")throw Error("表示設定が不正です");return {...s,illustrated:a.value};
default:throw Error("操作が不正です")}}
function printSpec(id){const f=FORMATS.find(x=>x.id===id);if(!f)throw Error("用紙が不正です");return id==="a3"?{...f,page:"A3 landscape",widthMm:420,heightMm:297,marginMm:9}:{...f,page:"A4 portrait",widthMm:210,heightMm:297,marginMm:9}}
function formats(){return FORMATS.map(x=>({...x}))}
globalThis.TAIKU_CLASSROOM_POSTER={MAX,entries,get,filter,select,priority,initial,valid,transition,formats,printSpec};
})();