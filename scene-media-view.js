(()=>{
"use strict";
const M=globalThis.TAIKU_SCENE_MEDIA;
function add(p,t,c,x){const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;p.append(e);return e}
function btn(p,t,fn){const b=add(p,"button","",t);b.type="button";b.addEventListener("click",fn);return b}
const hex=b=>Array.from(new Uint8Array(b),x=>x.toString(16).padStart(2,"0")).join("");
async function verifiedBlob(asset){
  if(!globalThis.crypto?.subtle||!globalThis.createImageBitmap)throw Error("画像照合を利用できません");
  const url=new URL(asset.path,document.baseURI);
  if(url.origin!==location.origin||!url.pathname.startsWith(new URL("assets/visuals/published/scenes/",document.baseURI).pathname))throw Error("画像の配置が不正です");
  const r=await fetch(url.href,{credentials:"same-origin",redirect:"error",cache:"no-cache"});
  if(!r.ok||r.headers.get("content-type")?.split(";")[0]!=="image/webp")throw Error("画像を読み込めません");
  const b=await r.blob();if(b.size!==asset.bytes)throw Error("画像のサイズが不正です");const bytes=await b.arrayBuffer();if(!M.signature(new Uint8Array(bytes),"image/webp")||hex(await crypto.subtle.digest("SHA-256",bytes))!==asset.sha256)throw Error("画像の照合に失敗");
  const im=await createImageBitmap(b);try{if(im.width!==asset.width||im.height!==asset.height)throw Error("画像の寸法が不正です");}finally{im.close();}
  return b;
}
function mount(parent,id){const p=M?.plan(id);if(!p)return null;
  const root=add(parent,"section","scene-media no-print");add(root,"h4","","見る場面をえらぶ");add(root,"p","small",p.purpose);
  const controls=add(root,"div","scene-media-buttons");controls.setAttribute("role","group");controls.setAttribute("aria-label","観察する場面");
  const content=add(root,"div","scene-media-content"),status=add(root,"p","small");status.setAttribute("role","status");
  let selected=0,epoch=0,url=null,buttons=[];
  const release=()=>{if(url){URL.revokeObjectURL(url);url=null;}};
  function show(index){selected=index;const token=++epoch;release();content.replaceChildren();for(const [i,b] of buttons)b.setAttribute("aria-pressed",String(i===selected));
    const s=p.scenes[index];add(content,"h5","",s.label+"｜"+s.focus);add(content,"p","scene-media-observe",s.observation);
    const a=M.published(id,s.id);status.textContent=s.hold?"この場面は先生の見本・観察資料で確かめます。":a?"画像を照合しています。":"画像は準備中です。先生の見本や文字の観察ポイントを使いましょう。";
    if(!a)return;verifiedBlob(a).then(blob=>{if(token!==epoch||!root.isConnected)return;url=URL.createObjectURL(blob);const fig=add(content,"figure"),im=add(fig,"img");im.alt=a.alt;im.width=a.width;im.height=a.height;im.addEventListener("error",()=>{fig.remove();if(token!==epoch)return;release();status.textContent="画像を表示できません。文字の観察ポイントを使いましょう。";},{once:true});im.src=url;add(fig,"figcaption","small","生成イラストの個別観察場面。実演映像ではありません。");status.textContent="確認記録のある画像です。先生と観察しましょう。";}).catch(()=>{if(token===epoch&&root.isConnected)status.textContent="画像を照合できません。文字の観察ポイントを使いましょう。";});
  }
  for(const [i,s] of p.scenes.entries())buttons.push([i,btn(controls,(i+1)+" "+s.label,()=>show(i))]);show(0);
  // Revocation when a new practice replaces this section or the page is hidden.
  const observer=typeof MutationObserver==="function"?new MutationObserver(()=>{if(!root.isConnected){epoch++;release();observer.disconnect();window.removeEventListener("pagehide",cleanup);}}):null;
  const cleanup=e=>{if(e?.persisted)return;epoch++;release();observer?.disconnect();window.removeEventListener("pagehide",cleanup);};
  if(observer)observer.observe(parent,{childList:true,subtree:true});window.addEventListener("pagehide",cleanup);
  return root;
}
globalThis.TAIKU_SCENE_MEDIA_VIEW={mount};
})();
