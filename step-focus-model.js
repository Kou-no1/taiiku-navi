(()=>{"use strict";
const D=globalThis.TAIKU_STEP_FOCUS_DATA,copy=x=>JSON.parse(JSON.stringify(x)),get=id=>D.find(x=>x.id===id),plain=s=>String(s).replace(/<rt>[\s\S]*?<\/rt>/g,"").replace(/<[^>]*>/g,"").trim();
function entries(){return copy(D)}
function compatible(skill){const d=get(skill?.id);return !!d&&Array.isArray(skill.steps)&&skill.steps.length===d.steps.length&&skill.steps.every((s,i)=>plain(s.title)===d.steps[i].title)&&Array.isArray(skill.advices)&&skill.advices.length===d.issues.length&&skill.advices.every((a,i)=>plain(a.problem)===d.issues[i].label)}
function initial(id){if(!get(id))throw Error("技能が不正です");return {skillId:id,index:0,issue:null}}
function valid(s){const d=get(s?.skillId);return !!d&&Number.isInteger(s.index)&&s.index>=0&&s.index<d.steps.length&&(s.issue===null||d.issues.some(x=>x.id===s.issue&&x.step===s.index))}
function transition(s,a){if(!valid(s)||!a)throw Error("観察の状態が不正です");const d=get(s.skillId);switch(a.type){case "step":if(!Number.isInteger(a.index)||a.index<0||a.index>=d.steps.length)throw Error("段階が不正です");return {...s,index:a.index,issue:null};case "issue":{const x=d.issues.find(x=>x.id===a.id);if(!x)throw Error("つまずきが不正です");return {...s,index:x.step,issue:x.id}}case "reset":return initial(s.skillId);default:throw Error("操作が不正です")}}
function view(s){if(!valid(s))throw Error("観察の状態が不正です");const d=get(s.skillId);return {title:d.title,steps:copy(d.steps),issues:copy(d.issues),step:copy(d.steps[s.index]),cardHref:"../apparatus.html?skill="+encodeURIComponent(d.card),notice:"この観察ナビは練習の合否や安全性を判定しません。先生と見本・用具・自分に合う課題を確認しよう。観察の選択は保存しません。以前の記録は当時の内容として扱います。"}}
globalThis.TAIKU_STEP_FOCUS={entries,compatible,initial,valid,transition,view};
})();