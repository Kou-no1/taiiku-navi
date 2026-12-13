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
  }
};
const steps=[["observe","1 みる"],["choose","2 えらぶ"],["reflect","3 ふりかえる"]];
const feelings=[["noticed","きづいたことが ある"],["asked","せんせいに ききたい"],["unsure","まだ わからない"]];
const nexts=[["again","もういちど みる"],["ask","せんせいと そうだんする"],["rest","やすむ・みている"]];
const pairs=a=>a.map(([id,label,text])=>({id,label,...(text===undefined?{}:{text})}));
function lookup(id){if(!Object.hasOwn(profiles,id))return null;const [type,key]=id.split(":"),D=type==="movement"?globalThis.TAIKU_MOVEMENT:globalThis.TAIKU_BALL;const card=D?.cards.find(c=>c.id===key&&c.stage==="e12");if(!card)return null;
  return {id,...profiles[id],card,source:D.sources[card.sourceId]||null,video:(D.videos||[]).find(v=>v.id===card.videoId)||null};}
function get(id){const p=lookup(id);return p?{id:p.id,title:p.title,ageLabel:p.ageLabel,shortSafety:p.shortSafety,observe:p.observe,question:p.question,practice:p.practice,examplePrompt:p.examplePrompt,examples:pairs(p.examples),choices:pairs(p.choices),reflect:p.reflect,source:p.source?{title:p.source.title,url:p.source.url,verification:p.source.verification}:null,hasVideo:!!p.video}:null;}
function ids(){return Object.keys(profiles).filter(id=>!!lookup(id));}
function initial(id,grade=0){if(!lookup(id))throw Error("対象外の教材");const g=globalThis.TAIKU_LEARNING_ROUTE?.match(grade,{stage:"e12"})||0;return {id,grade:g,step:"observe",example:null,choice:null,feeling:null,next:null};}
const has=(list,id)=>id===null||list.some(x=>x[0]===id);
function valid(s){const p=lookup(s?.id);return !!p&&[0,1,2].includes(s.grade)&&steps.some(x=>x[0]===s.step)&&has(p.examples,s.example)&&has(p.choices,s.choice)&&has(feelings,s.feeling)&&has(nexts,s.next);}
function transition(s,a){if(!valid(s)||!a)throw Error("不正な操作");const p=lookup(s.id);if(a.type==="reset")return initial(s.id,s.grade);
  if(a.type==="step"){if(!steps.some(x=>x[0]===a.value))throw Error("不正な場面");return {...s,step:a.value};}
  const options={example:p.examples,choice:p.choices,feeling:feelings,next:nexts};
  if(!Object.hasOwn(options,a.type)||!has(options[a.type],a.value))throw Error("不正な選択");
  return {...s,[a.type]:s[a.type]===a.value?null:a.value};}
function sheetText(id){const p=get(id);if(!p)return null;return {observe:p.observe,question:p.question,practice:p.practice,choices:[["watched","みほんを みた"],["thought","きづいたことが ある"],["talked","せんせい・ともだちと はなした"],["rested","やすんだ・みていた"]],nexts:[["watch","もういちど みる"],["consult","せんせいと そうだんする"],["share","きづいたことを つたえる"],["rest","やすむ・みている"]]};}
function view(s){if(!valid(s))throw Error("不正な状態");const p=get(s.id);return {...p,grade:s.grade,step:s.step,steps:pairs(steps),feelings:pairs(feelings),nexts:pairs(nexts),selectedExample:p.examples.find(x=>x.id===s.example)||null,selectedChoice:p.choices.find(x=>x.id===s.choice)||null,selectedFeeling:pairs(feelings).find(x=>x.id===s.feeling)||null,selectedNext:pairs(nexts).find(x=>x.id===s.next)||null,worksheet:globalThis.TAIKU_LEARNING_ROUTE.withGrade("reflection.html?card="+encodeURIComponent(s.id)+"#sheet",s.grade,{stage:"e12"})};}
globalThis.TAIKU_GUIDED_LEARNING={ids,get,initial,valid,transition,view,sheetText};
})();
