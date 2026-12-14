(()=>{
"use strict";
// Guided observation and choice, not a performance or safety assessment.
// Existing card IDs and official reference URLs remain the source of truth.
const profiles={
  "movement:move-l-short":{
    title:"なわとび・まえとび",ageLabel:"小1・2",shortSafety:"せんせいと なわの ながさや まわりを たしかめよう。こわいときや つかれたときは やすもう。",
    observe:"なわが あしもとに くるときの うごきを みよう。",
    question:"なわと あしは どんな うごきを していたかな？",
    practice:"せんせいと じぶんに あう あそびを えらぼう。",
    examples:[["before","あしの まえ","なわが あしの まえに ある ばめん。"],["under","あしもと","なわと あしの うごきが どう かわるか、みよう。"],["after","あしの うしろ","なわが とおった あとの うごきを みよう。"]],
    examplePrompt:"みほんで なわが どこに あったか えらぼう。",
    choices:[["watch","まずは みてみる","せんせいの みほんで、なわと あしを みくらべよう。"],["step","なわを またいでみる","せんせいが えらんだ なわあそびを しよう。"],["rhythm","まえとびを ためす","かいすうを きそわず、せんせいと じぶんの リズムを えらぼう。"]],
    reflect:"なわと あしの うごきで、なにか きづいたかな？"
  },
  "ball:ball-l-roll":{
    title:"ボールを ころがそう",ageLabel:"小1・2",shortSafety:"せんせいと やわらかい ボールや ばしょを たしかめよう。ひとに つよく なげないよ。",
    observe:"ボールが どこで とまるかを みよう。",
    question:"どんな ちからで ころがすと とどきやすいかな？",
    practice:"せんせいと やわらかい ボールで あそぼう。",
    examples:[["near","めじるしの てまえ","てまえで とまったことに きづいたね。"],["target","めじるしの ちかく","めじるしの ちかくで とまったことに きづいたね。"],["far","めじるしの むこう","むこうで とまったことに きづいたね。"]],
    examplePrompt:"みほんの ボールは どこで とまったかな？",
    choices:[["watch","まずは みてみる","せんせいの みほんで、ボールが とまる ばしょを みよう。"],["direction","ころがす むきを みる","せんせいと めじるしを きめて、ボールの むきを みよう。"],["force","ちからを かえてみる","せんせいが きめた ばしょで、ちからと とまる ばしょを くらべよう。"]],
    reflect:"ボールの ちからと とまる ばしょで、なにか きづいたかな？"
  },
  "movement:move-j-sprint":{
    stage:"j12",title:"短距離走・リレー｜動きと記録を比べる",ageLabel:"中1・2",
    shortSafety:"走路・順番・ゴール後のスペースを先生と確認する。痛みや体調不良時は中止し、観察・休息を選ぶ。",
    observe:"スタート・加速・ゴールのどの場面で動きや記録に違いが見られるか、同じ条件の映像や観察で確かめる。",
    question:"選んだ課題の根拠になる事実は何か。記録だけで原因を決めつけない。",
    practice:"先生と相談し、観察する場面と比較の条件を一つずつそろえて課題を選ぶ。",
    examples:[["start","スタートの場面","合図の前後の動きで、実際に見えた事実を整理する。"],["acceleration","加速していく場面","走る途中の動きの変化を、同じ位置・条件の観察で比べる。"],["finish","ゴールの場面","ゴール付近の動きと計測条件を確認する。記録だけで動きの良し悪しを決めない。"]],
    examplePrompt:"自分や仲間の観察で確かめたい場面を一つ選ぶ。",
    choices:[["observe","観察条件をそろえる","先生と走路、距離、計測方法、観察位置を確認し、比べられる条件を決める。"],["compare","映像・記録を比較する","学校の撮影ルールと同意を守り、同じ条件の資料や記録から違いを一つ探す。撮影できない場合は先生や仲間の観察を使う。"],["consult","課題を相談する","観察した事実と疑問を先生・仲間に伝え、次の課題または観察・休息を選ぶ。"]],
    reflect:"どの場面を、どんな条件で観察したか。次に確かめる課題の根拠を説明しよう。",
    tools:[["時間・ラップを計測","measure.html?mode=stopwatch&activity=move-j-sprint"],["手元の動画を比較","compare.html?movement=move-j-sprint"]]
  },
  "ball:ball-j-basket":{
    stage:"j12",title:"バスケットボール｜攻防の選択を考える",ageLabel:"中1・2",
    shortSafety:"先生が人数・コート・接触ルールを確認する。押す・つかむ・危険な接触をしない。必要に応じて休息・観察を選ぶ。",
    observe:"ボールを持つ人、持たない人、守備の位置を見比べて、攻撃の広がりや選択できる空間を確かめる。",
    question:"パス・シュート・ボールを持たない動きについて、どの位置関係を根拠に考えたか。",
    practice:"先生・仲間と一つの場面を選び、個人の動きとチームの連携を分けて考える。",
    examples:[["ball","ボールを持つ人","ボールを持つ人と守備の位置、選択できそうなパスコースやシュートの状況を観察する。"],["support","ボールを持たない人","仲間の位置と空いている場所を確認する。動いていない人を責めず、選べる動きを話し合う。"],["defense","守備との位置関係","攻撃と守備の位置の変化を見て、判断の根拠を整理する。"]],
    examplePrompt:"観察した場面で注目する役割を一つ選ぶ。正解を選ぶ問題ではない。",
    choices:[["individual","個人の技能を観察","パス・シュートなど、先生と選んだ動きの観察点を一つに絞る。"],["team","仲間との連携を考える","作戦ボードで位置関係を確認し、ボールを持たない人を含む選択肢を仲間と話す。"],["consult","課題を相談する","見えた位置関係や分からなかったことを先生・仲間に伝え、次の活動・観察・休息を選ぶ。"]],
    reflect:"個人の動きとチームの連携のどちらに注目したか。次の課題を選んだ根拠を整理しよう。",
    tools:[["作戦ボードで位置関係を見る","tactics.html?activity=ball-j-basket"],["手元の動画を比較","compare.html?ball=ball-j-basket"]]
  },
  "movement:move-s-run":{
    stage:"j3",title:"走る動きの自己課題｜観察から改善計画へ",ageLabel:"中3",
    shortSafety:"先生と走路・ゴール後のスペース・順番・体調を確認する。痛みや体調不良時は中止し、休息や観察に切り替える。",
    observe:"前回と今回の映像や記録を比較し、変わった動きと変わらなかった動きを整理する。",
    question:"変化を示す事実は何か。距離・計測方法・観察位置・体調などの条件の違いも考えよう。",
    practice:"学校の配当や自分の課題に応じて、先生と次に確かめる内容を一つ選び、観察・活動・振り返りの計画を立てる。",
    examples:[["movement","動きの変化","前回と今回の同じ場面から、実際に見えた違いを整理する。"],["record","記録の変化","距離や計測方法などの条件を確認して比べる。数値の変化だけで原因を決めつけない。"],["conditions","比較条件の違い","体調・場所・観察位置など、前回と今回で異なる条件がないか整理する。"]],
    examplePrompt:"前回と今回を比べるとき、改善の根拠として注目する観察点を一つ選ぶ。",
    choices:[["plan","自分の課題を計画する","観察した事実から一つの課題を選び、先生と安全な活動・観察の方法を決める。"],["compare","同じ条件で再度観察する","先生と比較条件を決め、無理のない範囲で確かめる。撮影には学校のルールと同意を守り、紙の観察メモも使える。"],["adjust","計画を見直す","条件がそろわない場合や体調に不安がある場合は、先生と観察・休息や別の課題を選ぶ。"]],
    reflect:"前回との違い、比較条件、次の課題の根拠を説明する。改善がまだ判断できない場合もそのまま整理しよう。",
    tools:[["時間・ラップを計測","measure.html?mode=stopwatch&activity=move-s-run"],["前回と今回の動画を比較","compare.html?movement=move-s-run"]]
  },
  "ball:ball-s-goal":{
    stage:"j3",title:"ゴール型｜戦術の改善と根拠",ageLabel:"中3",
    shortSafety:"先生と選択種目・人数・コート・接触ルールを確認する。危険な接触を避け、体調や不安に応じて観察・休息を選ぶ。",
    observe:"前回と今回のパスコース、空間の使い方、攻撃と守備の位置関係を比較する。",
    question:"作戦を変えた場面で何が変わり、何がまだ分からないか。得点の増減だけで判断しない。",
    practice:"学校で選んだゴール型の種目について、先生・仲間と観察した事実を基に作戦を一つ見直す。",
    examples:[["pass","パスコース","ボールを持つ人と仲間、守備の位置を比べ、選択できたコースを整理する。"],["space","空間の使い方","ボールを持たない仲間を含め、どこに空間があり、どう使ったかを観察する。"],["defense","攻守の切り替え","攻撃と守備が変わる場面での位置関係を観察し、連携の変化を整理する。"]],
    examplePrompt:"前回と今回の作戦で比べたい場面を一つ選ぶ。仲間の上手・下手を評価する問題ではない。",
    choices:[["revise","作戦を一つ見直す","選んだ場面の位置関係から、先生・仲間と作戦の変更案を一つ考える。"],["test","条件をそろえて比べる","人数・ルール・観察する場面を確認し、作戦の変更前後の違いを比べる。"],["adjust","仲間と再検討する","うまく判断できないときは観察した事実と疑問を共有し、別の作戦や観察を選ぶ。"]],
    reflect:"作戦を変更した理由、実際に見えた変化、次に確かめることを整理する。",
    tools:[["作戦ボードで変更前後を考える","tactics.html?activity=ball-s-goal"],["前回と今回の動画を比較","compare.html?ball=ball-s-goal"]],
    toolNote:"作戦ボードは既存のサッカーコート例から開きます。先生と実際に選んだゴール型の種目に合わせてコートや人数を設定してください。"
  }
};
const steps=[["observe","1 みる"],["choose","2 えらぶ"],["reflect","3 ふりかえる"]];
const feelings=[["noticed","きづいたことが ある"],["asked","せんせいに ききたい"],["unsure","まだ わからない"]];
const nexts=[["again","もういちど みる"],["ask","せんせいと そうだんする"],["rest","やすむ・みている"]];
const juniorSteps=[["observe","1 観察する"],["choose","2 課題を選ぶ"],["reflect","3 振り返る"]];
const juniorFeelings=[["noticed","根拠になる事実を見つけた"],["asked","先生・仲間に相談したい"],["unsure","まだ判断できない"]];
const juniorNexts=[["again","同じ条件でもう一度観察"],["ask","先生・仲間と課題を相談"],["rest","休息・観察を選ぶ"]];
const stepsFor=p=>p.card.stage==="e12"?steps:juniorSteps, feelingsFor=p=>p.card.stage==="e12"?feelings:juniorFeelings,nextsFor=p=>p.card.stage==="e12"?nexts:juniorNexts;
const pairs=a=>a.map(([id,label,text])=>({id,label,...(text===undefined?{}:{text})}));
function lookup(id){if(!Object.hasOwn(profiles,id))return null;const [type,key]=id.split(":"),D=type==="movement"?globalThis.TAIKU_MOVEMENT:globalThis.TAIKU_BALL;const card=D?.cards.find(c=>c.id===key&&c.stage===(profiles[id].stage||"e12"));if(!card)return null;
  return {id,...profiles[id],card,source:D.sources[card.sourceId]||null,video:(D.videos||[]).find(v=>v.id===card.videoId)||null};}
function get(id){const p=lookup(id);return p?{id:p.id,title:p.title,stage:p.card.stage,low:p.card.stage==="e12",ageLabel:p.ageLabel,shortSafety:p.shortSafety,observe:p.observe,question:p.question,practice:p.practice,examplePrompt:p.examplePrompt,examples:pairs(p.examples),choices:pairs(p.choices),reflect:p.reflect,source:p.source?{title:p.source.title,url:p.source.url,verification:p.source.verification}:null,hasVideo:!!p.video,toolNote:p.toolNote||null,tools:(p.tools||[]).map(([label,href])=>({label,href}))}:null;}
function ids(){return Object.keys(profiles).filter(id=>!!lookup(id));}
function initial(id,grade=0){const p=lookup(id);if(!p)throw Error("対象外の教材");const g=globalThis.TAIKU_LEARNING_ROUTE?.match(grade,p.card)||0;return {id,grade:g,step:"observe",example:null,choice:null,feeling:null,next:null};}
const has=(list,id)=>id===null||list.some(x=>x[0]===id);
function valid(s){const p=lookup(s?.id);return !!p&&Number.isInteger(s.grade)&&(s.grade===0||globalThis.TAIKU_LEARNING_ROUTE?.match(s.grade,p.card)===s.grade)&&stepsFor(p).some(x=>x[0]===s.step)&&has(p.examples,s.example)&&has(p.choices,s.choice)&&has(feelingsFor(p),s.feeling)&&has(nextsFor(p),s.next);}
function transition(s,a){if(!valid(s)||!a)throw Error("不正な操作");const p=lookup(s.id);if(a.type==="reset")return initial(s.id,s.grade);
  if(a.type==="step"){if(!stepsFor(p).some(x=>x[0]===a.value))throw Error("不正な場面");return {...s,step:a.value};}
  const options={example:p.examples,choice:p.choices,feeling:feelingsFor(p),next:nextsFor(p)};
  if(!Object.hasOwn(options,a.type)||!has(options[a.type],a.value))throw Error("不正な選択");
  return {...s,[a.type]:s[a.type]===a.value?null:a.value};}
function sheetText(id){const p=get(id);if(!p)return null;if(!p.low)return {low:false,observe:p.observe,question:p.question,practice:p.practice,choices:[["watched","同じ条件や場面を観察した"],["thought","課題の根拠を考えた"],["talked","先生・仲間と相談した"],["rested","休息・観察を選んだ"]],nexts:[["watch","条件をそろえて再度観察"],["consult","先生・仲間と次の課題を相談"],["share","観察した事実を伝える"],["rest","休息・観察を選ぶ"]]};return {low:true,observe:p.observe,question:p.question,practice:p.practice,choices:[["watched","みほんを みた"],["thought","きづいたことが ある"],["talked","せんせい・ともだちと はなした"],["rested","やすんだ・みていた"]],nexts:[["watch","もういちど みる"],["consult","せんせいと そうだんする"],["share","きづいたことを つたえる"],["rest","やすむ・みている"]]};}
function view(s){if(!valid(s))throw Error("不正な状態");const p=get(s.id),raw=lookup(s.id);return {...p,grade:s.grade,step:s.step,tools:p.tools.map(t=>({...t,href:globalThis.TAIKU_LEARNING_ROUTE.withGrade(t.href,s.grade,raw.card)})),steps:pairs(stepsFor(raw)),feelings:pairs(feelingsFor(raw)),nexts:pairs(nextsFor(raw)),selectedExample:p.examples.find(x=>x.id===s.example)||null,selectedChoice:p.choices.find(x=>x.id===s.choice)||null,selectedFeeling:pairs(feelingsFor(raw)).find(x=>x.id===s.feeling)||null,selectedNext:pairs(nextsFor(raw)).find(x=>x.id===s.next)||null,worksheet:globalThis.TAIKU_LEARNING_ROUTE.withGrade("reflection.html?card="+encodeURIComponent(s.id)+"#sheet",s.grade,raw.card)};}
globalThis.TAIKU_GUIDED_LEARNING={ids,get,initial,valid,transition,view,sheetText};
})();
