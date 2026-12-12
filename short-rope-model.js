(()=>{"use strict";
const TARGETS={"move-l-short":["forward"],"move-m-rope":["forward","backward","aya","cross"],"move-h-shortrope":["forward","backward","aya","cross","double"]};
const SKILLS=[
{id:"forward",name:"前跳び",reading:"まえとび",direction:"前回し",pattern:["open"],turns:1,description:"なわを前に回し、1回のジャンプで1回通す基本の跳び方。",focus:"なわが足元を通るときのリズムを観察する。",prepare:"先生と用具と間隔を確認し、なわを回さない状態で持ち手と立つ位置を確かめる。",practice:"自分に合う回数・リズムで、先生と選んだ前跳びやなわ遊びを試す。",reflect:"なわの動きと足の動きの関係を説明できた？",issues:[["catch","なわが足に引っかかる","先生となわの長さや足元を確認し、なわをまたぐ遊びなどに戻る。"],["rhythm","リズムが続かない","回数を急がず、先生と一回ずつ確認する課題を選ぶ。"]]},
{id:"backward",name:"後ろ跳び",reading:"うしろとび",direction:"後ろ回し",pattern:["open"],turns:1,description:"前跳びとは逆の方向に回し、1回のジャンプで1回通す。",focus:"前回しと後ろ回しの違いに注目する。",prepare:"跳ばずになわを止めた状態で、前回しと後ろ回しの違いを先生と話し合う。",practice:"先生が確認した場所で、無理のない後ろ回しの課題を選ぶ。観察でもよい。",reflect:"前跳びとの違いを一つ見つけられた？",issues:[["direction","回す向きが分からない","実演や先生の説明を観察し、なわを回さない状態で向きの違いを確かめる。"],["catch","なわが引っかかる","先生に相談し、なわを回すだけの課題や前跳びに戻る。"]]},
{id:"aya",name:"あや跳び",reading:"あやとび",direction:"前回し",pattern:["open","cross"],turns:1,description:"腕を開く前跳びと腕を交差する跳び方を交互に行う。",focus:"開く→交差する→開く、という切り替えを観察する。",prepare:"なわを回さず、腕を開いた状態と交差した状態の違いを確認する。",practice:"先生と、開く・交差する動きの練習や基本の跳び方を選ぶ。",reflect:"次の場面で腕をどう切り替えるか言えた？",issues:[["switch","腕を切り替えると止まる","なわを回さない状態で開く・交差する動きを確かめ、先生と易しい課題を選ぶ。"],["catch","交差したときに引っかかる","無理に連続して跳ばず、なわと腕の位置を先生と確認する。"]]},
{id:"cross",name:"交差跳び",reading:"こうさとび",direction:"前回し",pattern:["cross"],turns:1,description:"腕を体の前で交差した状態を保って跳び続ける。",focus:"あや跳びのように毎回開くのではなく、交差を保つ点を観察する。",prepare:"なわを止めた状態で、交差した腕となわの位置を先生と確かめる。",practice:"先生と、交差する動きや自分に合う跳び方を選ぶ。",reflect:"あや跳びとの違いを説明できた？",issues:[["switch","あや跳びと混ざってしまう","開く・交差を繰り返す技と、交差を保つ技を比べてから課題を選ぶ。"],["catch","なわが引っかかる","なわの位置と長さを先生に確認し、易しい基本技に戻る。"]]},
{id:"double",name:"二重跳び",reading:"にじゅうとび",direction:"前回し",pattern:["open"],turns:2,description:"1回のジャンプの間に、なわを2回足元に通す。",focus:"ジャンプの回数となわが通る回数が違うことを観察する。",prepare:"実演などを見て、1回のジャンプに何回なわが通るかを数える。",practice:"前跳びなどの基礎と体調を確認し、挑戦するかは先生と相談して選ぶ。高く跳ぶことや回数を競うことを求めない。",reflect:"ジャンプ1回となわ2回の違いを説明できた？",issues:[["turns","なわが2回通る感覚が分からない","画面で回数の違いを比べ、先生の実演や監修済み動画を観察する。"],["rhythm","力んでしまう・疲れる","休憩や観察を選び、先生と基本技に戻るなど課題を調整する。"]]}
];
const PASS_SCENES=[{"id":"before","label":"通る前","foot":"足元","rope":"なわの注目点","zone":"front","explain":"前回しでは、なわが前方から足元へ近づく場面があります。"},{"id":"under","label":"足元を通る","foot":"足元","rope":"なわの注目点","zone":"under","explain":"足元をなわが通る場面です。足となわの前後の位置を見比べよう。"},{"id":"after","label":"通った後","foot":"足元","rope":"なわの注目点","zone":"back","explain":"なわは後方へ通り過ぎます。足の着地と次の動きを見本で観察しよう。"}];
const PHASES=[{id:"observe",label:"違いを見る"},{id:"prepare",label:"準備を確かめる"},{id:"practice",label:"先生と試す"},{id:"reflect",label:"ふり返る"}];
const NEXT=[{id:"again",label:"同じ課題をもう一度"},{id:"easy",label:"易しい課題に戻る"},{id:"ask",label:"先生と相談する"},{id:"rest",label:"休む・観察する"}];
const get=id=>SKILLS.find(s=>s.id===id),clone=s=>({...s,pattern:[...s.pattern],issues:s.issues.map(([id,title,tip])=>({id,title,tip}))});
function passScenes(s){if(!valid(s)||s.skill!=="forward")return [];return PASS_SCENES.map(x=>({...x}))}
function targets(){return Object.keys(TARGETS)}
function allowed(card){return Object.hasOwn(TARGETS,card)?[...TARGETS[card]]:[]}
function aliases(card){return allowed(card).flatMap(id=>{const s=get(id);return [s.name,s.reading]})}
function skills(card){return allowed(card).map(id=>clone(get(id)))}
function phases(){return PHASES.map(x=>({...x}))}function nextOptions(){return NEXT.map(x=>({...x}))}
function initial(card,preferred){const ids=allowed(card);if(!ids.length)throw Error("短なわ教材が不正です");return {card,skill:ids.includes(preferred)?preferred:ids[0],phase:"observe",hop:0,issue:null,checked:[],next:null}}
function checkItems(s){const sk=get(s.skill);return [{id:"concept",text:sk.reflect},{id:"space",text:"先生と用具・間隔・体調を確認した"},{id:"choice",text:"自分に合う課題や観察を選んだ"}]}
function valid(s){if(!s||!allowed(s.card).includes(s.skill)||!PHASES.some(x=>x.id===s.phase)||!Number.isInteger(s.hop)||s.hop<0||s.hop>3||(s.issue!==null&&!get(s.skill).issues.some(x=>x[0]===s.issue))||!Array.isArray(s.checked)||new Set(s.checked).size!==s.checked.length||(s.next!==null&&!NEXT.some(x=>x.id===s.next)))return false;return s.checked.every(id=>checkItems(s).some(c=>c.id===id))}
function transition(s,a){if(!valid(s)||!a)throw Error("状態が不正です");switch(a.type){
case "skill":if(!allowed(s.card).includes(a.value))throw Error("対象外の技です");return a.value===s.skill?s:initial(s.card,a.value);
case "phase":if(!PHASES.some(x=>x.id===a.value))throw Error("場面が不正です");return {...s,phase:a.value,issue:null};
case "hop":if(!Number.isInteger(a.value)||a.value<0||a.value>3)throw Error("比較位置が不正です");return {...s,hop:a.value};
case "issue":if(a.value!==null&&!get(s.skill).issues.some(x=>x[0]===a.value))throw Error("課題が不正です");return {...s,issue:a.value};
case "check":if(typeof a.checked!=="boolean"||!checkItems(s).some(x=>x.id===a.id))throw Error("確認項目が不正です");return {...s,checked:checkItems(s).map(x=>x.id).filter(id=>id===a.id?a.checked:s.checked.includes(id))};
case "next":if(a.value!==null&&!NEXT.some(x=>x.id===a.value))throw Error("次の行動が不正です");return {...s,next:a.value};
case "reset":return initial(s.card,s.skill);
default:throw Error("操作が不正です")}}
function sequence(sk){return Array.from({length:4},(_,i)=>({hop:i+1,arms:sk.pattern[i%sk.pattern.length],turns:sk.turns,turnLabel:sk.turns===1?"1回":"2回"}))}
function view(s){if(!valid(s))throw Error("状態が不正です");const sk=get(s.skill),seq=sequence(sk),phase=PHASES.find(p=>p.id===s.phase),tip={observe:sk.focus,prepare:sk.prepare,practice:sk.practice,reflect:sk.reflect}[s.phase];return {skill:clone(sk),phase:{...phase},tip,sequence:seq,current:seq[s.hop],totalTurns:seq.reduce((n,x)=>n+x.turns,0),comparisons:skills(s.card).map(v=>({id:v.id,name:v.name,direction:v.direction,pattern:v.pattern.map(a=>a==="open"?"開く":"交差"),turns:v.turns})),issue:sk.issues.find(x=>x[0]===s.issue)?.[2]||null,checks:checkItems(s).map(x=>({...x,checked:s.checked.includes(x.id)})),next:NEXT.find(x=>x.id===s.next)?.label||null,notice:"回数と腕の状態の違いを考える模式表示です。人体・なわの軌道・跳ぶ高さ・速度・タイミングの見本ではありません。実技の達成判定や進級許可ではなく、先生と自分に合う課題を選びます。",countNote:"この表示はジャンプと、なわが足元を通る回数を別々に数えます。あや跳びなどの学校・大会の数え方は異なることがあるので、計測前に先生とそろえましょう。"}}
globalThis.TAIKU_SHORT_ROPE={targets,allowed,aliases,skills,phases,nextOptions,initial,valid,transition,view,passScenes};
})();