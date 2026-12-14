"use strict";
const {test}=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path"),vm=require("node:vm");
const {openingTags}=require("./helpers/html-assets.cjs");
const ROOT=path.resolve(__dirname,".."),BASE="https://example.test/taiiku-navi/",RELEASE="20261213-v59b";
const PREFIX="taiiku-navi:"+encodeURIComponent(new URL(BASE).pathname)+":",CACHE=PREFIX+RELEASE;
const read=file=>fs.readFileSync(path.join(ROOT,file),"utf8");
const pages=["","skills","events"].flatMap(dir=>fs.readdirSync(path.join(ROOT,dir),{withFileTypes:true}).filter(entry=>entry.isFile()&&entry.name.endsWith(".html")).map(entry=>dir?dir+"/"+entry.name:entry.name)).sort();
function assetRefs(html,page){
  return openingTags(html).filter(node=>node.tag==="script"&&node.attrs.src||node.tag==="link"&&node.attrs.rel?.split(/\s+/).includes("stylesheet")).map(node=>({node,url:new URL(node.attrs.src||node.attrs.href,new URL(page,BASE))}));
}
function fileFor(url){
  assert.equal(url.origin,new URL(BASE).origin);
  assert(url.pathname.startsWith(new URL(BASE).pathname),url.href);
  return decodeURIComponent(url.pathname.slice(new URL(BASE).pathname.length));
}

test("all 35 HTML pages identify their build and load existing first-party scripts and styles from that release",()=>{
  assert.equal(pages.length,35);
  const totals={script:0,link:0};
  for(const page of pages){
    const html=read(page),tags=openingTags(html),builds=tags.filter(node=>node.tag==="meta"&&node.attrs.name==="taiiku-build");
    assert.equal(builds.length,1,page+" build marker");
    assert.equal(builds[0].attrs.content,RELEASE,page);
    const assets=assetRefs(html,page);
    assert(assets.length>0,page);
    for(const {node,url} of assets){
      if(url.origin!==new URL(BASE).origin)continue;
      assert.equal(url.search,"?v="+RELEASE,page+" "+url.href);
      assert.equal(url.hash,"",page+" asset fragment");
      const target=fileFor(url);
      assert(fs.statSync(path.join(ROOT,target)).isFile(),page+" -> "+target);
      assert.equal(path.extname(target),node.tag==="script"?".js":".css",target);
      assert.notEqual(target,"offline.js","new service worker registration must remain disabled");
      totals[node.tag]++;
    }
    assert(!tags.some(node=>node.attrs.id==="offlineEnable"),page+" offline registration control");
    for(const node of tags.filter(node=>node.tag==="a"&&node.attrs.href)){
      const target=new URL(node.attrs.href,new URL(page,BASE));
      if(target.origin===new URL(BASE).origin)assert.equal(target.searchParams.get("v"),null,page+" navigation must retain its own parameters");
    }
  }
  assert.deepEqual(totals,{script:272,link:90});
});

test("release versioning preserves all external source links and the external font import",()=>{
  const mext="https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=",expected={
    "practice.html":["https://www.mext.go.jp/sports/b_menu/sports/mcatetop04/list/jsa_00003.htm","https://www.mext.go.jp/sports/b_menu/sports/mcatetop04/list/1398875_00003.htm"],
    "skills/mat-kaikyaku.html":[mext+"84",mext+"128"],
    "skills/mat-toritsu.html":[mext+"85",mext+"129"],
    "skills/tetsubo-ashikake.html":[mext+"86",mext+"88",mext+"130"],
    "skills/tetsubo-kuchuu.html":[mext+"130",mext+"131"],
    "skills/tetsubo-maemawari.html":[mext+"86",mext+"87"],
    "skills/tobibako-heikkyaku.html":[mext+"88",mext+"132"],
    "skills/tobibako-kaikyaku.html":[mext+"88","https://www.pref.kagoshima.jp/bb02/documents/97940_20220325113352-1.pdf#page=3"],
    "visual-review.html":["https://www.pref.chiba.lg.jp/kyouiku/taiiku/gakutai/jugyou/tenkai/documents/8syou5-2.pdf#page=6","https://www.jaaf.or.jp/files/upload/202003/jhs-008.pdf#page=2"]
  };
  for(const page of pages){
    const external=openingTags(read(page)).flatMap(node=>[node.attrs.href,node.attrs.src].filter(Boolean)).filter(href=>/^https?:\/\/|^\/\//.test(href));
    assert.deepEqual(external,expected[page]||[],page+" external references");
  }
  const imports=[...read("common.css").matchAll(/@import\s+url\(["']([^"']+)["']\)/g)].map(match=>match[1]);
  assert.deepEqual(imports,["https://fonts.googleapis.com/css2?family=Kosugi+Maru&family=Zen+Maru+Gothic:wght@500;700;900&display=swap"]);
});

function worker({scope=BASE,seed=[],installFailure=null,fetchFailure=null}={}){
  const handlers=new Map(),stores=new Map(seed.map(name=>[name,new Map([["sentinel",{keep:name}]])])),calls={open:[],addAll:[],match:[],delete:[],fetch:[],claim:0,skipWaiting:0};
  const caches={
    async open(name){
      calls.open.push(name);
      if(!stores.has(name))stores.set(name,new Map());
      const store=stores.get(name);
      return {
        async addAll(requests){
          const list=Array.from(requests);calls.addAll.push(list);
          for(const request of list){
            store.set(request.url,{source:"cache",url:request.url});
            if(installFailure)throw installFailure;
          }
        },
        async match(url){calls.match.push({name,url});return store.get(url)}
      };
    },
    async keys(){return [...stores.keys()]},
    async delete(name){calls.delete.push(name);return stores.delete(name)}
  };
  const self={registration:{scope},addEventListener:(event,handler)=>handlers.set(event,handler),skipWaiting(){calls.skipWaiting++},clients:{claim(){calls.claim++}}};
  const fetch=async request=>{calls.fetch.push(request);if(fetchFailure)throw fetchFailure;return {source:"network",url:request.url}};
  vm.runInNewContext(read("sw.js"),{self,caches,URL,Request,fetch},{filename:"sw.js"});
  return {
    calls,stores,
    async lifecycle(type){
      const pending=[];
      handlers.get(type)({waitUntil:promise=>pending.push(Promise.resolve(promise))});
      assert.equal(pending.length,1,type+" must attach its work to the event");
      await Promise.all(pending);
    },
    async request(url,{mode="cors",method="GET"}={}){
      const request={url:new URL(url,scope).href,mode,method};let pending=null,responses=0;
      handlers.get("fetch")({request,respondWith(promise){responses++;pending=Promise.resolve(promise)}});
      assert(responses<=1,"a request can have only one response");
      return {handled:responses===1,response:pending?await pending:undefined,request};
    }
  };
}

test("SW installation precaches the exact versioned URLs used by its HTML pages",async()=>{
  const sw=worker();await sw.lifecycle("install");
  assert.deepEqual(sw.calls.open,[CACHE]);
  assert.equal(sw.calls.addAll.length,1);
  const requests=sw.calls.addAll[0],urls=new Set(requests.map(request=>request.url));
  assert.equal(requests.length,143);assert.equal(urls.size,requests.length);
  for(const request of requests){
    const url=new URL(request.url),file=fileFor(url);
    assert.equal(request.cache,"reload",file);assert.equal(request.credentials,"same-origin",file);
    assert.equal(url.search,!file.startsWith("vendor/three-r180/")&&/\.(js|mjs|css)$/.test(file)?"?v="+RELEASE:"",file);
    assert(fs.statSync(path.join(ROOT,file)).isFile(),file);
    if(file.endsWith(".html"))for(const {url:asset} of assetRefs(read(file),file))assert(urls.has(asset.href),file+" requires "+asset.href);
  }
  for(const file of ["art-studio.html","visual-review.html","step-art-review.html"])assert(!urls.has(new URL(file,BASE).href),"authoring page must stay outside precache: "+file);
  assert.deepEqual(sw.calls.delete,[]);assert.deepEqual(sw.calls.fetch,[]);
});

test("SW serves cached JS/CSS only at the exact release URL and retains manifest and icon paths",async()=>{
  const sw=worker();await sw.lifecycle("install");
  for(const file of ["hub.js?v="+RELEASE,"portal.css?v="+RELEASE,"manifest.webmanifest","icons/mark-192.png"]){
    const url=new URL(file,BASE).href,result=await sw.request(file);
    assert(result.handled,file);assert.strictEqual(result.response,sw.stores.get(CACHE).get(url));
    assert.deepEqual(sw.calls.match.at(-1),{name:CACHE,url});
  }
  assert.deepEqual(sw.calls.fetch,[]);
});

test("SW leaves old or altered asset queries, unknown files, other scopes, other origins and non-GET requests untouched",async()=>{
  const sw=worker();await sw.lifecycle("install");const opened=sw.calls.open.length;
  const ignored=[
    ["hub.js"],["hub.js?v=old"],["hub.js?v="+RELEASE+"&extra=1"],["hub.js?v="+RELEASE+"&v="+RELEASE],
    ["portal.css?v=old"],["missing.js?v="+RELEASE],["manifest.webmanifest?v="+RELEASE],
    ["visual-review.html",{mode:"navigate"}],["unknown.html?grade=4",{mode:"navigate"}],
    ["../hub.js?v="+RELEASE],["https://example.test/taiiku-navi-other/hub.js?v="+RELEASE],
    ["https://outside.test/taiiku-navi/hub.js?v="+RELEASE],["hub.js?v="+RELEASE,{method:"POST"}],["index.html",{method:"HEAD",mode:"navigate"}]
  ];
  for(const [url,options] of ignored)assert.equal((await sw.request(url,options)).handled,false,url);
  assert.equal(sw.calls.open.length,opened);assert.deepEqual(sw.calls.match,[]);assert.deepEqual(sw.calls.fetch,[]);
});

test("SW navigation normalizes grade and card queries to a cached page without changing the request URL",async()=>{
  const sw=worker();await sw.lifecycle("install");
  for(const [href,file] of [["?grade=4&domain=apparatus#learn","index.html"],["index.html?grade=6#learn","index.html"],["apparatus.html?skill=m-forward&grade=4#detail","apparatus.html"],["reflection.html?card=apparatus%3Am-forward&grade=4#sheet","reflection.html"]]){
    const original=new URL(href,BASE).href,result=await sw.request(href,{mode:"navigate"});
    assert(result.handled,href);assert.equal(result.request.url,original);
    assert.strictEqual(result.response,sw.stores.get(CACHE).get(new URL(file,BASE).href));
    assert.equal(sw.calls.match.at(-1).url,new URL(file,BASE).href);
  }
  assert.deepEqual(sw.calls.fetch,[]);
});

test("SW cache misses fetch the original versioned asset or grade-aware navigation request",async()=>{
  const sw=worker();await sw.lifecycle("install");
  for(const [href,mode,key] of [["hub.js?v="+RELEASE,"cors","hub.js?v="+RELEASE],["apparatus.html?skill=m-forward&grade=4","navigate","apparatus.html"]]){
    sw.stores.get(CACHE).delete(new URL(key,BASE).href);
    const result=await sw.request(href,{mode});
    assert(result.handled);assert.equal(result.response.source,"network");
    assert.strictEqual(sw.calls.fetch.at(-1),result.request);
    assert.equal(result.response.url,new URL(href,BASE).href);
  }
  assert.equal(sw.calls.fetch.length,2);
});

test("SW root-scope installation is rejected and root requests never touch caches",async()=>{
  const sw=worker({scope:"https://example.test/"});
  await assert.rejects(sw.lifecycle("install"),/Root scope disabled/);
  for(const href of ["index.html","hub.js?v="+RELEASE])assert.equal((await sw.request(href,{mode:"navigate"})).handled,false);
  assert.deepEqual(sw.calls.open,[]);assert.deepEqual(sw.calls.addAll,[]);assert.deepEqual(sw.calls.delete,[]);assert.deepEqual(sw.calls.fetch,[]);
});

test("SW activation removes only older caches for this scope without forcing client takeover",async()=>{
  const old=[PREFIX+"20261209-free-v11",PREFIX+"20261212-learning-route-v55",PREFIX+"20261212-v55a",PREFIX+"20261213-v56a",PREFIX+"20261213-v56b",PREFIX+"20261213-v57a",PREFIX+"20261213-v57b",PREFIX+"20261213-v57c",PREFIX+"20261213-v58a",PREFIX+"20261213-v58b",PREFIX+"20261213-v59a",PREFIX+"20261213-v59a-3d1",PREFIX+"20261213-v59a-3d2",PREFIX+"20261213-v59b"],others=["taiiku-navi:"+encodeURIComponent("/other/")+":old","unrelated-site"];
  const sw=worker({seed:[CACHE,...old,...others]});await sw.lifecycle("activate");
  assert.deepEqual(sw.calls.delete,old);
  assert.deepEqual([...sw.stores.keys()],[CACHE,...others]);
  for(const name of [CACHE,...others])assert.equal(sw.stores.get(name).get("sentinel").keep,name);
  assert.equal(sw.calls.skipWaiting,0);assert.equal(sw.calls.claim,0);
});

test("SW failed installation removes its partial release cache while preserving previous and unrelated caches",async()=>{
  const failure=new Error("synthetic cache download failure"),kept=[PREFIX+"previous","taiiku-navi:"+encodeURIComponent("/other/")+":old","unrelated-site"];
  const sw=worker({seed:kept,installFailure:failure});
  await assert.rejects(sw.lifecycle("install"),error=>error===failure);
  assert.deepEqual(sw.calls.delete,[CACHE]);assert.deepEqual([...sw.stores.keys()],kept);
  assert.equal(sw.calls.addAll.length,1);
  for(const name of kept)assert.equal(sw.stores.get(name).get("sentinel").keep,name);
});

test("SW network failure does not substitute another release or delete remaining caches",async()=>{
  const failure=new Error("synthetic network failure"),sw=worker({fetchFailure:failure});await sw.lifecycle("install");
  const url=new URL("hub.js?v="+RELEASE,BASE).href;sw.stores.get(CACHE).delete(url);
  await assert.rejects(sw.request(url),error=>error===failure);
  assert.equal(sw.calls.fetch.length,1);assert.equal(sw.calls.fetch[0].url,url);
  assert(sw.stores.get(CACHE).has(new URL("portal.css?v="+RELEASE,BASE).href));
  assert.deepEqual(sw.calls.delete,[]);
});
