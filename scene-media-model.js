(()=>{
"use strict";
const P=globalThis.TAIKU_PRACTICE,R=globalThis.TAIKU_SCENE_MEDIA_REGISTRY;
const SPEC={
  "front-roll":{
    previous:"front-roll-sequence-v2",version:3,
    continuity:"前回の開始姿勢と同じ架空の児童像、白い帽子、白い半袖、紺の短パン、白い運動靴、青いマット、木壁の体育館、マットに平行な固定横視点。顔立ち・服・マット・光・カメラ位置を変えない。",
    purpose:"開始時の手と体の向き、回転後の足元と姿勢を比べる。回転中の頭頸部の接触・荷重を画像だけで判断しない。",
    style:"写真調の教育図鑑用の単独静止写真。一枚の横長写真として画面全体を一場面だけで満たす。コラージュ、分割パネル、手順図、複数コマ、比較画像、ポスター、インフォグラフィック、文字、数字、ロゴ、UI、枠、矢印、キャプション、チェックリスト、透かしを一切含めない。日本の小学校体育館。人物一人、同じ無地の体操着・同じ青いマット・固定した横からの視点。全身・床・マットの端・十分な余白。",
    scenes:[
      {id:"start",phase:0,hold:false,focus:"手の位置と体の向き",brief:"回転を始める前の静止した観察場面。両手、両肩、足とマットの位置が識別できる。頭頸部への荷重を示す描写は禁止。"},
      {id:"middle",phase:1,hold:true,focus:"回転中の体の丸まり",brief:"頭頸部の接触点・荷重・安全を専門指導者が確認できる資料が必要。今回の生成対象外。見本の正確な場面を先生と観察する。"},
      {id:"finish",phase:2,hold:false,focus:"回転後の足元と姿勢",brief:"一枚の写真だけ。回転が完全に終わり、動きを止めた後の児童一人を横から撮影。両足の接地、ひざの曲がり、両腕の位置と体幹の向きが見える。青いマット上の安定した低いしゃがみ姿勢。首・頭がマットに接する場面、回転途中、複数の姿勢、動線・軌跡は描かない。開始姿勢と同じ児童・服装・マット・体育館・カメラ高さ・焦点距離・光。動きの正解を断定する教材ではなく、終了後の観察候補。"}
    ]
  },
  "long-rope":{
    previous:"long-rope-sequence-v2",version:3,
    purpose:"入口・出口・回し手・活動する人・待つ人の位置を比較する。静止画で実際の入るタイミングや縄の速度を保証しない。",
    style:"写真調の教育図鑑用の単独静止写真。一枚の横長写真として画面全体を一場面だけで満たす。コラージュ、分割、複数コマ、文字、矢印、UI、枠、キャプション、透かしは禁止。日本の学校体育館、固定した安全な外側の斜め視点、同じ人物構成・無地の体操着・二人の回し手・一本の縄。全員の全身と足元、待機場所と出口、十分な余白。",
    scenes:[
      {id:"start",phase:0,hold:false,focus:"縄と入る前の位置",brief:"回し手二人と活動範囲外の児童の位置を確認する静止場面。一本の縄の両端が手に連続。入口を見分けられる。"},
      {id:"middle",phase:1,hold:false,focus:"回し手と跳ぶ人の関係",brief:"八の字で通過する児童一人、二人の回し手と一本の縄の関係を観察する静止場面。縄・足・床との関係を明確にする。タイミングを示す合成矢印や秒数は入れない。接触や縄の連続が不明瞭なら不採用。"},
      {id:"finish",phase:2,hold:false,focus:"出る方向と次の人の位置",brief:"通過後の児童が活動範囲外にいる静止場面。出口と待つ人が区別でき、回し手を結ぶ線に沿う走路の誤認を避ける。"}
    ]
  }
};
const CHECKS=[
 ["anatomy","人体・手足・姿勢に不自然さがない"],["contact","手足・縄・用具・床の接点が識別できる"],["equipment","用具・場所・補助・周囲の安全を指導者が確認"],["continuity","人物・用具・視点・尺度・場面のつながり"],["grade","対象学年の観察目的に合う"],["derived","原画とWeb用の内容が一致する"],["rights","権利・標章・公開利用条件を確認"],["accessibility","代替テキスト・画面・印刷の確認"],["singleFrame","一枚の画像に一場面・一姿勢だけ。ポスターやコラージュでない"],["textFree","画像内に文字・ラベル・矢印・ロゴ・UI・透かしがない"],["continuityRef","同じ人物・服装・用具・背景・横視点が開始画像と一致する"],["observationOnly","実技の安全・正しいフォームを断定する説明や誤解を誘う接触描写がない"]
];
const clone=v=>JSON.parse(JSON.stringify(v)),object=v=>!!v&&typeof v==="object"&&!Array.isArray(v),bounded=(s,n)=>typeof s==="string"&&s.trim().length>0&&s.length<=n,hash=s=>typeof s==="string"&&/^[a-f0-9]{64}$/.test(s);
function validDate(s){if(typeof s!=="string"||!/^\d{4}-\d{2}-\d{2}$/.test(s))return false;const n=Date.parse(s+"T00:00:00Z");return Number.isFinite(n)&&new Date(n).toISOString().slice(0,10)===s&&s<="2099-12-31"&&s<=""+new Date().toISOString().slice(0,10);}
function profile(id){return P.profiles.find(x=>x.id===id)||null}
function plan(id){const spec=Object.hasOwn(SPEC,id)?SPEC[id]:null,p=profile(id);if(!spec||!p)return null;return {practiceId:id,cardId:p.type+":"+p.cardId,title:p.title,version:spec.version,previous:spec.previous,purpose:spec.purpose,style:spec.style,scenes:spec.scenes.map(s=>({...s,label:p.phases[s.phase].label,observation:p.phases[s.phase].text})),reviewOnly:true};}
function plans(){return Object.keys(SPEC).map(plan).filter(Boolean)}
function scene(id,sceneId){return plan(id)?.scenes.find(x=>x.id===sceneId)||null}
function criteria(){return CHECKS.map(([id,title])=>({id,title}));}
function brief(id,sceneId){const p=plan(id),s=scene(id,sceneId);if(!p||!s)return null;return {schemaVersion:1,appId:"taiiku-navi",kind:"scene-production-brief",practiceId:id,sceneId,revision:p.version,previous:p.previous,hold:s.hold,reviewOnly:true,releaseAuthorized:false,prompt:s.hold?null:p.style+" "+s.brief+" 観察目的："+s.observation+"。連続動作を自動で補完しない。監修前の原画候補のみ。",observation:s.observation,criteria:criteria(),notice:s.hold?"制作保留。専門指導者による資料確認が必要。":"実際の動作見本ではない。専門指導者の確認前は児童向けに提示しない。"};}
function signature(bytes,mime){if(!(bytes instanceof Uint8Array))return false;const has=(at,seq)=>seq.every((v,i)=>bytes[at+i]===v);return mime==="image/png"?has(0,[137,80,78,71,13,10,26,10]):mime==="image/webp"?has(0,[82,73,70,70])&&has(8,[87,69,66,80]):false;}
function meta(v,kind){return object(v)&&hash(v.sha256)&&Number.isInteger(v.bytes)&&v.bytes>0&&v.bytes<=16*1024*1024&&Number.isInteger(v.width)&&Number.isInteger(v.height)&&v.width>=1&&v.height>=1&&v.width<=8192&&v.height<=8192&&v.mime===(kind==="original"?"image/png":"image/webp");}
function candidate(input){if(!object(input)||input.schemaVersion!==1||input.kind!=="scene-media-candidate"||input.releaseAuthorized!==false||Object.hasOwn(input,"approval"))throw Error("制作候補の形式が違います。");const p=plan(input.practiceId),s=scene(input.practiceId,input.sceneId);
  if(!p||!s||s.hold||!Number.isInteger(input.revision)||input.revision<p.version||input.revision>999)throw Error("制作対象・版・保留状態を確認してください。");
  if(input.source!=="GPT Images"||!bounded(input.generationId,160)||!validDate(input.generatedAt)||!bounded(input.alt,300))throw Error("生成ID・制作日・画像の説明を入力してください。");
  const o=input.original,w=input.web;
  if(!meta(o,"original")||!meta(w,"web")||o.width<1200||o.height<675||o.bytes>16*1024*1024||w.bytes>4*1024*1024||w.width>o.width||w.height>o.height||w.width<640||w.height<360||Math.abs(o.width/o.height-16/9)>0.025||Math.abs(w.width/w.height-16/9)>0.025||Math.abs(o.width/o.height-w.width/w.height)>0.015)throw Error("原画・Web用画像の実寸・形式・ハッシュを確認してください。");
  const fields=v=>({sha256:v.sha256,bytes:v.bytes,width:v.width,height:v.height,mime:v.mime});
  return {schemaVersion:1,kind:"scene-media-candidate",releaseAuthorized:false,practiceId:p.practiceId,sceneId:s.id,revision:input.revision,source:input.source,generationId:input.generationId.trim(),generatedAt:input.generatedAt,alt:input.alt.trim(),original:fields(o),web:fields(w)};}
function reviewMemo(input,checks,note,decision,checkedAt){const c=candidate(input),allowed=criteria().map(x=>x.id);
  if(!Array.isArray(checks)||new Set(checks).size!==checks.length||checks.some(x=>!allowed.includes(x))||typeof note!=="string"||note.length>1000||!["needs-review","revise","review-complete"].includes(decision)||!validDate(checkedAt)||checkedAt<c.generatedAt)throw Error("確認メモが不正です。");
  if(decision==="review-complete"&&(checks.length!==allowed.length||!bounded(note,1000)))throw Error("全観点の確認と具体的な確認メモが必要です。");
  return {schemaVersion:1,kind:"scene-media-review",releaseAuthorized:false,candidate:c,checks:allowed.filter(x=>checks.includes(x)),note:note.trim(),decision,checkedAt};}
function webPath(c){return "assets/visuals/published/scenes/"+c.practiceId+"/v"+c.revision+"/"+c.sceneId+".webp";}
function accepted(e){try{
  if(!object(e)||e.kind!=="scene-media-accepted"||!object(e.review)||!object(e.approval)||!object(e.deployment))return null;
  const r=e.review;if(r.kind!=="scene-media-review"||r.releaseAuthorized!==false||r.schemaVersion!==1)return null;
  const m=reviewMemo(r.candidate,r.checks,r.note,r.decision,r.checkedAt),c=m.candidate,a=e.approval,d=e.deployment;
  if(m.decision!=="review-complete"||a.decision!=="accepted"||a.rights!=="cleared"||!validDate(a.checkedAt)||a.checkedAt<m.checkedAt||!bounded(a.note,1000))return null;
  if(d.status!=="deployed"||d.path!==webPath(c)||d.sha256!==c.web.sha256||d.bytes!==c.web.bytes||d.width!==c.web.width||d.height!==c.web.height||!validDate(d.checkedAt)||d.checkedAt<a.checkedAt)return null;
  return {practiceId:c.practiceId,sceneId:c.sceneId,revision:c.revision,alt:c.alt,path:d.path,...c.web};
}catch(e){return null;}}
function published(id,sceneId){const hits=(Array.isArray(R)?R:[]).map(accepted).filter(x=>x&&x.practiceId===id&&x.sceneId===sceneId);return hits.length===1?clone(hits[0]):null;}
function summary(){const all=plans().flatMap(p=>p.scenes.map(s=>({practiceId:p.practiceId,sceneId:s.id,hold:s.hold,published:!!published(p.practiceId,s.id)})));return {profiles:plans().length,scenes:all.length,held:all.filter(x=>x.hold).length,published:all.filter(x=>x.published).length};}
globalThis.TAIKU_SCENE_MEDIA={plan,plans,scene,criteria,brief,candidate,reviewMemo,webPath,accepted,published,summary,signature};
})();
