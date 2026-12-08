globalThis.TAIKU_LESSON_PACKS = [
  {
    "schemaVersion": 1,
    "id": "front-roll-45",
    "lessonId": "PE-E34-MAT-01",
    "version": "0.2.0",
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
        "checkedAt": "2026-12-09",
        "note": "公式掲載ページを確認。学校の指導計画に合わせて利用。"
      },
      {
        "title": "スポーツ庁 資料 B 器械運動（高学年）・領域別系統表",
        "url": "https://www.mext.go.jp/sports/content/202309293-spt_sseisaku02-000022053_322.pdf#page=1",
        "checkedAt": "2026-12-09",
        "note": "PDF第1ページの系統表を画像・本文で確認。図版転載なし。"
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
    ],
    "position": "中学年のマット運動・基本技の学習例。",
    "observeExample": "終わりに足元はどうなった？",
    "skillTitle": "前転",
    "reading": "ぜんてん",
    "phases": [
      {
        "label": "はじめ",
        "text": "開始の手の位置・体の向き"
      },
      {
        "label": "とちゅう",
        "text": "回転の途中の体の丸まり"
      },
      {
        "label": "おわり",
        "text": "回転後の足元と安定した姿勢"
      }
    ],
    "issues": [
      "回ることがこわい",
      "回転が途中で止まる",
      "起き上がるところがむずかしい"
    ],
    "practiceHref": "practice.html?id=front-roll"
  },
  {
    "schemaVersion": 1,
    "id": "reverse-bar-45",
    "lessonId": "PE-E56-BAR-01",
    "grade": 5,
    "gradeLabel": "小学校5・6年（小5想定）",
    "title": "逆上がり｜鉄棒と体の位置を見比べる",
    "goal": "回転前後の体と鉄棒の位置を観察し、教師と自分に合う課題を選び、気づいた事実を伝える。",
    "position": "高学年の発展技の学習例。中学年の補助逆上がり等への戻りも選べる。",
    "observeExample": "体と鉄棒の距離が変わる場面は？",
    "reviewStatus": "draft",
    "priceStatus": "not-for-sale",
    "practiceId": "reverse-bar",
    "setup": [
      "学級の実態に合うねらい・活動・補助を教師が決める。",
      "鉄棒の固定・高さ・握る部分、着地マット・周囲を教師が点検する。体と鉄棒をひも等で固定しない。",
      "実技・待機・観察の場所を分け、教師の合図と停止条件を共有する。",
      "体調、不安、配慮事項を確認。見学・休息・観察役も認める。",
      "見本は教師が確認。動画は学校のルールと同意に従い、撮影者は運動の動線から離れる。"
    ],
    "steps": [
      {
        "id": "prepare",
        "label": "準備・安全確認",
        "minutes": 6,
        "cardId": "movement:move-h-body",
        "action": "体調、鉄棒、マット、補助方法と待機場所を確認。教師が安全な準備運動を選ぶ。",
        "prompt": "鉄棒と周りの何を確認する？",
        "primary": {
          "label": "準備運動の教材を開く",
          "href": "movement.html?activity=move-h-body"
        }
      },
      {
        "id": "observe",
        "label": "見本を観察する",
        "minutes": 7,
        "cardId": "apparatus:b-reverse",
        "action": "教師が確認した見本から、回転の始め・途中・終了の体と鉄棒の位置関係を見る。",
        "prompt": "体と鉄棒の位置はいつ変わる？",
        "primary": {
          "label": "観察ポイントを開く",
          "href": "practice.html?id=reverse-bar"
        }
      },
      {
        "id": "choose",
        "label": "自分の課題を選ぶ",
        "minutes": 7,
        "cardId": "apparatus:b-reverse",
        "action": "不安、体が離れる場面、終了姿勢から課題を一つ選ぶ。教師が安全な活動や前段階、見学を示す。",
        "prompt": "今の自分に合う課題は何？",
        "primary": {
          "label": "つまずきから課題を選ぶ",
          "href": "practice.html?id=reverse-bar"
        }
      },
      {
        "id": "try",
        "label": "試す・見比べる",
        "minutes": 18,
        "cardId": "apparatus:b-reverse",
        "action": "教師が認めた場で活動。仲間は安全な位置から一場面の変化を観察。許可済み動画を比べることもできる。",
        "prompt": "前回と今回で見えた違いは？",
        "primary": {
          "label": "2本の動画をくらべる",
          "href": "compare.html?skill=b-reverse"
        },
        "secondary": {
          "label": "練習ガイドを開く",
          "href": "practice.html?id=reverse-bar"
        }
      },
      {
        "id": "reflect",
        "label": "振り返り・片付け",
        "minutes": 7,
        "cardId": "apparatus:b-reverse",
        "action": "気づきと次の行動を紙か今日の一歩カードへ。体調を確認し、教師の指示で片付ける。",
        "prompt": "次にどの場面を確かめる？",
        "primary": {
          "label": "今日の一歩カードを開く",
          "href": "practice.html?id=reverse-bar#detail"
        }
      }
    ],
    "supports": [
      {
        "issue": "補助なしでは不安",
        "response": "補助逆上がりなど、先生が認めた段階に戻る。",
        "prompt": "安心して取り組める活動は？",
        "target": "apparatus.html?skill=b-assist"
      },
      {
        "issue": "体が鉄棒から離れる",
        "response": "前回と今回の映像を比べ、教師と原因を考える。",
        "prompt": "距離が変わるのはどの場面？",
        "target": "apparatus.html?skill=b-assist"
      },
      {
        "issue": "回った後に安定しない",
        "response": "終わりの姿勢を観察し、先生と安全な練習課題を選ぶ。",
        "prompt": "終わりの姿勢にどんな違いがある？",
        "target": "apparatus.html?skill=b-swallow"
      }
    ],
    "criteria": [
      {
        "name": "知識・技能（観察例）",
        "evidence": "鉄棒・マット・補助の安全条件を理解し、教師が認める課題に取り組む。 技能評価は単元計画に従う。"
      },
      {
        "name": "思考・判断・表現",
        "evidence": "位置関係を観察し、気づいた事実から次の課題を選んで伝える。"
      },
      {
        "name": "主体的に学習に取り組む態度",
        "evidence": "安全の約束を守り、仲間の課題選択や休息を尊重する。"
      }
    ],
    "sources": [
      {
        "title": "スポーツ庁 小学校体育（運動領域）指導の手引",
        "url": "https://www.mext.go.jp/sports/b_menu/sports/mcatetop04/list/jsa_00003.htm",
        "checkedAt": "2026-12-09",
        "note": "公式掲載ページを確認。学校の指導計画に合わせて利用。"
      },
      {
        "title": "スポーツ庁 資料 B 器械運動（高学年）・領域別系統表",
        "url": "https://www.mext.go.jp/sports/content/202309293-spt_sseisaku02-000022053_322.pdf#page=1",
        "checkedAt": "2026-12-09",
        "note": "PDF第1ページの系統表を画像・本文で確認。図版転載なし。"
      }
    ],
    "printSections": [
      "授業の準備",
      "45分の授業展開",
      "発問・支援・評価の観察例",
      "児童用：今日の一歩",
      "ペア観察・次時への引継ぎ"
    ],
    "version": "0.2.0",
    "skillTitle": "逆上がり",
    "reading": "さかあがり",
    "phases": [
      {
        "label": "はじめ",
        "text": "開始時の位置"
      },
      {
        "label": "とちゅう",
        "text": "体と鉄棒の位置関係"
      },
      {
        "label": "おわり",
        "text": "終了の姿勢"
      }
    ],
    "issues": [
      "補助なしでは不安",
      "体が鉄棒から離れる",
      "回った後に安定しない"
    ],
    "practiceHref": "practice.html?id=reverse-bar",
    "worksheetIds": [
      "PE-E56-BAR-01-W01",
      "PE-E56-BAR-01-W02"
    ]
  },
  {
    "schemaVersion": 1,
    "id": "open-vault-45",
    "lessonId": "PE-E34-VAULT-01",
    "grade": 4,
    "gradeLabel": "小学校3・4年（小4想定）",
    "title": "開脚跳び｜動きのつながりを見つける",
    "goal": "助走・踏み切り・着手・着地のつながりを観察し、教師と安心して取り組める課題を選ぶ。",
    "position": "中学年の跳び箱運動・基本技の学習例。高さの競争は行わない。",
    "observeExample": "動きが変わったのはどの場面？",
    "reviewStatus": "draft",
    "priceStatus": "not-for-sale",
    "practiceId": "open-vault",
    "setup": [
      "学級の実態に合うねらい・活動・補助を教師が決める。",
      "跳び箱の固定・高さ・踏切板・着地マット・助走路・待機動線を教師が点検する。",
      "実技・待機・観察の場所を分け、教師の合図と停止条件を共有する。",
      "体調、不安、配慮事項を確認。見学・休息・観察役も認める。",
      "見本は教師が確認。動画は学校のルールと同意に従い、撮影者は運動の動線から離れる。"
    ],
    "steps": [
      {
        "id": "prepare",
        "label": "準備・安全確認",
        "minutes": 7,
        "cardId": "movement:move-m-body",
        "action": "教師が体調、用具、助走路・着地場所を確認。待機位置、停止の合図と準備運動を共有する。",
        "prompt": "助走と着地の場所は安全？",
        "primary": {
          "label": "準備運動の教材を開く",
          "href": "movement.html?activity=move-m-body"
        }
      },
      {
        "id": "observe",
        "label": "見本を観察する",
        "minutes": 6,
        "cardId": "apparatus:v-open",
        "action": "教師が確認した見本で、助走・踏み切り・着手・着地の流れを観察。見たい場面を選ぶ。",
        "prompt": "動きがつながる場面はどこ？",
        "primary": {
          "label": "観察ポイントを開く",
          "href": "practice.html?id=open-vault"
        }
      },
      {
        "id": "choose",
        "label": "自分の課題を選ぶ",
        "minutes": 7,
        "cardId": "apparatus:v-open",
        "action": "恐怖、動きの中断、着地の不安から課題を選ぶ。教師はやさしい前段階や観察を用意する。",
        "prompt": "無理なく選べる課題はどれ？",
        "primary": {
          "label": "つまずきから課題を選ぶ",
          "href": "practice.html?id=open-vault"
        }
      },
      {
        "id": "try",
        "label": "試す・見比べる",
        "minutes": 18,
        "cardId": "apparatus:v-open",
        "action": "教師が安全と補助を確認した課題を選ぶ。仲間は動線の外から観察し、許可済み動画などで違いを見つける。高さを上げることを目標にしない。",
        "prompt": "どの場面が前回と違う？",
        "primary": {
          "label": "2本の動画をくらべる",
          "href": "compare.html?skill=v-open"
        },
        "secondary": {
          "label": "練習ガイドを開く",
          "href": "practice.html?id=open-vault"
        }
      },
      {
        "id": "reflect",
        "label": "振り返り・片付け",
        "minutes": 7,
        "cardId": "apparatus:v-open",
        "action": "今日の気づき、次の課題を紙かアプリに残す。体調を確認し、教師の指示で片付ける。",
        "prompt": "次に見たい動きは？",
        "primary": {
          "label": "今日の一歩カードを開く",
          "href": "practice.html?id=open-vault#detail"
        }
      }
    ],
    "supports": [
      {
        "issue": "跳び箱がこわい",
        "response": "教師が選んだ低い器具での支持遊びや観察に戻る。",
        "prompt": "どの場なら安心して参加できる？",
        "target": "apparatus.html?skill=v-straddle"
      },
      {
        "issue": "途中で動きが止まる",
        "response": "映像を区切って助走・踏み切り・着手・着地を観察し、どこで止まるか先生と考える。",
        "prompt": "どの場面を見直したい？",
        "target": "apparatus.html?skill=v-open"
      },
      {
        "issue": "着地が不安定",
        "response": "高さを上げず、教師が確認した安全な着地課題や見学を選ぶ。",
        "prompt": "着地の場所と姿勢はどうだった？",
        "target": "apparatus.html?skill=v-land"
      }
    ],
    "criteria": [
      {
        "name": "知識・技能（観察例）",
        "evidence": "用具・助走路・着地の安全条件を理解し、個に応じた課題に取り組む。 技能評価は単元計画に従う。"
      },
      {
        "name": "思考・判断・表現",
        "evidence": "動きの一場面を観察し、自分に合う課題や気づきを伝える。"
      },
      {
        "name": "主体的に学習に取り組む態度",
        "evidence": "待機や活動の約束を守り、高さ・成功回数だけで仲間を評価しない。"
      }
    ],
    "sources": [
      {
        "title": "スポーツ庁 小学校体育（運動領域）指導の手引",
        "url": "https://www.mext.go.jp/sports/b_menu/sports/mcatetop04/list/jsa_00003.htm",
        "checkedAt": "2026-12-09",
        "note": "公式掲載ページを確認。学校の指導計画に合わせて利用。"
      },
      {
        "title": "スポーツ庁 資料 B 器械運動（高学年）・領域別系統表",
        "url": "https://www.mext.go.jp/sports/content/202309293-spt_sseisaku02-000022053_322.pdf#page=1",
        "checkedAt": "2026-12-09",
        "note": "PDF第1ページの系統表を画像・本文で確認。図版転載なし。"
      }
    ],
    "printSections": [
      "授業の準備",
      "45分の授業展開",
      "発問・支援・評価の観察例",
      "児童用：今日の一歩",
      "ペア観察・次時への引継ぎ"
    ],
    "version": "0.2.0",
    "skillTitle": "開脚跳び",
    "reading": "かいきゃくとび",
    "phases": [
      {
        "label": "はじめ",
        "text": "助走から踏み切る場面"
      },
      {
        "label": "とちゅう",
        "text": "着手前後の体の動き"
      },
      {
        "label": "おわり",
        "text": "着地場所と姿勢"
      }
    ],
    "issues": [
      "跳び箱がこわい",
      "途中で動きが止まる",
      "着地が不安定"
    ],
    "practiceHref": "practice.html?id=open-vault",
    "worksheetIds": [
      "PE-E34-VAULT-01-W01",
      "PE-E34-VAULT-01-W02"
    ]
  },
  {
    "schemaVersion": 1,
    "id": "long-rope-45",
    "lessonId": "PE-E56-ROPE-01",
    "grade": 6,
    "gradeLabel": "小学校5・6年（小6想定）",
    "title": "長なわ・八の字｜仲間と入りやすい工夫を考える",
    "goal": "なわを回す人、跳ぶ人、待つ人の動きを観察し、安心して全員が参加できる工夫を選び、試して振り返る。",
    "position": "高学年の体つくり運動に関連する活動例。記録競争・必修技能として扱わない。",
    "observeExample": "回し手の合図と入る人の動きは合っていた？",
    "reviewStatus": "draft",
    "priceStatus": "not-for-sale",
    "practiceId": "long-rope",
    "setup": [
      "学級の実態に合うねらい・活動・補助を教師が決める。",
      "なわの長さ、床、活動範囲、入り口・出口・待機場所を教師が点検する。",
      "実技・待機・観察の場所を分け、教師の合図と停止条件を共有する。",
      "体調、不安、配慮事項を確認。見学・休息・観察役も認める。",
      "見本は教師が確認。動画は学校のルールと同意に従い、撮影者は運動の動線から離れる。"
    ],
    "steps": [
      {
        "id": "prepare",
        "label": "準備・安全確認",
        "minutes": 7,
        "cardId": "movement:move-h-body",
        "action": "床・なわ・活動範囲と動線を点検。体調、待機位置、停止の合図を確認し、無理のない準備運動を行う。",
        "prompt": "入り口と出口、待機場所は安全？",
        "primary": {
          "label": "準備運動の教材を開く",
          "href": "movement.html?activity=move-h-body"
        }
      },
      {
        "id": "observe",
        "label": "見本を観察する",
        "minutes": 6,
        "cardId": "movement:move-h-longrope",
        "action": "教師が確認した活動例から、回す人・入る人・出る人と合図の関係を観察する。",
        "prompt": "合図が分かりやすいのはどんなとき？",
        "primary": {
          "label": "観察ポイントを開く",
          "href": "practice.html?id=long-rope"
        }
      },
      {
        "id": "choose",
        "label": "自分の課題を選ぶ",
        "minutes": 8,
        "cardId": "movement:move-h-longrope",
        "action": "入るタイミング、途中で止まる、接触の不安から課題を選ぶ。回し手・観察・休息など役割を選ぶ。",
        "prompt": "どの役割なら安心して参加できる？",
        "primary": {
          "label": "つまずきから課題を選ぶ",
          "href": "practice.html?id=long-rope"
        }
      },
      {
        "id": "try",
        "label": "試す・見比べる",
        "minutes": 17,
        "cardId": "movement:move-h-longrope",
        "action": "教師の設定した安全な場で合図や間隔など一つの工夫を試す。観察者が任意で回数を記録する。失敗者を責めず、参加方法も振り返る。",
        "prompt": "工夫したあと、仲間との動きはどう変わった？",
        "primary": {
          "label": "回数・協力の記録をつける",
          "href": "measure.html?mode=counter&activity=move-h-longrope"
        },
        "secondary": {
          "label": "2本の動画をくらべる",
          "href": "compare.html?movement=move-h-longrope"
        }
      },
      {
        "id": "reflect",
        "label": "振り返り・片付け",
        "minutes": 7,
        "cardId": "movement:move-h-longrope",
        "action": "全員の参加の工夫と次に確かめたいことを紙かアプリに残す。安全・体調確認、片付け。",
        "prompt": "次も参加しやすくする工夫は何？",
        "primary": {
          "label": "今日の一歩カードを開く",
          "href": "practice.html?id=long-rope#detail"
        }
      }
    ],
    "supports": [
      {
        "issue": "入るタイミングが分からない",
        "response": "教師が設定した安全な場で、縄が動く方向と回し手の合図を観察。まず観察役も選べる。",
        "prompt": "どんな合図が分かりやすい？",
        "target": "movement.html?activity=move-m-longrope"
      },
      {
        "issue": "入った後に止まる",
        "response": "見本の入る位置・出る方向を分けて観察する。教師と難度や間隔を調整する。",
        "prompt": "次に見たいのはどの場面？",
        "target": "movement.html?activity=move-m-longrope"
      },
      {
        "issue": "次の人とぶつかりそう",
        "response": "先生と入り口・出口・待機場所を分ける。無理に入らず観察や回し手も選ぶ。",
        "prompt": "待つ場所と出る方向は安全？",
        "target": "movement.html?activity=move-h-longrope"
      }
    ],
    "criteria": [
      {
        "name": "知識・技能（観察例）",
        "evidence": "安全な動線・合図や役割を理解し、自分に合った運動の行い方を選ぶ。 技能評価は単元計画に従う。"
      },
      {
        "name": "思考・判断・表現",
        "evidence": "仲間が参加しやすい工夫を一つ考え、試した結果を伝える。"
      },
      {
        "name": "主体的に学習に取り組む態度",
        "evidence": "失敗を責めず、回し手・観察・休息を含め多様な参加を尊重する。"
      }
    ],
    "sources": [
      {
        "title": "スポーツ庁 小学校体育（運動領域）指導の手引",
        "url": "https://www.mext.go.jp/sports/b_menu/sports/mcatetop04/list/jsa_00003.htm",
        "checkedAt": "2026-12-09",
        "note": "公式掲載ページを確認。学校の指導計画に合わせて利用。"
      },
      {
        "title": "スポーツ庁 体の動きを高める運動（第6学年）",
        "url": "https://www.mext.go.jp/sports/content/20220531-spt_sseisaku02-000022053_7.pdf#page=5",
        "checkedAt": "2026-12-09",
        "note": "PDF第5ページの指導例・取扱いを画像・本文で確認。長なわは本アプリ独自の活動例。"
      }
    ],
    "printSections": [
      "授業の準備",
      "45分の授業展開",
      "発問・支援・評価の観察例",
      "児童用：今日の一歩",
      "ペア観察・次時への引継ぎ"
    ],
    "version": "0.2.0",
    "skillTitle": "長なわ・八の字",
    "reading": "ながなわ・はちのじ",
    "phases": [
      {
        "label": "はじめ",
        "text": "縄の動きと入る前の位置"
      },
      {
        "label": "とちゅう",
        "text": "回し手と跳ぶ人のタイミング"
      },
      {
        "label": "おわり",
        "text": "出る方向と次の人の位置"
      }
    ],
    "issues": [
      "入るタイミングが分からない",
      "入った後に止まる",
      "次の人とぶつかりそう"
    ],
    "practiceHref": "practice.html?id=long-rope",
    "worksheetIds": [
      "PE-E56-ROPE-01-W01",
      "PE-E56-ROPE-01-W02"
    ]
  }
];
globalThis.TAIKU_LESSON_PACK = globalThis.TAIKU_LESSON_PACKS[0];
