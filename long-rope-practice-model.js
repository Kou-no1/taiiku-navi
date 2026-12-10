(()=>{"use strict";
const LEVELS=[
{id:"route",title:"なわを回さず動線を確認",summary:"先生と入口・出口・待機・戻る場所を話し合う。実際の移動はなわを外すか、動かさない状態で行う。",phase:"wait",checks:["自分の待つ場所を説明できる","出る場所と戻る場所を説明できる"]},
{id:"signal",title:"回し手と合図を観察",summary:"活動範囲の外から、なわの動きと先生・回し手の合図を観察する。まだ中に入らなくてもよい。",phase:"watch",checks:["先生と決めた合図を確認した","前の人の位置に注目できた"]},
{id:"single",title:"先生と一人ずつ課題を選ぶ",summary:"先生が用具・間隔・課題を確認した場で、自分に合う活動を選ぶ。見学や前の課題に戻ることもできる。",phase:"cross",checks:["先生と自分に合う課題を選んだ","不安や困ったことを伝えられた"]},
{id:"team",title:"仲間と連携を考える",summary:"待機・通る・戻る位置を仲間と共有する。動線が混み合ったり不安があったりするときは活動を止め、先生と見直す。",phase:"return",checks:["仲間と順番や合図を確認した","安全に役割を交代する方法を考えた"]}
];
const ROLES=[
{id:"jumper",title:"跳ぶ・通る人",focus:"自分の課題、合図、出口に注目。無理な参加をしない。",checks:["自分に合う課題を先生と選んだ","困ったときに止まる・相談することを確認した"]},
{id:"turner",title:"回し手",focus:"先生と決めた回す向き、合図、相手との連携を確認する。",checks:["相手と合図を共有した","先生と活動範囲を確認した"]},
{id:"observer",title:"観察・応援する人",focus:"なわの活動範囲の外で、位置・合図・仲間の工夫を見つける。",checks:["安全な観察場所を先生と確認した","仲間の工夫を一つ伝えられる"]}
];
const NEXT=[{id:"same",label:"同じ課題をもう一度"},{id:"earlier",label:"やさしい課題に戻る"},{id:"ask",label:"先生と次の課題を相談"},{id:"rest",label:"休む・観察する"}];
const by=(rows,id)=>rows.find(x=>x.id===id),clone=x=>({...x,checks:[...x.checks]});
function levels(){return LEVELS.map(clone)}function roles(){return ROLES.map(clone)}function nextOptions(){return NEXT.map(x=>({...x}))}
function initial(){return {level:"route",role:"observer",checked:[],next:null}}
function items(s){const l=by(LEVELS,s?.level),r=by(ROLES,s?.role);if(!l||!r)throw Error("練習課題または役割が不正です");return [...l.checks.map((text,i)=>({id:"level:"+l.id+":"+i,text})),...r.checks.map((text,i)=>({id:"role:"+r.id+":"+i,text}))]}
function valid(s){if(!s||!by(LEVELS,s.level)||!by(ROLES,s.role)||!Array.isArray(s.checked)||new Set(s.checked).size!==s.checked.length||(s.next!==null&&!by(NEXT,s.next)))return false;const allowed=new Set(items(s).map(x=>x.id));return s.checked.every(x=>allowed.has(x))}
function transition(s,a){if(!valid(s)||!a)throw Error("練習カードの状態が不正です");switch(a.type){
case "level":if(!by(LEVELS,a.value))throw Error("課題が不正です");return a.value===s.level?s:{...s,level:a.value,checked:s.checked.filter(x=>x.startsWith("role:")),next:null};
case "role":if(!by(ROLES,a.value))throw Error("役割が不正です");return a.value===s.role?s:{...s,role:a.value,checked:s.checked.filter(x=>x.startsWith("level:")),next:null};
case "check":if(typeof a.checked!=="boolean"||!items(s).some(x=>x.id===a.id))throw Error("確認項目が不正です");return {...s,checked:items(s).map(x=>x.id).filter(id=>id===a.id?a.checked:s.checked.includes(id))};
case "next":if(a.value!==null&&!by(NEXT,a.value))throw Error("次の課題が不正です");return {...s,next:a.value};
case "reset":return initial();
default:throw Error("操作が不正です")}}
function view(s){if(!valid(s))throw Error("練習カードの状態が不正です");const level=by(LEVELS,s.level),role=by(ROLES,s.role);return {level:clone(level),role:clone(role),items:items(s).map(x=>({...x,checked:s.checked.includes(x.id)})),next:s.next===null?null:{...by(NEXT,s.next)},notice:"チェックは気づきの記録です。実技の達成判定や安全確認、次の段階へ進む許可ではありません。先生と活動を選び、いつでも休む・見学する・戻ることができます。"}}
globalThis.TAIKU_LONG_ROPE_PRACTICE={levels,roles,nextOptions,initial,valid,transition,view};
})();