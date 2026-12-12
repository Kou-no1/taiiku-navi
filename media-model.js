(()=>{"use strict";
const C=globalThis.TAIKU_CATALOG,registry=globalThis.TAIKU_MEDIA_REVIEW||{};
const pending=()=>({reachability:"unverified",playback:"unverified",embedding:"unverified",alignment:"unverified",checkedAt:null,environment:null,verifiedScenes:[],usage:"external-link"});
function review(id){const v=C.videos.find(x=>x.id===id);if(!v)return null;const entry=Object.prototype.hasOwnProperty.call(registry,id)?registry[id]:null;const valid=entry&&entry.url===v.url;
// Initial ledger is deliberately conservative: evidence validation must be implemented before any confirmed status is exposed.
return {...pending(),id:v.id,url:v.url,title:v.title,provider:v.provider,year:v.year,grades:[...v.grades],legacySourceNote:v.verification||"",related:[...v.related],registered:!!valid};}
function forCard(id){const card=C.cards.find(x=>x.id===id&&x.kind==="card");if(!card)return null;return {cardId:card.id,title:card.title,observation:card.summary,fallbackHref:card.href,media:card.videoKey?review(card.videoKey):null};}
function summary(){return {total:C.videos.length,registered:C.videos.filter(v=>review(v.id).registered).length,playbackConfirmed:0,embeddingConfirmed:0,sceneConfirmed:0};}
function label(id){return review(id)?"外部動画リンクあり・再生／該当場面は未確認":"動画未登録";}
globalThis.TAIKU_MEDIA={review,forCard,summary,label};
})();
