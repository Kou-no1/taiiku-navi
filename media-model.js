(()=>{"use strict";
const C=globalThis.TAIKU_CATALOG,registry=globalThis.TAIKU_MEDIA_REVIEW||{};
const kinds=Object.freeze(["reachability","playback","embedding"]);
const own=(o,k)=>Object.prototype.hasOwnProperty.call(o||{},k);
const plain=o=>!!o&&typeof o==="object"&&!Array.isArray(o);
const bounded=(s,max=500)=>typeof s==="string"&&s.trim().length>0&&s.length<=max;
const clean=s=>s.trim();
function today(){const d=new Date();return String(d.getFullYear()).padStart(4,"0")+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");}
function dateValid(s){if(typeof s!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(s)||s<"2000-01-01")return false;const d=new Date(s+"T00:00:00Z");return Number.isFinite(d.getTime())&&d.toISOString().slice(0,10)===s&&s<=today();}
const video=id=>C.videos.find(v=>v.id===id)||null;
const pending=()=>({reachability:"unverified",playback:"unverified",embedding:"unverified",alignment:"unverified",checkedAt:null,environment:null,verifiedScenes:[],usage:"external-link",evidence:{}});
function evidence(e){if(!plain(e)||!["confirmed","failed"].includes(e.status)||!dateValid(e.checkedAt)||!bounded(e.environment,160)||!bounded(e.note))throw Error("確認結果には日付・環境・具体的な確認メモが必要です。");return {status:e.status,checkedAt:e.checkedAt,environment:clean(e.environment),note:clean(e.note)};}
function candidate(input){
  if(!plain(input)||input.schemaVersion!==1||input.kind!=="media-review-candidate"||own(input,"approval"))throw Error("確認候補の形式が違います。");
  const v=video(input.videoId);
  if(!v||input.url!==v.url||!plain(input.evidence)||!Array.isArray(input.scenes))throw Error("動画ID・URL・確認内容を照合してください。");
  const ev={};
  for(const k of Object.keys(input.evidence)){if(!kinds.includes(k))throw Error("未定義の確認項目です。");ev[k]=evidence(input.evidence[k]);}
  if(!Object.keys(ev).length)throw Error("少なくとも1つの確認結果を入力してください。");
  if(input.scenes.length>100)throw Error("場面の件数が多すぎます。");
  const seen=new Set(),scenes=input.scenes.map(s=>{
    if(!plain(s)||ev.playback?.status!=="confirmed")throw Error("場面の確認には再生確認が必要です。");
    const card=C.cards.find(c=>c.id===s.cardId&&c.kind==="card");
    if(!card||!v.related.includes(card.id)||card.videoKey!==v.id||!Number.isInteger(s.grade)||!card.grades.includes(s.grade)||!v.grades.includes(s.grade))throw Error("対象教材と学年が一致しません。");
    if(!dateValid(s.checkedAt)||s.checkedAt<ev.playback.checkedAt||!bounded(s.environment,160)||!bounded(s.note))throw Error("場面の確認日・環境・見えた事実を入力してください。");
    const noTime=s.startSec===null&&s.endSec===null;
    if(!noTime&&(!Number.isFinite(s.startSec)||!Number.isFinite(s.endSec)||s.startSec<0||s.endSec<=s.startSec||s.endSec>86400))throw Error("時間位置は未設定、または開始・終了の秒数を正しく入力してください。");
    const key=card.id+":"+s.grade;if(seen.has(key))throw Error("同じ教材・学年の場面が重複しています。");seen.add(key);
    return {cardId:card.id,grade:s.grade,checkedAt:s.checkedAt,environment:clean(s.environment),note:clean(s.note),startSec:s.startSec,endSec:s.endSec};
  });
  return {schemaVersion:1,kind:"media-review-candidate",videoId:v.id,url:v.url,evidence:ev,scenes};
}
// Candidate exports never count as published review. Only a separately accepted,
// repository-managed record with matching ID and URL can supply evidence.
// This validates structure, not the truth of a human's observations.
function evaluate(id,entry){
  const v=video(id),result=pending();if(!v||!plain(entry)||entry.url!==v.url||entry.kind!=="media-review-accepted")return result;
  try{
    const a=entry.approval;if(!plain(a)||a.decision!=="accepted"||!dateValid(a.checkedAt)||!bounded(a.note))return result;
    const c=candidate(entry.candidate);if(c.videoId!==id||c.url!==v.url)return result;
    if([...Object.values(c.evidence),...c.scenes].some(e=>e.checkedAt>a.checkedAt))return result;
    for(const k of kinds)if(own(c.evidence,k))result[k]=c.evidence[k].status;
    result.evidence=c.evidence;result.verifiedScenes=c.scenes;result.alignment=c.scenes.length?"confirmed":"unverified";
    result.checkedAt=a.checkedAt;result.environment=c.evidence.playback?.environment||null;return result;
  }catch(e){return pending();}
}
function review(id){const v=video(id);if(!v)return null;const entry=own(registry,id)?registry[id]:null;
  return {...evaluate(id,entry),id:v.id,url:v.url,title:v.title,provider:v.provider,year:v.year,grades:[...v.grades],legacySourceNote:v.verification||"",related:[...v.related],registered:!!(entry&&entry.url===v.url)};}
function sceneFor(id,grade){if(!Number.isInteger(grade))return null;const card=C.cards.find(c=>c.id===id&&c.kind==="card");if(!card?.videoKey)return null;return review(card.videoKey)?.verifiedScenes.find(s=>s.cardId===id&&s.grade===grade)||null;}
function forCard(id,grade){const card=C.cards.find(x=>x.id===id&&x.kind==="card");if(!card)return null;return {cardId:card.id,title:card.title,observation:card.summary,fallbackHref:card.href,media:card.videoKey?review(card.videoKey):null,scene:sceneFor(id,grade)};}
function summary(){const r=C.videos.map(v=>review(v.id));return {total:r.length,registered:r.filter(v=>v.registered).length,playbackConfirmed:r.filter(v=>v.playback==="confirmed").length,embeddingConfirmed:r.filter(v=>v.embedding==="confirmed").length,sceneConfirmed:r.filter(v=>v.alignment==="confirmed").length};}
function label(id){const r=review(id);if(!r)return "動画未登録";return (r.playback==="confirmed"?"再生の確認記録あり":r.playback==="failed"?"再生できなかった確認記録あり":"外部動画リンクあり・再生未確認")+"／"+(r.alignment==="confirmed"?"一部教材・学年の場面確認記録あり":"該当場面は未確認");}
function coverage(){return Array.from({length:9},(_,i)=>{const grade=i+1,cards=C.cards.filter(c=>c.kind==="card"&&c.grades.includes(grade));return {grade,materials:cards.length,linked:cards.filter(c=>!!c.videoKey&&!!video(c.videoKey)).length,sceneConfirmed:cards.filter(c=>!!sceneFor(c.id,grade)).length};});}
// Link registration only: no claim of suitability, review or reachability.
function sourceRefs(card){
  const fields={apparatus:globalThis.TAIKU_APPARATUS,movement:globalThis.TAIKU_MOVEMENT,ball:globalThis.TAIKU_BALL,more:globalThis.TAIKU_MORE};
  const [type,id]=card.id.split(":"),d=fields[type],raw=d?.cards.find(c=>c.id===id);
  const keys=Array.isArray(raw?.sourceIds)?raw.sourceIds:raw?.sourceId?[raw.sourceId]:[];
  return [...new Set(keys)].flatMap(key=>{const s=d?.sources?.[key];return s&&typeof s.url==="string"&&/^https:\/\//.test(s.url)?[{id:key,title:s.title||s.name||key,url:s.url,verification:s.verification||"未確認"}]:[];});
}
function coverageDetails(grade,domain){
  if(!Number.isInteger(grade)||grade<1||grade>9||!C.domains.some(d=>d.id===domain))return [];
  return C.cards.filter(c=>c.kind==="card"&&c.grades.includes(grade)&&c.domain===domain).map(c=>{
    const refs=sourceRefs(c),r=c.videoKey?review(c.videoKey):null,linked=!!(r&&r.grades.includes(grade)&&r.related.includes(c.id)),scene=linked?sceneFor(c.id,grade):null;
    const status=scene?"scene-record":linked?"video-pending":refs.length?"reference-only":"missing-reference";
    return {cardId:c.id,title:c.title,grade,domain,href:c.href,status,videoId:linked?r.id:null,playback:linked?r.playback:null,hasReference:refs.length>0,references:refs};
  });
}
function coverageMatrix(){return Array.from({length:9},(_,i)=>i+1).flatMap(grade=>C.domains.map(d=>{
  const rows=coverageDetails(grade,d.id);
  return {grade,domain:d.id,total:rows.length,sceneConfirmed:rows.filter(r=>r.status==="scene-record").length,videoPending:rows.filter(r=>r.status==="video-pending").length,referenceOnly:rows.filter(r=>r.status==="reference-only").length,missingReference:rows.filter(r=>r.status==="missing-reference").length,referenceRegistered:rows.filter(r=>r.hasReference).length};
}));}
globalThis.TAIKU_MEDIA={review,forCard,sceneFor,summary,label,candidate,evaluate,coverage,coverageDetails,coverageMatrix};
})();
