(()=>{"use strict";
const TARGET="v-open",SOURCE={title:"鹿児島県・南薩教育事務所 小3・4跳び箱運動の実践例（3ページ）",url:"https://www.pref.kagoshima.jp/bb02/documents/97940_20220325113352-1.pdf#page=3"};
const EXAMPLES=[
{id:"near",name:"手前に両手",points:[{hand:"L",x:32,y:73},{hand:"R",x:68,y:73}],description:"両手が跳び箱の手前側にある例。",feedback:"手前側に着手した例です。資料の奥側に両手をそろえる例と位置を比べてみましょう。"},
{id:"middle",name:"中央に両手",points:[{hand:"L",x:32,y:50},{hand:"R",x:68,y:50}],description:"両手が跳び箱の上面中央付近にある例。",feedback:"中央付近に着手した例です。この資料が示す奥側の着手位置と区別して、先生と進行方向を確認しましょう。"},
{id:"far",name:"奥側に両手",points:[{hand:"L",x:32,y:27},{hand:"R",x:68,y:27}],description:"両手が跳び箱の奥側にそろっている例。",feedback:"この指導資料の例に対応しています。両手の位置と、踏み切りから着手・突き放し・着地までのつながりを先生と観察しましょう。"},
{id:"offset",name:"前後にずれた両手",points:[{hand:"L",x:32,y:29},{hand:"R",x:68,y:67}],description:"左右の手の着く位置が前後にずれている例。",feedback:"両手の前後の位置が違う例です。資料の両手をそろえる例と比べ、先生と観察するポイントを考えましょう。"}
];
const STEPS=[{id:"takeoff",label:"踏み切り",focus:"両足の踏み切りと次の場面のつながり"},{id:"contact",label:"着手",focus:"左右の手の位置と跳び箱の向き"},{id:"release",label:"突き放し",focus:"着手した場面と手が離れた場面の関係"},{id:"landing",label:"着地",focus:"着地場所と運動の終わりの姿勢"}];
const NEXT=[{id:"watch",label:"先生の見本・資料を観察する"},{id:"choose",label:"先生と自分に合う課題を選ぶ"},{id:"rest",label:"休む・見学する"}];
const get=(rows,id)=>rows.find(x=>x.id===id),copy=x=>JSON.parse(JSON.stringify(x));
function initial(id=TARGET){if(id!==TARGET)throw Error("対象外の教材です");return {card:id,example:"near",step:"contact",answer:null,next:null}}
function linked(card,phase,example){if(card!==TARGET||!get(STEPS,phase)||!get(EXAMPLES,example))return null;return {...initial(card),step:phase,example}}
function valid(s){return !!s&&s.card===TARGET&&!!get(EXAMPLES,s.example)&&!!get(STEPS,s.step)&&(s.answer===null||!!get(EXAMPLES,s.answer))&&(s.next===null||!!get(NEXT,s.next))}
function transition(s,a){if(!valid(s)||!a)throw Error("状態が不正です");switch(a.type){
case "example":if(!get(EXAMPLES,a.value))throw Error("例が不正です");return {...s,example:a.value,answer:a.value===s.example?s.answer:null};
case "step":if(!get(STEPS,a.value))throw Error("場面が不正です");return {...s,step:a.value};
case "answer":if(!get(EXAMPLES,a.value))throw Error("回答が不正です");return {...s,answer:a.value,example:a.value,step:"contact"};
case "next":if(!get(NEXT,a.value))throw Error("行動が不正です");return {...s,next:a.value};
case "reset":return initial(s.card);default:throw Error("操作が不正です")}}
function view(s){if(!valid(s))throw Error("状態が不正です");return {example:copy(get(EXAMPLES,s.example)),examples:EXAMPLES.map(x=>({id:x.id,name:x.name})),step:copy(get(STEPS,s.step)),steps:copy(STEPS),question:"この資料の開脚跳びでは、どの着手位置を観察する？",feedback:s.answer===null?null:{match:s.answer==="far",text:get(EXAMPLES,s.answer).feedback},nextOptions:copy(NEXT),next:get(NEXT,s.next)?.label||null,source:copy(SOURCE),notice:"跳び箱の上面を表した位置関係の模式図です。丸印は手の位置で、手の形・指・幅・正確な距離や器具の寸法を表しません。特定の着手位置だけで技や安全性は判定できません。高さ・向き・補助・着地場所・自分に合う課題は先生が確認します。記録は画面内だけです。"}}
globalThis.TAIKU_VAULT_CONTACT={TARGET,initial,linked,valid,transition,view};
})();