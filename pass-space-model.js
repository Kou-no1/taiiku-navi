(()=>{
"use strict";
// EX-TAIIKU-3D-001. Coordinates are invented grid units, NOT regulation court
// dimensions, actual body sizes, trajectories, safe distances or performance.
const ids=["ball-m-pass","ball-h-basket","ball-j-basket","ball-s-goal"];
const cards=()=>globalThis.TAIKU_BALL?.cards||[],route=()=>globalThis.TAIKU_LEARNING_ROUTE;
const D=Object.freeze({A:{x:0,z:0},B:{x:0,z:1.25},C:{x:0,z:-2}});
const T=Object.freeze({A:{x:4,z:0},B:{x:4,z:2.5}});
const S=Object.freeze({x:-4,z:0}),RADIUS=0.65;
const FIELD={minX:-6,maxX:6,minZ:-4,maxZ:4};
const MISSIONS=[
 {id:"receiver",title:"受ける場所だけを変える",before:{receiver:"A",defender:"A"},after:{receiver:"B",defender:"A"},question:"守備の場所は同じ。受ける場所を変えると、直線と守備の円の関係はどう変わる？",explain:"守備Aはそのまま。受ける場所AからBへの変更で直線の向きが変わり、円との重なりがなくなる例。"},
 {id:"defender",title:"守備の場所だけを変える",before:{receiver:"B",defender:"A"},after:{receiver:"B",defender:"B"},question:"受ける場所は同じ。守備の場所だけが変わると、何が変わる？",explain:"受ける場所Bはそのまま。守備AからBへの変更で円の位置が変わり、同じ直線と重なる例。"},
 {id:"same-answer",title:"結果が同じ配置を見比べる",before:{receiver:"B",defender:"A"},after:{receiver:"B",defender:"C"},question:"二つの配置で「離れる・重なる」の結果は同じかな。離れ方まで同じかな？",explain:"どちらも円と直線は離れるが、守備Cの方が円の中心から直線までの最短距離が大きい。二択の答えだけでは違いを説明しきれない。"}
];
const clone=v=>JSON.parse(JSON.stringify(v));
const points=(table)=>Object.keys(table).map(id=>({id,...table[id]}));
function supports(id){return ids.includes(id)&&cards().some(c=>c.id===id&&c.group==="goal");}
function targets(){return ids.filter(supports);}
function missions(){return clone(MISSIONS);}
function mission(id){const m=MISSIONS.find(x=>x.id===id);return m?clone(m):null;}
function initial(id,g=0){const c=cards().find(x=>x.id===id);if(!supports(id))throw Error("対象外の教材");return {id,grade:route().match(g,c),receiver:"A",defender:"A",prediction:null,revealed:false,reference:null,view:"top",yaw:0,zoom:1,quality:"low"};}
function valid(s){return !!s&&supports(s.id)&&Number.isInteger(s.grade)&&(s.grade===0||route().match(s.grade,cards().find(c=>c.id===s.id))===s.grade)&&Object.hasOwn(T,s.receiver)&&Object.hasOwn(D,s.defender)&&[null,"overlap","apart","unsure"].includes(s.prediction)&&(s.reference===null||(s.reference&&Object.hasOwn(T,s.reference.receiver)&&Object.hasOwn(D,s.reference.defender)))&&typeof s.revealed==="boolean"&&(!s.revealed||s.prediction!==null)&&["top","oblique","sender"].includes(s.view)&&Number.isFinite(s.yaw)&&s.yaw>=-180&&s.yaw<=180&&Number.isFinite(s.zoom)&&s.zoom>=0.7&&s.zoom<=1.6&&["low","standard"].includes(s.quality);}
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const angle=v=>((v+180)%360+360)%360-180;
function transition(s,a){if(!valid(s)||!a)throw Error("不正な状態");let n;
  switch(a.type){
    case "receiver":case "defender":{const table=a.type==="receiver"?T:D;if(!Object.hasOwn(table,a.value))throw Error("不正な位置");return s[a.type]===a.value?s:{...s,[a.type]:a.value,prediction:null,revealed:false};}
    case "predict":if(!["overlap","apart","unsure"].includes(a.value))throw Error("不正な予想");return {...s,prediction:a.value,revealed:false};
    case "reveal":return s.prediction===null?s:{...s,revealed:true};
    case "layout":{if(!Object.hasOwn(T,a.receiver)||!Object.hasOwn(D,a.defender))throw Error("不正な配置");return {...s,receiver:a.receiver,defender:a.defender,prediction:null,revealed:false};}
    case "remember":return s.revealed?{...s,reference:{receiver:s.receiver,defender:s.defender}}:s;
    case "clearReference":return {...s,reference:null};
    case "view":if(!["top","oblique","sender"].includes(a.value))throw Error("不正な視点");return {...s,view:a.value,yaw:0,zoom:1};
    case "rotate":if(!Number.isFinite(a.delta)||Math.abs(a.delta)>180)throw Error("不正な回転");return {...s,view:"oblique",yaw:angle(s.yaw+a.delta)};
    case "zoom":if(!Number.isFinite(a.factor)||a.factor<=0||a.factor>4)throw Error("不正な倍率");return {...s,zoom:clamp(s.zoom*a.factor,0.7,1.6)};
    case "quality":if(!["low","standard"].includes(a.value))throw Error("不正な画質");return {...s,quality:a.value};
    case "resetView":return {...s,view:"top",yaw:0,zoom:1};
    case "reset":return initial(s.id,s.grade);
    default:throw Error("不正な操作");
  }
}
function relation(from,to,marker,radius=RADIUS){
  if(![from,to,marker].every(p=>p&&Number.isFinite(p.x)&&Number.isFinite(p.z))||!Number.isFinite(radius)||radius<0)throw Error("座標が不正");
  const dx=to.x-from.x,dz=to.z-from.z,den=dx*dx+dz*dz;if(den===0)throw Error("始点と終点が同じです");
  const t=clamp(((marker.x-from.x)*dx+(marker.z-from.z)*dz)/den,0,1),nearest={x:from.x+t*dx,z:from.z+t*dz},distance=Math.hypot(marker.x-nearest.x,marker.z-nearest.z);
  return {nearest,distance,overlap:distance<=radius+1e-9};
}
// Horizontal orthogonal projection onto the right axis of the sender-to-receiver direction.
// The UI separates roles into rows: it is NOT a person\u0027s actual field of vision.
function projection(from,to,p){if(![from,to,p].every(v=>v&&Number.isFinite(v.x)&&Number.isFinite(v.z)))throw Error("座標が不正");const dx=to.x-from.x,dz=to.z-from.z,len=Math.hypot(dx,dz);if(!len)throw Error("座標が不正");const px=p.x-from.x,pz=p.z-from.z;return {lateral:(-dz*px+dx*pz)/len,depth:(dx*px+dz*pz)/len};}
function observation(receiver,defender){const r=relation(S,T[receiver],D[defender]);return {receiver,defender,distance:r.distance,answer:r.overlap?"overlap":"apart",nearest:{...r.nearest}};}
function view(s){if(!valid(s))throw Error("不正な状態");
  const to=T[s.receiver],marker=D[s.defender],r=relation(S,to,marker),c=cards().find(c=>c.id===s.id);
  return {id:s.id,grade:s.grade,title:c.title,field:{...FIELD},sender:{...S},receiver:{...to},defender:{...marker},radius:RADIUS,receiverOptions:points(T),defenderOptions:points(D),prediction:s.prediction,revealed:s.revealed,result:s.revealed?{...r,answer:r.overlap?"overlap":"apart",text:r.overlap?"この図では、守備の丸い範囲と直線が重なります。":"この図では、守備の丸い範囲と直線は離れています。"}:null,
    projection:{receiver:projection(S,to,to),defender:projection(S,to,marker),range:4},reference:s.reference?observation(s.reference.receiver,s.reference.defender):null,comparison:s.reference&&s.revealed?{before:observation(s.reference.receiver,s.reference.defender),after:observation(s.receiver,s.defender),different:s.receiver!==s.reference.receiver||s.defender!==s.reference.defender}:null,
    camera:{view:s.view,yaw:s.yaw,zoom:s.zoom,quality:s.quality},reflection:route().withGrade("reflection.html?card="+encodeURIComponent("ball:"+s.id)+"#sheet",s.grade,c),
    board:route().withGrade("tactics.html?activity="+encodeURIComponent(s.id),s.grade,c)};
}
function lesson(id,grade){const card=cards().find(c=>c.id===id);if(!supports(id)||!Number.isInteger(grade)||route().match(grade,card)!==grade||grade<1)return null;
  const build=(layout)=>{const s=transition(initial(id,grade),{type:"layout",...layout}),v=view(s);return {receiver:layout.receiver,defender:layout.defender,sender:v.sender,receiverPoint:v.receiver,defenderPoint:v.defender,radius:v.radius,field:v.field};};
  return {id:"EX-TAIIKU-3D-001-L01",cardId:id,grade,title:card.title,gradeLabel:route().label(grade),minutes:10,
    objective:"同じ条件で一つの位置だけを変え、見えた事実と予想を分けて説明する。",
    schedule:[{minutes:2,text:"真上の図で役割と直線を確認し、予想する。"},{minutes:4,text:"1つの位置だけを変え、2Dまたは3Dで2例を確かめる。"},{minutes:2,text:"前後の結果と違いを根拠に説明する。"},{minutes:2,text:"先生と実際のゲームで観察することを一つ選ぶ。"}],
    rows:MISSIONS.map(m=>({id:m.id,title:m.title,question:m.question,before:build(m.before),after:build(m.after)})),
    answerKey:MISSIONS.map(m=>({id:m.id,before:observation(m.before.receiver,m.before.defender),after:observation(m.after.receiver,m.after.defender),explain:m.explain})),
    material:route().withGrade("ball.html?activity="+encodeURIComponent(id)+"&space=1",grade,card)+"#pass-space",
    reflection:route().withGrade("reflection.html?card="+encodeURIComponent("ball:"+id)+"#sheet",grade,card),
    safety:"模式図の座標は架空の区画。実際の競技寸法・パス成功率・安全な距離を示さない。実技は教師が場・ルール・体調を確認して選ぶ。監修前の授業案。"};
}
globalThis.TAIKU_PASS_SPACE={supports,targets,initial,valid,transition,relation,projection,view,missions,mission,lesson};
})();
