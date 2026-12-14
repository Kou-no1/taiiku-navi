(()=>{"use strict";
const C=globalThis.TAIKU_CATALOG,P=globalThis.TAIKU_PRACTICE;
function routes(id,grade){const card=C.cards.find(c=>c.id===id);if(!card)return [];const L=globalThis.TAIKU_LEARNING_ROUTE,href=L.material(card,grade);
const out=[{label:"学習教材を開く",href}],[type,key]=id.split(":");const p=P.profiles.find(p=>p.type===type&&p.cardId===key);
if(p)out.push({label:"つまずき・今日の一歩",href:L.withGrade("practice.html?id="+encodeURIComponent(p.id),grade,card)});
if(type==="apparatus")out.push({label:"動画をくらべる",href:"compare.html?skill="+encodeURIComponent(key)});
if(type==="movement"){const m=globalThis.TAIKU_MOVEMENT.cards.find(c=>c.id===key);if(m?.tool)out.push({label:"計測を開く",href:"measure.html?mode="+encodeURIComponent(m.tool)+"&activity="+encodeURIComponent(key)});out.push({label:"動画をくらべる",href:"compare.html?movement="+encodeURIComponent(key)})}
if(type==="ball")out.push({label:"作戦ボード",href:"tactics.html?activity="+encodeURIComponent(key)},{label:"動画をくらべる",href:"compare.html?ball="+encodeURIComponent(key)});
if(type==="more"&&card.domain==="dance")out.push({label:"リズム工房",href:"rhythm.html?activity="+encodeURIComponent(key)},{label:"動画をくらべる",href:"compare.html?more="+encodeURIComponent(key)});
if(card.kind==="card")out.push({label:"ふり返りシート",href:L.withGrade("reflection.html?card="+encodeURIComponent(card.id)+"#sheet",grade,card)});
return out.map(r=>({...r,href:L.withGrade(r.href,grade,card)}))}
const labels=["準備・安全確認","見本を観察する","自分の課題を選ぶ","試す・見比べる","振り返り・片付け"];function stageLabel(e){return labels.find(l=>e.note.startsWith(l+"："))||null}
const finite=n=>typeof n==="number"&&Number.isFinite(n);
function matchedPreset(plan){const packs=globalThis.TAIKU_LESSON_PACK_MODEL;return packs?.list().find(d=>JSON.stringify(packs.preset(d.id))===JSON.stringify(plan))?.id||null}
function presetStage(s){const packs=globalThis.TAIKU_LESSON_PACK_MODEL,d=s.presetId&&packs?.get(s.presetId);return d&&packs.valid(d)?d.steps[s.index]||null:null}
function stageRoutes(s){const e=s.plan.entries[s.index],card=C.cards.find(c=>c.id===e.id),ordinary=routes(e.id,s.plan.grade),packs=globalThis.TAIKU_LESSON_PACK_MODEL,d=s.presetId&&packs?.get(s.presetId),step=presetStage(s),out=[];if(step&&d)for(const a of [step.primary,step.secondary].filter(Boolean))out.push({label:a.label,href:packs.contextHref(a.href,d)});out.push(...ordinary);if(card.kind==="card")out.push({label:"掲示・手元教材を印刷",href:globalThis.TAIKU_LEARNING_ROUTE.withGrade("poster.html?id="+encodeURIComponent(card.id),s.plan.grade,card)});return out.filter((a,i)=>out.findIndex(x=>x.href===a.href)===i)}
function create(plan){const p=C.plan(plan);if(!p.entries.length)throw Error("教材を1件以上追加してください");return {plan:p,presetId:matchedPreset(p),index:0,elapsed:p.entries.map(()=>0),visited:p.entries.map((_,i)=>i===0),startedAt:null,finished:false}}
function elapsed(s,now){const e=[...s.elapsed];if(s.startedAt!==null&&finite(now))e[s.index]+=Math.max(0,now-s.startedAt);return e}
function pause(s,now){return s.startedAt===null?s:{...s,elapsed:elapsed(s,now),startedAt:null}}
function start(s,now){return s.finished||s.startedAt!==null||!finite(now)?s:{...s,startedAt:now}}
function go(s,i,now){if(s.finished||!Number.isInteger(i)||i<0||i>=s.plan.entries.length||i===s.index)return s;const n=pause(s,now),visited=[...n.visited];visited[i]=true;return {...n,index:i,visited}}
function finish(s,now){return {...pause(s,now),finished:true}}
function reopen(s){return {...s,finished:false}}
function summary(s,now){const e=elapsed(s,now),planned=s.plan.entries.map(x=>x.minutes*60000),total=e.reduce((a,b)=>a+b,0),target=planned.reduce((a,b)=>a+b,0);return {elapsed:e,planned,total,target,remaining:planned[s.index]-e[s.index],totalRemaining:target-total,visited:s.visited.filter(Boolean).length}}
function clock(ms){if(!finite(ms))return "—";const n=Math.floor(Math.abs(ms)/1000);return String(Math.floor(n/60)).padStart(2,"0")+":"+String(n%60).padStart(2,"0")}
function countdown(ms){if(!finite(ms))return "—";return (ms<0?"+":"")+clock(ms<0?Math.abs(ms):Math.ceil(ms/1000)*1000)}
globalThis.TAIKU_CLASS_RUN={create,elapsed,pause,start,go,finish,reopen,summary,clock,countdown,routes,stageLabel,matchedPreset,presetStage,stageRoutes};
})();