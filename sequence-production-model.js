(()=>{"use strict";
const SPEC={
  "front-roll": "旧候補の頭頸部の接触描写は不採用。回転中の正確な接触点は専門指導者が資料で確認。誤認を避けられない中間場面は制作保留とする。回転前の着手は、両肩と両手の位置を同じ視点で識別できる別原画を優先。肩幅を目安にする指導例と対応させ、頭頸部への荷重を促す描写は使用しない。",
  "back-roll": "頭・首・手・マットの位置と接触を専門指導者が確認。正確に描けない回転場面を採用しない。",
  "cartwheel": "全身と手足の接地点、マット、周囲、補助を同じ視点で確認。空中姿勢を競技選手の誇張表現にしない。",
  "assist-bar": "低い固定鉄棒と年齢相応の児童、補助器具の関係を比較できる横からの構図。身体と鉄棒を固定する描写は禁止。",
  "reverse-bar": "立位児童の体格との比較ができる低い固定鉄棒。全身・バー・地面・補助の位置を明確にし、高鉄棒にしない。別の拡大素材では親指と他の指の位置、順手・逆手の向きを明示。腹部と鉄棒の相対位置、腕の曲がり方を同じ視点から比較し、距離や高さを一律に指定しない。",
  "open-vault": "児童と跳び箱、踏み切り板、着地マットの相対寸法を確認。手足の位置、着手や着地の描写は専門監修が必要。着手拡大図は、縦置きの器具の手前の短辺・奥の短辺、進行方向、左右両手の位置・間隔を斜め上から識別できる別原画とする。鹿児島県の小3・4指導例の奥側に両手をそろえる位置を参照し、実際の距離や手幅を一律に指定しない。旧候補 vault-hands-v1 は着手位置・器具の向きが曖昧で両手の間隔が狭く見えるため不採用。全身連続原画の制作状況は別管理。",
  "roll-vault": "児童と台・マットの縮尺、頭頸部の接触描写を確認。不明な回転場面は採用しない。",
  "balance-mat": "支持する場所と床、補助者の位置を確認。単独での逆さ姿勢や高難度の完成技を強調しない。",
  "sprint": "校庭の同じ走路、同じ年齢相応の走者、側面の同じ高さの視点。合図前後・途中・ゴール後の違いを分け、減速場所も描く。",
  "relay": "新規原画を制作する。3場面とも同じ校庭・同じ側面視点、同じ2人の児童、同じチームと分かる同色の帽子・体操着。人物を髪型などで識別。各コマの上下左右に余白を取り、頭・両手・両足・靴まで全身を収める。左から接近（渡し手だけが一本のバトンを持つ）、受け渡し（一本を二人の手が共有）、受け渡し後（受け手だけが持つ）。全員が同じ方向に進む。人物とバトンが画面端で切れる、別チームに見える、複数本のバトン、別種目、文字入りポスターは不採用。合図・手の位置・走路・待機と減速場所の妥当性は専門指導者が確認する。次案は小学校の手のひらを上に向ける例（ダウンスウィープ）として方式を固定する。別途の手の拡大原画では、受け手の手のひらが上向き、渡し手のバトンが上方から下方へ移動する関係と、指・親指・バトンの空いた端の接触を確認。プッシュイン（手のひらを渡し手側へ向けて押し渡す）とアンダーハンド（手のひらが下向きで下方から渡す）は別の方式として制作し、混同しない。方式・左右の手・接触点が不明な画像は採用しない。手元補助素材 relay-hand-down-v1 は上向きの掌とバトンの接触前の関係を確認する候補として別台帳に保持。左右の手を確定できないため全身原画や児童向け見本に流用しない。",
  "hurdle": "学校用の低い器具と児童の縮尺、走路、器具の向きと前後の動き。大人用競技ハードルや極端な跳躍にしない。靴と用具は無地・無標章。走路の方向、器具の支脚、越える脚と後続脚、越えた後の接地位置を別々に確認する。",
  "long-jump": "助走路、踏み切り場所、砂場の関係と全身を同じ側面視点で示す。踏み切りと着地の場面を混同しない。",
  "high-jump": "学校用の器具、助走場所と着地設備を同じ尺度で示す。高難度の技法や着地の手順を独習させる描写にしない。",
  "time-run": "同じ校庭の周回路、開始・途中・終了の活動と休息を描く。過度な疲労や順位競争を美化しない。",
  "short-rope": "前跳びの一周期の観察例として、なわが足元へ前方から近づく場面、足元を通過する場面、後方へ通り過ぎ着地する場面を分ける。同一人物・同一視点・全身と床、両手の持ち手を収める。各場面で左の持ち手からなわの全経路を追って右の持ち手まで連続しているか確認する。身体で隠れる部分は別視点の補助原画で確認し、切断・分岐・二本化・手から離れたなわ・足との重なりが曖昧な場合は不採用。通過位置と足の接地の前後を混同しない。なわの長さ・周囲との間隔・実技の時間関係は専門監修。空中の高さを誇張しない。",
  "long-rope": "八の字の斜めの通過を観察する例。回し手二人、一本の長なわ、活動する児童一人、活動範囲の外の待機者を同じ視点で確認。回し手を結ぶ線に沿って走る構図にしない。入口から中央付近を経て反対側へ斜めに抜ける向きと、片足で走り抜ける指導例の足元を確認する。各コマで縄の両端の接続、異なる回転場面、全員の足元を明示。両足跳びと走り抜けの例を混同しない。回し方や合図、実際の入るタイミング・距離は指導者が資料と照合。入口・出口の空間、待機と戻る経路を隠さない。旧原画 long-rope-sequence-v1 は回転と斜めの通過が不明確なため不採用。"
};

const P=globalThis.TAIKU_PRACTICE,D=globalThis.TAIKU_DATA,A=globalThis.TAIKU_APPARATUS,M=globalThis.TAIKU_MOVEMENT,R=globalThis.TAIKU_SEQUENCE_REVIEW;
const sources={apparatus:A,movement:M},find=id=>P.profiles.find(p=>p.id===id);
function brief(id){const p=find(id);if(!p||!Object.hasOwn(SPEC,id))return null;const c=sources[p.type].cards.find(c=>c.id===p.cardId),stage=D.stages.find(s=>s.id===c.stage),grades=[...stage.grades],status=R.overview().find(v=>v.id===id).status;
const age={min:Math.min(...grades)+5,max:Math.max(...grades)+6,note:"通常の学年進行の年齢の目安。個人差を尊重し、固定の身長・体重・頭身は指定しない。"};
const scenes=p.phases.map((v,i)=>({index:i+1,label:v.label,observation:v.text,prompt:"同じ児童、同じ学校用具、自然な身体比率と同じ遠近・視点。観察対象："+v.text+"。全身・足元と周囲の環境が見える。文字、ロゴ、矢印、数値を画像に焼き付けない。"}));
return {schemaVersion:1,appId:"taiiku-navi",purpose:"sequence-art-production-brief",reviewOnly:true,releaseAuthorized:false,practiceId:id,cardId:p.type+":"+p.cardId,title:p.title,grades,gradeLabel:stage.short,age,status,priority:status==="revision"?"要修正の再制作":status==="candidate"?"既存候補を監修":p.type==="movement"?"原画制作候補":"専門監修に合わせて制作",composition:"対象学年"+stage.short+"（約"+age.min+"〜"+age.max+"歳）。学校体育の自然な年齢相応の体格で描写。幼児化や成人選手の縮小コピーを避ける。3場面を同じ視点・尺度・人物・用具で比較できる横長の生成原画候補。画像全体は3場面を左から順に並べ、各場面を独立して確認できるようにする。画面UI、教材全体のポスター、説明文字は含めない。"+p.storyboard.camera+"。"+SPEC[id],scenes,review:p.storyboard.review+"。"+SPEC[id],criteria:R.checks(),outputs:["無加工の生成原本PNG","原本から作成したWebP軽量版","生成ID・実寸・ハッシュ・状態を含む台帳記録"],notice:"制作指示であり、実技の手順・フォームや安全を保証するものではない。専門指導者の監修・権利確認前は児童向け公開・掲示不可。誤りや曖昧さがあれば採用しない。"}
}
function list({status="all",grade=0}={}){if(!["all","candidate","revision","planned","released"].includes(status)||!Number.isInteger(grade)||grade<0||grade>9)return [];return P.profiles.map(p=>brief(p.id)).filter(b=>b&&(status==="all"||b.status===status)&&(grade===0||b.grades.includes(grade)))}
function bundle(ids){if(!Array.isArray(ids)||!ids.length||new Set(ids).size!==ids.length||ids.some(id=>!brief(id)))throw Error("制作対象が不正です");return {schemaVersion:1,appId:"taiiku-navi",purpose:"sequence-art-production-briefs",reviewOnly:true,releaseAuthorized:false,items:ids.map(brief)}}
globalThis.TAIKU_SEQUENCE_PRODUCTION={brief,list,bundle};
})();