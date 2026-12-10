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
const coord={wait:[18,66],watch:[30,42],cross:[50,42],return:[81,60]}[s.step];positions.push({id:"learner",label:step.role,x:mirror(coord[0]),y:coord[1],kind:"learner"});return {step,task,positions,entryLabel:left?"左側":"右側",exitLabel:left?"右側":"左側",description:"入口は"+(left?"左":"右")+"、出口は反対側。回し手二人と活動場所、活動範囲の外の待機場所を見比べる例。現在は「"+step.short+"」。",warning:"位置関係を話し合うための模式図です。実際の距離、縄の回転方向、入るタイミング、安全な配置を保証しません。先生が場所・間隔・課題を確認してください。"}}
function steps(){return STEPS.map(s=>({...s}))}function tasks(){return TASKS.map(t=>({...t}))}
globalThis.TAIKU_LONG_ROPE={TARGET,initial,valid,transition,view,steps,tasks};
})();