(()=>{"use strict";
const CASES={
  "roll": {
    "name": "ボールを届ける",
    "group": "play",
    "goal": "相手や的に合わせて、ボールを届ける方法を考える。",
    "variants": [
      [
        "近い的",
        "同じ床で転がすと、前回は近い的を通りすぎた。",
        "力を少し弱めて比べる",
        "力を強くする",
        "床を変えて同時に力も変える",
        "一度に一つの条件を変えると、力と止まる場所の関係を見つけやすい。"
      ],
      [
        "遠い的",
        "同じ床で転がすと、遠い的の手前で止まった。",
        "前回より少し強い力を先生と試す",
        "さらに弱い力にする",
        "的も床も全部変える",
        "同じ床・位置で力を変えて比べる。安全な方向や間隔は先生と確認する。"
      ]
    ]
  },
  "catch": {
    "name": "受けやすいボール",
    "group": "play",
    "goal": "相手が受けやすい速さ・位置に注目する。",
    "variants": [
      [
        "遠くに届かない",
        "ボールは仲間の手前に落ちる。",
        "仲間と届きやすい位置や距離を相談する",
        "必ず強く投げると決める",
        "相手の様子を見ずに投げる",
        "受ける人の様子に合わせて先生と距離や速さを調整しよう。"
      ],
      [
        "速すぎる",
        "仲間はボールの速さがこわいと伝えた。",
        "速さを落とすか、転がす遊びなどを相談する",
        "より速いボールにする",
        "相手が言ったことを考えない",
        "相手が安心して受けられる方法を一緒に選ぶ。"
      ]
    ]
  },
  "tag": {
    "name": "空いている場所へ",
    "group": "play",
    "goal": "人や場所の関係を見て、接触を避ける工夫を考える。",
    "variants": [
      [
        "前に人がいる",
        "進みたい場所に仲間が集まっている。",
        "先生と空いている通路や待つ方法を確認する",
        "そのまま人の間に向かう",
        "人数だけ数えて決める",
        "空間と人の動きを見る。接触しそうなら止まり、先生と見直す。"
      ],
      [
        "別の通路がある",
        "進む場所の一つが混んでいて、別の通路が空いている。",
        "ルールと安全を確認し、空いた通路を候補にする",
        "混んだ場所しか見ない",
        "誰が速いかだけで決める",
        "位置の違いを手がかりに、無理のない動きを選ぶ。"
      ]
    ]
  },
  "team": {
    "name": "役割と交代",
    "group": "play",
    "goal": "仲間との順番・合図・役割を考える。",
    "variants": [
      [
        "交代が合わない",
        "交代する場所と合図が仲間とそろっていない。",
        "先生と場所・合図を決め直す",
        "自分だけ先に進む",
        "得点だけを確認する",
        "同じ合図と場所を共有してから、先生と易しい課題を選ぶ。"
      ],
      [
        "参加しにくい人がいる",
        "待つ時間が長く、活動に参加しにくい仲間がいる。",
        "役割や順番をみんなと相談する",
        "得意な人だけに任せる",
        "速さだけを評価する",
        "誰もが参加しやすい役割と順番を相談する。"
      ]
    ]
  },
  "pass": {
    "name": "パスコースを見つける",
    "group": "goal",
    "goal": "ボールを持つ人・仲間・守る人の位置を見比べる。",
    "variants": [
      [
        "コースが空いている",
        "味方Aへの通路は守る人がいて、味方Bへの通路は空いている。",
        "味方Bをパスの候補として考える",
        "Aへの通路が空いていると考える",
        "位置を見ずに毎回同じ選択をする",
        "この場面ではBへの通路が空いている。実際には味方の動き・ルールも確認する。"
      ],
      [
        "守る人が移動した",
        "守る人がBへの通路に移動し、Aへの通路が空いた。",
        "味方Aをパスの候補として考える",
        "前の場面と同じBだけを見る",
        "守る人の位置を考えない",
        "守る人が移動すると候補が変わる。固定の正解ではなく空間を見る。"
      ]
    ],
    "diagram": "pass"
  },
  "space": {
    "name": "ボールを持たない動き",
    "group": "goal",
    "goal": "仲間と重ならず、受けるための場所を考える。",
    "variants": [
      [
        "同じ場所に集まる",
        "味方が一つの場所に集まり、別の場所が空いている。",
        "空いた場所へ動く候補を仲間と考える",
        "全員が同じ場所へ集まる",
        "ボールだけを見て位置を変えない",
        "空間を分けて使うと、受ける選択肢を考えやすくなる。"
      ],
      [
        "味方が先に動く",
        "さっき空いていた場所へ、別の味方が動いた。",
        "別の空いた場所や待つ方法を考える",
        "同じ場所へ必ず動く",
        "仲間の位置を見ない",
        "自分だけでなく仲間の動きに応じて候補を変える。"
      ]
    ],
    "diagram": "space"
  },
  "shoot": {
    "name": "打つ・渡すを選ぶ",
    "group": "goal",
    "goal": "ゴール・守備・味方の位置を見て判断する。",
    "variants": [
      [
        "ゴールへの道が狭い",
        "ゴールへの道は守備がいて、近くに受けられそうな味方がいる。",
        "パスを候補として考える",
        "必ずシュートする",
        "味方や守備を見ない",
        "シュートが唯一の選択ではない。仲間へつなぐ方法も考える。"
      ],
      [
        "ゴールへの道が空く",
        "先生が設定したゲームの範囲で、ゴールへの道が空き、近くに守備がいない。",
        "シュートできる場面か考える",
        "必ず前と同じパスをする",
        "ゴールの位置を見ない",
        "条件が変われば候補も変わる。実際のルール・距離・技能も考える。"
      ]
    ]
  },
  "transition": {
    "name": "攻撃と守備の切り替え",
    "group": "goal",
    "goal": "ボールの持ち手が変わったときに、仲間の位置と役割を見直す。",
    "variants": [
      [
        "味方がボールを持つ",
        "味方がボールを受け、近くに受け手が少ない。",
        "先生と決めた範囲でサポートの位置を考える",
        "ボールの位置を見ない",
        "得点だけを記録する",
        "味方が持ったときは、受ける場所や連携を考える。"
      ],
      [
        "相手がボールを持つ",
        "相手がボールを受け、ゴールへの通路が空いている。",
        "接触しない守り方や役割を仲間と確認する",
        "前と同じ攻撃だけを考える",
        "ボールが移ったことを見ない",
        "ボールの持ち手が変わると、考える役割も変わる。"
      ]
    ]
  },
  "netReceive": {
    "name": "返球後と落下点",
    "group": "net",
    "goal": "落下点・仲間・自分の次の位置を考える。",
    "variants": [
      [
        "自分に近い落下点",
        "ボールが自分の担当する範囲に来る。",
        "先生と決めた役割と合図に合わせて対応を考える",
        "すべての仲間を同じ場所に呼ぶ",
        "自分の位置を見ない",
        "落下点と役割を見て、声かけや次の位置を考える。"
      ],
      [
        "仲間に近い落下点",
        "ボールは仲間の担当する範囲に来る。",
        "仲間と合図を確認し、次のサポート位置を考える",
        "仲間と同じ場所へ必ず向かう",
        "返球後の位置を考えない",
        "全員が同じ場所に集まる必要はない。接触しない連携を相談する。"
      ]
    ]
  },
  "netSpace": {
    "name": "返す場所を見つける",
    "group": "net",
    "goal": "相手の位置と空間を見て返球候補を考える。",
    "variants": [
      [
        "左側が空く",
        "相手は右側にいて、左側に空いた場所がある。",
        "左側を返球候補にする",
        "右側しか見ない",
        "相手の位置を見ずに決める",
        "この図では左側が空いている。技能・ルール・返球後の位置も考える。"
      ],
      [
        "右側が空く",
        "相手が左側に移動し、右側が空いた。",
        "右側を返球候補にする",
        "前の場面と同じ左側だけを見る",
        "相手の移動を無視する",
        "相手が移動すると返球の候補も変わる。"
      ]
    ],
    "diagram": "net"
  },
  "baseCover": {
    "name": "守備の役割を分ける",
    "group": "base",
    "goal": "打球・捕る人・仲間の位置を比べる。",
    "variants": [
      [
        "仲間が捕球に向かう",
        "仲間一人が打球へ向かい、他の守備位置が空いている。",
        "捕る人以外の役割を仲間と確認する",
        "全員で同じ打球へ向かう",
        "走者の位置を見ない",
        "捕球する人だけでなくカバー・送球先なども先生と決める。"
      ],
      [
        "別の方向へ打球",
        "前の場面とは別の場所に打球が向かった。",
        "打球に近い人と他の役割を確認し直す",
        "前の役割を必ず固定する",
        "打球の方向を無視する",
        "打球の方向によって役割分担を見直す。"
      ]
    ]
  },
  "baseThrow": {
    "name": "送球先を考える",
    "group": "base",
    "goal": "走者・打球・守備と授業のルールから送球候補を考える。",
    "variants": [
      [
        "走者が一人",
        "先生が決めた簡易ルールで、走者が向かう場所に味方がいる。",
        "走者の進む場所と受け手を見て送球候補を考える",
        "走者の位置を見ずに決める",
        "誰もいない場所へ必ず送る",
        "送球先は走者・味方・ルールで決まる。この教材は公式ルールの判定ではない。"
      ],
      [
        "別の走者がいる",
        "走者と守備の位置が変わり、前と同じ送球先に味方がいない。",
        "ルールと新しい受け手を確認し直す",
        "前と同じ場所に必ず投げる",
        "位置を考えずに得点だけ見る",
        "走者や受け手が変われば判断も変わる。先生とゲームのルールを確認する。"
      ]
    ]
  },
  "inclusive": {
    "name": "みんなが参加できる作戦",
    "group": "goal",
    "goal": "得点だけでなく参加・協力・安全を観察する。",
    "variants": [
      [
        "一部の人だけが参加",
        "ボールが一部の仲間に集まり、参加機会に差がある。",
        "役割・用具・ルールを先生と見直す",
        "得点だけでよいと決める",
        "同じ人にすべて任せる",
        "全員が参加しやすいよう、人数やルール・役割を相談する。"
      ],
      [
        "参加しやすくなった",
        "ルールを変えるとボールを受ける仲間が増えた。",
        "参加機会や感想も比べ、次の改善を考える",
        "得点だけで変更の良し悪しを決める",
        "仲間の感想を考えない",
        "数値だけでなく、実際の参加や安心感を根拠にする。"
      ]
    ]
  },
  "review": {
    "name": "作戦を根拠から見直す",
    "group": "goal",
    "goal": "前回と今回の観察をもとに作戦を見直す。",
    "variants": [
      [
        "条件が同じ",
        "同じ人数・コート・ルールで、パスを受ける位置を一つ変えた。",
        "動きと記録を比べて、何が変わったか考える",
        "得点だけで原因を断定する",
        "変えた位置を考えない",
        "条件をそろえても結果の原因を一つに決めつけない。観察を根拠に考える。"
      ],
      [
        "条件が違う",
        "人数もコートもルールも変えた。",
        "違った条件を整理して、記録の単純比較を避ける",
        "得点だけでどちらが優れているか決める",
        "すべて同じ条件として扱う",
        "条件の違いを整理して、次に確かめることを一つ選ぶ。"
      ]
    ]
  },
  "kick": {
    "name": "蹴る方向とねらい",
    "group": "play",
    "goal": "ボールが進む方向とねらう場所を比べる。",
    "variants": [
      [
        "的の左に進む",
        "ボールがねらった的の左へ進んだ。",
        "先生とねらう位置とボールの進んだ方向を確認する",
        "強い力だけを考える",
        "的を見ずに蹴る",
        "進んだ方向とねらいを比べる。実際の蹴り方は先生と確かめよう。"
      ],
      [
        "的が変わる",
        "先生が安全を確認した別の場所に的を置いた。",
        "新しい的の方向とボールの位置を確認する",
        "前と同じ方向だけを見る",
        "力の大きさだけを比べる",
        "ねらう場所が変われば向きも考え直す。"
      ]
    ]
  }
},TARGETS={
  "ball-l-roll": "roll",
  "ball-l-catch": "catch",
  "ball-l-kick": "kick",
  "ball-l-target": "roll",
  "ball-l-tag": "tag",
  "ball-l-team": "team",
  "ball-m-hand": "pass",
  "ball-m-flag": "space",
  "ball-m-pass": "pass",
  "ball-m-goal": "shoot",
  "ball-m-tennis": "netReceive",
  "ball-m-net": "netSpace",
  "ball-m-base": "baseCover",
  "ball-m-base-cover": "baseCover",
  "ball-m-coop": "inclusive",
  "ball-h-soccer": "space",
  "ball-h-basket": "shoot",
  "ball-h-hand": "pass",
  "ball-h-def": "transition",
  "ball-h-volley": "netReceive",
  "ball-h-netspace": "netSpace",
  "ball-h-teeball": "baseThrow",
  "ball-h-base-support": "baseCover",
  "ball-h-fair": "inclusive",
  "ball-j-soccer": "pass",
  "ball-j-basket": "shoot",
  "ball-j-hand": "space",
  "ball-j-volley": "netReceive",
  "ball-j-racket": "netSpace",
  "ball-j-soft": "baseThrow",
  "ball-j-role": "baseCover",
  "ball-j-inclusive": "inclusive",
  "ball-s-goal": "transition",
  "ball-s-net": "netSpace",
  "ball-s-base": "baseThrow",
  "ball-s-review": "review",
  "ball-s-racket": "netSpace"
};

const D=globalThis.TAIKU_BALL;
const NEXT=[{id:"compare",label:"もう一つの場面と比べる"},{id:"board",label:"作戦ボードで話し合う"},{id:"teacher",label:"先生と易しい課題を選ぶ"},{id:"rest",label:"休む・観察する"}];
const card=id=>D.cards.find(c=>c.id===id),has=id=>Object.hasOwn(TARGETS,id)&&!!card(id),clone=v=>JSON.parse(JSON.stringify(v));
function targets(){return Object.keys(TARGETS)}
function initial(id){if(!has(id))throw Error("ボール教材が不正です");return {card:id,variant:0,answers:[null,null],next:null}}
function valid(s){return !!s&&has(s.card)&&[0,1].includes(s.variant)&&Array.isArray(s.answers)&&s.answers.length===2&&s.answers.every(x=>x===null||["a","b","c"].includes(x))&&(s.next===null||NEXT.some(n=>n.id===s.next))}
function transition(s,a){if(!valid(s)||!a)throw Error("判断教材の状態が不正です");switch(a.type){
case "variant":if(![0,1].includes(a.value))throw Error("場面が不正です");return {...s,variant:a.value,next:null};
case "answer":if(!["a","b","c"].includes(a.value))throw Error("回答が不正です");return {...s,answers:s.answers.map((v,i)=>i===s.variant?a.value:v)};
case "next":if(!NEXT.some(n=>n.id===a.value))throw Error("次の行動が不正です");return {...s,next:a.value};
case "reset":return initial(s.card);default:throw Error("操作が不正です")}}
function diagram(kind,v){if(!kind)return null;const token=(id,x,y,role,label)=>({id,x,y,role,label});if(kind==="pass")return {title:"パスコースの模式図",description:v===0?"Aへの通路に守る人、Bへの通路は空いている。":"Bへの通路に守る人、Aへの通路は空いている。",tokens:[token("ball",18,50,"ball","ボール"),token("a",78,23,"ally","味方 A"),token("b",78,77,"ally","味方 B"),token("def",48,v===0?36.5:63.5,"opponent","守る人")]};if(kind==="space")return {title:"味方と空間の模式図",description:v===0?"味方が上側に集まり、下側が空いている。":"味方が下側に移動し、別の場所が候補になる。",tokens:[token("ball",18,50,"ball","ボール"),token("a",62,v===0?23:77,"ally","味方 A"),token("b",82,v===0?28:72,"ally","味方 B"),token("space",65,v===0?76:24,"open","空いた場所")]};if(kind==="net")return {title:"相手の位置の模式図",description:v===0?"相手は右側、左側に空いた場所がある。":"相手は左側、右側に空いた場所がある。",tokens:[token("ball",50,78,"ball","自分"),token("op",v===0?77:23,25,"opponent","相手"),token("space",v===0?23:77,25,"open","空いた場所")],net:true};throw Error("図の種類が不正です")}
function view(s){if(!valid(s))throw Error("判断教材の状態が不正です");const c=card(s.card),k=TARGETS[s.card],data=CASES[k],row=data.variants[s.variant],idx=(targets().indexOf(s.card)+s.variant)%3,labels=row.slice(2,5),choices=Array.from({length:3},(_,i)=>({id:["a","b","c"][i],label:labels[(i-idx+3)%3]})),answer=s.answers[s.variant],correct=["a","b","c"][idx];
return {cardTitle:c.title,stage:D.stages.find(x=>x.id===c.stage).title,goal:data.goal,theme:data.name,observation:c.observe,question:c.question,variantLabels:data.variants.map(r=>r[0]),situation:row[1],choices,feedback:answer===null?null:{match:answer===correct,text:row[5]},diagram:diagram(data.diagram,s.variant),compared:s.answers.every(x=>x!==null),nextOptions:clone(NEXT),next:NEXT.find(n=>n.id===s.next)?.label||null,boardHref:"tactics.html?activity="+encodeURIComponent(c.id),safety:c.safety,notice:"この場面の条件だけを比べるための例です。実際の動きや得点・成功・安全性を予測するものではありません。先生とルール、用具、活動範囲を確認してください。記録は画面内のみで、閉じると消えます。"}}
globalThis.TAIKU_BALL_DECISION={targets,has,initial,valid,transition,view};
})();