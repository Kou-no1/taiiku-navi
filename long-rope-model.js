(()=>{"use strict";
const TARGET="move-h-longrope",STEPS=[
{id:"wait",title:"1. 待つ",short:"待つ",focus:"なわの活動範囲から離れて、順番を待つ。",question:"次の人が待つ場所と、出た人が戻る場所は重なっていない？",role:"待機位置"},
{id:"watch",title:"2. 見る",short:"見る",focus:"回し手の動き、前の人、先生と決めた合図を観察する。",question:"前の人が通り終わったことを、何で確認できる？",role:"入口の手前"},
{id:"cross",title:"3. 通る",short:"通る",focus:"先生が設定した課題で一人ずつ通る。入ることを急がない。",question:"途中で止まりそうなとき、どんなやさしい課題に戻れる？",role:"活動する場所"},
{id:"return",title:"4. 戻る",short:"戻る",focus:"出口から活動範囲の外へ出て、決めた経路で待機場所へ戻る。",question:"次の人の進む場所と、戻る人の経路を分けられる？",role:"出口の外"}
],TASKS=[
{id:"timing",title:"入るタイミングが分からない",step:"watch",idea:"入らずに回し手と合図を観察する役から始める。先生と、なわを回さない状態で位置を確認する。"},
{id:"stop",title:"入った後に止まる",step:"cross",idea:"なわを回さない状態で、入口から出口までの移動を確かめる。実際の課題は先生と選ぶ。"},
{id:"collision",title:"次の人とぶつかりそう",step:"return",idea:"先生と入口・出口・待機・戻る経路を分ける。混み合う場合は活動を止めて配置を見直す。"}
];
const STEP_IDS=STEPS.map(s=>s.id),TASK_IDS=TASKS.map(t=>t.id);
function initial(){return {step:"wait",entry:"left",task:null}}
function valid(s){return !!s&&STEP_IDS.includes(s.step)&&["left","right"].includes(s.entry)&&(s.task===null||TASK_IDS.includes(s.task))}
function transition(s,action){if(!valid(s)||!action||typeof action.type!=="string")throw Error("観察ボードの状態が不正です");switch(action.type){case "step":if(!STEP_IDS.includes(action.value))throw Error("場面が不正です");return {...s,step:action.value,task:null};case "entry":if(!["left","right"].includes(action.value))throw Error("入口が不正です");return {...s,entry:action.value};case "task":if(!TASK_IDS.includes(action.value))throw Error("課題が不正です");return {...s,task:action.value,step:TASKS.find(t=>t.id===action.value).step};case "reset":return initial();default:throw Error("操作が不正です")}}
function view(s){if(!valid(s))throw Error("観察ボードの状態が不正です");const step=STEPS.find(v=>v.id===s.step),task=TASKS.find(v=>v.id===s.task)||null,left=s.entry==="left";
const mirror=x=>left?x:100-x,positions=[{id:"turner-a",label:"回し手 A",x:50,y:15,kind:"turner"},{id:"turner-b",label:"回し手 B",x:50,y:85,kind:"turner"},{id:"entry",label:"入口",x:mirror(19),y:42,kind:"place"},{id:"exit",label:"出口",x:mirror(81),y:42,kind:"place"},{id:"queue",label:"待機場所",x:mirror(18),y:75,kind:"queue"},{id:"return",label:"戻る経路",x:mirror(81),y:75,kind:"return"}];
const coord={wait:[18,58],watch:[34,28],cross:[50,42],return:[81,58]}[s.step];positions.push({id:"learner",label:"注目",x:mirror(coord[0]),y:coord[1],kind:"learner"});return {step,task,positions,entryLabel:left?"左側":"右側",exitLabel:left?"右側":"左側",description:"入口は"+(left?"左":"右")+"、出口は反対側。回し手二人と活動場所、活動範囲の外の待機場所を見比べる例。現在は「"+step.short+"」。",warning:"位置関係を話し合うための模式図です。実際の距離、縄の回転方向、入るタイミング、安全な配置を保証しません。先生が場所・間隔・課題を確認してください。"}}
function steps(){return STEPS.map(s=>({...s}))}function tasks(){return TASKS.map(t=>({...t}))}

// Independent top-view route geometry: a schematic, not rope motion.
const ROUTE_REFS=[
{title:"みんなの教育技術：八の字とひょうたん跳びの動線の違い（2023）",url:"https://kyoiku.sho.jp/276101/"},
{title:"仙台市：長なわ八の字跳び大会・苦手な児童への配慮（資料p.33）",url:"https://www.city.sendai.jp/hokentaiku/kurashi/manabu/kyoiku/inkai/kanren/documents/02syougakkouhen.pdf#page=15"},
{title:"みんなの教育技術：八の字跳び・連続跳びの指導（2023）",url:"https://kyoiku.sho.jp/196601/"}
];
function route(s,pass=0){
 if(!valid(s)||![0,1].includes(pass))throw Error("道すじの観察状態が不正です");
 const point=([x,y])=>({x:s.entry==="left"?x:100-x,y}),points=arr=>arr.map(point);
 // Two diagonal passes, joined outside the two turners, form one figure eight.
 const legs=[{id:0,start:[20,24],end:[80,76],next:[20,76],loop:[[80,76],[80,91],[50,96],[20,91],[20,76]]},{id:1,start:[20,76],end:[80,24],next:[20,24],loop:[[80,24],[80,9],[50,4],[20,9],[20,24]]}];
 const rows=legs.map(l=>({id:l.id,travel:points([l.start,[50,50],l.end]),outside:points(l.loop),active:l.id===pass}));
 const l=legs[pass],highlight=point(s.step==="wait"||s.step==="watch"?l.start:s.step==="cross"?[50,50]:l.loop[2]);
 return {passes:rows,turners:[point([50,17]),point([50,83])],center:point([50,50]),highlight,pass,description:(pass===0?"回し手A側":"回し手B側")+"から中央付近を通り、反対側へ斜めに抜ける例。外側を戻り、もう一方の道すじへ。現在："+STEPS.find(x=>x.id===s.step).short+"。",notice:"上から見た八の字の道すじの例です。位置・間隔・移動のタイミングを指定せず、縄の回転や安全な配置を再現しません。実際の入口・出口・待機位置・合図は先生が確認します。",sources:ROUTE_REFS.map(r=>({...r}))};
}
function observationCues(){return [
{id:"entry",title:"入る前",text:"なわの向き・通過・前の人・合図を見る。かぶり回しとむかえ回しではなわが近づく向きが違う。"},
{id:"jump",title:"中央付近",text:"跳ぶ場所の目印と、なわ・足元の関係を見る。"},
{id:"exit",title:"抜けた後",text:"斜めに抜けて活動範囲の外へ。戻る道と次の人の道を分ける。"}
].map(x=>({...x}))}


const TURN_CASES=[
 {id:"center",title:"前の人が中央にいる",previous:"center",signal:false,answer:"wait",detail:"前の人はまだ活動する場所にいる。次の人は入口の外で待ち、前の人と回し手を観察しよう。"},
 {id:"exit",title:"前の人が出口へ向かう",previous:"exit",signal:false,answer:"wait",detail:"前の人は出口へ移動している途中。まだ活動範囲から出たとは限らないので、先生と決めた合図も確かめよう。"},
 {id:"outside",title:"前の人は外・合図はまだ",previous:"outside",signal:false,answer:"wait",detail:"前の人が外にいても、なわの向きや回し手との合図が確認できるまでは待とう。"},
 {id:"signal",title:"前の人は外・合図を確認",previous:"outside",signal:true,answer:"check",detail:"前の人の位置と合図の両方を観察できた例。先生と決めた課題・なわの動き・周囲の状況も確認しよう。画面が入ってよいと判定するものではない。"}
];
const TURN_CHOICES=[{id:"wait",label:"まだ待って見る"},{id:"check",label:"次の課題を先生と確認"},{id:"rush",label:"すぐに入る"}];
function turnCases(){return TURN_CASES.map(x=>({id:x.id,title:x.title}))}
function turnView(s,pass,id,answer=null){
 if(!valid(s)||![0,1].includes(pass)||!TURN_CASES.some(c=>c.id===id)||!(answer===null||TURN_CHOICES.some(c=>c.id===answer)))throw Error("順番の観察状態が不正です");
 const r=route(s,pass),c=TURN_CASES.find(c=>c.id===id),p=r.passes[pass],start=p.travel[0],end=p.travel[2],previous=c.previous==="center"?r.center:c.previous==="exit"?{x:(r.center.x+end.x)/2,y:(r.center.y+end.y)/2}:p.outside[2];
 const next={x:start.x+(s.entry==="left"?-8:8),y:start.y};
 return {id:c.id,title:c.title,previous:{...previous,place:c.previous},next:{...next},signal:c.signal,turners:r.turners.map(x=>({...x})),travel:p.travel.map(x=>({...x})),outside:p.outside.map(x=>({...x})),choices:TURN_CHOICES.map(x=>({...x})),feedback:answer===null?null:{match:answer===c.answer,text:c.detail},notice:"止めた模式図で順番を考える問題です。なわの回転・実際の距離・時間・安全を判定せず、合図だけで入ることを許可しません。活動は先生が確認します。"};
}


const MOTION_STEPS=[
 {id:"run",label:"走る",foot:"左右の足を使って移動",detail:"入口から中央付近へ移動する場面。走る速さを競わず、先生が選んだ課題で観察する。"},
 {id:"hop",label:"片足で跳ぶ",foot:"片足で踏み切る例",detail:"中央付近で片足で踏み切ってなわを越える指導例。片足跳びを全員の必須条件にせず、自分に合う前段階を先生と選ぶ。"},
 {id:"exit",label:"走り抜ける",foot:"着地から次の移動へ",detail:"跳んだ後は反対側へ移動し、活動範囲の外へ出る。次の人の動線と戻る道を先生と確認する。"}
];
const ROPE_MODES=[
 {id:"kaburi",label:"かぶり回し",entryMotion:"down",direction:"入口側では上から下へ",order:["top","near","bottom","far"]},
 {id:"mukae",label:"むかえ回し",entryMotion:"up",direction:"入口側では下から上へ",order:["bottom","near","top","far"]}
];
const MOTION_REFS=[
 {title:"豊中市立東豊中小学校 研究紀要（2019）p.14：長なわの回し方",url:"https://www.city.toyonaka.osaka.jp/kosodate/kosodatetorikumi/tairokukoujyou-plan.files/H29.30higasitoyonaka.pdf#page=16"},
 {title:"教育zine：八の字跳びの指導（2016）",url:"https://www.meijitosho.co.jp/eduzine/pe4class/?id=20160940"}
];
function motionSteps(){return MOTION_STEPS.map(x=>({...x}))}
function ropeModes(){return ROPE_MODES.map(x=>({...x,order:[...x.order]}))}
function motionView(s,pass,id){
 if(!valid(s)||![0,1].includes(pass)||!MOTION_STEPS.some(x=>x.id===id))throw Error("動きの観察状態が不正です");
 const r=route(s,pass),p=r.passes[pass],i=MOTION_STEPS.findIndex(x=>x.id===id);
 return {step:{...MOTION_STEPS[i]},index:i,positions:p.travel.map((point,j)=>({...point,id:MOTION_STEPS[j].id,label:MOTION_STEPS[j].label,active:j===i})),turners:r.turners,notice:"走る・跳ぶ・抜ける順序を整理した模式図です。片足跳びは発展の一例で、姿勢、実際の跳躍位置、速度、なわと足の接触時刻を指定しません。"};
}
function rotationView(s,mode,index){
 if(!valid(s)||!ROPE_MODES.some(x=>x.id===mode)||!Number.isInteger(index)||index<0||index>3)throw Error("なわの回転の観察状態が不正です");
 const m=ROPE_MODES.find(x=>x.id===mode),mirror=x=>s.entry==="left"?x:100-x;
 const fixed={top:{x:50,y:18,label:"上"},near:{x:20,y:50,label:"入口側"},bottom:{x:50,y:82,label:"下"},far:{x:80,y:50,label:"反対側"}};
 const points=m.order.map((id,i)=>({id,x:mirror(fixed[id].x),y:fixed[id].y,label:fixed[id].label,active:i===index}));
 return {mode:m.id,label:m.label,index,points,current:{...points[index]},next:{...points[(index+1)%4]},entry:s.entry,entryMotion:m.entryMotion,direction:m.direction,notice:"回し手を結ぶ方向から見た断面の概念図です。丸印は縄の中央付近の一部分で、縄全体の形や回転半径、床への接触、速さ、児童が入る合図を表しません。実際の課題は先生と確認します。"};
}
function motionReferences(){return MOTION_REFS.map(x=>({...x}))}


const RHYTHM_CASES=[
 {id:"aligned",label:"例A",a:[1,2,3,4],b:[1,2,3,4],answer:"aligned",detail:"二人の目印は同じ拍でそろっているね。回し手同士で合図とリズムを確かめよう。"},
 {id:"offset",label:"例B",a:[1,2,3,4],b:[4,1,2,3],answer:"offset",detail:"二人とも順に動いているけれど、動きの位置が1拍ずれている例だね。いったん活動を止め、先生と合図をそろえよう。"},
 {id:"stopped",label:"例C",a:[1,2,3,4],b:[1,2,null,null],answer:"stopped",detail:"Bの目印が途中で止まっているね。片方だけで続けず、先生と決めた中止の合図で二人とも止まり、周りを確認しよう。"}
];
const RHYTHM_ANSWERS=[{id:"aligned",label:"二人がそろっている"},{id:"offset",label:"動きの位置がずれている"},{id:"stopped",label:"片方が途中で止まる"}];
const RHYTHM_REFS=[
 {title:"明治図書『楽しい体育の授業』2023年12月号：長なわ指導の基礎基本（公開本文抜粋）",url:"https://www.meijitosho.co.jp/edudb/detail.asp?code=11411_036.1"},
 {title:"日本スポーツ協会 ACP：大波、小波（リズムと周囲の確認）",url:"https://www.japan-sports.or.jp/Portals/0/acp/parentandchildren_20.html"}
];
function rhythmCases(){return RHYTHM_CASES.map(x=>({id:x.id,label:x.label}))}
function rhythmView(id,beat,answer=null){
 const c=RHYTHM_CASES.find(x=>x.id===id);
 if(!c||!Number.isInteger(beat)||beat<0||beat>3||!(answer===null||RHYTHM_ANSWERS.some(x=>x.id===answer)))throw Error("回し手のリズムの観察状態が不正です");
 const cell=(value,index)=>({value,label:value===null?"停止":String(value),active:index===beat});
 return {id:c.id,beat,rows:[{id:"A",label:"回し手A",cells:c.a.map(cell)},{id:"B",label:"回し手B",cells:c.b.map(cell)}],choices:RHYTHM_ANSWERS.map(x=>({...x})),status:(beat+1)+"拍目：A "+(c.a[beat]??"停止")+" ／ B "+(c.b[beat]??"停止"),feedback:answer===null?null:{match:answer===c.answer,text:c.detail},notice:"数字は二人の動きを比べるための目印です。実際の腕の角度、回転の速さ、回数、縄の形や入る合図を表しません。実技は先生と確認します。",sources:RHYTHM_REFS.map(x=>({...x}))};
}

globalThis.TAIKU_LONG_ROPE={TARGET,initial,valid,transition,view,steps,tasks,route,observationCues,turnCases,turnView,motionSteps,ropeModes,motionView,rotationView,motionReferences,rhythmCases,rhythmView};
})();