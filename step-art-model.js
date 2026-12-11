(()=>{"use strict";
const ASSET={
  "schemaVersion": 1,
  "appId": "taiiku-navi",
  "assetId": "mat-kaikyaku-step-04-v1",
  "stepId": "mat-kaikyaku:04",
  "kind": "position-reference",
  "generationId": "bdd56073-e12d-4467-a96c-9b1f0f63c2cb",
  "reviewStatus": "review-pending",
  "deploymentStatus": "package-only",
  "releaseAuthorized": false,
  "original": {
    "path": "assets/step-art/originals/mat-kaikyaku-step-04-v1.png",
    "width": 1536,
    "height": 1024,
    "bytes": 2068467,
    "sha256": "832464ed087a4cc5b3ce09fba93c90adeb436a3c2d8ba39fcba873d8c88d41a0"
  },
  "web": {
    "path": "assets/step-art/drafts/mat-kaikyaku-step-04-v1.webp",
    "width": 1536,
    "height": 1024,
    "bytes": 190840,
    "sha256": "54eb7d14375c52be10a5fafe07bbb1d6729a83b770cae1c20fcca01c026f99fc"
  },
  "alt": "体育館のマットに座った児童が両脚を左右に開き、両手を脚の間のマットに置いている生成イラスト。",
  "note": "座位で両手と両脚の位置関係を確認するための静止姿勢。前転後の足裏接地や荷重移動、開脚立ちの動作見本ではない。手の位置が股から前方に離れて見えるため、実技の正確な着手位置として採用しない。靴・マット・体格・開脚幅も教師の確認が必要。児童向け公開・掲示不可。"
};

const M=globalThis.TAIKU_STEP_FOCUS,copy=x=>JSON.parse(JSON.stringify(x));
const CHECKS=["対象学年相応の体格","用具・床と児童の縮尺","手足と身体の自然さ","観察ポイントとの対応","姿勢と動作見本の区別","安全性と権利"];
function list(){return M.entries().flatMap(e=>e.steps.map(s=>({stepId:s.id,skillId:e.id,skill:e.title,card:e.card,grades:e.grades,step:s.index+1,title:s.title,cue:s.cue,scene:s.scene,camera:s.camera,status:s.id===ASSET.stepId?"review-pending":"planned"})))}
function brief(id){const s=list().find(x=>x.stepId===id);if(!s)return null;return {...s,reviewOnly:true,releaseAuthorized:false,prompt:"小学校"+s.grades.join("・")+"年生相応（およそ"+(s.grades[0]+5)+"〜"+(s.grades.at(-1)+6)+"歳）の自然な体格。学校体育の独立した写真調原画。観察対象："+s.scene+"。視点："+s.camera+"。全身・手足・器具・床を必要に応じて同じ尺度で確認できる構図。文字・ロゴ・矢印なし。幼児化、過大な器具、頭頸部への荷重や単独での危険な実技を促す描写は不可。危険な中間場面は専門監修後に制作。",checks:[...CHECKS],notice:"制作指示であり、生成・採用・実技の安全保証ではありません。確認済みの原画だけを別の公開審査に回す。"}}
function bundle(ids){if(!Array.isArray(ids)||!ids.length||new Set(ids).size!==ids.length||ids.some(x=>!brief(x)))throw Error("制作対象が不正です");return {schemaVersion:1,appId:"taiiku-navi",purpose:"step-art-production",reviewOnly:true,releaseAuthorized:false,items:ids.map(brief)}}
function candidate(){return copy(ASSET)}
function match(hash,bytes,w,h){const a=["original","web"].filter(k=>{const v=ASSET[k];return v.sha256===hash&&v.bytes===bytes&&v.width===w&&v.height===h});return a.length===1?a[0]:null}
function memo(seen,note,at){if(!Array.isArray(seen)||!seen.length||new Set(seen).size!==seen.length||seen.some(x=>!["original","web"].includes(x))||typeof note!=="string"||note.length>1000||typeof at!=="string"||!Number.isFinite(Date.parse(at)))throw Error("確認メモが不正です");return {schemaVersion:1,appId:"taiiku-navi",purpose:"step-art-review",assetId:ASSET.assetId,stepId:ASSET.stepId,variants:["original","web"].filter(k=>seen.includes(k)).map(k=>({variant:k,...copy(ASSET[k])})),note,checkedAt:at,reviewStatus:"review-pending",releaseAuthorized:false}}
globalThis.TAIKU_STEP_ART={list,brief,bundle,candidate,match,memo};
})();