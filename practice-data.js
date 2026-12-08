globalThis.TAIKU_PRACTICE = {
  "schemaVersion": 1,
  "groups": [
    {
      "id": "mat",
      "title": "マット"
    },
    {
      "id": "bar",
      "title": "鉄棒"
    },
    {
      "id": "vault",
      "title": "跳び箱"
    },
    {
      "id": "run",
      "title": "走・リレー"
    },
    {
      "id": "jump",
      "title": "跳躍"
    },
    {
      "id": "endurance",
      "title": "時間走"
    },
    {
      "id": "rope",
      "title": "なわとび"
    }
  ],
  "profiles": [
    {
      "id": "front-roll",
      "type": "apparatus",
      "cardId": "m-forward",
      "group": "mat",
      "title": "前転",
      "aim": "丸まりと、起き上がりを観察",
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
      "choices": [
        {
          "id": "c1",
          "issue": "回ることがこわい",
          "action": "まずゆりかごなど、先生が認めた低い段階の運動を選び、見本を横から観察する。",
          "targetId": "m-yuri",
          "check": "先生に選んでもらった場で、無理なく取り組めたか。"
        },
        {
          "id": "c2",
          "issue": "回転が途中で止まる",
          "action": "見本と自分の動画を止めて、動きが途切れる場面を見つける。教師に課題を相談する。",
          "targetId": "m-forward",
          "check": "止まった場面と次の課題を説明できたか。"
        },
        {
          "id": "c3",
          "issue": "起き上がるところがむずかしい",
          "action": "回転の後の足の位置と姿勢を観察する。教師が選んだやさしい場で課題を一つ試す。",
          "targetId": "m-forward",
          "check": "前回との違いを見つけられたか。"
        }
      ],
      "storyboard": {
        "camera": "固定した横向きカメラ",
        "frames": "開始姿勢・回転中・終末姿勢の3静止場面",
        "review": "見本の全身とマット、頭頸部の安全確認",
        "status": "planned",
        "assets": []
      },
      "reviewStatus": "draft"
    },
    {
      "id": "back-roll",
      "type": "apparatus",
      "cardId": "m-back",
      "group": "mat",
      "title": "後転",
      "aim": "後ろ向きの回転と手の位置",
      "phases": [
        {
          "label": "はじめ",
          "text": "回転を始める姿勢"
        },
        {
          "label": "とちゅう",
          "text": "手がマットに触れる場面"
        },
        {
          "label": "おわり",
          "text": "回転後の姿勢"
        }
      ],
      "choices": [
        {
          "id": "c1",
          "issue": "後ろに回るのが不安",
          "action": "教師が選んだ前段階の運動や見学から始める。無理に後転しない。",
          "targetId": "m-yuri",
          "check": "安心して参加できる活動を選んだか。"
        },
        {
          "id": "c2",
          "issue": "手を使う場面が分からない",
          "action": "見本の手がマットに触れる直前・直後を一緒に観察する。",
          "targetId": "m-back",
          "check": "手の位置の変化を言葉で表せたか。"
        },
        {
          "id": "c3",
          "issue": "横へそれてしまう",
          "action": "教師と安全を確認し、映像で開始と終了の方向を比較する。",
          "targetId": "m-back",
          "check": "動く方向を観察できたか。"
        }
      ],
      "storyboard": {
        "camera": "横から撮る",
        "frames": "手の接触前後と終了",
        "review": "頭頸部への負担がないか指導者が確認",
        "status": "planned",
        "assets": []
      },
      "reviewStatus": "draft"
    },
    {
      "id": "cartwheel",
      "type": "apparatus",
      "cardId": "m-side",
      "group": "mat",
      "title": "側方倒立回転",
      "aim": "横方向の移動と手足の順序",
      "phases": [
        {
          "label": "はじめ",
          "text": "動き始める向き"
        },
        {
          "label": "とちゅう",
          "text": "手足が床に触れる順番"
        },
        {
          "label": "おわり",
          "text": "終わりの向きと安定"
        }
      ],
      "choices": [
        {
          "id": "c1",
          "issue": "手足の順番が分からない",
          "action": "映像をゆっくり見て、どの手足が接触するかを観察する。",
          "targetId": "m-side",
          "check": "接触する順序を説明できたか。"
        },
        {
          "id": "c2",
          "issue": "逆さになるのが不安",
          "action": "教師が認める支持遊びや観察に戻る。独習で逆さにならない。",
          "targetId": "m-frog",
          "check": "無理のない課題を選んだか。"
        },
        {
          "id": "c3",
          "issue": "終わりにふらつく",
          "action": "教師と安全な場で終了姿勢だけを観察し、課題を相談する。",
          "targetId": "m-side",
          "check": "終わりの姿勢を比べられたか。"
        }
      ],
      "storyboard": {
        "camera": "全身が入る固定カメラ",
        "frames": "開始・手の接触・着地",
        "review": "十分なマット・補助・周囲の安全",
        "status": "planned",
        "assets": []
      },
      "reviewStatus": "draft"
    },
    {
      "id": "assist-bar",
      "type": "apparatus",
      "cardId": "b-assist",
      "group": "bar",
      "title": "補助逆上がり",
      "aim": "鉄棒との位置関係",
      "phases": [
        {
          "label": "はじめ",
          "text": "鉄棒と体の位置"
        },
        {
          "label": "とちゅう",
          "text": "回転中の体の位置"
        },
        {
          "label": "おわり",
          "text": "支持姿勢と終了"
        }
      ],
      "choices": [
        {
          "id": "c1",
          "issue": "回るのがこわい",
          "action": "教師が用意した低い場の支持遊びや見学を選ぶ。",
          "targetId": "b-swallow",
          "check": "安心して選べたか。"
        },
        {
          "id": "c2",
          "issue": "体と鉄棒が離れる",
          "action": "見本と自分の動画で体と鉄棒の距離を比べる。補助方法は教師が判断する。",
          "targetId": "b-assist",
          "check": "どこで距離が変わったか言えたか。"
        },
        {
          "id": "c3",
          "issue": "途中で止まる",
          "action": "映像を止めて動きが止まる箇所を教師と見つけ、練習の段階を見直す。",
          "targetId": "b-assist",
          "check": "次に観察する点を選んだか。"
        }
      ],
      "storyboard": {
        "camera": "側方の固定カメラ",
        "frames": "回転前・中・支持後",
        "review": "補助器具は教師が点検、身体と鉄棒を固定しない",
        "status": "planned",
        "assets": []
      },
      "reviewStatus": "draft"
    },
    {
      "id": "reverse-bar",
      "type": "apparatus",
      "cardId": "b-reverse",
      "group": "bar",
      "title": "逆上がり",
      "aim": "回転前後と体の位置",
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
      "choices": [
        {
          "id": "c1",
          "issue": "補助なしでは不安",
          "action": "補助逆上がりなど、先生が認めた段階に戻る。",
          "targetId": "b-assist",
          "check": "不安を伝え課題を選べたか。"
        },
        {
          "id": "c2",
          "issue": "体が鉄棒から離れる",
          "action": "前回と今回の映像を比べ、教師と原因を考える。",
          "targetId": "b-assist",
          "check": "距離が変わる場面を見つけたか。"
        },
        {
          "id": "c3",
          "issue": "回った後に安定しない",
          "action": "終わりの姿勢を観察し、先生と安全な練習課題を選ぶ。",
          "targetId": "b-swallow",
          "check": "終わり方の変化を見られたか。"
        }
      ],
      "storyboard": {
        "camera": "側面から全身と鉄棒",
        "frames": "開始・回転中・支持後",
        "review": "補助・着地マット・器具高さを確認",
        "status": "planned",
        "assets": []
      },
      "reviewStatus": "draft"
    },
    {
      "id": "open-vault",
      "type": "apparatus",
      "cardId": "v-open",
      "group": "vault",
      "title": "開脚跳び",
      "aim": "助走・着手・着地のつながり",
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
      "choices": [
        {
          "id": "c1",
          "issue": "跳び箱がこわい",
          "action": "教師が選んだ低い器具での支持遊びや観察に戻る。",
          "targetId": "v-straddle",
          "check": "安心して参加できる課題を選んだか。"
        },
        {
          "id": "c2",
          "issue": "途中で動きが止まる",
          "action": "映像を区切って助走・踏み切り・着手・着地を観察し、どこで止まるか先生と考える。",
          "targetId": "v-open",
          "check": "課題を一つに絞れたか。"
        },
        {
          "id": "c3",
          "issue": "着地が不安定",
          "action": "高さを上げず、教師が確認した安全な着地課題や見学を選ぶ。",
          "targetId": "v-land",
          "check": "終末姿勢を観察できたか。"
        }
      ],
      "storyboard": {
        "camera": "助走路全体と着地マットが入る横向き",
        "frames": "踏み切り・着手・着地",
        "review": "教師が高さと補助を判断",
        "status": "planned",
        "assets": []
      },
      "reviewStatus": "draft"
    },
    {
      "id": "roll-vault",
      "type": "apparatus",
      "cardId": "v-roll",
      "group": "vault",
      "title": "台上前転",
      "aim": "着手から回転、終了へのつながり",
      "phases": [
        {
          "label": "はじめ",
          "text": "助走と着手の位置"
        },
        {
          "label": "とちゅう",
          "text": "回転の場面"
        },
        {
          "label": "おわり",
          "text": "着地後の姿勢"
        }
      ],
      "choices": [
        {
          "id": "c1",
          "issue": "台の上で回るのがこわい",
          "action": "教師と相談し、マット上での前転や観察に戻る。",
          "targetId": "m-forward",
          "check": "安全な前段階を選んだか。"
        },
        {
          "id": "c2",
          "issue": "着手と回転の関係が分からない",
          "action": "見本の着手前後を教師と確認する。自分だけで技を試さない。",
          "targetId": "v-roll",
          "check": "接触する場面を説明できたか。"
        },
        {
          "id": "c3",
          "issue": "着地が不安",
          "action": "高さを上げず、教師と安全な課題や見学を選ぶ。",
          "targetId": "v-roll",
          "check": "不安を伝え、次の課題を決めたか。"
        }
      ],
      "storyboard": {
        "camera": "全身と台・マットを側面から",
        "frames": "着手前後・回転・着地",
        "review": "頭頸部の安全と教師の補助",
        "status": "planned",
        "assets": []
      },
      "reviewStatus": "draft"
    },
    {
      "id": "balance-mat",
      "type": "apparatus",
      "cardId": "m-balance",
      "group": "mat",
      "title": "倒立につながる動き",
      "aim": "支持位置と体の安定",
      "phases": [
        {
          "label": "はじめ",
          "text": "支持する場所"
        },
        {
          "label": "とちゅう",
          "text": "体の向きと支持の関係"
        },
        {
          "label": "おわり",
          "text": "安全に終える場面"
        }
      ],
      "choices": [
        {
          "id": "c1",
          "issue": "逆さの姿勢がこわい",
          "action": "教師が認めた支持遊びや見学に戻る。",
          "targetId": "m-frog",
          "check": "安心して選べたか。"
        },
        {
          "id": "c2",
          "issue": "止まる姿勢が分からない",
          "action": "見本の静止場面を見て、支持する場所と体の位置を比べる。",
          "targetId": "m-balance",
          "check": "支持位置を説明できたか。"
        },
        {
          "id": "c3",
          "issue": "終わり方が不安",
          "action": "教師と補助や終え方を確認する。独習せず観察を選んでもよい。",
          "targetId": "m-balance",
          "check": "安全に終える条件を理解したか。"
        }
      ],
      "storyboard": {
        "camera": "側面の固定カメラ",
        "frames": "開始・静止・終了",
        "review": "倒立系は必ず教師の安全確認と補助",
        "status": "planned",
        "assets": []
      },
      "reviewStatus": "draft"
    },
    {
      "id": "sprint",
      "type": "movement",
      "cardId": "move-h-run",
      "group": "run",
      "title": "短距離走",
      "aim": "スタート・途中・ゴール後",
      "phases": [
        {
          "label": "はじめ",
          "text": "合図から動き始める場面"
        },
        {
          "label": "とちゅう",
          "text": "腕や足のリズムと視線"
        },
        {
          "label": "おわり",
          "text": "ゴール後の減速と安全"
        }
      ],
      "choices": [
        {
          "id": "c1",
          "issue": "スタートが遅れる",
          "action": "合図から動き始める場面を観察し、同じ条件で違いを比べる。",
          "targetId": "move-h-run",
          "check": "変化した場面を言葉にできたか。"
        },
        {
          "id": "c2",
          "issue": "途中でリズムが乱れる",
          "action": "教師が決めた安全な距離で、映像の途中の動きを比較する。",
          "targetId": "move-h-run",
          "check": "自分のリズムを見つけたか。"
        },
        {
          "id": "c3",
          "issue": "ゴールで急に止まる",
          "action": "教師が確保した減速スペースを確認し、終了までの動きを観察する。",
          "targetId": "move-h-run",
          "check": "安全な止まり方を考えられたか。"
        }
      ],
      "storyboard": {
        "camera": "走路外の安全な位置から側面",
        "frames": "スタート・中間・ゴール後",
        "review": "走者と撮影者の動線を分離",
        "status": "planned",
        "assets": []
      },
      "reviewStatus": "draft"
    },
    {
      "id": "relay",
      "type": "movement",
      "cardId": "move-h-relay",
      "group": "run",
      "title": "リレー",
      "aim": "受け渡しの前後と仲間の動き",
      "phases": [
        {
          "label": "はじめ",
          "text": "渡す人と受ける人の位置"
        },
        {
          "label": "とちゅう",
          "text": "受け渡しの合図と距離"
        },
        {
          "label": "おわり",
          "text": "受け渡し後の移動"
        }
      ],
      "choices": [
        {
          "id": "c1",
          "issue": "受け渡しが合わない",
          "action": "映像で受け手と渡し手の位置や合図を確認し、教師と安全な条件を選ぶ。",
          "targetId": "move-m-relay",
          "check": "合図と位置の関係を説明できたか。"
        },
        {
          "id": "c2",
          "issue": "受け渡しで止まる",
          "action": "前後の動きを比べて、連携の課題を一つ選ぶ。",
          "targetId": "move-h-relay",
          "check": "次に試す工夫を共有したか。"
        },
        {
          "id": "c3",
          "issue": "仲間と接触しそう",
          "action": "教師と動線や待機位置を確認し、接触を避けられる条件に変える。",
          "targetId": "move-h-relay",
          "check": "安全な動線を共有できたか。"
        }
      ],
      "storyboard": {
        "camera": "受け渡し区域の外から側面",
        "frames": "接近・受け渡し・離れる",
        "review": "安全な走路と減速場所",
        "status": "planned",
        "assets": []
      },
      "reviewStatus": "draft"
    },
    {
      "id": "hurdle",
      "type": "movement",
      "cardId": "move-h-hurdle",
      "group": "run",
      "title": "ハードル走",
      "aim": "越える前後のリズム",
      "phases": [
        {
          "label": "はじめ",
          "text": "器具までの走り"
        },
        {
          "label": "とちゅう",
          "text": "器具を越える場面"
        },
        {
          "label": "おわり",
          "text": "次の器具に向かうリズム"
        }
      ],
      "choices": [
        {
          "id": "c1",
          "issue": "器具を越えるのが不安",
          "action": "教師が設定した低い目印や観察課題に戻る。",
          "targetId": "move-m-hurdle",
          "check": "安全な条件を選んだか。"
        },
        {
          "id": "c2",
          "issue": "越えた後に止まる",
          "action": "越える前後の映像を観察し、教師と間隔や課題を調整する。",
          "targetId": "move-h-hurdle",
          "check": "どこでリズムが変わったか説明できたか。"
        },
        {
          "id": "c3",
          "issue": "間隔が合わない",
          "action": "教師が設定した複数の条件から、自分に合う場を選んで比べる。",
          "targetId": "move-h-hurdle",
          "check": "自分に合う条件を説明できたか。"
        }
      ],
      "storyboard": {
        "camera": "走路の外、越える前後が映る側面",
        "frames": "接近・越える・次の走り",
        "review": "器具の向き・高さ・間隔を教師が点検",
        "status": "planned",
        "assets": []
      },
      "reviewStatus": "draft"
    },
    {
      "id": "long-jump",
      "type": "movement",
      "cardId": "move-h-longjump",
      "group": "jump",
      "title": "走り幅跳び",
      "aim": "助走・踏み切り・着地",
      "phases": [
        {
          "label": "はじめ",
          "text": "助走のリズム"
        },
        {
          "label": "とちゅう",
          "text": "踏み切る位置"
        },
        {
          "label": "おわり",
          "text": "着地する姿勢と場所"
        }
      ],
      "choices": [
        {
          "id": "c1",
          "issue": "踏み切る場所が合わない",
          "action": "教師が決めた目印を使い、助走と踏み切りの位置を観察する。",
          "targetId": "move-m-longjump",
          "check": "助走条件と踏み切り位置を比べたか。"
        },
        {
          "id": "c2",
          "issue": "跳ぶ前に止まってしまう",
          "action": "安全な短い助走の場で教師と動きのつながりを確認する。",
          "targetId": "move-m-longjump",
          "check": "前回とどこが違ったか説明したか。"
        },
        {
          "id": "c3",
          "issue": "着地が不安",
          "action": "教師が整えた着地場所を確認し、易しい跳び遊びや観察を選ぶ。",
          "targetId": "move-l-hop",
          "check": "安全な課題を選べたか。"
        }
      ],
      "storyboard": {
        "camera": "助走路・踏み切り・着地を横から",
        "frames": "助走終盤・踏切・着地",
        "review": "砂場等の着地条件、撮影位置を確認",
        "status": "planned",
        "assets": []
      },
      "reviewStatus": "draft"
    },
    {
      "id": "high-jump",
      "type": "movement",
      "cardId": "move-h-highjump",
      "group": "jump",
      "title": "走り高跳び",
      "aim": "助走から踏み切る位置",
      "phases": [
        {
          "label": "はじめ",
          "text": "助走の方向"
        },
        {
          "label": "とちゅう",
          "text": "踏み切りの場面"
        },
        {
          "label": "おわり",
          "text": "着地位置と安定"
        }
      ],
      "choices": [
        {
          "id": "c1",
          "issue": "高さがこわい",
          "action": "教師が選んだ低い目印や見学から始め、高さを上げない。",
          "targetId": "move-m-highjump",
          "check": "安心して参加できたか。"
        },
        {
          "id": "c2",
          "issue": "踏み切りの位置が合わない",
          "action": "教師が設定した場で、助走と踏み切りの位置を映像から比べる。",
          "targetId": "move-m-highjump",
          "check": "位置の違いを見つけたか。"
        },
        {
          "id": "c3",
          "issue": "着地が心配",
          "action": "着地設備を教師と確認し、実技は教師の指導のある場だけにする。",
          "targetId": "move-h-highjump",
          "check": "安全を優先する判断ができたか。"
        }
      ],
      "storyboard": {
        "camera": "助走と着地全体を外側から",
        "frames": "接近・踏み切り・着地",
        "review": "教師が技法、器具・マットを選択",
        "status": "planned",
        "assets": []
      },
      "reviewStatus": "draft"
    },
    {
      "id": "time-run",
      "type": "movement",
      "cardId": "move-h-time",
      "group": "endurance",
      "title": "時間走",
      "aim": "無理のないペースと休息",
      "phases": [
        {
          "label": "はじめ",
          "text": "開始時の体調と目標"
        },
        {
          "label": "とちゅう",
          "text": "途中の周回と感じ方"
        },
        {
          "label": "おわり",
          "text": "終了時の体調・休息"
        }
      ],
      "choices": [
        {
          "id": "c1",
          "issue": "最初に速く走りすぎる",
          "action": "教師が決めた活動時間で、歩行・休息も含む自分に合う動きを考える。",
          "targetId": "move-m-pace",
          "check": "続けやすいペースを説明できたか。"
        },
        {
          "id": "c2",
          "issue": "周回の記録が分からない",
          "action": "安全な場所にいる観察者が周回を数え、1周の距離と端数を確認する。",
          "targetId": "move-h-time",
          "check": "距離の条件を確かめられたか。"
        },
        {
          "id": "c3",
          "issue": "疲れ・痛み・気分の悪さがある",
          "action": "活動を中止して教師に知らせる。休息と安全を優先し、記録を求めない。",
          "targetId": "move-h-time",
          "check": "体調を伝えられたか。"
        }
      ],
      "storyboard": {
        "camera": "走路外から周回の様子",
        "frames": "開始・途中・終了",
        "review": "顔や個人情報の映り込み・暑さ・休息を確認",
        "status": "planned",
        "assets": []
      },
      "reviewStatus": "draft"
    },
    {
      "id": "short-rope",
      "type": "movement",
      "cardId": "move-h-shortrope",
      "group": "rope",
      "title": "短なわ",
      "aim": "縄と足のリズム",
      "phases": [
        {
          "label": "はじめ",
          "text": "縄の位置と準備姿勢"
        },
        {
          "label": "とちゅう",
          "text": "縄が足元を通る場面"
        },
        {
          "label": "おわり",
          "text": "着地と次の動き"
        }
      ],
      "choices": [
        {
          "id": "c1",
          "issue": "縄が足に引っかかる",
          "action": "教師と縄の長さ・間隔を確認し、易しいなわ遊びを選ぶ。",
          "targetId": "move-l-rope",
          "check": "縄と足の位置を観察できたか。"
        },
        {
          "id": "c2",
          "issue": "リズムが続かない",
          "action": "先生の確認した課題で、縄を回す動きと足元のタイミングを観察する。",
          "targetId": "move-m-rope",
          "check": "自分のリズムを見つけたか。"
        },
        {
          "id": "c3",
          "issue": "技を切り替えると止まる",
          "action": "無理に難しい技へ進まず、基本技の場面から違いを見つける。",
          "targetId": "move-m-rope",
          "check": "次に試す基本課題を決めたか。"
        }
      ],
      "storyboard": {
        "camera": "全身と縄が入る側面",
        "frames": "準備・縄の通過・着地",
        "review": "縄の長さ、周囲との間隔",
        "status": "planned",
        "assets": []
      },
      "reviewStatus": "draft"
    },
    {
      "id": "long-rope",
      "type": "movement",
      "cardId": "move-h-longrope",
      "group": "rope",
      "title": "長なわ・八の字",
      "aim": "回し手・跳ぶ人・待つ人の連携",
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
      "choices": [
        {
          "id": "c1",
          "issue": "入るタイミングが分からない",
          "action": "教師が設定した安全な場で、縄が動く方向と回し手の合図を観察。まず観察役も選べる。",
          "targetId": "move-m-longrope",
          "check": "合図と動きの関係を説明できたか。"
        },
        {
          "id": "c2",
          "issue": "入った後に止まる",
          "action": "見本の入る位置・出る方向を分けて観察する。教師と難度や間隔を調整する。",
          "targetId": "move-m-longrope",
          "check": "次の動きの課題を一つ選んだか。"
        },
        {
          "id": "c3",
          "issue": "次の人とぶつかりそう",
          "action": "先生と入り口・出口・待機場所を分ける。無理に入らず観察や回し手も選ぶ。",
          "targetId": "move-h-longrope",
          "check": "安全な動線を確認できたか。"
        }
      ],
      "storyboard": {
        "camera": "全体を安全な外側の固定位置から",
        "frames": "回し手・入る場面・出る場面",
        "review": "周囲・待機位置・回し手の安全を確認",
        "status": "planned",
        "assets": []
      },
      "reviewStatus": "draft"
    }
  ],
  "sources": {
    "videos": "https://www.mext.go.jp/sports/b_menu/sports/mcatetop04/list/1398875_00003.htm",
    "teaching": "https://www.mext.go.jp/sports/b_menu/sports/mcatetop04/list/jsa_00003.htm"
  },
  "sourceCheckedAt": "2026-12-08"
};
