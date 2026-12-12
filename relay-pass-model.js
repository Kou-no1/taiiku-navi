(()=>{"use strict";
const TARGETS=["move-m-relay","move-h-relay","move-j-sprint"];
const METHODS=[
{id:"down",name:"上から渡す（ダウンスウィープ）",palm:"上向き",direction:"上から下",hint:"受け手は後方に手を出し、手のひらを上にして開く。渡し手は上方からバトンの空いた端を届ける。",source:"chiba",example:"千葉県の小5の授業例では、受け手は左手を後ろに出し、手のひらを上へ向けて大きく開く。左右の手は学校で決めた方法にそろえる。"},
{id:"push",name:"押し渡す（プッシュイン）",palm:"渡し手側",direction:"後方から前方",hint:"受け手は手のひらを後ろの渡し手へ向け、渡し手は手のひらへバトンを押し渡す。",source:"jaaf",example:"手のひらを渡し手側へ向ける方式。上向きの手の例とは区別する。"},
{id:"up",name:"下から渡す（アンダーハンド）",palm:"下向き",direction:"下から上",hint:"受け手は腰付近で手のひらを下に向け、渡し手は下側からバトンを届ける。",source:"jaaf",example:"腰付近に手を出す例。下向きの手のひらと、下方からの受け渡しを対応させる。"}
];
const SOURCES=[{id:"chiba",title:"千葉県教育委員会・小学校短距離走／リレー指導資料（V-13）",url:"https://www.pref.chiba.lg.jp/kyouiku/taiiku/gakutai/jugyou/tenkai/documents/8syou5-2.pdf#page=6"},{id:"jaaf",title:"日本陸上競技連盟・中学校部活動における陸上競技指導の手引き（用語集 p.102）",url:"https://www.jaaf.or.jp/files/upload/202003/jhs-008.pdf#page=2"}];
const choices=["上向き","渡し手側","下向き"];
function targets(){return [...TARGETS]}
function methods(){return METHODS.map(m=>({...m}))}
function initial(card){if(!TARGETS.includes(card))throw Error("対象外の教材です");return {card,method:"down",answer:null}}
function valid(s){return !!s&&TARGETS.includes(s.card)&&METHODS.some(m=>m.id===s.method)&&(s.answer===null||choices.includes(s.answer))}
function transition(s,a){if(!valid(s)||!a)throw Error("状態が不正です");if(a.type==="method"&&METHODS.some(m=>m.id===a.value))return {...s,method:a.value,answer:null};if(a.type==="answer"&&choices.includes(a.value))return {...s,answer:a.value};if(a.type==="reset")return initial(s.card);throw Error("操作が不正です")}
function view(s){if(!valid(s))throw Error("状態が不正です");const m=METHODS.find(m=>m.id===s.method);return {method:{...m},options:[...choices],feedback:s.answer===null?null:{match:s.answer===m.palm,text:"この方式では手のひらは"+m.palm+"、バトンは"+m.direction+"へ。"+m.hint},sources:SOURCES.map(x=>({...x})),checks:["渡す手・受ける手の左右を先生と確認した","受け手の手のひらの向きとバトンの進む方向を確認した","渡し手が持つ端と受け手が受ける空いた端を見分け、指と親指の位置を先生と確認した","先生と合図・間隔・走路を確認した"],notice:"手の向きは受け渡し方式によって異なります。ここでは小学校の導入例として上向きから表示します。学校の指導方法に合わせ、まず止まった状態や歩く課題を先生と選びましょう。生成画像や競技の合否判定ではありません。"}}
globalThis.TAIKU_RELAY_PASS={targets,methods,initial,valid,transition,view};
})();