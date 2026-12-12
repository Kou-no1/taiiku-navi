(()=>{"use strict";
const D=globalThis.TAIKU_MORE;
const CUES={
"more-d01":{name:"動物の動き",prompt:"動物の特徴を、速さ・大きさなどで表そう。",start:["small","slow","front","solo"]},
"more-d02":{name:"リズムの変化",prompt:"手拍子や小さな動きを、速さの違いで表そう。",start:["small","steady","front","solo"]},
"more-d03":{name:"まねっこ",prompt:"友達の工夫を見つけて、同じ動きと違う動きを考えよう。",start:["small","steady","front","together"]},
"more-d04":{name:"探検の場面",prompt:"探検の始まり、発見、終わりを表現しよう。",start:["medium","slow","front","solo"]},
"more-d05":{name:"リズムダンス",prompt:"同じ動きでも速さを変えると印象がどう変わる？",start:["medium","steady","front","together"]},
"more-d06":{name:"動きの変化",prompt:"大きさ・高さ・方向・速さを変えて比べよう。",start:["medium","steady","front","solo"]},
"more-d07":{name:"激しい感じ",prompt:"速さや大きさの対比で、題材の感じを伝えよう。",start:["medium","slow","front","together"]},
"more-d08":{name:"群の表現",prompt:"仲間と同時に動く、時間差で動くなどを比べよう。",start:["medium","steady","front","together"]},
"more-d09":{name:"交流と踊り",prompt:"学校で選んだ踊りの交流や方向の工夫を観察しよう。",start:["small","steady","front","together"]},
"more-d10":{name:"創作ダンス",prompt:"始め・変化・終わりを使って、伝えたい題材を構成しよう。",start:["medium","slow","front","solo"]},
"more-d11":{name:"現代的なリズム",prompt:"自分らしい動きと仲間との関係を組み合わせよう。",start:["medium","steady","front","together"]},
"more-d12":{name:"踊りと文化",prompt:"資料で見た踊りの特徴と交流を考えよう。",start:["small","steady","front","together"]},
"more-d13":{name:"作品の構成",prompt:"観客に伝えたいことを、3場面の対比で表そう。",start:["medium","slow","front","solo"]},
"more-d14":{name:"多様な表現",prompt:"座った動き・小さな動き・観察なども作品に生かそう。",start:["small","steady","front","together"]}
};
const AXES=[
{id:"size",label:"動きの大きさ",options:[["small","小さく"],["medium","ふつう"],["large","大きく（無理のない範囲）"]]},
{id:"speed",label:"速さ",options:[["slow","ゆっくり"],["steady","一定"],["quick","少し速く"]]},
{id:"direction",label:"向き",options:[["front","前"],["side","横"],["free","自由"]]},
{id:"relation",label:"仲間との関係",options:[["solo","一人ずつ"],["together","同時"],["delay","時間差"]]},
{id:"height",label:"高さ・姿勢",options:[["seated","座った姿勢"],["low","低い位置の動き"],["comfortable","自分に合う高さ"]]}
];
const PHASES=["始め","変化","終わり"],PARTS=[{id:"move",label:"動きで表現する"},{id:"clap",label:"手拍子や小さな動き"},{id:"observe",label:"観察・構成を考える"}],card=id=>D.cards.find(x=>x.id===id&&x.domain==="dance"),cfg=id=>Object.hasOwn(CUES,id)&&card(id)?CUES[id]:null;
function targets(){return Object.keys(CUES)}
function scene(values){return Object.fromEntries(AXES.map((a,i)=>[a.id,values[i]||"comfortable"]))}
function initial(id){const c=cfg(id);if(!c)throw Error("表現教材が不正です");const a=scene([...c.start,"comfortable"]),b={...a,size:a.size==="small"?"medium":"small",speed:a.speed==="slow"?"steady":"slow"},end={...a,speed:"slow",size:"small"};return {card:id,active:0,part:"observe",scenes:[a,b,end]}}
function valid(s){return !!s&&!!cfg(s.card)&&Number.isInteger(s.active)&&s.active>=0&&s.active<3&&PARTS.some(x=>x.id===s.part)&&Array.isArray(s.scenes)&&s.scenes.length===3&&s.scenes.every(v=>v&&Object.keys(v).length===AXES.length&&AXES.every(a=>a.options.some(([id])=>id===v[a.id])))}
function transition(s,a){if(!valid(s)||!a)throw Error("表現の状態が不正です");switch(a.type){
case "scene":if(!Number.isInteger(a.value)||a.value<0||a.value>2)throw Error("場面が不正です");return {...s,active:a.value};
case "set":{const axis=AXES.find(x=>x.id===a.axis);if(!axis||!axis.options.some(([id])=>id===a.value))throw Error("表現の選択が不正です");return {...s,scenes:s.scenes.map((v,i)=>i===s.active?{...v,[a.axis]:a.value}:v)}}
case "copy":if(!Number.isInteger(a.from)||a.from<0||a.from>2)throw Error("複製元が不正です");return {...s,scenes:s.scenes.map((v,i)=>i===s.active?{...s.scenes[a.from]}:v)};
case "part":if(!PARTS.some(x=>x.id===a.value))throw Error("役割が不正です");return {...s,part:a.value};
case "reset":return initial(s.card);default:throw Error("操作が不正です")}}
function view(s){if(!valid(s))throw Error("表現の状態が不正です");const c=cfg(s.card),d=card(s.card);const label=(a,v)=>a.options.find(([id])=>id===v)[1];const current=s.scenes[s.active],previous=s.active>0?s.scenes[s.active-1]:null;
return {title:d.title,theme:c.name,prompt:c.prompt,scenes:s.scenes.map((v,i)=>({index:i,label:PHASES[i],values:AXES.map(a=>({id:a.id,label:a.label,value:label(a,v[a.id])}))})),active:s.active,axes:AXES.map(a=>({id:a.id,label:a.label,options:a.options.map(([id,label])=>({id,label})),selected:current[a.id]})),changes:previous?AXES.filter(a=>previous[a.id]!==current[a.id]).map(a=>a.label+"："+label(a,previous[a.id])+" → "+label(a,current[a.id])):[],part:PARTS.find(x=>x.id===s.part).label,parts:PARTS.map(x=>({...x})),rhythmHref:"rhythm.html?activity="+encodeURIComponent(s.card),safety:d.safety,notice:"これは作品づくりの計画カードです。動きの実演・正しいフォーム・音楽の再生ではありません。伝え方に一つの正解はありません。学校で選ぶ踊りの決まりは先生の資料で確認し、座位・小さな動き・観察を尊重しましょう。記録は画面を閉じると消えます。"}}
globalThis.TAIKU_DANCE_STUDIO={targets,has:id=>!!cfg(id),initial,valid,transition,view};
})();