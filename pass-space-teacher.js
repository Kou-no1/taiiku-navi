(()=>{
"use strict";
const M=globalThis.TAIKU_PASS_SPACE,R=globalThis.TAIKU_LEARNING_ROUTE,$=id=>document.getElementById(id),root=$("passSpaceLesson");
if(!M||!R||!root)return;
function add(p,t,c,x){const n=document.createElement(t);if(c)n.className=c;if(x!==undefined)n.textContent=x;p.append(n);return n}
function button(p,t,fn){const b=add(p,"button","",t);b.type="button";b.addEventListener("click",fn);return b}
function link(p,t,href){const a=add(p,"a","pass-lesson-link",t);a.href=href;return a}
const source=globalThis.TAIKU_BALL.cards,choices=$("passLessonGrades"),panel=$("passLessonPreview"),status=$("passLessonStatus"),buttons=[];
let grade=4,printSheet=null;
const grades=Array.from({length:7},(_,i)=>i+3);
function cardFor(g){return M.targets().find(id=>R.match(g,source.find(c=>c.id===id))===g)||null}
const p=new URLSearchParams(location.search),requested=R.grade(p.get("spaceGrade"));if(grades.includes(requested))grade=requested;
function point(v){return {left:((v.x+6)/12*100)+"%",top:((v.z+4)/8*100)+"%"}}
function diagram(parent,row,label){const fig=add(parent,"figure","pass-lesson-figure");add(fig,"figcaption","",label+"：受 "+row.receiver+"・守 "+row.defender);const map=add(fig,"div","pass-lesson-map");map.setAttribute("role","img");map.setAttribute("aria-label","真上の模式図。送 "+row.sender.x+","+row.sender.z+"、受 "+row.receiverPoint.x+","+row.receiverPoint.z+"、守 "+row.defenderPoint.x+","+row.defenderPoint.z+"。");const a=row.sender,b=row.receiverPoint,dx=b.x-a.x,dz=b.z-a.z;
 const line=add(map,"span","pass-lesson-segment");Object.assign(line.style,point(a),{width:Math.hypot(dx,dz)/12*100+"%",transform:"translateY(-50%) rotate("+Math.atan2(dz,dx)*180/Math.PI+"deg)"});
 const ring=add(map,"span","pass-lesson-ring");Object.assign(ring.style,point(row.defenderPoint),{width:row.radius*2/12*100+"%"});
 for(const [x,t,cls] of [[a,"送","send"],[b,"受","receive"],[row.defenderPoint,"守","defend"]])Object.assign(add(map,"span","pass-lesson-token "+cls,t).style,point(x));
 return fig;
}
function paper(parent,lesson,kind){const sheet=add(parent,"article","pass-lesson-paper");sheet.dataset.kind=kind;add(sheet,"p","pass-lesson-meta","まなびたね｜体育ナビ　"+lesson.id+" / "+lesson.gradeLabel+" / "+(kind==="learner"?"児童生徒用":"先生用"));
 add(sheet,"h2","",kind==="learner"?"パスコースを見比べよう":"10分の観察ミニ授業");add(sheet,"p","pass-lesson-goal",lesson.objective);add(sheet,"p","pass-lesson-legend","○ 送＝送る側　○ 受＝受ける側　□ 守＝守備　点線の円＝判定範囲　実線＝考える直線");
 if(kind==="teacher"){add(sheet,"h3","","進め方（10分の目安）");const ol=add(sheet,"ol","pass-lesson-schedule");for(const row of lesson.schedule)add(ol,"li","",row.minutes+"分｜"+row.text);}
 for(const [i,row] of lesson.rows.entries()){const box=add(sheet,"section","pass-lesson-task");add(box,"h3","",(i+1)+"｜"+row.title);
  if(kind==="learner"){const pair=add(box,"div","pass-lesson-pair");diagram(pair,row.before,"前");diagram(pair,row.after,"後");add(box,"p","pass-lesson-question",row.question);add(box,"p","pass-lesson-predict","予想　前 □ 重なる □ 離れる　／　後 □ 重なる □ 離れる");add(box,"p","pass-lesson-write","見つけた違い：");}
  else {const a=lesson.answerKey[i],describe=v=>(v.answer==="overlap"?"重なる":"離れる")+"（"+v.distance.toFixed(2)+"区画）";add(box,"p","","前："+describe(a.before)+" ／ 後："+describe(a.after));add(box,"p","",a.explain);add(box,"p","pass-lesson-question","発問："+row.question);}
 }
 if(kind==="learner")add(sheet,"p","pass-lesson-write","実際のゲームで確かめたいこと：");else{add(sheet,"h3","","観察の評価と支援");add(sheet,"p","","技能・成績の判定はしない。見る役、話す役、指差し、紙の図を使うなど、児童生徒に合う方法を選ぶ。小3・4は位置の違いを言葉で、中学生は距離や条件を根拠に説明する。");}
 add(sheet,"p","pass-lesson-note",lesson.safety);return sheet;
}
function clearPrint(){printSheet?.remove();printSheet=null;document.body.classList.remove("pass-lesson-print");}
function print(lesson,kind){if(document.fullscreenElement){status.textContent="全画面を解除してから印刷してください。";return;}clearPrint();const host=add(document.body,"section","pass-lesson-print-host");host.id="passLessonPrintHost";printSheet=host;paper(host,lesson,kind);document.body.classList.add("pass-lesson-print");try{window.print();}catch(e){clearPrint();status.textContent="印刷を開けませんでした。";}}
window.addEventListener("afterprint",clearPrint);
function draw(){for(const [g,b] of buttons)b.setAttribute("aria-pressed",String(g===grade));panel.replaceChildren();const l=M.lesson(cardFor(grade),grade);if(!l){status.textContent="教材が見つかりません。";return;}status.textContent=l.gradeLabel+"｜"+l.title+"｜10分の観察活動案";const links=add(panel,"div","filters");link(links,"児童生徒の比較ミッションを開く",l.material);link(links,"振り返りシート",l.reflection);const actions=add(panel,"div","filters");button(actions,"児童生徒用ワークを印刷",()=>print(l,"learner"));button(actions,"先生用進行・解説を印刷",()=>print(l,"teacher"));
 const previews=add(panel,"div","pass-lesson-previews");const show=add(previews,"details","pass-lesson-preview");add(show,"summary","","児童生徒用ワークのプレビュー");paper(show,l,"learner");const show2=add(previews,"details","pass-lesson-preview");add(show2,"summary","","先生用の解説を見る");paper(show2,l,"teacher");
}
for(const g of grades)if(cardFor(g))buttons.push([g,button(choices,R.label(g),()=>{grade=g;draw();})]);draw();
})();
