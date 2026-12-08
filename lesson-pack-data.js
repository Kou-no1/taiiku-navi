globalThis.TAIKU_LESSON_PACK = {
  "schemaVersion": 1,
  "id": "front-roll-45",
  "lessonId": "PE-E34-MAT-01",
  "version": "0.1.0",
  "grade": 4,
  "gradeLabel": "小学校3・4年（小4想定）",
  "title": "前転｜動きを見て、自分の課題を見つける",
  "goal": "前転の始め・途中・終わりを観察し、自分に合う課題を先生と選び、気づいたことを伝える。",
  "reviewStatus": "draft",
  "priceStatus": "not-for-sale",
  "practiceId": "front-roll",
  "sources": [
    {
      "title": "スポーツ庁 小学校体育（運動領域）指導の手引",
      "url": "https://www.mext.go.jp/sports/b_menu/sports/mcatetop04/list/jsa_00003.htm",
      "checkedAt": "2026-12-08",
      "note": "公式掲載ページ確認。中学年の器械運動を参照。"
    },
    {
      "title": "スポーツ庁 資料 B 器械運動（中学年）",
      "url": "https://www.mext.go.jp/sports/content/202309293-spt_sseisaku02-000022053_222.pdf",
      "checkedAt": "2026-12-08",
      "note": "抽出本文で系統表の前転を確認。ページ画像取得は失敗。原図は転載しない。"
    }
  ],
  "setup": [
    "学級の実態に合うねらい・活動・補助を教師が決める。",
    "マットの破損・ずれ・隙間、周囲の障害物と動線を点検する。",
    "実技・待機・観察の場所を分け、教師の合図と停止条件を共有する。",
    "体調、恐怖、不安、配慮事項を確認。見学・休息・観察役も認める。",
    "見本は教師が事前確認。動画は学校の撮影・利用ルールと同意に従い、撮影者も運動の動線から離れる。"
  ],
  "steps": [
    {
      "id": "prepare",
      "label": "準備・安全確認",
      "minutes": 5,
      "cardId": "movement:move-m-body",
      "action": "教師が体調・マット・活動場所を確認。安全な準備運動と待機位置、停止の合図を共有する。",
      "prompt": "安全に活動するため、何を確かめる？",
      "primary": {
        "label": "準備運動の教材を開く",
        "href": "movement.html?activity=move-m-body"
      }
    },
    {
      "id": "observe",
      "label": "見本を観察する",
      "minutes": 7,
      "cardId": "apparatus:m-forward",
      "action": "教師が確認した見本・資料を観察。始め・途中・終わりのうち、見たい場面を一つ選ぶ。",
      "prompt": "始めと終わりで、体の向きや足元はどう違う？",
      "primary": {
        "label": "前転の観察ポイントを開く",
        "href": "practice.html?id=front-roll"
      }
    },
    {
      "id": "choose",
      "label": "自分の課題を選ぶ",
      "minutes": 8,
      "cardId": "apparatus:m-forward",
      "action": "回ることがこわい、途中で止まる、起き上がりがむずかしい、から課題を選ぶ。教師が安全な活動・観察・見学の選択肢を示す。",
      "prompt": "いまの自分が安心して試せることは何？",
      "primary": {
        "label": "つまずきから課題を選ぶ",
        "href": "practice.html?id=front-roll"
      }
    },
    {
      "id": "try",
      "label": "試す・見比べる",
      "minutes": 18,
      "cardId": "apparatus:m-forward",
      "action": "教師の安全確認後、選んだ課題に取り組む。仲間は指定位置から観察し、見えた事実を一つ伝える。動画比較は許可済み映像だけ。回数を強制しない。",
      "prompt": "どの場面で、前回との違いを見つけた？",
      "primary": {
        "label": "2本の動画をくらべる",
        "href": "compare.html?skill=m-forward"
      },
      "secondary": {
        "label": "練習ガイドに戻る",
        "href": "practice.html?id=front-roll"
      }
    },
    {
      "id": "reflect",
      "label": "振り返り・片付け",
      "minutes": 7,
      "cardId": "apparatus:m-forward",
      "action": "気づき・次の行動を選び、今日の一歩カードまたは紙に残す。教師の指示で用具を片付け、安全と体調を確認する。",
      "prompt": "今日の気づきと、次に確かめたいことは？",
      "primary": {
        "label": "今日の一歩カードを開く",
        "href": "practice.html?id=front-roll#detail"
      }
    }
  ],
  "supports": [
    {
      "issue": "回ることがこわい",
      "response": "無理に回らず、先生が選ぶ前段階の運動・観察・見学を選ぶ。",
      "prompt": "安心して参加できる課題はどれ？",
      "target": "apparatus.html?skill=m-yuri"
    },
    {
      "issue": "回転が途中で止まる",
      "response": "見本の始め・途中・終わりを見て、止まった場面を教師と確かめる。",
      "prompt": "どの場面で動きが変わった？",
      "target": "practice.html?id=front-roll"
    },
    {
      "issue": "起き上がりがむずかしい",
      "response": "回転後の足元と姿勢を観察し、教師が認める課題を一つ選ぶ。",
      "prompt": "どこに注目すると違いが分かる？",
      "target": "practice.html?id=front-roll"
    }
  ],
  "criteria": [
    {
      "name": "知識・技能（観察例）",
      "evidence": "教師と確認した安全な場・行い方を理解し、個に応じた運動に取り組む。技能評価は別途、単元の計画に従う。"
    },
    {
      "name": "思考・判断・表現",
      "evidence": "見たい場面と課題を一つ選び、気づいた事実や次の工夫を伝える。"
    },
    {
      "name": "主体的に学習に取り組む態度",
      "evidence": "きまりと安全を守り、互いの違い・休息・見学を尊重する。"
    }
  ],
  "worksheetIds": [
    "PE-E34-MAT-01-W01",
    "PE-E34-MAT-01-W02"
  ],
  "printSections": [
    "授業の準備",
    "45分の授業展開",
    "発問・支援・評価の観察例",
    "児童用：今日の一歩",
    "ペア観察・次時への引継ぎ"
  ]
};
