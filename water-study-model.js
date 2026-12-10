(()=>{"use strict";
const D=globalThis.TAIKU_MORE;
const STROKES=[
{id:"crawl",name:"クロール",body:"うつ伏せを基本とする",arms:"左右の腕を交互に動かす",legs:"左右の脚を交互に動かす",observe:"手・足・呼吸の関係",question:"左右の腕の動きは交互かな、それとも同時かな？"},
{id:"breast",name:"平泳ぎ",body:"うつ伏せを基本とする",arms:"左右の腕を同時に動かす",legs:"左右の脚を同時に動かす",observe:"手足の動きと伸びる場面",question:"手足を動かす場面と伸びる場面にどんな違いがある？"},
{id:"back",name:"背泳ぎ",body:"仰向けを基本とする",arms:"左右の腕を交互に動かす",legs:"左右の脚を交互に動かす",observe:"体の向きと手足の動き",question:"クロールと比べて体の向きはどう違う？"},
{id:"fly",name:"バタフライ",body:"うつ伏せを基本とする",arms:"左右の腕を同時に動かす",legs:"左右の脚をそろえて動かす",observe:"左右の手足の動き",question:"クロールと比べ、左右の腕の関係はどう違う？"}
];
const TARGETS={
"more-w01":{kind:"water",focus:"水の中と陸上で動き方が違うこと",checks:["先生の合図と活動範囲に注目した","自分が安心できる参加方法を考えた"]},
"more-w02":{kind:"water",focus:"水面と体の位置",checks:["資料で水面と体の位置を見た","無理に顔をつけずに学ぶ方法を考えた"]},
"more-w03":{kind:"rules",focus:"入る前の人数確認・合図",checks:["合図を待つ理由を説明できた","危険を見つけたときに大人へ知らせることを確認した"]},
"more-w04":{kind:"water",focus:"浮く姿勢と進む方向",checks:["資料で体の向きに注目した","先生が決めた課題を確認した"]},
"more-w05":{kind:"water",focus:"水面と水中の姿勢の違い",checks:["姿勢の違いを資料で見つけた","息止め競争をしないことを確認した"]},
"more-w06":{kind:"water",focus:"呼吸の場面と体の向き",checks:["動画の呼吸に関わる場面に注目した","陸上で気づきを整理した"]},
"more-w07":{kind:"compare",ids:["crawl","breast"],first:"crawl"},
"more-w08":{kind:"compare",ids:["crawl","breast"],first:"breast"},
"more-w09":{kind:"rules",focus:"水辺の危険と大人への連絡",checks:["危険時に自分で水に入らないことを確認した","先生や監視者などに知らせることを確認した"]},
"more-w10":{kind:"compare",ids:["crawl","breast","back","fly"],first:"crawl"},
"more-w11":{kind:"compare",ids:["crawl","breast","back","fly"],first:"breast"},
"more-w12":{kind:"compare",ids:["crawl","breast","back","fly"],first:"back"},
"more-w13":{kind:"compare",ids:["crawl","breast","back","fly"],first:"fly"},
"more-w14":{kind:"compare",ids:["crawl","breast","back","fly"],first:"crawl"},
"more-w15":{kind:"compare",ids:["crawl","breast","back","fly"],first:"crawl"}
};
const AXES=[{id:"body",label:"体の向き"},{id:"arms",label:"腕の関係"},{id:"legs",label:"脚の関係"},{id:"observe",label:"観察のポイント"}],NEXT=[{id:"observe",label:"資料・見本をもう一度見る"},{id:"ask",label:"先生と課題を相談する"},{id:"rest",label:"休む・見学する"}];
const card=id=>D.cards.find(c=>c.id===id&&c.domain==="water"),get=id=>STROKES.find(x=>x.id===id),cfg=id=>Object.hasOwn(TARGETS,id)&&card(id)?TARGETS[id]:null;
function targets(){return Object.keys(TARGETS)}
function initial(id){const t=cfg(id);if(!t)throw Error("水泳教材が不正です");return {card:id,first:t.first||null,second:t.ids?.find(x=>x!==t.first)||null,axis:"body",checked:[],next:null}}
function items(s){const t=cfg(s.card);return (t.kind==="compare"?["選んだ泳法の特徴を資料で確認した","2つの泳法の共通点・違いを説明できた"]:t.checks).map((text,i)=>({id:"c"+i,text}))}
function valid(s){if(!s||!cfg(s.card)||!AXES.some(x=>x.id===s.axis)||!Array.isArray(s.checked)||new Set(s.checked).size!==s.checked.length||!(s.next===null||NEXT.some(n=>n.id===s.next)))return false;const t=cfg(s.card);if(t.kind==="compare"?(!t.ids.includes(s.first)||!t.ids.includes(s.second)||s.first===s.second):(s.first!==null||s.second!==null))return false;return s.checked.every(x=>items(s).some(i=>i.id===x))}
function transition(s,a){if(!valid(s)||!a)throw Error("水泳の観察状態が不正です");const t=cfg(s.card);switch(a.type){
case "first":case "second":{if(t.kind!=="compare"||!t.ids.includes(a.value))throw Error("対象外の泳法です");if(s[a.type]===a.value)return s;const other=a.type==="first"?"second":"first";return {...s,[a.type]:a.value,[other]:s[other]===a.value?s[a.type]:s[other],checked:[],next:null}}
case "axis":if(!AXES.some(x=>x.id===a.value))throw Error("観察項目が不正です");return {...s,axis:a.value};
case "check":if(typeof a.checked!=="boolean"||!items(s).some(x=>x.id===a.id))throw Error("確認項目が不正です");return {...s,checked:items(s).map(x=>x.id).filter(id=>id===a.id?a.checked:s.checked.includes(id))};
case "next":if(!NEXT.some(x=>x.id===a.value))throw Error("次の行動が不正です");return {...s,next:a.value};
case "reset":return initial(s.card);default:throw Error("操作が不正です")}}
function view(s){if(!valid(s))throw Error("水泳の観察状態が不正です");const t=cfg(s.card),c=card(s.card),compare=t.kind==="compare",a=compare?get(s.first):null,b=compare?get(s.second):null;
const rows=compare?AXES.map(x=>({id:x.id,label:x.label,first:a[x.id],second:b[x.id],same:x.id==="observe"?null:x.id==="legs"?((["breast","fly"].includes(a.id))===(["breast","fly"].includes(b.id))):a[x.id]===b[x.id]})):[];
return {kind:t.kind,title:c.title,focus:compare?a.observe:t.focus,question:compare?a.question:c.question,options:compare?t.ids.map(id=>({id,name:get(id).name})):[],first:a?.name||null,second:b?.name||null,rows,selectedRow:rows.find(x=>x.id===s.axis)||null,axes:AXES.map(x=>({...x})),checks:items(s).map(x=>({...x,checked:s.checked.includes(x.id)})),nextOptions:NEXT.map(x=>({...x})),next:NEXT.find(x=>x.id===s.next)?.label||null,safety:c.safety,notice:"泳法の基本的な特徴を資料から比較するための教材です。実技の手順・呼吸のタイミング・泳力・安全性を判定するものではありません。水中の活動は先生・監視者の指示に従い、見学や休む選択を尊重します。記録は画面内だけです。"}}
globalThis.TAIKU_WATER_STUDY={targets,has:id=>!!cfg(id),initial,valid,transition,view};
})();