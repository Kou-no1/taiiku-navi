(()=>{"use strict";
const PROFILES={
  "sprint": {
    "name": "短距離走・かけっこ",
    "aliases": [
      "短距離走",
      "たんきょりそう",
      "スタート",
      "かけっこ"
    ],
    "conditions": "距離・コース・計時方法・スタートの合図",
    "unit": "時間",
    "phases": [
      [
        "start",
        "スタート",
        "合図から動き始める場面",
        "合図の前後で、自分の動きはどう変わった？",
        "合図から最初の一歩までの動き",
        "最後の順位だけ",
        "ゴール後の靴の色",
        "走り始めを比べるには、合図と動き始めを同じ映像条件で見よう。"
      ],
      [
        "run",
        "走っているとき",
        "腕・足・走りのリズム",
        "途中でリズムが変わる場面はある？",
        "同じ区間の腕と足の動き",
        "身長の違いだけ",
        "走った距離と無関係な順位",
        "同じ区間の動きに注目すると、自分の変化を考えやすい。"
      ],
      [
        "finish",
        "ゴール・減速",
        "ゴール後の動きと空間",
        "走り終えた後、どこを確認する？",
        "ゴールの先の空間と減速の様子",
        "スタートの順番だけ",
        "計測画面の色",
        "ゴール後まで観察する。実際の減速場所は先生が確保する。"
      ]
    ],
    "issues": [
      [
        "start",
        "スタートが遅れる",
        "start",
        "先生と合図や計時条件をそろえ、動き始めを観察する。"
      ],
      [
        "rhythm",
        "途中でリズムが乱れる",
        "run",
        "同じ区間を見比べ、自分が確かめたい動きを一つ選ぶ。"
      ],
      [
        "stop",
        "ゴールで急に止まる",
        "finish",
        "活動を急がず、先生とゴール後の動線・減速場所を確認する。"
      ]
    ]
  },
  "relay": {
    "name": "リレー",
    "aliases": [
      "リレー",
      "りれー",
      "バトン",
      "受け渡し"
    ],
    "conditions": "距離・コース・走る順番・受け渡し方法・計時方法",
    "unit": "時間",
    "phases": [
      [
        "approach",
        "近づく",
        "渡す人と受ける人の位置",
        "受け渡しの前に見ることは？",
        "二人の位置と先生と決めた合図",
        "バトンの色だけ",
        "チームの順位だけ",
        "二人の位置と合図を観察すると、連携の課題を考えやすい。"
      ],
      [
        "exchange",
        "受け渡す",
        "手とバトン、二人の動き",
        "受け渡しの様子を比べるなら？",
        "渡す人・受ける人・バトンの関係",
        "受け渡した後の順位だけ",
        "ゴールの写真だけ",
        "受け渡し前後の連携を見比べる。方法は先生と確認する。"
      ],
      [
        "exit",
        "受け渡し後",
        "次の走者と走路から離れる動き",
        "接触を防ぐために話し合うことは？",
        "走路・待機位置・受け渡し後の動線",
        "バトンの模様",
        "記録の桁数",
        "待機と移動の場所が重ならないよう先生と確認する。"
      ]
    ],
    "issues": [
      [
        "match",
        "受け渡しが合わない",
        "approach",
        "使う用具・合図・二人の位置を先生と確認する。"
      ],
      [
        "pause",
        "受け渡しで止まる",
        "exchange",
        "歩くなど先生が選んだ易しい課題で、受け渡し前後の動きを観察する。"
      ],
      [
        "contact",
        "接触しそうになる",
        "exit",
        "活動を止め、先生と走路・待機位置・役割を見直す。"
      ]
    ]
  },
  "hurdle": {
    "name": "ハードル走",
    "aliases": [
      "ハードル",
      "はーどる",
      "インターバル"
    ],
    "conditions": "器具の種類・高さ・間隔・コース・計時方法",
    "unit": "時間",
    "phases": [
      [
        "approach",
        "器具に近づく",
        "器具までの走りとリズム",
        "越える前に、何を比べよう？",
        "同じ器具までの歩幅やリズム",
        "別の高さの記録だけ",
        "服装の色",
        "器具までの動きのつながりに注目する。高さ・間隔は先生が決める。"
      ],
      [
        "over",
        "器具を越える場面",
        "手足の位置と身体の動き",
        "越える場面で見ることは？",
        "器具と身体の位置関係",
        "他の人の順位だけ",
        "器具の色だけ",
        "動作を観察し、無理に越えることや同じフォームを求めない。"
      ],
      [
        "between",
        "次の器具へ",
        "越えた後の走りとリズム",
        "リズムの変化を見つけるには？",
        "器具を越えた後と次の器具までの動き",
        "合計タイムだけ",
        "用具の名前だけ",
        "越える前後の動きの関係を見比べ、先生と課題を選ぶ。"
      ]
    ],
    "issues": [
      [
        "fear",
        "越えるのが不安",
        "approach",
        "観察や先生が設定した低い目印の課題を選ぶ。"
      ],
      [
        "stop",
        "越えた後に止まる",
        "between",
        "越える前後を観察し、先生と安全な条件を見直す。"
      ],
      [
        "spacing",
        "間隔が合わない",
        "between",
        "自分で器具を変更せず、先生が認めた場から課題を選ぶ。"
      ]
    ]
  },
  "longjump": {
    "name": "幅跳び・走り幅跳び",
    "aliases": [
      "幅跳び",
      "はばとび",
      "走り幅跳び",
      "走幅跳",
      "踏み切り"
    ],
    "conditions": "助走の条件・踏み切りの基準・着地場所・測定方法",
    "unit": "距離",
    "phases": [
      [
        "approach",
        "助走",
        "助走の終わりと踏み切りへのつながり",
        "踏み切る場所が合わないときは？",
        "助走終盤と踏み切り位置の関係",
        "砂場の色だけ",
        "最長記録だけ",
        "助走と踏み切り位置を同じ条件で観察する。"
      ],
      [
        "takeoff",
        "踏み切り",
        "踏み切った位置と動き",
        "前回との違いを見つけるなら？",
        "踏み切る位置とその前後の動き",
        "着地後の順位だけ",
        "靴の色だけ",
        "位置と動きを結び付けて考える。先生と課題を調整する。"
      ],
      [
        "flight",
        "空中",
        "踏み切りから着地までのつながり",
        "空中の場面は何と合わせて見る？",
        "踏み切りと着地を含む前後の場面",
        "飛んだ一瞬の写真だけ",
        "計測した距離だけ",
        "一瞬の姿勢だけで動作の良し悪しを決めない。"
      ],
      [
        "landing",
        "着地",
        "着地場所と活動後の移動",
        "次の人の活動前に確認することは？",
        "着地場所と前の人が離れたこと",
        "助走の順位だけ",
        "目印の色だけ",
        "着地設備・順番・離れる経路は先生が確認する。"
      ]
    ],
    "issues": [
      [
        "spot",
        "踏み切る場所が合わない",
        "takeoff",
        "先生の設定した目印を使い、助走と踏み切りの位置を観察する。"
      ],
      [
        "pause",
        "跳ぶ前に止まる",
        "approach",
        "先生と短い助走や観察など易しい課題を選ぶ。"
      ],
      [
        "fear",
        "着地が不安",
        "landing",
        "無理に跳ばず、先生と着地場所を確認し、観察や跳び遊びに戻る。"
      ]
    ]
  },
  "highjump": {
    "name": "高跳び・走り高跳び",
    "aliases": [
      "高跳び",
      "たかとび",
      "走り高跳び",
      "走高跳"
    ],
    "conditions": "助走の条件・器具の種類と高さ・着地設備・測定方法",
    "unit": "高さ",
    "phases": [
      [
        "approach",
        "助走",
        "助走の方向と踏み切りの位置",
        "助走を観察するときは？",
        "助走の方向と踏み切り位置の関係",
        "バーの色だけ",
        "最高記録だけ",
        "助走と踏み切りの関係を先生と確認する。"
      ],
      [
        "takeoff",
        "踏み切り",
        "踏み切る場面と器具の位置",
        "踏み切りの位置が合わないときは？",
        "踏み切った場所と器具の位置",
        "他の人の身長だけ",
        "ゴールの時刻だけ",
        "位置の違いを観察する。実技の方法は先生の指導に従う。"
      ],
      [
        "clear",
        "器具を越える場面",
        "器具と身体の関係",
        "一瞬の姿勢だけで判断できる？",
        "前後の動きと先生が設定した課題も確認する",
        "高さの数値だけで決める",
        "写真の背景だけで決める",
        "静止画だけで技法や安全性を判断しない。"
      ],
      [
        "landing",
        "着地",
        "着地設備と活動後の動線",
        "高さを上げる前に優先することは？",
        "先生による設備・体調・課題の確認",
        "記録の順位",
        "バーの色",
        "高さを上げることを求めない。心配なら観察や休むことを選べる。"
      ]
    ],
    "issues": [
      [
        "fear",
        "高さがこわい",
        "approach",
        "教師が選んだ低い目印や見学から始める。高さを上げなくてよい。"
      ],
      [
        "spot",
        "踏み切る場所が合わない",
        "takeoff",
        "先生が設定した場の助走と踏み切り位置を観察する。"
      ],
      [
        "landing",
        "着地が心配",
        "landing",
        "活動を止めて先生と着地設備を確認する。無理に実技を続けない。"
      ]
    ]
  },
  "hop": {
    "name": "片足・両足の跳び遊び",
    "aliases": [
      "跳び遊び",
      "とびあそび",
      "片足",
      "両足"
    ],
    "conditions": "目印・床・遊び方・活動場所",
    "unit": null,
    "phases": [
      [
        "ready",
        "じゅんび",
        "立つ場所と目印",
        "はじめに何を見よう？",
        "立つ場所と目印",
        "友だちの順位",
        "服の色",
        "先生と遊ぶ場所を確認しよう。"
      ],
      [
        "jump",
        "とぶ",
        "片足と両足の違い",
        "片足と両足は何が違う？",
        "使う足の数と動き",
        "目印の色だけ",
        "友だちの名前",
        "どちらの遊びも先生と自分に合うものを選ぼう。"
      ],
      [
        "land",
        "おりる",
        "足が地面についた場面",
        "次の人が遊ぶ前に何を見る？",
        "着地した場所と人の動き",
        "遊びの名前だけ",
        "靴の色だけ",
        "先生と順番と場所を確認しよう。"
      ]
    ],
    "issues": [
      [
        "balance",
        "バランスがむずかしい",
        "ready",
        "先生と、歩く・目印をまたぐ・観察するなどの遊びを選ぼう。"
      ],
      [
        "rhythm",
        "足の動きが分からない",
        "jump",
        "片足と両足を使う場面を見比べよう。"
      ],
      [
        "fear",
        "おりるのが心配",
        "land",
        "無理に跳ばず、先生と場所や課題を確認しよう。"
      ]
    ]
  }
},TARGETS={
  "move-l-run": [
    "sprint"
  ],
  "move-l-relay": [
    "relay"
  ],
  "move-l-hop": [
    "hop"
  ],
  "move-m-run": [
    "sprint"
  ],
  "move-m-relay": [
    "relay"
  ],
  "move-m-hurdle": [
    "hurdle"
  ],
  "move-m-longjump": [
    "longjump"
  ],
  "move-m-highjump": [
    "highjump"
  ],
  "move-h-run": [
    "sprint"
  ],
  "move-h-relay": [
    "relay"
  ],
  "move-h-hurdle": [
    "hurdle"
  ],
  "move-h-longjump": [
    "longjump"
  ],
  "move-h-highjump": [
    "highjump"
  ],
  "move-j-sprint": [
    "sprint",
    "relay"
  ],
  "move-j-hurdle": [
    "hurdle"
  ],
  "move-j-longjump": [
    "longjump"
  ],
  "move-j-highjump": [
    "highjump"
  ],
  "move-s-run": [
    "sprint",
    "relay"
  ],
  "move-s-hurdle": [
    "hurdle"
  ],
  "move-s-jump": [
    "longjump",
    "highjump"
  ]
};

const D=globalThis.TAIKU_MOVEMENT,find=(card)=>D.cards.find(c=>c.id===card);
const NEXT=[{id:"observe",label:"もう一度観察する"},{id:"easy",label:"先生と易しい課題を選ぶ"},{id:"try",label:"先生と確かめる"},{id:"rest",label:"休む・見学する"}],CONDITIONS=[{id:"same",label:"条件をそろえた"},{id:"different",label:"条件が違う"},{id:"unknown",label:"まだ確認していない"}];
function allowed(card){return Object.hasOwn(TARGETS,card)&&find(card)?[...TARGETS[card]]:[]}
function targets(){return Object.keys(TARGETS)}
function aliases(card){return allowed(card).flatMap(k=>[...PROFILES[k].aliases])}
function profiles(card){return allowed(card).map(id=>({id,name:PROFILES[id].name}))}
function initial(card,preferred){const ids=allowed(card);if(!ids.length)throw Error("陸上教材が不正です");const profile=ids.includes(preferred)?preferred:ids[0];return {card,profile,phase:PROFILES[profile].phases[0][0],answer:null,issue:null,conditions:"unknown",next:null}}
function valid(s){if(!s||!allowed(s.card).includes(s.profile))return false;const p=PROFILES[s.profile];return p.phases.some(x=>x[0]===s.phase)&&(s.answer===null||["a","b","c"].includes(s.answer))&&(s.issue===null||p.issues.some(x=>x[0]===s.issue&&x[2]===s.phase))&&CONDITIONS.some(x=>x.id===s.conditions)&&(s.next===null||NEXT.some(x=>x.id===s.next))}
function transition(s,a){if(!valid(s)||!a)throw Error("観察状態が不正です");const p=PROFILES[s.profile];switch(a.type){
case "profile":if(!allowed(s.card).includes(a.value))throw Error("対象外の種目です");return a.value===s.profile?s:initial(s.card,a.value);
case "phase":if(!p.phases.some(x=>x[0]===a.value))throw Error("場面が不正です");return {...s,phase:a.value,answer:null,issue:null};
case "answer":if(!["a","b","c"].includes(a.value))throw Error("回答が不正です");return {...s,answer:a.value};
case "issue":{const issue=p.issues.find(x=>x[0]===a.value);if(!issue)throw Error("課題が不正です");return {...s,phase:issue[2],issue:issue[0],answer:null}}
case "conditions":if(!CONDITIONS.some(x=>x.id===a.value))throw Error("条件が不正です");return {...s,conditions:a.value};
case "next":if(a.value!==null&&!NEXT.some(x=>x.id===a.value))throw Error("次の行動が不正です");return {...s,next:a.value};
case "reset":return initial(s.card,s.profile);default:throw Error("操作が不正です")}}
function view(s){if(!valid(s))throw Error("観察状態が不正です");const p=PROFILES[s.profile],c=find(s.card),idx=p.phases.findIndex(x=>x[0]===s.phase),row=p.phases[idx];
const correctIndex=(idx+Object.keys(PROFILES).indexOf(s.profile))%3,answers=[row[4],row[5],row[6]];const rotated=Array.from({length:3},(_,i)=>({id:["a","b","c"][i],label:answers[(i-correctIndex+3)%3]})),correctId=rotated[correctIndex].id;
const conditionTip=s.conditions==="same"?(p.unit?"同じ条件なら"+p.unit+"の変化を比べる手がかりになります。ただし記録だけで動きの改善を断定しません。":"同じ遊びの条件で動きの違いを観察しましょう。"):s.conditions==="different"?"条件の違いも記録に影響します。数値をそのまま比べず、違った条件を先生と整理しましょう。":"先に条件を先生と確認しましょう。確認できないときは記録の優劣を判断しません。";
const stage=D.stages.find(g=>g.id===c.stage),low=c.stage==="e12";
return {name:p.name,stage:stage.title,low,phases:p.phases.map(x=>({id:x[0],label:x[1],focus:x[2]})),phase:{id:row[0],label:row[1],focus:row[2],question:row[3]},answers:rotated,feedback:s.answer===null?null:{match:s.answer===correctId,text:row[7]},issues:p.issues.map(x=>({id:x[0],label:x[1]})),issue:p.issues.find(x=>x[0]===s.issue)?.[3]||null,conditions:p.conditions,conditionOptions:CONDITIONS.map(x=>({...x})),conditionTip,nextOptions:NEXT.map(x=>({...x})),next:NEXT.find(x=>x.id===s.next)?.label||null,safety:c.safety,notice:"観察の問いは考え方の例です。技の合否、実技フォーム、安全性を判定するものではありません。先生が活動場所・用具・体調を確認し、課題を選びます。記録は画面内だけで、閉じると消えます。"};
}
globalThis.TAIKU_TRACK_STUDY={targets,allowed,aliases,profiles,initial,valid,transition,view};
})();