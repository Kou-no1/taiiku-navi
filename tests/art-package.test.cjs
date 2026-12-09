const {test}=require("node:test"),assert=require("node:assert/strict");const crypto=require("node:crypto");
for(const p of ["card-art-registry","domain-art-registry","card-art-model","art-package-model"])require("../"+p+".js");
const Z=globalThis.TAIKU_ART_PACKAGE;
test("complete production package inventory",()=>{const e=Z.expected();assert.equal(e.length,22);assert.equal(new Set(e.map(x=>x.meta.path)).size,22);assert.equal(e.filter(x=>x.id==="domain:ball").length,3);assert.equal(e.filter(x=>x.id==="domain:track").length,3);assert.equal(e.filter(x=>x.id==="domain:water").length,3);assert.equal(e.filter(x=>x.id.startsWith("shared:")).length,1)});
test("malformed ZIPs are rejected",()=>{assert.throws(()=>Z.parse(new Uint8Array(22)));assert.throws(()=>Z.parse(new Uint8Array(4)));const b=new Uint8Array(22);new DataView(b.buffer).setUint32(0,0x06054b50,true);assert.throws(()=>Z.parse(b));assert.throws(()=>Z.inventory(new Map()))});
