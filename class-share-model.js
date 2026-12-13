(()=>{
"use strict";
const BASE="https://manabitane.jp/taiiku-navi/",C=globalThis.TAIKU_CATALOG,L=globalThis.TAIKU_LEARNING_ROUTE;
const P=()=>globalThis.TAIKU_PRACTICE?.profiles||[];
function links(id,grade){const c=C.cards.find(x=>x.kind==="card"&&x.id===id);if(!c||!Number.isInteger(grade)||grade<1||grade>9||L.match(grade,c)!==grade)return [];
  const [type,key]=c.id.split(":"),p=P().find(x=>x.type===type&&x.cardId===key),rows=[["material","学習教材",c.href],...(p?[["practice","練習ナビ","practice.html?id="+encodeURIComponent(p.id)]]:[]),["reflection","振り返りシート","reflection.html?card="+encodeURIComponent(c.id)+"#sheet"]];
  return rows.map(([kind,label,href])=>({kind,label,url:BASE+L.withGrade(href,grade,c),cardId:c.id,title:c.title,grade}));
}
// QR Code Model 2, version 6-L, byte mode, fixed mask 0. ASCII canonical URLs only.
// 136 data words split into two 68-word blocks, each with 18 RS check words.
// No network or external service. The rendered symbol adds a 4-module quiet zone.
const SIZE=41;
function mul(x,y){let z=0;for(let i=0;i<8;i++){if(y&1)z^=x;y>>=1;x=(x<<1)^((x&128)?0x11d:0);}return z;}
function rs(data){let gen=[1],root=1;for(let i=0;i<18;i++){const n=Array(gen.length+1).fill(0);for(let j=0;j<gen.length;j++){n[j]^=gen[j];n[j+1]^=mul(gen[j],root);}gen=n;root=mul(root,2);}
  const rem=Array(18).fill(0);for(const b of data){const f=b^rem.shift();rem.push(0);for(let i=0;i<18;i++)rem[i]^=mul(gen[i+1],f);}return rem;}
function words(text){
  if(typeof text!=="string"||!text.startsWith(BASE)||text.length>134||!/^[\x21-\x7e]+$/.test(text))throw Error("QRにできないURLです。");
  const bits=[],put=(n,k)=>{for(let i=k-1;i>=0;i--)bits.push((n>>>i)&1);};
  put(4,4);put(text.length,8);for(const ch of text)put(ch.charCodeAt(0),8);put(0,Math.min(4,1088-bits.length));while(bits.length%8)bits.push(0);
  const d=[];for(let i=0;i<bits.length;i+=8)d.push(bits.slice(i,i+8).reduce((a,b)=>(a<<1)|b,0));for(let i=0;d.length<136;i++)d.push(i%2?0x11:0xec);
  const blocks=[d.slice(0,68),d.slice(68)],ecc=blocks.map(rs),out=[];for(let i=0;i<68;i++)for(const b of blocks)out.push(b[i]);for(let i=0;i<18;i++)for(const b of ecc)out.push(b[i]);return out;
}
function qr(text){const data=words(text),m=Array.from({length:SIZE},()=>Array(SIZE).fill(null)),set=(x,y,v)=>{if(x>=0&&x<SIZE&&y>=0&&y<SIZE)m[y][x]=!!v;};
  for(const [cx,cy] of [[3,3],[SIZE-4,3],[3,SIZE-4]])for(let dy=-4;dy<=4;dy++)for(let dx=-4;dx<=4;dx++){const n=Math.max(Math.abs(dx),Math.abs(dy));set(cx+dx,cy+dy,n!==2&&n!==4);}
  for(let dy=-2;dy<=2;dy++)for(let dx=-2;dx<=2;dx++)set(34+dx,34+dy,Math.max(Math.abs(dx),Math.abs(dy))!==1);
  for(let i=8;i<SIZE-8;i++){set(i,6,i%2===0);set(6,i,i%2===0);}
  let f=8<<10;for(let i=14;i>=10;i--)if(f&(1<<i))f^=0x537<<(i-10);f=((8<<10)|f)^0x5412;
  for(let i=0;i<15;i++){const b=(f>>>i)&1;set(8,i<6?i:i<8?i+1:SIZE-15+i,b);set(i<8?SIZE-i-1:i===8?7:14-i,8,b);}
  set(8,SIZE-8,true);let k=0,up=true;
  for(let right=SIZE-1;right>=1;right-=2){if(right===6)right--;for(let t=0;t<SIZE;t++){const y=up?SIZE-1-t:t;for(let x=right;x>=right-1;x--)if(m[y][x]===null){const bit=k<data.length*8?(data[k>>>3]>>>(7-(k&7)))&1:0;set(x,y,bit^((x+y)%2===0?1:0));k++;}}up=!up;}
  if(k!==data.length*8+7||m.some(row=>row.some(x=>x===null)))throw Error("QR配置が不正です。");return m;
}
globalThis.TAIKU_CLASS_SHARE={links,qr,base:BASE};
})();
