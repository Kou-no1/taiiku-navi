(()=>{"use strict";
const ASSET={
  "schemaVersion": 1,
  "assetId": "relay-hand-down-v1",
  "method": "down",
  "generationId": "bc11a1b3-a4a4-401e-8163-7fba884762aa",
  "status": "review-pending",
  "deploymentStatus": "package-only",
  "releaseAuthorized": false,
  "original": {
    "path": "assets/relay-hands/originals/down-v1.png",
    "width": 1774,
    "height": 887,
    "bytes": 1779338,
    "sha256": "4b3d4a2b4f10599857cbb402eaf1b411956619c310459329bf9d1fe89144aa82"
  },
  "web": {
    "path": "assets/relay-hands/drafts/down-v1.webp",
    "width": 1774,
    "height": 887,
    "bytes": 68196,
    "sha256": "d029fbee7f0d8861dbcb78e7c2c05afc1c975a31744755222caeb7b71a193ede"
  },
  "alt": "白い背景で片方の手が赤いバトンを持ち、もう片方の開いた手のひらの上に空いた端を近づける写真調の生成イラスト。",
  "note": "上向きの手のひらと上から近づくバトンの関係を確認する候補。身体全体がないため受け手が左手か、実際の走行方向や腕の位置は確定できない。手の形・握り・バトンの角度は教員の確認前。接触前の静止図で、受け渡し完了の見本ではない。児童向け公開・掲示には採用しない。"
};

const CHECKS=[
{id:"palm",label:"受け手の手のひらが上を向いている"},
{id:"direction",label:"渡し手のバトンが上方から近づく関係が分かる"},
{id:"thumb",label:"親指と残りの指が自然に開き、空いた端を受ける場所が分かる"},
{id:"grip",label:"渡し手は片端を持ち、受け手が持つ側に十分な余地がある"},
{id:"laterality",label:"左右の手を身体との関係から確認できるか検討した"},
{id:"scope",label:"静止した接触前の図であり、全身・走行・安全の見本ではないと確認した"},
{id:"rights",label:"権利・標章・教材としての適合性を確認した"}
];
const copy=x=>JSON.parse(JSON.stringify(x));
function candidate(){return copy(ASSET)}
function checks(){return copy(CHECKS)}
function match(hash,bytes,width,height){const hits=["original","web"].filter(k=>{const v=ASSET[k];return v.sha256===hash&&v.bytes===bytes&&v.width===width&&v.height===height});return hits.length===1?hits[0]:null}
function memo(variant,checked,note,at){if(!["original","web"].includes(variant)||!Array.isArray(checked)||new Set(checked).size!==checked.length||checked.some(x=>!CHECKS.some(c=>c.id===x))||typeof note!=="string"||note.length>1000||typeof at!=="string"||!Number.isFinite(Date.parse(at)))throw Error("確認メモが不正です");
return {schemaVersion:1,appId:"taiiku-navi",purpose:"relay-hand-review",assetId:ASSET.assetId,method:ASSET.method,variant,metadata:copy(ASSET[variant]),checks:CHECKS.filter(x=>checked.includes(x.id)).map(x=>x.id),note,checkedAt:at,status:"review-pending",releaseAuthorized:false}}
globalThis.TAIKU_RELAY_HAND_REVIEW={candidate,checks,match,memo};
})();