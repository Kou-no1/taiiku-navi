(()=>{"use strict";
const D=globalThis.TAIKU_STEP_FOCUS_DATA,copy=x=>JSON.parse(JSON.stringify(x)),get=id=>D.find(x=>x.id===id),plain=s=>String(s).replace(/<rt>[\s\S]*?<\/rt>/g,"").replace(/<[^>]*>/g,"").trim();
const STUDY={
  "tobibako-heikkyaku:01": {"focus":"vaultcompare","example":"open","label":"開脚跳びとかかえ込み跳びを比べる"},
  "tobibako-heikkyaku:02": {"focus":"vaultphase","example":"phase1","label":"両足の踏み切りを確認する"},
  "tobibako-heikkyaku:03": {"focus":"vaultcompare","example":"tuck","label":"足をかかえ込む動きの特徴を見る"},
  "tobibako-heikkyaku:04": {"focus":"support","example":"hands-knees","label":"両手で体を支える観察教材を見る"},
  "tobibako-heikkyaku:05": {"focus":"vaultphase","example":"phase2","label":"着手から跳び越しのつながりを見る"},
  "tobibako-heikkyaku:06": {"focus":"vaultphase","example":"phase3","label":"着地の観察点を見る"},
  "tetsubo-maemawari:01": {"focus":"frontdown","example":"phase0","label":"支持の姿勢を観察する"},
  "tetsubo-maemawari:02": {"focus":"grip","example":"over","label":"親指と握り方を確認する"},
  "tetsubo-maemawari:03": {"focus":"frontdown","example":"phase1","label":"前へ回る場面を観察する"},
  "tetsubo-maemawari:04": {"focus":"frontdown","example":"phase1","label":"腰と鉄棒の関係を観察する"},
  "tetsubo-maemawari:05": {"focus":"frontdown","example":"phase2","label":"両足の着地と終わりを観察する"},
  "tetsubo-ashikake:01": {"focus":"kneeswing","example":"phase0","label":"掛ける膝と鉄棒の関係を観察する"},
  "tetsubo-ashikake:02": {"focus":"grip","example":"over","label":"両手と握り方を確認する"},
  "tetsubo-ashikake:03": {"focus":"kneeswing","example":"phase1","label":"掛けていない足の振りを観察する"},
  "tetsubo-ashikake:04": {"focus":"kneeswing","example":"phase1","label":"振りと腕の動きを観察する"},
  "tetsubo-ashikake:06": {"focus":"kneeswing","example":"phase2","label":"支持へのつながりを観察する"},
  "tetsubo-kuchuu:01": {"focus":"barcycle","example":"case-b","label":"逆上がりと後方支持回転を比べる"},
  "tetsubo-kuchuu:02": {"focus":"barcycle","example":"case-c","label":"支持から始まる技を観察する"},
  "tetsubo-kuchuu:03": {"focus":"barcycle","example":"case-c","label":"後方へ回る技の特徴を確認する"},
  "tetsubo-kuchuu:06": {"focus":"barcycle","example":"case-c","label":"支持に戻る技を確認する"},
  "mat-kaikyaku:03": {"focus":"straddle","example":"inside","label":"足の接地と両手の支えを観察する"},
  "mat-kaikyaku:04": {"focus":"straddle","example":"inside","label":"脚の間の両手と足を比べる"},
  "mat-kaikyaku:05": {"focus":"straddle","example":"standing","label":"開脚立ちの終わりを観察する"},
  "mat-zenten:01": {
    "focus": "mat",
    "example": "shoulder",
    "label": "前転の両手の位置を比べる"
  },
  "mat-kouten:01": {
    "focus": "back",
    "example": "phase0",
    "label": "後転の丸まりを観察する"
  },
  "mat-kouten:03": {
    "focus": "back",
    "example": "phase1",
    "label": "後ろへ転がる場面を観察する"
  },
  "mat-kouten:04": {
    "focus": "back",
    "example": "phase2",
    "label": "両手で押す場面を観察する"
  },
  "mat-kouten:05": {
    "focus": "back",
    "example": "phase2",
    "label": "両手の支えと起き上がりを観察する"
  },
  "mat-sokuten:01": {"focus":"side","example":"phase0","label":"進む方向と手足の接地順序を比べる"},
  "mat-sokuten:02": {"focus":"support","example":"hands-knees","label":"両手で体を支える場面を比べる"},
  "mat-toritsu:01": {"focus":"support","example":"hands-knees","label":"両手と膝・足の位置を比べる"},
  "mat-toritsu:02": {"focus":"alignment","example":"example-a","label":"肩と手の前後の位置を比べる"},
  "mat-toritsu:04": {"focus":"alignment","example":"example-b","label":"手と肩の位置を観察する"},
  "tobibako-kaikyaku:03": {"focus":"support","example":"hands-knees","label":"支持遊びの手と膝・足を比べる"},
  "mat-sokuten:03": {
    "focus": "side",
    "example": "phase0",
    "label": "手・手・足・足の順序を確認する"
  },
  "mat-sokuten:04": {
    "focus": "side",
    "example": "phase0",
    "label": "手足の接地順序を確認する"
  },
  "mat-sokuten:06": {
    "focus": "side",
    "example": "phase2",
    "label": "最初の足から着地を観察する"
  },
  "tetsubo-sakaagari:01": {
    "focus": "grip",
    "example": "over",
    "label": "鉄棒の握り方と親指の位置を確認する"
  },
  "tetsubo-sakaagari:03": {
    "focus": "distance",
    "example": "near",
    "label": "腕と体の引きつけを比べる"
  },
  "tetsubo-sakaagari:05": {
    "focus": "distance",
    "example": "near",
    "label": "鉄棒と腹部の位置を比べる"
  },
  "tobibako-kaikyaku:01": {
    "focus": "vault",
    "phase": "takeoff",
    "example": "near",
    "label": "両足の踏み切りの観察点を見る"
  },
  "tobibako-kaikyaku:02": {
    "focus": "vault",
    "phase": "contact",
    "example": "far",
    "label": "奥側への着手位置を比べる"
  },
  "tobibako-kaikyaku:05": {
    "focus": "vault",
    "phase": "release",
    "example": "near",
    "label": "突き放しの観察点を見る"
  },
  "tobibako-daijo:03": {
    "focus": "rollvault",
    "example": "phase1",
    "label": "着手と腰の位置を観察する"
  },
  "tobibako-daijo:04": {
    "focus": "rollvault",
    "example": "phase2",
    "label": "前方への回転を観察する"
  },
  "tobibako-daijo:06": {
    "focus": "rollvault",
    "example": "phase3",
    "label": "着地の観察点を見る"
  }
};
function entries(){return copy(D)}
function study(s){if(!valid(s))throw Error("観察の状態が不正です");const d=get(s.skillId),t=STUDY[d.steps[s.index].id];if(!t)return null;const href="../apparatus.html?skill="+encodeURIComponent(d.card)+"&focus="+encodeURIComponent(t.focus)+"&example="+encodeURIComponent(t.example)+(t.phase?"&phase="+encodeURIComponent(t.phase):"");return {...copy(t),href}}
function compatible(skill){const d=get(skill?.id);return !!d&&Array.isArray(skill.steps)&&skill.steps.length===d.steps.length&&skill.steps.every((s,i)=>plain(s.title)===d.steps[i].title)&&Array.isArray(skill.advices)&&skill.advices.length===d.issues.length&&skill.advices.every((a,i)=>plain(a.problem)===d.issues[i].label)}
function initial(id){if(!get(id))throw Error("技能が不正です");return {skillId:id,index:0,issue:null}}
function valid(s){const d=get(s?.skillId);return !!d&&Number.isInteger(s.index)&&s.index>=0&&s.index<d.steps.length&&(s.issue===null||d.issues.some(x=>x.id===s.issue&&x.step===s.index))}
function transition(s,a){if(!valid(s)||!a)throw Error("観察の状態が不正です");const d=get(s.skillId);switch(a.type){case "step":if(!Number.isInteger(a.index)||a.index<0||a.index>=d.steps.length)throw Error("段階が不正です");return {...s,index:a.index,issue:null};case "issue":{const x=d.issues.find(x=>x.id===a.id);if(!x)throw Error("つまずきが不正です");return {...s,index:x.step,issue:x.id}}case "reset":return initial(s.skillId);default:throw Error("操作が不正です")}}
function view(s){if(!valid(s))throw Error("観察の状態が不正です");const d=get(s.skillId);return {title:d.title,steps:copy(d.steps),issues:copy(d.issues),step:copy(d.steps[s.index]),cardHref:"../apparatus.html?skill="+encodeURIComponent(d.card),study:study(s),notice:"この観察ナビは練習の合否や安全性を判定しません。先生と見本・用具・自分に合う課題を確認しよう。観察の選択は保存しません。以前の記録は当時の内容として扱います。"}}
globalThis.TAIKU_STEP_FOCUS={entries,compatible,initial,valid,transition,view};
})();