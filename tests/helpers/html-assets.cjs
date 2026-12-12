"use strict";
const assert=require("node:assert/strict");
const BASE="https://example.test/taiiku-navi/";

function decode(value){
  const names={amp:"&",quot:'"',apos:"'",lt:"<",gt:">"};
  return value.replace(/&(#x[0-9a-f]+|#\d+|amp|quot|apos|lt|gt);/gi,(_,entity)=>{
    if(entity[0]!=="#")return names[entity.toLowerCase()];
    return String.fromCodePoint(entity[1].toLowerCase()==="x"?parseInt(entity.slice(2),16):parseInt(entity.slice(1),10));
  });
}

function openingTags(html){
  const clean=html.replace(/<!--[\s\S]*?-->/g,"");
  return [...clean.matchAll(/<([a-z][\w:-]*)\b([^>]*)>/gi)].map(match=>{
    const attrs={};
    for(const attr of match[2].matchAll(/([^\s"'<>\/=]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g)){
      attrs[attr[1].toLowerCase()]=decode(attr[2]??attr[3]??attr[4]??"");
    }
    return {tag:match[1].toLowerCase(),attrs,index:match.index};
  });
}

function scripts(html){
  return openingTags(html).filter(node=>node.tag==="script"&&node.attrs.src).map(node=>({...node,url:new URL(node.attrs.src,BASE)}));
}

function assertScriptBefore(html,before,after,{defer=false}={}){
  const loaded=scripts(html),find=src=>{
    const target=new URL(src,BASE);
    return loaded.findIndex(node=>node.url.origin===target.origin&&node.url.pathname===target.pathname);
  };
  const first=find(before),last=find(after);
  assert(first>=0,"missing script: "+before);
  assert(last>=0,"missing script: "+after);
  assert(first<last,before+" must load before "+after);
  if(defer)for(const i of [first,last])assert(Object.hasOwn(loaded[i].attrs,"defer"),loaded[i].attrs.src+" must remain deferred");
}

module.exports={openingTags,assertScriptBefore};
