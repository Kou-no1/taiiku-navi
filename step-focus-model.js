(()=>{"use strict";
const D=globalThis.TAIKU_STEP_FOCUS_DATA,copy=x=>JSON.parse(JSON.stringify(x)),get=id=>D.find(x=>x.id===id),plain=s=>String(s).replace(/<rt>[\s\S]*?<\/rt>/g,"").replace(/<[^>]*>/g,"").trim();
const STUDY={
  "mat-zenten:02": {"focus":"forwardflow","example":"phase0","label":"手の支えと丸まりを観察する"},
  "mat-zenten:03": {"focus":"forwardflow","example":"phase1","label":"前方への回転を観察する"},
  "mat-zenten:04": {"focus":"forwardflow","example":"phase2","label":"足の接地と起き上がりを見る"},
  "mat-zenten:05": {"focus":"forwardflow","example":"phase3","label":"終わりの姿勢を観察する"},
  "mat-kouten:02": {"focus":"backprepare","example":"ready","label":"耳の近くの手の準備を確認する"},
  "mat-kouten:06": {"focus":"lessonchoice","example":"next","label":"先生と次の課題を選ぶ"},
  "mat-kaikyaku:01": {"focus":"forwardflow","example":"phase0","label":"前転とのつながりを振り返る"},
  "mat-kaikyaku:02": {"focus":"legopen","example":"apart","label":"両足の開き方を見比べる"},
  "mat-sokuten:05": {"focus":"lessonchoice","example":"easier","label":"支持遊びや見学などから課題を選ぶ"},
  "mat-toritsu:03": {"focus":"wall","example":"wall","label":"壁・手・足の関係を観察する"},
  "mat-toritsu:05": {"focus":"lessonchoice","example":"assist","label":"補助のある課題を先生と選ぶ"},
  "mat-toritsu:06": {"focus":"lessonchoice","example":"finish","label":"終わり方と中止の合図を確認する"},
  "mat-toritsu:07": {"focus":"lessonchoice","example":"next","label":"次の課題を振り返る"},
  "tetsubo-sakaagari:02": {"focus":"reverseflow","example":"phase2","label":"鉄棒上の支持姿勢を観察する"},
  "tetsubo-sakaagari:04": {"focus":"reverseflow","example":"phase0","label":"足の振りと腕の動きを観察する"},
  "tetsubo-sakaagari:06": {"focus":"lessonchoice","example":"assist","label":"補助のある課題を先生と選ぶ"},
  "tetsubo-sakaagari:07": {"focus":"lessonchoice","example":"next","label":"先生と次の課題を選ぶ"},
  "tetsubo-ashikake:05": {"focus":"lessonchoice","example":"easier","label":"自分に合う前段階を選ぶ"},
  "tetsubo-kuchuu:04": {"focus":"lessonchoice","example":"prepare","label":"鉄棒・補助・活動場所を確認する"},
  "tetsubo-kuchuu:05": {"focus":"rearcontact","example":"contact","label":"腹部と鉄棒の関係を観察する"},
  "tetsubo-kuchuu:07": {"focus":"lessonchoice","example":"next","label":"先生と次の課題を選ぶ"},
  "tobibako-kaikyaku:04": {"focus":"vaultcompare","example":"open","label":"足を左右に開く動きを比べる"},
  "tobibako-kaikyaku:06": {"focus":"lessonchoice","example":"easier","label":"自分に合う練習の場を選ぶ"},
  "tobibako-daijo:01": {"focus":"forwardflow","example":"phase0","label":"マット上の前転を振り返る"},
  "tobibako-daijo:02": {"focus":"lessonchoice","example":"prepare","label":"跳び箱・マット・活動場所を確認する"},
  "tobibako-daijo:05": {"focus":"lessonchoice","example":"neck","label":"頭や首の負担を避ける約束を確認する"},
  "tobibako-daijo:07": {"focus":"lessonchoice","example":"next","label":"先生と次の課題を選ぶ"},
  "tobibako-heikkyaku:01": {"focus":"vaultcompare","example":"open","label":"開脚跳びとかかえ込み跳びを比べる"},
  "tobibako-heikkyaku:02": {"focus":"vaultphase","example":"phase1","label":"両足の踏み切りを確認する"},
  "tobibako-heikkyaku:03": {"focus":"vaultcompare","example":"tuck","label":"足をかかえ込む動きの特徴を見る"},
  "tobibako-heikkyaku:04": {"focus":"support","example":"hands-knees","label":"両手で体を支える観察教材を見る"},
  "tobibako-heikkyaku:05": {"focus":"vaultphase","example":"phase2","label":"着手から跳び越しのつながりを見る"},
  "tobibako-heikkyaku:06": {"focus":"vaultphase","example":"phase3","label":"着地の観察点を見る"},
  "tetsubo-maemawari:01": {"focus":"frontdown","example":"phase0","label":"支持の姿勢を観察する"},
  "tetsubo-maemawari:02": {"focus":"grip","example":"over","label":"親指と握り方を確認する"},
  "tetsubo-maemawari:03": {"focus":"frontdown","example":"phase1","label":"前へ回る場面を観察する"},
  "tetsubo-maemawari:04": {"focus":"frontdown","example":"phase1","label":"腰と鉄棒の関係を観察する"},
  "tetsubo-maemawari:05": {"focus":"frontdown","example":"phase2","label":"両足の着地と終わりを観察する"},
  "tetsubo-ashikake:01": {"focus":"kneeswing","example":"phase0","label":"掛ける膝と鉄棒の関係を観察する"},
  "tetsubo-ashikake:02": {"focus":"grip","example":"over","label":"両手と握り方を確認する"},
  "tetsubo-ashikake:03": {"focus":"kneeswing","example":"phase1","label":"掛けていない足の振りを観察する"},
  "tetsubo-ashikake:04": {"focus":"kneeswing","example":"phase1","label":"振りと腕の動きを観察する"},
  "tetsubo-ashikake:06": {"focus":"kneeswing","example":"phase2","label":"支持へのつながりを観察する"},
  "tetsubo-kuchuu:01": {"focus":"barcycle","example":"case-b","label":"逆上がりと後方支持回転を比べる"},
  "tetsubo-kuchuu:02": {"focus":"barcycle","example":"case-c","label":"支持から始まる技を観察する"},
  "tetsubo-kuchuu:03": {"focus":"barcycle","example":"case-c","label":"後方へ回る技の特徴を確認する"},
  "tetsubo-kuchuu:06": {"focus":"barcycle","example":"case-c","label":"支持に戻る技を確認する"},
  "mat-kaikyaku:03": {"focus":"straddle","example":"inside","label":"足の接地と両手の支えを観察する"},
  "mat-kaikyaku:04": {"focus":"straddle","example":"inside","label":"脚の間の両手と足を比べる"},
  "mat-kaikyaku:05": {"focus":"straddle","example":"standing","label":"開脚立ちの終わりを観察する"},
  "mat-zenten:01": {
    "focus": "mat",
    "example": "shoulder",
    "label": "前転の両手の位置を比べる"
  },
  "mat-kouten:01": {
    "focus": "back",
    "example": "phase0",
    "label": "後転の丸まりを観察する"
  },
  "mat-kouten:03": {
    "focus": "back",
    "example": "phase1",
    "label": "後ろへ転がる場面を観察する"
  },
  "mat-kouten:04": {
    "focus": "back",
    "example": "phase2",
    "label": "両手で押す場面を観察する"
  },
  "mat-kouten:05": {
    "focus": "back",
    "example": "phase2",
    "label": "両手の支えと起き上がりを観察する"
  },
  "mat-sokuten:01": {"focus":"side","example":"phase0","label":"進む方向と手足の接地順序を比べる"},
  "mat-sokuten:02": {"focus":"support","example":"hands-knees","label":"両手で体を支える場面を比べる"},
  "mat-toritsu:01": {"focus":"support","example":"hands-knees","label":"両手と膝・足の位置を比べる"},
  "mat-toritsu:02": {"focus":"alignment","example":"example-a","label":"肩と手の前後の位置を比べる"},
  "mat-toritsu:04": {"focus":"alignment","example":"example-b","label":"手と肩の位置を観察する"},
  "tobibako-kaikyaku:03": {"focus":"support","example":"hands-knees","label":"支持遊びの手と膝・足を比べる"},
  "mat-sokuten:03": {
    "focus": "side",
    "example": "phase0",
    "label": "手・手・足・足の順序を確認する"
  },
  "mat-sokuten:04": {
    "focus": "side",
    "example": "phase0",
    "label": "手足の接地順序を確認する"
  },
  "mat-sokuten:06": {
    "focus": "side",
    "example": "phase2",
    "label": "最初の足から着地を観察する"
  },
  "tetsubo-sakaagari:01": {
    "focus": "grip",
    "example": "over",
    "label": "鉄棒の握り方と親指の位置を確認する"
  },
  "tetsubo-sakaagari:03": {
    "focus": "distance",
    "example": "near",
    "label": "腕と体の引きつけを比べる"
  },
  "tetsubo-sakaagari:05": {
    "focus": "distance",
    "example": "near",
    "label": "鉄棒と腹部の位置を比べる"
  },
  "tobibako-kaikyaku:01": {
    "focus": "vault",
    "phase": "takeoff",
    "example": "near",
    "label": "両足の踏み切りの観察点を見る"
  },
  "tobibako-kaikyaku:02": {
    "focus": "vault",
    "phase": "contact",
    "example": "far",
    "label": "奥側への着手位置を比べる"
  },
  "tobibako-kaikyaku:05": {
    "focus": "vault",
    "phase": "release",
    "example": "near",
    "label": "突き放しの観察点を見る"
  },
  "tobibako-daijo:03": {
    "focus": "rollvault",
    "example": "phase1",
    "label": "着手と腰の位置を観察する"
  },
  "tobibako-daijo:04": {
    "focus": "rollvault",
    "example": "phase2",
    "label": "前方への回転を観察する"
  },
  "tobibako-daijo:06": {
    "focus": "rollvault",
    "example": "phase3",
    "label": "着地の観察点を見る"
  }
};
const REFERENCE={
  "mat-zenten": {
    "cardId": "m-forward",
    "source": {
      "title": "スポーツ庁：小3・4 器械運動",
      "url": "https://www.mext.go.jp/sports/content/20231220-spt_sseisaku02-000033170_2.pdf#page=1",
      "page": 1,
      "verification": "2026-12-11に公式掲載・本文と2ページ目の図を確認。1ページ目の画像は取得不可、個別動画リンク先・再生未確認",
      "indexLabel": "前転",
      "kind": "official-skill-video-index",
      "publishedYear": 2023
    },
    "movie": {
      "id": "mid-mat",
      "title": "マット運動",
      "url": "https://www.youtube.com/watch?v=I3lmo8pAvfI",
      "provider": "文部科学省 mextchannel",
      "publishedYear": 2013,
      "verification": "公式チャンネルの公開題名・発信元・公開年・学年を確認、個別技の収録と再生は未確認",
      "scope": "旧課程の種目全体の動画（選んだ技・段階の収録や再生は未確認）",
      "embedAllowed": false
    }
  },
  "mat-kouten": {
    "cardId": "m-back",
    "source": {
      "title": "スポーツ庁：小3・4 器械運動",
      "url": "https://www.mext.go.jp/sports/content/20231220-spt_sseisaku02-000033170_2.pdf#page=1",
      "page": 1,
      "verification": "2026-12-11に公式掲載・本文と2ページ目の図を確認。1ページ目の画像は取得不可、個別動画リンク先・再生未確認",
      "indexLabel": "後転",
      "kind": "official-skill-video-index",
      "publishedYear": 2023
    },
    "movie": {
      "id": "mid-mat",
      "title": "マット運動",
      "url": "https://www.youtube.com/watch?v=I3lmo8pAvfI",
      "provider": "文部科学省 mextchannel",
      "publishedYear": 2013,
      "verification": "公式チャンネルの公開題名・発信元・公開年・学年を確認、個別技の収録と再生は未確認",
      "scope": "旧課程の種目全体の動画（選んだ技・段階の収録や再生は未確認）",
      "embedAllowed": false
    }
  },
  "mat-kaikyaku": {
    "cardId": "m-open",
    "source": {
      "title": "スポーツ庁：小5・6 器械運動",
      "url": "https://www.mext.go.jp/sports/content/20231220-spt_sseisaku02-000033170_3.pdf#page=1",
      "page": 1,
      "verification": "2026-12-11に公式掲載・本文と全2ページの図を確認。個別動画リンク先・再生未確認",
      "indexLabel": "開きゃく前転",
      "kind": "official-skill-video-index",
      "publishedYear": 2023
    },
    "movie": {
      "id": "high-mat",
      "title": "マット運動",
      "url": "https://www.youtube.com/watch?v=Nk-eQdGtL-8",
      "provider": "文部科学省 mextchannel",
      "publishedYear": 2012,
      "verification": "公式チャンネルの公開題名・発信元を確認、再生未確認",
      "scope": "旧課程の種目全体の動画（選んだ技・段階の収録や再生は未確認）",
      "embedAllowed": false
    }
  },
  "mat-sokuten": {
    "cardId": "m-side",
    "source": {
      "title": "スポーツ庁：小3・4 器械運動",
      "url": "https://www.mext.go.jp/sports/content/20231220-spt_sseisaku02-000033170_2.pdf#page=1",
      "page": 1,
      "verification": "2026-12-11に公式掲載・本文と2ページ目の図を確認。1ページ目の画像は取得不可、個別動画リンク先・再生未確認",
      "indexLabel": "側方とう立回転",
      "kind": "official-skill-video-index",
      "publishedYear": 2023
    },
    "movie": {
      "id": "mid-mat",
      "title": "マット運動",
      "url": "https://www.youtube.com/watch?v=I3lmo8pAvfI",
      "provider": "文部科学省 mextchannel",
      "publishedYear": 2013,
      "verification": "公式チャンネルの公開題名・発信元・公開年・学年を確認、個別技の収録と再生は未確認",
      "scope": "旧課程の種目全体の動画（選んだ技・段階の収録や再生は未確認）",
      "embedAllowed": false
    }
  },
  "mat-toritsu": {
    "cardId": "m-balance",
    "source": {
      "title": "スポーツ庁：小5・6 器械運動",
      "url": "https://www.mext.go.jp/sports/content/20231220-spt_sseisaku02-000033170_3.pdf#page=1",
      "page": 1,
      "verification": "2026-12-11に公式掲載・本文と全2ページの図を確認。個別動画リンク先・再生未確認",
      "indexLabel": "かべとう立・補助とう立（先生が課題を選ぶ）",
      "kind": "official-skill-video-index",
      "publishedYear": 2023
    },
    "movie": {
      "id": "high-mat",
      "title": "マット運動",
      "url": "https://www.youtube.com/watch?v=Nk-eQdGtL-8",
      "provider": "文部科学省 mextchannel",
      "publishedYear": 2012,
      "verification": "公式チャンネルの公開題名・発信元を確認、再生未確認",
      "scope": "旧課程の種目全体の動画（選んだ技・段階の収録や再生は未確認）",
      "embedAllowed": false
    }
  },
  "tetsubo-maemawari": {
    "cardId": "b-front",
    "source": {
      "title": "スポーツ庁：小3・4 器械運動",
      "url": "https://www.mext.go.jp/sports/content/20231220-spt_sseisaku02-000033170_2.pdf#page=1",
      "page": 1,
      "verification": "2026-12-11に公式掲載・本文と2ページ目の図を確認。1ページ目の画像は取得不可、個別動画リンク先・再生未確認",
      "indexLabel": "前回り下り",
      "kind": "official-skill-video-index",
      "publishedYear": 2023
    },
    "movie": {
      "id": "mid-bar",
      "title": "鉄棒運動",
      "url": "https://www.youtube.com/watch?v=0pmmEpSViVk",
      "provider": "文部科学省 mextchannel",
      "publishedYear": 2013,
      "verification": "公式チャンネルの公開題名・発信元を確認、再生未確認",
      "scope": "旧課程の種目全体の動画（選んだ技・段階の収録や再生は未確認）",
      "embedAllowed": false
    }
  },
  "tetsubo-sakaagari": {
    "cardId": "b-reverse",
    "source": {
      "title": "スポーツ庁：小5・6 器械運動",
      "url": "https://www.mext.go.jp/sports/content/20231220-spt_sseisaku02-000033170_3.pdf#page=2",
      "page": 2,
      "verification": "2026-12-11に公式掲載・本文と全2ページの図を確認。個別動画リンク先・再生未確認",
      "indexLabel": "逆上がり",
      "kind": "official-skill-video-index",
      "publishedYear": 2023
    },
    "movie": {
      "id": "high-bar",
      "title": "鉄棒運動",
      "url": "https://www.youtube.com/watch?v=4hlF5OV-TaY",
      "provider": "文部科学省 mextchannel",
      "publishedYear": 2012,
      "verification": "公式チャンネルの公開題名・発信元・公開年・学年を確認、個別技の収録と再生は未確認",
      "scope": "旧課程の種目全体の動画（選んだ技・段階の収録や再生は未確認）",
      "embedAllowed": false
    }
  },
  "tetsubo-ashikake": {
    "cardId": "b-knee",
    "source": {
      "title": "スポーツ庁：小3・4 器械運動",
      "url": "https://www.mext.go.jp/sports/content/20231220-spt_sseisaku02-000033170_2.pdf#page=1",
      "page": 1,
      "verification": "2026-12-11に公式掲載・本文と2ページ目の図を確認。1ページ目の画像は取得不可、個別動画リンク先・再生未確認",
      "indexLabel": "ひざかけふり上がり",
      "kind": "official-skill-video-index",
      "publishedYear": 2023
    },
    "movie": {
      "id": "mid-bar",
      "title": "鉄棒運動",
      "url": "https://www.youtube.com/watch?v=0pmmEpSViVk",
      "provider": "文部科学省 mextchannel",
      "publishedYear": 2013,
      "verification": "公式チャンネルの公開題名・発信元を確認、再生未確認",
      "scope": "旧課程の種目全体の動画（選んだ技・段階の収録や再生は未確認）",
      "embedAllowed": false
    }
  },
  "tetsubo-kuchuu": {
    "cardId": "b-support",
    "source": {
      "title": "スポーツ庁：小5・6 器械運動",
      "url": "https://www.mext.go.jp/sports/content/20231220-spt_sseisaku02-000033170_3.pdf#page=2",
      "page": 2,
      "verification": "2026-12-11に公式掲載・本文と全2ページの図を確認。個別動画リンク先・再生未確認",
      "indexLabel": "後方支持回転",
      "kind": "official-skill-video-index",
      "publishedYear": 2023
    },
    "movie": {
      "id": "high-bar",
      "title": "鉄棒運動",
      "url": "https://www.youtube.com/watch?v=4hlF5OV-TaY",
      "provider": "文部科学省 mextchannel",
      "publishedYear": 2012,
      "verification": "公式チャンネルの公開題名・発信元・公開年・学年を確認、個別技の収録と再生は未確認",
      "scope": "旧課程の種目全体の動画（選んだ技・段階の収録や再生は未確認）",
      "embedAllowed": false
    }
  },
  "tobibako-kaikyaku": {
    "cardId": "v-open",
    "source": {
      "title": "スポーツ庁：小3・4 器械運動",
      "url": "https://www.mext.go.jp/sports/content/20231220-spt_sseisaku02-000033170_2.pdf#page=2",
      "page": 2,
      "verification": "2026-12-11に公式掲載・本文と2ページ目の図を確認。1ページ目の画像は取得不可、個別動画リンク先・再生未確認",
      "indexLabel": "開きゃくとび",
      "kind": "official-skill-video-index",
      "publishedYear": 2023
    },
    "movie": {
      "id": "mid-vault",
      "title": "跳び箱運動",
      "url": "https://www.youtube.com/watch?v=CUCUo_GHDRY",
      "provider": "文部科学省 mextchannel",
      "publishedYear": 2013,
      "verification": "公式チャンネルの公開題名・発信元を確認、再生未確認",
      "scope": "旧課程の種目全体の動画（選んだ技・段階の収録や再生は未確認）",
      "embedAllowed": false
    }
  },
  "tobibako-heikkyaku": {
    "cardId": "v-tuck",
    "source": {
      "title": "スポーツ庁：小3・4 器械運動",
      "url": "https://www.mext.go.jp/sports/content/20231220-spt_sseisaku02-000033170_2.pdf#page=2",
      "page": 2,
      "verification": "2026-12-11に公式掲載・本文と2ページ目の図を確認。1ページ目の画像は取得不可、個別動画リンク先・再生未確認",
      "indexLabel": "かかえこみとび",
      "kind": "official-skill-video-index",
      "publishedYear": 2023
    },
    "movie": {
      "id": "mid-vault",
      "title": "跳び箱運動",
      "url": "https://www.youtube.com/watch?v=CUCUo_GHDRY",
      "provider": "文部科学省 mextchannel",
      "publishedYear": 2013,
      "verification": "公式チャンネルの公開題名・発信元を確認、再生未確認",
      "scope": "旧課程の種目全体の動画（選んだ技・段階の収録や再生は未確認）",
      "embedAllowed": false
    }
  },
  "tobibako-daijo": {
    "cardId": "v-roll",
    "source": {
      "title": "スポーツ庁：小3・4 器械運動",
      "url": "https://www.mext.go.jp/sports/content/20231220-spt_sseisaku02-000033170_2.pdf#page=2",
      "page": 2,
      "verification": "2026-12-11に公式掲載・本文と2ページ目の図を確認。1ページ目の画像は取得不可、個別動画リンク先・再生未確認",
      "indexLabel": "台上前転",
      "kind": "official-skill-video-index",
      "publishedYear": 2023
    },
    "movie": {
      "id": "mid-vault",
      "title": "跳び箱運動",
      "url": "https://www.youtube.com/watch?v=CUCUo_GHDRY",
      "provider": "文部科学省 mextchannel",
      "publishedYear": 2013,
      "verification": "公式チャンネルの公開題名・発信元を確認、再生未確認",
      "scope": "旧課程の種目全体の動画（選んだ技・段階の収録や再生は未確認）",
      "embedAllowed": false
    }
  }
};
// Compact read-only snapshot of the exact linked observation examples. No answer or motion claim.
const PREVIEW={
  "mat||shoulder": {
    "kind": "points",
    "title": "肩幅を目安にする例",
    "axis": "前へ ↑",
    "description": "図の上が前です。左右の手の目印はそれぞれ同じ側の肩の前にあり、左右の間隔は肩の目印と同じです。",
    "points": [
      {
        "label": "左肩",
        "short": "肩",
        "x": 30,
        "y": 72,
        "role": "body"
      },
      {
        "label": "右肩",
        "short": "肩",
        "x": 70,
        "y": 72,
        "role": "body"
      },
      {
        "label": "左手",
        "short": "手",
        "x": 30,
        "y": 29,
        "role": "hand"
      },
      {
        "label": "右手",
        "short": "手",
        "x": 70,
        "y": 29,
        "role": "hand"
      }
    ],
    "legend": "肩と手の位置"
  },
  "forwardflow||phase0": {
    "kind": "sequence",
    "title": "手の支えと丸まり",
    "labels": [
      "手の支えと丸まり",
      "前方へ回る",
      "足の接地・起き上がり",
      "終わりの姿勢"
    ],
    "active": 0
  },
  "forwardflow||phase1": {
    "kind": "sequence",
    "title": "前方へ回る",
    "labels": [
      "手の支えと丸まり",
      "前方へ回る",
      "足の接地・起き上がり",
      "終わりの姿勢"
    ],
    "active": 1
  },
  "forwardflow||phase2": {
    "kind": "sequence",
    "title": "足の接地・起き上がり",
    "labels": [
      "手の支えと丸まり",
      "前方へ回る",
      "足の接地・起き上がり",
      "終わりの姿勢"
    ],
    "active": 2
  },
  "forwardflow||phase3": {
    "kind": "sequence",
    "title": "終わりの姿勢",
    "labels": [
      "手の支えと丸まり",
      "前方へ回る",
      "足の接地・起き上がり",
      "終わりの姿勢"
    ],
    "active": 3
  },
  "back||phase0": {
    "kind": "sequence",
    "title": "体を丸める",
    "labels": [
      "体を丸める",
      "後ろへ転がる",
      "両手で押す・起き上がる"
    ],
    "active": 0
  },
  "backprepare||ready": {
    "kind": "facts",
    "title": "手の準備",
    "items": [
      {
        "label": "回転前",
        "text": "耳の近くの両手"
      },
      {
        "label": "回転中",
        "text": "両手のひらがマットに触れる場面"
      }
    ]
  },
  "back||phase1": {
    "kind": "sequence",
    "title": "後ろへ転がる",
    "labels": [
      "体を丸める",
      "後ろへ転がる",
      "両手で押す・起き上がる"
    ],
    "active": 1
  },
  "back||phase2": {
    "kind": "sequence",
    "title": "両手で押す・起き上がる",
    "labels": [
      "体を丸める",
      "後ろへ転がる",
      "両手で押す・起き上がる"
    ],
    "active": 2
  },
  "lessonchoice||next": {
    "kind": "facts",
    "title": "次の課題",
    "items": [
      {
        "label": "気づいたこと",
        "text": "見本と自分の動きで違うところがある"
      },
      {
        "label": "選ぶこと",
        "text": "先生と次に観察したいこと・易しい課題"
      }
    ]
  },
  "legopen||apart": {
    "kind": "points",
    "title": "足の位置",
    "axis": "体の中央",
    "description": "中央線の左と右に足の目印があり、左右に開いて並んでいます。",
    "points": [
      {
        "label": "足1",
        "short": "足",
        "x": 23,
        "y": 63,
        "role": "foot"
      },
      {
        "label": "足2",
        "short": "足",
        "x": 77,
        "y": 63,
        "role": "foot"
      }
    ],
    "legend": "足の位置の例"
  },
  "straddle||inside": {
    "kind": "points",
    "title": "足の接地と手の支え",
    "axis": "体の中央",
    "description": "中央線の左右に開いた足の目印があり、その間に両手の目印があります。",
    "points": [
      {
        "label": "足1",
        "short": "足",
        "x": 24,
        "y": 70,
        "role": "foot"
      },
      {
        "label": "足2",
        "short": "足",
        "x": 76,
        "y": 70,
        "role": "foot"
      },
      {
        "label": "手1",
        "short": "手",
        "x": 43,
        "y": 42,
        "role": "hand"
      },
      {
        "label": "手2",
        "short": "手",
        "x": 57,
        "y": 42,
        "role": "hand"
      }
    ],
    "legend": "脚と両手の位置"
  },
  "straddle||standing": {
    "kind": "points",
    "title": "開脚立ちの終わり",
    "axis": "体の中央",
    "description": "中央線の左と右に足の接地点だけを示しています。両手はマットから離れた場面です。",
    "points": [
      {
        "label": "足1",
        "short": "足",
        "x": 24,
        "y": 70,
        "role": "foot"
      },
      {
        "label": "足2",
        "short": "足",
        "x": 76,
        "y": 70,
        "role": "foot"
      }
    ],
    "legend": "両手はマットから離れている"
  },
  "side||phase0": {
    "kind": "sequence",
    "title": "最初の手",
    "labels": [
      "最初の手",
      "次の手",
      "最初の足",
      "次の足"
    ],
    "active": 0
  },
  "support||hands-knees": {
    "kind": "parts",
    "title": "両手と両膝",
    "items": [
      {
        "label": "左手",
        "role": "hand"
      },
      {
        "label": "右手",
        "role": "hand"
      },
      {
        "label": "左膝",
        "role": "foot"
      },
      {
        "label": "右膝",
        "role": "foot"
      }
    ]
  },
  "lessonchoice||easier": {
    "kind": "facts",
    "title": "自分に合う前段階",
    "items": [
      {
        "label": "気になること",
        "text": "今の技が難しい・こわい"
      },
      {
        "label": "選ぶこと",
        "text": "先生が設定した易しい場・支持遊び・見学"
      }
    ]
  },
  "side||phase2": {
    "kind": "sequence",
    "title": "最初の足",
    "labels": [
      "最初の手",
      "次の手",
      "最初の足",
      "次の足"
    ],
    "active": 2
  },
  "alignment||example-a": {
    "kind": "points",
    "title": "肩と手の位置",
    "axis": "後ろ ←　→ 前",
    "description": "図の右が前。肩の目印に対して、手の目印は右側にあります。",
    "points": [
      {
        "label": "肩",
        "short": "肩",
        "x": 50,
        "y": 32,
        "role": "body"
      },
      {
        "label": "手",
        "short": "手",
        "x": 76,
        "y": 72,
        "role": "hand"
      }
    ],
    "legend": "横から見た肩と手"
  },
  "wall||wall": {
    "kind": "facts",
    "title": "壁を使う場面",
    "items": [
      {
        "label": "手",
        "text": "マットなどの床で体を支える"
      },
      {
        "label": "足",
        "text": "壁に触れる"
      },
      {
        "label": "先生",
        "text": "場・補助・終わり方を確認"
      }
    ]
  },
  "alignment||example-b": {
    "kind": "points",
    "title": "肩と手の位置",
    "axis": "後ろ ←　→ 前",
    "description": "図の右が前。肩と手の目印は同じ縦の基準線上にあります。",
    "points": [
      {
        "label": "肩",
        "short": "肩",
        "x": 50,
        "y": 32,
        "role": "body"
      },
      {
        "label": "手",
        "short": "手",
        "x": 50,
        "y": 72,
        "role": "hand"
      }
    ],
    "legend": "横から見た肩と手"
  },
  "lessonchoice||assist": {
    "kind": "facts",
    "title": "補助のある課題",
    "items": [
      {
        "label": "気になること",
        "text": "一人で技を行うのが不安"
      },
      {
        "label": "確かめること",
        "text": "先生が選んだ補助や前段階"
      }
    ]
  },
  "lessonchoice||finish": {
    "kind": "facts",
    "title": "終わり方と合図",
    "items": [
      {
        "label": "気になること",
        "text": "中止の合図や終わり方が分からない"
      },
      {
        "label": "確かめること",
        "text": "始める前に先生と終了方法を確認"
      }
    ]
  },
  "frontdown||phase0": {
    "kind": "sequence",
    "title": "支持の姿勢",
    "labels": [
      "支持の姿勢",
      "前方への回転",
      "両足で着地"
    ],
    "active": 0
  },
  "grip||over": {
    "kind": "grip",
    "title": "順手（じゅんて）",
    "direction": "上から握る",
    "thumb": "親指も回して握る例"
  },
  "frontdown||phase1": {
    "kind": "sequence",
    "title": "前方への回転",
    "labels": [
      "支持の姿勢",
      "前方への回転",
      "両足で着地"
    ],
    "active": 1
  },
  "frontdown||phase2": {
    "kind": "sequence",
    "title": "両足で着地",
    "labels": [
      "支持の姿勢",
      "前方への回転",
      "両足で着地"
    ],
    "active": 2
  },
  "reverseflow||phase2": {
    "kind": "sequence",
    "title": "鉄棒上の支持",
    "labels": [
      "足と腕の動き",
      "後方への回転",
      "鉄棒上の支持"
    ],
    "active": 2
  },
  "distance||near": {
    "kind": "points",
    "title": "体が近づく例",
    "axis": "横から見た位置",
    "description": "横から見た図で、鉄棒の目印の右下に腹部の目印があります。体が鉄棒に近づいた例です。",
    "points": [
      {
        "label": "鉄棒",
        "short": "棒",
        "x": 25,
        "y": 36,
        "role": "tool"
      },
      {
        "label": "腹部",
        "short": "腹",
        "x": 48,
        "y": 44,
        "role": "body"
      }
    ],
    "legend": "鉄棒と腹部の注目点"
  },
  "reverseflow||phase0": {
    "kind": "sequence",
    "title": "足と腕の動き",
    "labels": [
      "足と腕の動き",
      "後方への回転",
      "鉄棒上の支持"
    ],
    "active": 0
  },
  "kneeswing||phase0": {
    "kind": "sequence",
    "title": "片膝を掛ける場面",
    "labels": [
      "片膝を掛ける場面",
      "振りと腕の引きつけ",
      "前方回転から支持へ"
    ],
    "active": 0
  },
  "kneeswing||phase1": {
    "kind": "sequence",
    "title": "振りと腕の引きつけ",
    "labels": [
      "片膝を掛ける場面",
      "振りと腕の引きつけ",
      "前方回転から支持へ"
    ],
    "active": 1
  },
  "kneeswing||phase2": {
    "kind": "sequence",
    "title": "前方回転から支持へ",
    "labels": [
      "片膝を掛ける場面",
      "振りと腕の引きつけ",
      "前方回転から支持へ"
    ],
    "active": 2
  },
  "barcycle||case-b": {
    "kind": "facts",
    "title": "始め・回転・終わり",
    "items": [
      {
        "label": "始め",
        "text": "鉄棒の下・手で握る"
      },
      {
        "label": "回る向き",
        "text": "後方"
      },
      {
        "label": "終わり",
        "text": "鉄棒上の支持"
      }
    ]
  },
  "barcycle||case-c": {
    "kind": "facts",
    "title": "始め・回転・終わり",
    "items": [
      {
        "label": "始め",
        "text": "支持"
      },
      {
        "label": "回る向き",
        "text": "後方"
      },
      {
        "label": "終わり",
        "text": "鉄棒上の支持"
      }
    ]
  },
  "lessonchoice||prepare": {
    "kind": "facts",
    "title": "活動場所・用具",
    "items": [
      {
        "label": "気になること",
        "text": "器具の固定やマットの位置が分からない"
      },
      {
        "label": "確かめること",
        "text": "先生による場・用具・周囲の確認"
      }
    ]
  },
  "rearcontact||contact": {
    "kind": "facts",
    "title": "回転中の観察点",
    "items": [
      {
        "label": "始め",
        "text": "鉄棒上の支持"
      },
      {
        "label": "途中",
        "text": "腹部と鉄棒の関係"
      },
      {
        "label": "終わり",
        "text": "支持へ戻る"
      }
    ]
  },
  "vault|takeoff|near": {
    "kind": "sequence",
    "title": "踏み切り",
    "labels": [
      "踏み切り",
      "着手",
      "突き放し",
      "着地"
    ],
    "active": 0
  },
  "vault|contact|far": {
    "kind": "points",
    "title": "奥側に両手",
    "axis": "跳び箱の上面｜奥 ↑",
    "description": "跳び箱を上から見た図で、上が奥です。左右の手の目印が奥側にそろって並んでいます。",
    "points": [
      {
        "label": "左手",
        "short": "手",
        "x": 32,
        "y": 27,
        "role": "hand"
      },
      {
        "label": "右手",
        "short": "手",
        "x": 68,
        "y": 27,
        "role": "hand"
      }
    ],
    "legend": "両手の着手位置の例"
  },
  "vaultcompare||open": {
    "kind": "facts",
    "title": "跳び箱の足の動き",
    "items": [
      {
        "label": "共通",
        "text": "両足の踏み切り・着手"
      },
      {
        "label": "足の動き",
        "text": "足を左右に開く"
      }
    ]
  },
  "vault|release|near": {
    "kind": "sequence",
    "title": "突き放し",
    "labels": [
      "踏み切り",
      "着手",
      "突き放し",
      "着地"
    ],
    "active": 2
  },
  "vaultphase||phase1": {
    "kind": "sequence",
    "title": "両足で踏み切る",
    "labels": [
      "助走",
      "両足で踏み切る",
      "着手・跳び越し",
      "着地"
    ],
    "active": 1
  },
  "vaultcompare||tuck": {
    "kind": "facts",
    "title": "跳び箱の足の動き",
    "items": [
      {
        "label": "共通",
        "text": "両足の踏み切り・着手"
      },
      {
        "label": "足の動き",
        "text": "足をかかえ込む"
      }
    ]
  },
  "vaultphase||phase2": {
    "kind": "sequence",
    "title": "着手・跳び越し",
    "labels": [
      "助走",
      "両足で踏み切る",
      "着手・跳び越し",
      "着地"
    ],
    "active": 2
  },
  "vaultphase||phase3": {
    "kind": "sequence",
    "title": "着地",
    "labels": [
      "助走",
      "両足で踏み切る",
      "着手・跳び越し",
      "着地"
    ],
    "active": 3
  },
  "rollvault||phase1": {
    "kind": "sequence",
    "title": "着手・腰の位置",
    "labels": [
      "踏み切り",
      "着手・腰の位置",
      "前方への回転",
      "着地"
    ],
    "active": 1
  },
  "rollvault||phase2": {
    "kind": "sequence",
    "title": "前方への回転",
    "labels": [
      "踏み切り",
      "着手・腰の位置",
      "前方への回転",
      "着地"
    ],
    "active": 2
  },
  "lessonchoice||neck": {
    "kind": "facts",
    "title": "頭・首への負担",
    "items": [
      {
        "label": "気になること",
        "text": "回転で頭や首が痛い・不安がある"
      },
      {
        "label": "対応",
        "text": "活動を中止し先生に伝える"
      }
    ]
  },
  "rollvault||phase3": {
    "kind": "sequence",
    "title": "着地",
    "labels": [
      "踏み切り",
      "着手・腰の位置",
      "前方への回転",
      "着地"
    ],
    "active": 3
  }
};
function entries(){return copy(D)}
function visual(s){if(!valid(s))throw Error("観察の状態が不正です");const l=study(s);if(!l)return null;const p=PREVIEW[[l.focus,l.phase||"",l.example].join("|")];return p?copy(p):null}
function references(s){if(!valid(s))throw Error("観察の状態が不正です");const r=REFERENCE[s.skillId],d=get(s.skillId);if(!r||r.cardId!==d.card)return null;return {...copy(r),focus:d.steps[s.index].cue,notice:r.movie?"まず2023年版の技別動画資料で技名を探そう。補足の種目全体動画は旧課程のもので、特定の技や段階の収録・再生は未確認です。":"この学年・種目の個別動画は台帳未登録。資料または先生が確認した見本で観察しよう。"}}
function study(s){if(!valid(s))throw Error("観察の状態が不正です");const d=get(s.skillId),t=STUDY[d.steps[s.index].id];if(!t)return null;const href="../apparatus.html?skill="+encodeURIComponent(d.card)+"&focus="+encodeURIComponent(t.focus)+"&example="+encodeURIComponent(t.example)+(t.phase?"&phase="+encodeURIComponent(t.phase):"");return {...copy(t),href}}
function compatible(skill){const d=get(skill?.id);return !!d&&Array.isArray(skill.steps)&&skill.steps.length===d.steps.length&&skill.steps.every((s,i)=>plain(s.title)===d.steps[i].title)&&Array.isArray(skill.advices)&&skill.advices.length===d.issues.length&&skill.advices.every((a,i)=>plain(a.problem)===d.issues[i].label)}
function initial(id){if(!get(id))throw Error("技能が不正です");return {skillId:id,index:0,issue:null}}
function valid(s){const d=get(s?.skillId);return !!d&&Number.isInteger(s.index)&&s.index>=0&&s.index<d.steps.length&&(s.issue===null||d.issues.some(x=>x.id===s.issue&&x.step===s.index))}
function transition(s,a){if(!valid(s)||!a)throw Error("観察の状態が不正です");const d=get(s.skillId);switch(a.type){case "step":if(!Number.isInteger(a.index)||a.index<0||a.index>=d.steps.length)throw Error("段階が不正です");return {...s,index:a.index,issue:null};case "issue":{const x=d.issues.find(x=>x.id===a.id);if(!x)throw Error("つまずきが不正です");return {...s,index:x.step,issue:x.id}}case "reset":return initial(s.skillId);default:throw Error("操作が不正です")}}
function view(s){if(!valid(s))throw Error("観察の状態が不正です");const d=get(s.skillId);return {title:d.title,steps:copy(d.steps),issues:copy(d.issues),step:copy(d.steps[s.index]),cardHref:"../apparatus.html?skill="+encodeURIComponent(d.card),study:study(s),references:references(s),visual:visual(s),notice:"この観察ナビは練習の合否や安全性を判定しません。先生と見本・用具・自分に合う課題を確認しよう。観察の選択は保存しません。以前の記録は当時の内容として扱います。"}}
globalThis.TAIKU_STEP_FOCUS={entries,compatible,initial,valid,transition,view};
})();
