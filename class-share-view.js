(()=>{
"use strict";
const M=globalThis.TAIKU_CLASS_SHARE;
function add(p,t,c,x){const n=document.createElement(t);if(c)n.className=c;if(x!==undefined)n.textContent=x;p.append(n);return n;}
function button(p,t,fn){const b=add(p,"button","",t);b.type="button";b.addEventListener("click",fn);return b;}
function image(p,url){const matrix=M.qr(url),canvas=add(p,"canvas","class-share-qr"),scale=6,size=(matrix.length+8)*scale;canvas.width=canvas.height=size;canvas.setAttribute("role","img");canvas.setAttribute("aria-label","教材共有QRコード。URLは下の文字でも確認できます。");const c=canvas.getContext("2d");if(!c)throw Error("QR表示を利用できません。");c.fillStyle="#fff";c.fillRect(0,0,size,size);c.fillStyle="#000";for(let y=0;y<matrix.length;y++)for(let x=0;x<matrix.length;x++)if(matrix[y][x])c.fillRect((x+4)*scale,(y+4)*scale,scale,scale);return canvas;}
let printSheet=null;
function clearPrint(){printSheet?.remove();printSheet=null;document.body.classList.remove("class-share-print");}
window.addEventListener("afterprint",clearPrint);
function printRows(rows){if(document.fullscreenElement)throw Error("全画面を解除してから印刷してください。");clearPrint();const sheet=document.createElement("section");sheet.id="classSharePrintSheet";sheet.className="class-share-print-sheet"+(rows.length>1?" class-share-batch":"");document.body.append(sheet);printSheet=sheet;
  try{add(sheet,"h1","","体育ナビ｜教材配布カード");add(sheet,"p","",globalThis.TAIKU_LEARNING_ROUTE.label(rows[0].grade)+"　"+rows[0].title);for(const row of rows){const card=add(sheet,"article","class-share-print-row"),qr=add(card,"div","class-share-print-code"),info=add(card,"div","class-share-print-info");try{image(qr,row.url)}catch(e){qr.replaceChildren();add(qr,"p","","QR表示不可：下のURLをご利用ください。");}add(info,"h2","",row.label);add(info,"p","class-share-url",row.url);}add(sheet,"p","","先生と内容・活動場所・安全を確認してから使いましょう。");add(sheet,"p","small","QRが読めない場合はURLを使ってください。先生のメモ・学習記録は共有されません。");document.body.classList.add("class-share-print");window.print();}catch(e){clearPrint();throw e;}
}
function mount(parent,id,grade){parent.replaceChildren();const rows=M.links(id,grade);if(!rows.length){add(parent,"p","small","共有は対象学年が一致する詳細教材のみです。");return null;}
  const root=add(parent,"details","class-share-panel");const summary=add(root,"summary","","教材を配布する（URL・QR）");summary.tabIndex=0;add(root,"p","small","公開サイトの教材URLです。学年と教材IDだけを含みます。開発版で追加した画面は本番公開後に利用できます。共有端末では端末内の既存記録に注意してください。");
  const choices=add(root,"div","class-share-choices");choices.setAttribute("role","group");choices.setAttribute("aria-label","配布する教材");const area=add(root,"div","class-share-content"),buttons=[];let selected=rows[0];
  function show(row){selected=row;for(const [kind,b] of buttons)b.setAttribute("aria-pressed",String(kind===row.kind));area.replaceChildren();const label=add(area,"p","",globalThis.TAIKU_LEARNING_ROUTE.label(row.grade)+"　"+row.title+"｜"+row.label);const l=add(area,"a","class-share-url",row.url);l.href=row.url;l.target="_blank";l.rel="noopener noreferrer";l.referrerPolicy="no-referrer";
    const qr=add(area,"div","class-share-qr-wrap");try{image(qr,row.url)}catch(e){qr.replaceChildren();add(qr,"p","small","QRを表示できません。URLで配布してください。");}
    const input=add(area,"input","class-share-url");input.type="text";input.readOnly=true;input.value=row.url;input.setAttribute("aria-label","共有URL（読み取り専用）");
    const actions=add(area,"div","class-share-choices"),status=add(area,"p","small");status.setAttribute("role","status");
    button(actions,"URLをコピー",async()=>{try{if(!navigator.clipboard?.writeText)throw Error("clipboard");await navigator.clipboard.writeText(row.url);status.textContent="URLをコピーしました。";}catch(e){input.focus();input.select();status.textContent="URLを選択しました。端末のコピー操作を使ってください。";}});
    button(actions,"配布カードを印刷",()=>{try{printRows([row]);}catch(e){status.textContent=document.fullscreenElement?"全画面を解除してから印刷してください。":"印刷できませんでした。URLで配布してください。";}});
    if(rows.length>1)button(actions,"全"+rows.length+"種類を1枚に印刷",()=>{try{printRows(rows);}catch(e){status.textContent=document.fullscreenElement?"全画面を解除してから印刷してください。":"印刷できませんでした。URLで配布してください。";}});
  }
  for(const row of rows)buttons.push([row.kind,button(choices,row.label,()=>show(row))]);show(selected);return root;
}
globalThis.TAIKU_CLASS_SHARE_VIEW={mount};
})();
