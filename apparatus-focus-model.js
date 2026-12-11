(()=>{"use strict";
const TOPICS={
  "grip": {
    "title": "鉄棒のにぎり方",
    "goal": "順手と逆手の違い、親指の位置を見分ける。",
    "question": "文科省の低学年の指導例で確かめる握り方は？",
    "correct": "wrapped",
    "sources": [
      {
        "title": "文部科学省 幼児期から小学校への学びのつながり・体育科（p.81）",
        "url": "https://www.mext.go.jp/content/20241024-mxt_youji-000038497-8.pdf#page=7"
      },
      {
        "title": "小学校学習指導要領解説 体育編（p.126–127）",
        "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=131"
      }
    ],
    "examples": [
      {
        "id": "over",
        "label": "順手（じゅんて）",
        "diagram": "grip",
        "direction": "上から握る",
        "thumb": "親指も回して握る例",
        "explain": "順手は鉄棒を上から握る呼び方。手の向きと、親指が他の指と別側に回るかを先生の見本で確かめよう。"
      },
      {
        "id": "under",
        "label": "逆手（ぎゃくて）",
        "diagram": "grip",
        "direction": "下から握る",
        "thumb": "親指も回して握る例",
        "explain": "逆手は鉄棒を下から握る呼び方。順手とは手のひらの向きが異なる。技に合う握り方は先生と確認しよう。"
      }
    ],
    "answers": [
      {
        "id": "wrapped",
        "label": "親指もからめて握る"
      },
      {
        "id": "same",
        "label": "親指の位置を見ない"
      },
      {
        "id": "loose",
        "label": "指先だけで持つ"
      }
    ],
    "feedback": "資料では親指を他の指と別側に回し、棒をしっかり握るように指導しています。技や器具、児童の手の大きさに合わせて先生が確認します。",
    "issues": [
      {
        "label": "にぎり方が分からない",
        "tip": "足を地面につけた状態で、先生の見本を見て親指と他の指の位置を確かめる。"
      },
      {
        "label": "手が離れそうで不安",
        "tip": "無理にぶら下がらず先生に知らせ、器具の高さや課題を見直す。"
      }
    ]
  },
  "distance": {
    "title": "逆上がり｜体と鉄棒の位置",
    "goal": "足の振り上げ・腕の動き・体と鉄棒の位置のつながりを観察する。",
    "question": "体が鉄棒から離れてしまうとき、資料に沿って注目することは？",
    "correct": "pull",
    "sources": [
      {
        "title": "小学校学習指導要領解説 体育編（逆上がり・p.126–127）",
        "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=131"
      },
      {
        "title": "同解説（補助逆上がり・p.83）",
        "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=87"
      }
    ],
    "examples": [
      {
        "id": "far",
        "label": "体が離れている例",
        "diagram": "distance",
        "x": 78,
        "y": 64,
        "explain": "横から見たとき、鉄棒と体の注目点（腹部）の間隔が大きい例。腕・足・体の動きがどの場面で変わったかを見比べよう。"
      },
      {
        "id": "near",
        "label": "体が近づく例",
        "diagram": "distance",
        "x": 48,
        "y": 44,
        "explain": "体の注目点が鉄棒に近づいた例。解説では腕を曲げ、体を引きつけながら上がる動きが示されている。"
      }
    ],
    "answers": [
      {
        "id": "pull",
        "label": "腕の動きと体を引きつける場面"
      },
      {
        "id": "height",
        "label": "足の高さの数値だけ"
      },
      {
        "id": "force",
        "label": "回転の回数だけ"
      }
    ],
    "feedback": "足の振り上げに合わせた腕の動き、体と鉄棒の距離の変化を観察することが大切です。離れる原因は一つとは限らないので、先生と補助や前段階を選びます。",
    "issues": [
      {
        "label": "体が鉄棒から離れる",
        "tip": "先生が確認した見本を横から観察し、腕と腹部の位置が変わる場面を見つける。"
      },
      {
        "label": "回るのがこわい・途中で止まる",
        "tip": "一人で繰り返さず、先生に相談して補助逆上がり、支持遊び、見学などを選ぶ。"
      }
    ]
  },
  "mat": {
    "title": "前転｜両手の位置",
    "goal": "肩幅を目安にした着手の例と、左右の位置を見比べる。",
    "question": "神奈川県立体育センターの小3・4前転の指導例では、どの手幅が示されている？",
    "correct": "shoulder",
    "sources": [
      {
        "title": "神奈川県立体育センター 体育学習における技能の系統に関する研究（2008、表2）",
        "url": "https://www.pref.kanagawa.jp/docs/ui6/6/kenkyu/rep36.html"
      },
      {
        "title": "スポーツ庁 小学校体育（運動領域）指導の手引",
        "url": "https://www.mext.go.jp/sports/b_menu/sports/mcatetop04/list/jsa_00003.htm"
      }
    ],
    "examples": [
      {
        "id": "narrow",
        "label": "手が近い例",
        "diagram": "mat",
        "points": [
          43,
          57
        ],
        "explain": "肩の位置に比べて両手の間隔が狭い例。肩の位置と手の位置を見比べる。"
      },
      {
        "id": "shoulder",
        "label": "肩幅を目安にする例",
        "diagram": "mat",
        "points": [
          30,
          70
        ],
        "explain": "この研究資料の肩幅を目安にした例。左右の肩と手の位置の関係を観察する。"
      },
      {
        "id": "wide",
        "label": "手が広い例",
        "diagram": "mat",
        "points": [
          14,
          86
        ],
        "explain": "両手の間隔が肩幅より広い例。体格や課題に合う位置は先生と確かめる。"
      }
    ],
    "answers": [
      {
        "id": "narrow",
        "label": "肩幅よりかなり狭く"
      },
      {
        "id": "shoulder",
        "label": "肩幅くらい"
      },
      {
        "id": "wide",
        "label": "できるだけ広く"
      }
    ],
    "feedback": "この資料の小3・4の例は肩幅を目安に両手を着くものです。頭や首に体重をかける練習は行わず、実技や補助は先生が判断します。",
    "issues": [
      {
        "label": "手の位置が分からない",
        "tip": "回転する前の静止した見本を見て、両肩と両手の位置を先生と確認する。"
      },
      {
        "label": "回転がこわい・頭や首が気になる",
        "tip": "回転を中止し先生に伝える。ゆりかごなど先生が選んだ課題や見学に戻る。"
      }
    ]
  },
"back":{
  "title": "後転｜丸まりと両手の支え",
  "goal": "後ろへ転がる動きと、両手でマットを押す場面をつなげて観察する。",
  "question": "後転の起き上がりに向かう場面では、何を観察する？",
  "correct": "hands",
  "sources": [
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.80）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=84"
    },
    {
      "title": "スポーツ庁 小3・4 器械運動（動画・連続図の資料）",
      "url": "https://www.mext.go.jp/sports/content/20231220-spt_sseisaku02-000033170_2.pdf#page=1"
    }
  ],
  "examples": [
    {
      "id": "phase0",
      "label": "体を丸める",
      "diagram": "sequence",
      "phases": [
        "体を丸める",
        "後ろへ転がる",
        "両手で押す・起き上がる"
      ],
      "active": 0,
      "explain": "尻から背中へ動きがつながる場面に注目。頭や首に荷重する練習ではない。"
    },
    {
      "id": "phase1",
      "label": "後ろへ転がる",
      "diagram": "sequence",
      "phases": [
        "体を丸める",
        "後ろへ転がる",
        "両手で押す・起き上がる"
      ],
      "active": 1,
      "explain": "回転中の体の丸まりと、手がマットに触れる前後を先生の見本で比べる。"
    },
    {
      "id": "phase2",
      "label": "両手で押す・起き上がる",
      "diagram": "sequence",
      "phases": [
        "体を丸める",
        "後ろへ転がる",
        "両手で押す・起き上がる"
      ],
      "active": 2,
      "explain": "両手でマットを押す動きと起き上がりとのつながりを観察する。"
    }
  ],
  "answers": [
    {
      "id": "head",
      "label": "頭だけで支えること"
    },
    {
      "id": "hands",
      "label": "両手で押す動きと起き上がり"
    },
    {
      "id": "speed",
      "label": "速く回ることだけ"
    }
  ],
  "feedback": "資料では体を丸めて後方へ回転し、両手で押して起き上がる動きが示されている。頭や首への荷重を目標にせず、先生が適切な練習を選ぶ。",
  "issues": [
    {
      "label": "手を使う場面が分からない",
      "tip": "先生の見本を止めて手の位置と接地前後を比べる。"
    },
    {
      "label": "回転がこわい・首が気になる",
      "tip": "活動を止め、先生に伝えてゆりかごなどの前段階や見学を選ぶ。"
    }
  ]
},
"side":{
  "title": "側方倒立回転｜手足の順番",
  "goal": "横へ移動する中で片手ずつ着き、片足ずつ着地する関係を観察する。",
  "question": "通常の側方倒立回転の着手・着地を順に見ると？",
  "correct": "order",
  "sources": [
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.80）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=84"
    },
    {
      "title": "スポーツ庁 小3・4 器械運動（動画・連続図の資料）",
      "url": "https://www.mext.go.jp/sports/content/20231220-spt_sseisaku02-000033170_2.pdf#page=1"
    }
  ],
  "examples": [
    {
      "id": "phase0",
      "label": "最初の手",
      "diagram": "sequence",
      "phases": [
        "最初の手",
        "次の手",
        "最初の足",
        "次の足"
      ],
      "active": 0,
      "explain": "最初にマットに着く手と進行方向を観察する。左右のどちらから始めるかは一律に決めない。"
    },
    {
      "id": "phase1",
      "label": "次の手",
      "diagram": "sequence",
      "phases": [
        "最初の手",
        "次の手",
        "最初の足",
        "次の足"
      ],
      "active": 1,
      "explain": "続いて着く手と、体が通過する場所を観察する。"
    },
    {
      "id": "phase2",
      "label": "最初の足",
      "diagram": "sequence",
      "phases": [
        "最初の手",
        "次の手",
        "最初の足",
        "次の足"
      ],
      "active": 2,
      "explain": "最初に着地する足を見つけ、手の支持から足への変化を考える。"
    },
    {
      "id": "phase3",
      "label": "次の足",
      "diagram": "sequence",
      "phases": [
        "最初の手",
        "次の手",
        "最初の足",
        "次の足"
      ],
      "active": 3,
      "explain": "次の足が着く場面と、起き上がった姿勢を見比べる。"
    }
  ],
  "answers": [
    {
      "id": "feet",
      "label": "足・足・手・手"
    },
    {
      "id": "both",
      "label": "両手も両足も同時"
    },
    {
      "id": "order",
      "label": "手・手・足・足"
    }
  ],
  "feedback": "基本の側方倒立回転では、片手ずつの着手と片足ずつの着地に注目する。接地点の間隔・実際に手を離す時刻・足の高さをこの表示から決めない。",
  "issues": [
    {
      "label": "手足の順番が分からない",
      "tip": "動作の見本を止め、最初の手と次の手、着地の足を言葉で確認する。"
    },
    {
      "label": "腕で支えるのが不安",
      "tip": "無理に逆さにならず、先生が選ぶ支持遊びや観察へ戻る。"
    }
  ]
},
"rollvault":{
  "title": "台上前転｜着手・腰・回転",
  "goal": "着手時の腰の位置と、前方への回転から着地へのつながりを見る。",
  "question": "開脚跳びと台上前転の違いに注目すると？",
  "correct": "roll",
  "sources": [
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.85）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=89"
    },
    {
      "title": "スポーツ庁 小3・4 器械運動（動画・連続図の資料）",
      "url": "https://www.mext.go.jp/sports/content/20231220-spt_sseisaku02-000033170_2.pdf#page=2"
    }
  ],
  "examples": [
    {
      "id": "phase0",
      "label": "踏み切り",
      "diagram": "sequence",
      "phases": [
        "踏み切り",
        "着手・腰の位置",
        "前方への回転",
        "着地"
      ],
      "active": 0,
      "explain": "助走から踏み切る場面を資料で観察する。"
    },
    {
      "id": "phase1",
      "label": "着手・腰の位置",
      "diagram": "sequence",
      "phases": [
        "踏み切り",
        "着手・腰の位置",
        "前方への回転",
        "着地"
      ],
      "active": 1,
      "explain": "着手する場面で腰が高くなる関係に注目する。頭や首を支点にするよう指示する図ではない。"
    },
    {
      "id": "phase2",
      "label": "前方への回転",
      "diagram": "sequence",
      "phases": [
        "踏み切り",
        "着手・腰の位置",
        "前方への回転",
        "着地"
      ],
      "active": 2,
      "explain": "台上で前方へ回転する動きが開脚跳びとは異なる。先生が選ぶ場と補助で学ぶ。"
    },
    {
      "id": "phase3",
      "label": "着地",
      "diagram": "sequence",
      "phases": [
        "踏み切り",
        "着手・腰の位置",
        "前方への回転",
        "着地"
      ],
      "active": 3,
      "explain": "着地場所と前の人が離れたことを確認し、先生と活動後の動線を考える。"
    }
  ],
  "answers": [
    {
      "id": "same",
      "label": "どちらも全く同じ動き"
    },
    {
      "id": "roll",
      "label": "台上で前方へ回転する動き"
    },
    {
      "id": "height",
      "label": "跳び箱の高さだけ"
    }
  ],
  "feedback": "台上前転では着手時の腰の位置と台上での前方回転、着地をつなげて観察する。難しい場合は先生が選ぶマット上の課題などに戻る。",
  "issues": [
    {
      "label": "台の上で回るのがこわい",
      "tip": "高さを上げず、先生とマット上の前転や見学など自分に合う課題を選ぶ。"
    },
    {
      "label": "回転の途中で止まる",
      "tip": "強い勢いで解決しようとせず、先生と着手や体の丸まりの場面を観察し、課題を見直す。"
    }
  ]
},
"support":{
  "title": "体を支える運動｜どこがマットについている？",
  "goal": "両手を使って体を支える場面で、手と膝・足の位置関係を観察する。",
  "question": "四つばいの姿勢で、両手と一緒に注目する部位は？",
  "correct": "knees",
  "sources": [
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.81 体を支える運動遊びの配慮例）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=85"
    },
    {
      "title": "同解説（p.125 倒立グループと配慮例）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=129"
    }
  ],
  "examples": [
    {
      "id": "hands-knees",
      "label": "両手と両膝",
      "diagram": "support",
      "parts": [
        {
          "label": "左手",
          "kind": "hand"
        },
        {
          "label": "右手",
          "kind": "hand"
        },
        {
          "label": "左膝",
          "kind": "lower"
        },
        {
          "label": "右膝",
          "kind": "lower"
        }
      ],
      "explain": "四つばいの静止姿勢で、両手と両膝の位置に注目する例です。足先の接地なども見本で確かめましょう。"
    },
    {
      "id": "hands-feet",
      "label": "両手と両足",
      "diagram": "support",
      "parts": [
        {
          "label": "左手",
          "kind": "hand"
        },
        {
          "label": "右手",
          "kind": "hand"
        },
        {
          "label": "左足",
          "kind": "lower"
        },
        {
          "label": "右足",
          "kind": "lower"
        }
      ],
      "explain": "両手と両足がマットに接している別の例です。膝をつく姿勢との違いを観察しましょう。どちらを実際に行うかは先生と決めます。"
    }
  ],
  "answers": [
    {
      "id": "knees",
      "label": "両膝（ひざ）"
    },
    {
      "id": "head",
      "label": "頭だけ"
    },
    {
      "id": "elbows",
      "label": "両ひじだけ"
    }
  ],
  "feedback": "四つばいでは両手と両膝に注目できます。実際には足先などの接地も見本で確かめます。この比較は体重の配分や安全な姿勢を判定するものではありません。",
  "issues": [
    {
      "label": "腕で体を支えるのが不安",
      "tip": "無理に逆さにならず、先生と見本を観察したり、自分に合う支持遊びや見学を選んだりしましょう。"
    },
    {
      "label": "手や肩の位置が分からない",
      "tip": "静止した見本で、両手・肩・膝や足の位置を先生と確認しましょう。痛みや不安があるときは中止して伝えます。"
    }
  ]
},
"alignment":{
  "title": "支持運動｜手と肩の前後の位置",
  "goal": "横から見た肩と手の位置を比べ、観察した位置関係を言葉にする。",
  "question": "図の右が前です。手は肩と比べて、どこにありますか？",
  "correct": "ahead",
  "sources": [
    {
      "title": "参考：小学校学習指導要領解説 体育編（p.81・支持の運動遊び）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=85"
    },
    {
      "title": "参考：同解説（p.125・倒立グループ）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=129"
    }
  ],
  "examples": [
    {
      "id": "example-a",
      "label": "例A",
      "diagram": "alignment",
      "handX": 76,
      "shoulderX": 50,
      "correct": "ahead",
      "explain": "図の右が前。肩の目印に対して、手の目印は右側にあります。",
      "feedback": "手の目印は肩より前にあります。"
    },
    {
      "id": "example-b",
      "label": "例B",
      "diagram": "alignment",
      "handX": 50,
      "shoulderX": 50,
      "correct": "aligned",
      "explain": "図の右が前。肩と手の目印は同じ縦の基準線上にあります。",
      "feedback": "横から見て手と肩の前後の位置はほぼ同じです。"
    },
    {
      "id": "example-c",
      "label": "例C",
      "diagram": "alignment",
      "handX": 24,
      "shoulderX": 50,
      "correct": "behind",
      "explain": "図の右が前。肩の目印に対して、手の目印は左側にあります。",
      "feedback": "手の目印は肩より後ろにあります。"
    }
  ],
  "answers": [
    {
      "id": "ahead",
      "label": "肩より前"
    },
    {
      "id": "aligned",
      "label": "肩とほぼ同じ前後位置"
    },
    {
      "id": "behind",
      "label": "肩より後ろ"
    }
  ],
  "feedback": "この問題は位置関係だけを比べます。",
  "issues": [
    {
      "label": "手と肩の位置が分からない",
      "tip": "先生の見本を横から観察し、肩と手の位置をそれぞれ見つけて比べよう。"
    },
    {
      "label": "体を支えるのが不安",
      "tip": "倒立などを無理に試さず、先生と支持遊びや見学から課題を選ぼう。"
    }
  ]
},
"straddle":{
  "title": "開脚前転｜足の接地と両手の支え",
  "goal": "足を開いて接地する場面、脚の間の両手の支え、開脚立ちの関係を観察する。",
  "question": "図の例では、両手はどこにありますか？",
  "correct": "inside",
  "sources": [
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.124 開脚前転）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=128"
    },
    {
      "title": "同解説（p.80 易しい場での開脚前転）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=84"
    }
  ],
  "examples": [
    {
      "id": "inside",
      "label": "足の接地と手の支え",
      "diagram": "straddle",
      "feet": [
        24,
        76
      ],
      "hands": [
        43,
        57
      ],
      "correct": "inside",
      "explain": "足を左右に開いた位置と、その間の両手の目印を見比べる。足が接地する場面と手の支えを一緒に観察する例です。",
      "feedback": "両手は脚の間にあります。指導資料では足が接地する場面で股の近くに両手を着く動きが示されています。手を使うこと自体を失敗と考えません。"
    },
    {
      "id": "outside",
      "label": "手の位置が違う比較例",
      "diagram": "straddle",
      "feet": [
        24,
        76
      ],
      "hands": [
        9,
        91
      ],
      "correct": "outside",
      "explain": "足の目印と両手の目印がどのように並んでいるか比べる。資料の例とは異なる位置の模式図です。",
      "feedback": "この図では手が脚の外側にあります。脚の間に手を着く資料の例と比べ、先生と観察点を確認しましょう。"
    },
    {
      "id": "standing",
      "label": "開脚立ちの終わり",
      "diagram": "straddle",
      "feet": [
        24,
        76
      ],
      "hands": [],
      "correct": "off",
      "explain": "開脚立ちになった静止場面を表す例。図には足だけが接地点として表示され、両手はマットから離れています。",
      "feedback": "両手はマットから離れています。足の接地と両手による支えの場面から、開脚立ちにつながる様子を先生の見本で観察しましょう。"
    }
  ],
  "answers": [
    {
      "id": "inside",
      "label": "両脚の間"
    },
    {
      "id": "outside",
      "label": "両脚の外側"
    },
    {
      "id": "off",
      "label": "マットから離れている"
    }
  ],
  "feedback": "手と足の位置関係を考える問題です。",
  "issues": [
    {
      "label": "足を開くタイミングが分からない",
      "tip": "先生の見本で足が開く場面、足裏の接地、両手で支える場面を見比べよう。速さを競わず、自分に合う課題を選びましょう。"
    },
    {
      "label": "手をついてしまう・立ち上がりにくい",
      "tip": "開脚前転では手を使うことも大切です。手の位置と足の接地の関係を先生と確認し、易しい場や前段階を選ぼう。"
    }
  ]
},
"frontdown":{
  "title": "前回り下り｜始めと終わり",
  "goal": "支持姿勢から前方へ回り、開始した側に両足で着地する関係を観察する。",
  "question": "前回り下りでは、回った後にどちらへ着地する？",
  "correct": "same",
  "sources": [
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.82）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=86"
    },
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.83）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=87"
    }
  ],
  "examples": [
    {
      "id": "phase0",
      "label": "支持の姿勢",
      "diagram": "sequence",
      "phases": [
        "支持の姿勢",
        "前方への回転",
        "両足で着地"
      ],
      "active": 0,
      "explain": "鉄棒上で体を支えている姿勢から始まる。両手と腹部、鉄棒の位置を先生の見本で観察する。"
    },
    {
      "id": "phase1",
      "label": "前方への回転",
      "diagram": "sequence",
      "phases": [
        "支持の姿勢",
        "前方への回転",
        "両足で着地"
      ],
      "active": 1,
      "explain": "腰を曲げたまま前方へ回る場面に注目する。補助の仕方や実際の回り方をこの模式図から決めない。"
    },
    {
      "id": "phase2",
      "label": "両足で着地",
      "diagram": "sequence",
      "phases": [
        "支持の姿勢",
        "前方への回転",
        "両足で着地"
      ],
      "active": 2,
      "explain": "両足をそろえ、開始した側へ下りる場面。着地場所と終わりの姿勢を観察する。"
    }
  ],
  "answers": [
    {
      "id": "same",
      "label": "開始した側へ両足で着地する"
    },
    {
      "id": "opposite",
      "label": "必ず反対側へ着地する"
    },
    {
      "id": "support",
      "label": "鉄棒の上の支持姿勢に戻る"
    }
  ],
  "feedback": "資料の前回り下りは、支持姿勢から前に回って開始側に両足で下りる技です。支持に戻る前方支持回転とは区別します。",
  "issues": [
    {
      "label": "回るのがこわい・手が外れそう",
      "tip": "不安を先生に伝え、足を地面につけた握りの確認や見学など、先生が選ぶ易しい課題に戻ろう。"
    },
    {
      "label": "体の丸まりや着地が分からない",
      "tip": "先生の見本を止めて、腰と鉄棒の位置、両足が着く場所を比べよう。"
    }
  ]
},
"kneeswing":{
  "title": "膝掛け振り上がり｜二つの足の役割",
  "goal": "掛けた膝と掛けていない足、腕の動きのつながりを観察する。",
  "question": "膝掛け振り上がりで、掛けていない足の役割は？",
  "correct": "swing",
  "sources": [
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.82）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=86"
    },
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.83）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=87"
    },
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.126）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=130"
    }
  ],
  "examples": [
    {
      "id": "phase0",
      "label": "片膝を掛ける場面",
      "diagram": "sequence",
      "phases": [
        "片膝を掛ける場面",
        "振りと腕の引きつけ",
        "前方回転から支持へ"
      ],
      "active": 0,
      "explain": "片膝と鉄棒の位置を確認する。もう一方の足との役割の違いを見つける。左右を一律に決めない。"
    },
    {
      "id": "phase1",
      "label": "振りと腕の引きつけ",
      "diagram": "sequence",
      "phases": [
        "片膝を掛ける場面",
        "振りと腕の引きつけ",
        "前方回転から支持へ"
      ],
      "active": 1,
      "explain": "掛けていない足の前後の振りと、腕が体を鉄棒に引きつける動きを見比べる。足の高さや勢いを競わない。"
    },
    {
      "id": "phase2",
      "label": "前方回転から支持へ",
      "diagram": "sequence",
      "phases": [
        "片膝を掛ける場面",
        "振りと腕の引きつけ",
        "前方回転から支持へ"
      ],
      "active": 2,
      "explain": "振りに合わせた前方回転と、支持姿勢に移る場面の関係を観察する。発展技への移行や補助は先生が判断する。"
    }
  ],
  "answers": [
    {
      "id": "swing",
      "label": "前後の振りに使う"
    },
    {
      "id": "both",
      "label": "必ず両膝を掛ける"
    },
    {
      "id": "still",
      "label": "常に動かさない"
    }
  ],
  "feedback": "掛ける膝と掛けていない足では役割が異なります。膝掛け振り上がりは、走り込みから膝を掛ける発展技の膝掛け上がりとは区別します。",
  "issues": [
    {
      "label": "膝を掛けるのが難しい",
      "tip": "器具の高さや補助を自分で変えず先生に相談し、易しい支持遊びや見学などを選ぼう。"
    },
    {
      "label": "振りと引きつけがつながらない",
      "tip": "先生の見本で掛けていない足と腕をそれぞれ観察し、無理のない課題を選ぼう。"
    }
  ]
},
"barcycle":{
  "title": "鉄棒の技くらべ｜始め・回転・終わり",
  "goal": "前回り下り・逆上がり・後方支持回転を、最初と最後の姿勢および回転方向から区別する。",
  "question": "この始め・回転・終わりの組み合わせは、どの技？",
  "correct": "down",
  "sources": [
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.82）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=86"
    },
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.126）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=130"
    },
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.127）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=131"
    }
  ],
  "examples": [
    {
      "id": "case-a",
      "label": "例A",
      "diagram": "barcycle",
      "start": "支持",
      "rotation": "前方",
      "end": "開始側へ両足で着地",
      "correct": "down",
      "explain": "鉄棒上の支持から前方へ回り、地面に下りる例。",
      "feedback": "前回り下りの特徴です。"
    },
    {
      "id": "case-b",
      "label": "例B",
      "diagram": "barcycle",
      "start": "鉄棒の下・手で握る",
      "rotation": "後方",
      "end": "鉄棒上の支持",
      "correct": "reverse",
      "explain": "鉄棒に上がる前の姿勢から後方へ回って支持に移る例。",
      "feedback": "逆上がりの特徴です。"
    },
    {
      "id": "case-c",
      "label": "例C",
      "diagram": "barcycle",
      "start": "支持",
      "rotation": "後方",
      "end": "鉄棒上の支持",
      "correct": "rear",
      "explain": "鉄棒上の支持から始まり、後方へ回って支持に戻る例。",
      "feedback": "後方支持回転の特徴です。通常の逆上がりとは最初の姿勢が異なります。"
    }
  ],
  "answers": [
    {
      "id": "down",
      "label": "前回り下り"
    },
    {
      "id": "reverse",
      "label": "逆上がり"
    },
    {
      "id": "rear",
      "label": "後方支持回転"
    }
  ],
  "feedback": "始めと終わりの姿勢を比べる問題です。",
  "issues": [
    {
      "label": "逆上がりとの違いが分からない",
      "tip": "最初の姿勢と最後の姿勢を比べよう。支持から支持に戻る技と、鉄棒に上がる技を区別する。"
    },
    {
      "label": "回転するのが不安",
      "tip": "発展技を一人で試さず、先生と見学や支持遊びなど自分に合う課題を選ぼう。"
    }
  ]
},
"vaultcompare":{
  "title": "跳び箱｜開脚跳びとかかえ込み跳び",
  "goal": "二つの技に共通する動きと、足の動きの違いを見つける。かかえ込み跳びは開脚跳びの発展技。",
  "question": "この足の動きが見られるのは、どちらの技？",
  "correct": "tuck",
  "sources": [
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.84 基本技と発展技）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=88"
    },
    {
      "title": "同解説（p.128 かかえ込み跳びと配慮例）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=132"
    }
  ],
  "examples": [
    {
      "id": "tuck",
      "label": "例A",
      "diagram": "vaultcompare",
      "legMotion": "足をかかえ込む",
      "correct": "tuck",
      "explain": "助走・両足の踏み切り・着手から跳び越し・着地。足の動きは、かかえ込む例です。",
      "feedback": "かかえ込み跳びです。足をかかえ込んで跳び越す点に注目します。"
    },
    {
      "id": "open",
      "label": "例B",
      "diagram": "vaultcompare",
      "legMotion": "足を左右に開く",
      "correct": "open",
      "explain": "助走・両足の踏み切り・着手から跳び越し・着地。足の動きは、左右に開く例です。",
      "feedback": "開脚跳びです。足を左右に開く点に注目します。"
    }
  ],
  "answers": [
    {
      "id": "open",
      "label": "開脚跳び"
    },
    {
      "id": "tuck",
      "label": "かかえ込み跳び"
    }
  ],
  "feedback": "足の動きの違いを観察する問題です。",
  "issues": [
    {
      "label": "足をかかえ込む動きが分からない",
      "tip": "先生の見本や確認した資料で、着手と足の位置の変化を見よう。先生が用意した易しい課題に戻ることもできます。"
    },
    {
      "label": "開脚跳びと同じ動きになる",
      "tip": "両足で踏み切ることなどの共通点と、足を開くか、かかえ込むかの違いを見比べよう。発展技を無理に行う必要はありません。"
    }
  ]
},
"vaultphase":{
  "title": "跳び箱｜共通する四つの観察場面",
  "goal": "助走、両足の踏み切り、着手と跳び越し、着地のつながりを知り、自分の課題を先生と選ぶ。",
  "question": "開脚跳びとかかえ込み跳びに共通する踏み切りは？",
  "correct": "both",
  "sources": [
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.84 基本技と発展技）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=88"
    },
    {
      "title": "同解説（p.128 かかえ込み跳びと配慮例）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=132"
    }
  ],
  "examples": [
    {
      "id": "phase0",
      "label": "助走",
      "diagram": "sequence",
      "phases": [
        "助走",
        "両足で踏み切る",
        "着手・跳び越し",
        "着地"
      ],
      "active": 0,
      "explain": "先生の見本で助走と次の踏み切りのつながりを観察する。走る速さや助走距離を一律に決めない。"
    },
    {
      "id": "phase1",
      "label": "両足で踏み切る",
      "diagram": "sequence",
      "phases": [
        "助走",
        "両足で踏み切る",
        "着手・跳び越し",
        "着地"
      ],
      "active": 1,
      "explain": "二つの技とも助走から両足で踏み切る場面がある。踏み切りと着手のつながりを観察する。"
    },
    {
      "id": "phase2",
      "label": "着手・跳び越し",
      "diagram": "sequence",
      "phases": [
        "助走",
        "両足で踏み切る",
        "着手・跳び越し",
        "着地"
      ],
      "active": 2,
      "explain": "手で支える場面から跳び越す場面を見比べる。開脚跳びでは足を左右に開き、かかえ込み跳びでは足をかかえ込む。手足の接地点や離れる時刻はこの表示から決めない。"
    },
    {
      "id": "phase3",
      "label": "着地",
      "diagram": "sequence",
      "phases": [
        "助走",
        "両足で踏み切る",
        "着手・跳び越し",
        "着地"
      ],
      "active": 3,
      "explain": "足元と着地場所、終わりの姿勢を先生の見本で確かめる。着地の前後を含めて動きを振り返る。"
    }
  ],
  "answers": [
    {
      "id": "both",
      "label": "両足で踏み切る"
    },
    {
      "id": "one",
      "label": "必ず片足で踏み切る"
    },
    {
      "id": "none",
      "label": "踏み切りはない"
    }
  ],
  "feedback": "どちらも助走から両足で踏み切り、着手して跳び越え、着地する技です。器具や補助、練習の場は先生が判断します。",
  "issues": [
    {
      "label": "踏み切りから着手がつながらない",
      "tip": "先生が設定した前段階や跳び越しやすい場で、動きのつながりを観察しよう。段数や速さを競わなくてよい。"
    },
    {
      "label": "着地がこわい・不安がある",
      "tip": "活動を止めて先生に伝えよう。着地場所と用具を先生と確認し、易しい課題や見学を選ぼう。"
    }
  ]
},
"forwardflow":{
  "title": "前転｜手の支えから起き上がりへ",
  "goal": "手で支える、背中を丸めて回る、足が接地して立つ場面のつながりを観察する。",
  "question": "前転の見本を見比べるとき、どんなつながりに注目する？",
  "correct": "flow",
  "sources": [
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.80）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=84"
    },
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.81）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=85"
    },
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.85）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=89"
    }
  ],
  "examples": [
    {
      "id": "phase0",
      "label": "手の支えと丸まり",
      "diagram": "sequence",
      "phases": [
        "手の支えと丸まり",
        "前方へ回る",
        "足の接地・起き上がり",
        "終わりの姿勢"
      ],
      "active": 0,
      "explain": "回転前の手の支えと体の丸まりに注目する。頭や首だけで支える練習はしない。"
    },
    {
      "id": "phase1",
      "label": "前方へ回る",
      "diagram": "sequence",
      "phases": [
        "手の支えと丸まり",
        "前方へ回る",
        "足の接地・起き上がり",
        "終わりの姿勢"
      ],
      "active": 1,
      "explain": "体を丸めながら背中を通って回る場面を観察する。頭や首への負担が気になる場合は中止して先生に伝える。"
    },
    {
      "id": "phase2",
      "label": "足の接地・起き上がり",
      "diagram": "sequence",
      "phases": [
        "手の支えと丸まり",
        "前方へ回る",
        "足の接地・起き上がり",
        "終わりの姿勢"
      ],
      "active": 2,
      "explain": "足がマットに着く前後と、起き上がりへのつながりを見比べる。"
    },
    {
      "id": "phase3",
      "label": "終わりの姿勢",
      "diagram": "sequence",
      "phases": [
        "手の支えと丸まり",
        "前方へ回る",
        "足の接地・起き上がり",
        "終わりの姿勢"
      ],
      "active": 3,
      "explain": "起き上がった姿勢と足元を確認し、先生と次の課題を選ぶ。"
    }
  ],
  "answers": [
    {
      "id": "flow",
      "label": "手の支え・丸まり・足の接地"
    },
    {
      "id": "speed",
      "label": "回る速さだけ"
    },
    {
      "id": "head",
      "label": "頭だけで支えること"
    }
  ],
  "feedback": "前転では体の丸まりと手の支え、足の接地から起き上がるまでの関係を観察します。",
  "issues": [
    {
      "label": "丸まりや起き上がりが分からない",
      "tip": "見本の場面を止め、先生と手の支え・背中の丸まり・足元を見比べよう。"
    },
    {
      "label": "回転がこわい",
      "tip": "無理に回らず、先生が設定したゆりかごなどの前段階や見学を選ぼう。"
    }
  ]
},
"backprepare":{
  "title": "後転｜耳の近くの手の準備",
  "goal": "回転前の両手と耳の位置、後の両手による押しを区別して観察する。",
  "question": "後転の手の準備を観察する例で、両手を確かめる場所は？",
  "correct": "ears",
  "sources": [
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.80）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=84"
    },
    {
      "title": "大阪市立大隅東小学校 4年マット運動の指導例（2021年6月14日）",
      "url": "https://swa.city-osaka.ed.jp/e651424/weblog/116266241?tm=20210614133723"
    }
  ],
  "examples": [
    {
      "id": "ready",
      "label": "手の準備",
      "diagram": "facts",
      "items": [
        {
          "label": "回転前",
          "text": "耳の近くの両手"
        },
        {
          "label": "回転中",
          "text": "両手のひらがマットに触れる場面"
        }
      ],
      "explain": "手の準備と、後に手のひらで押す場面は別の観察点です。手首やひじの具体的な位置は先生の見本で確認します。"
    }
  ],
  "answers": [
    {
      "id": "ears",
      "label": "耳の近く"
    },
    {
      "id": "feet",
      "label": "足先だけ"
    },
    {
      "id": "waist",
      "label": "腰だけ"
    }
  ],
  "feedback": "指導例では耳の近くの手の準備と、後でマットを手のひらで押す動きに注目します。",
  "issues": [
    {
      "label": "手の準備が分からない",
      "tip": "回転せずに見本を観察し、耳と両手の位置を先生と確かめよう。"
    },
    {
      "label": "首が気になる",
      "tip": "活動を中止し先生に伝えよう。頭や首を支点にした反復は行わない。"
    }
  ]
},
"legopen":{
  "title": "開脚前転｜両足の開き方",
  "goal": "左右に開く足の位置関係を言葉にする。静止した足の目印で比べる。",
  "question": "この図の両足はどのように並んでいますか？",
  "correct": "apart",
  "sources": [
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.80）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=84"
    },
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.124）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=128"
    }
  ],
  "examples": [
    {
      "id": "apart",
      "label": "例A",
      "diagram": "legopen",
      "feet": [
        23,
        77
      ],
      "correct": "apart",
      "explain": "両足の目印の間隔を観察する。",
      "feedback": "両足は左右に開いています。"
    },
    {
      "id": "near",
      "label": "例B",
      "diagram": "legopen",
      "feet": [
        42,
        58
      ],
      "correct": "near",
      "explain": "両足の目印の間隔を観察する。",
      "feedback": "両足は互いに近い位置にあります。"
    }
  ],
  "answers": [
    {
      "id": "apart",
      "label": "左右に開いている"
    },
    {
      "id": "near",
      "label": "互いに近い"
    }
  ],
  "feedback": "足の位置を比べる問題です。",
  "issues": [
    {
      "label": "足を開くのが難しい",
      "tip": "開く幅を無理に広げず、先生と自分に合う前段階や見本の観察を選ぼう。"
    },
    {
      "label": "足が接地する場面が分からない",
      "tip": "先生の見本で足が開く場面と足裏が着く場面を見比べよう。"
    }
  ]
},
"wall":{
  "title": "壁倒立｜壁・手・足の関係",
  "goal": "壁を使う倒立と補助のある倒立の違いを観察する。",
  "question": "壁倒立の特徴として、足をもたせかける場所は？",
  "correct": "wall",
  "sources": [
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.81）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=85"
    },
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.125）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=129"
    }
  ],
  "examples": [
    {
      "id": "wall",
      "label": "壁を使う場面",
      "diagram": "facts",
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
      ],
      "explain": "壁倒立は壁を使う技です。壁があれば一人で安全にできるという意味ではありません。実技の姿勢と終了方法は先生の指導で確かめます。"
    },
    {
      "id": "assisted",
      "label": "補助のある場面",
      "diagram": "facts",
      "items": [
        {
          "label": "手",
          "text": "体を支える部位"
        },
        {
          "label": "補助",
          "text": "指導者が課題に応じて決める"
        },
        {
          "label": "観察",
          "text": "手と体の位置の関係"
        }
      ],
      "explain": "補助倒立では支えを受ける場面がある。壁倒立との違いを見比べ、補助の方法や課題は先生が判断する。"
    }
  ],
  "answers": [
    {
      "id": "wall",
      "label": "壁"
    },
    {
      "id": "air",
      "label": "何もない空間"
    },
    {
      "id": "friend",
      "label": "友達の肩を必ず使う"
    }
  ],
  "feedback": "壁倒立は足を壁にもたせかける技です。壁の利用や補助は先生が判断します。",
  "issues": [
    {
      "label": "足を上げるのがこわい",
      "tip": "無理に逆さにならず、先生と支持遊びや観察を選ぼう。"
    },
    {
      "label": "終わり方が分からない",
      "tip": "活動を始める前に終了方法と中止の合図を先生に確認しよう。"
    }
  ]
},
"reverseflow":{
  "title": "逆上がり｜足・腕・支持のつながり",
  "goal": "足の振りと腕の動き、鉄棒上の支持に移る場面を見分ける。",
  "question": "逆上がりを観察するとき、足の振り上げと一緒に注目することは？",
  "correct": "arms",
  "sources": [
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.126）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=130"
    },
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.127）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=131"
    }
  ],
  "examples": [
    {
      "id": "phase0",
      "label": "足と腕の動き",
      "diagram": "sequence",
      "phases": [
        "足と腕の動き",
        "後方への回転",
        "鉄棒上の支持"
      ],
      "active": 0,
      "explain": "足を振り上げる場面と腕を曲げて体を引きつける場面のつながりを観察する。足の高さは一律に指定しない。"
    },
    {
      "id": "phase1",
      "label": "後方への回転",
      "diagram": "sequence",
      "phases": [
        "足と腕の動き",
        "後方への回転",
        "鉄棒上の支持"
      ],
      "active": 1,
      "explain": "鉄棒に体を近づけながら上がる場面を先生の見本で観察する。実際の補助や回転の方法は先生が決める。"
    },
    {
      "id": "phase2",
      "label": "鉄棒上の支持",
      "diagram": "sequence",
      "phases": [
        "足と腕の動き",
        "後方への回転",
        "鉄棒上の支持"
      ],
      "active": 2,
      "explain": "鉄棒上で体を支えている終わりの姿勢を観察する。支持遊びの課題と完成技は区別する。"
    }
  ],
  "answers": [
    {
      "id": "arms",
      "label": "腕の動きと体の引きつけ"
    },
    {
      "id": "height",
      "label": "足の高さの数値だけ"
    },
    {
      "id": "count",
      "label": "回転の回数だけ"
    }
  ],
  "feedback": "足の振りと腕による引きつけのつながりを観察し、最後の支持姿勢と比較します。",
  "issues": [
    {
      "label": "足と腕の動きがつながらない",
      "tip": "先生の見本を止め、足と腕の動きを比べよう。"
    },
    {
      "label": "支持が不安",
      "tip": "先生と無理のない支持遊びや観察に戻ろう。"
    }
  ]
},
"rearcontact":{
  "title": "後方支持回転｜腹部と鉄棒の関係",
  "goal": "支持から後方へ回り支持に戻る技で、腹部と鉄棒の関係を観察する。",
  "question": "後方支持回転の指導例で回転中に注目する関係は？",
  "correct": "belly",
  "sources": [
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.126）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=130"
    },
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.127）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=131"
    }
  ],
  "examples": [
    {
      "id": "contact",
      "label": "回転中の観察点",
      "diagram": "facts",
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
      ],
      "explain": "資料では腹部を棒に掛けたまま後方へ回る技が示される。体の位置は先生が確認した見本で観察する。"
    }
  ],
  "answers": [
    {
      "id": "belly",
      "label": "腹部と鉄棒の関係"
    },
    {
      "id": "height",
      "label": "鉄棒の高さだけ"
    },
    {
      "id": "speed",
      "label": "回転の速さだけ"
    }
  ],
  "feedback": "後方支持回転は腹部と鉄棒の関係を見ながら、支持から支持へのつながりを観察する技です。",
  "issues": [
    {
      "label": "体が離れる・回転が不安",
      "tip": "回転を無理に続けず先生と見本を見比べ、前段階を選ぼう。"
    },
    {
      "label": "支持への戻りが分からない",
      "tip": "始めと終わりの支持を先生と確かめよう。"
    }
  ]
},
"lessonchoice":{
  "title": "先生と選ぶ｜自分に合う練習の場",
  "goal": "観察したことや不安に応じて、先生と安全な課題・場所・補助を選ぶ。",
  "question": "この場面で選ぶ対応はどれ？",
  "correct": "consult",
  "sources": [
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.85）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=89"
    },
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.86）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=90"
    },
    {
      "title": "文部科学省 小学校学習指導要領解説 体育編（p.129）",
      "url": "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=133"
    }
  ],
  "examples": [
    {
      "id": "prepare",
      "label": "活動場所・用具",
      "diagram": "facts",
      "items": [
        {
          "label": "気になること",
          "text": "器具の固定やマットの位置が分からない"
        },
        {
          "label": "確かめること",
          "text": "先生による場・用具・周囲の確認"
        }
      ],
      "explain": "活動を始める前に先生と確認する。自分だけで器具の高さや置き方を変えない。"
    },
    {
      "id": "assist",
      "label": "補助のある課題",
      "diagram": "facts",
      "items": [
        {
          "label": "気になること",
          "text": "一人で技を行うのが不安"
        },
        {
          "label": "確かめること",
          "text": "先生が選んだ補助や前段階"
        }
      ],
      "explain": "補助や補助具が必要な場合は先生が方法を決める。身体を器具に固定したり独自の補助をしたりしない。"
    },
    {
      "id": "finish",
      "label": "終わり方と合図",
      "diagram": "facts",
      "items": [
        {
          "label": "気になること",
          "text": "中止の合図や終わり方が分からない"
        },
        {
          "label": "確かめること",
          "text": "始める前に先生と終了方法を確認"
        }
      ],
      "explain": "活動する前に、開始・終了の方法と次の人が動く条件を先生と確かめる。"
    },
    {
      "id": "easier",
      "label": "自分に合う前段階",
      "diagram": "facts",
      "items": [
        {
          "label": "気になること",
          "text": "今の技が難しい・こわい"
        },
        {
          "label": "選ぶこと",
          "text": "先生が設定した易しい場・支持遊び・見学"
        }
      ],
      "explain": "高さや難しさを上げることを必須にしない。自分に合う課題を先生と選ぼう。"
    },
    {
      "id": "next",
      "label": "次の課題",
      "diagram": "facts",
      "items": [
        {
          "label": "気づいたこと",
          "text": "見本と自分の動きで違うところがある"
        },
        {
          "label": "選ぶこと",
          "text": "先生と次に観察したいこと・易しい課題"
        }
      ],
      "explain": "観察したことを先生に伝え、次に確かめる点を一つ選ぼう。見学や休息も選べる。"
    },
    {
      "id": "neck",
      "label": "頭・首への負担",
      "diagram": "facts",
      "items": [
        {
          "label": "気になること",
          "text": "回転で頭や首が痛い・不安がある"
        },
        {
          "label": "対応",
          "text": "活動を中止し先生に伝える"
        }
      ],
      "explain": "頭や首に痛みや不安がある場合は続けない。先生が状態と安全な課題を確認する。"
    }
  ],
  "answers": [
    {
      "id": "consult",
      "label": "先生に伝え、確認して課題を選ぶ"
    },
    {
      "id": "alone",
      "label": "一人で用具や補助を変える"
    },
    {
      "id": "ignore",
      "label": "不安や痛みを我慢して続ける"
    }
  ],
  "feedback": "自分の気づきや不安を先生に伝え、必要なら中止してから、安全な場・補助・次の課題を一緒に確認します。",
  "issues": [
    {
      "label": "難しさや不安がある",
      "tip": "先生に伝え、無理をせず観察や前段階を選ぼう。"
    },
    {
      "label": "何から練習するか分からない",
      "tip": "先生の見本と自分の観察を比べ、次の課題を一つ決めよう。"
    }
  ]
}
};

const TARGETS={"b-hang":["grip"],"b-swallow":["grip"],"b-assist":["distance","grip"],"b-reverse":["distance","grip","reverseflow","lessonchoice"],"b-front":["frontdown","grip"],"b-knee":["kneeswing","grip","lessonchoice"],"b-support":["barcycle","grip","rearcontact","lessonchoice"],"m-forward":["mat","forwardflow"],"m-open":["straddle","forwardflow","legopen"],"m-back":["back","backprepare","lessonchoice"],"m-side":["side","support","alignment","lessonchoice"],"v-roll":["rollvault","forwardflow","lessonchoice"],"m-balance":["support","alignment","wall","lessonchoice"],"v-open":["support","vaultcompare","vaultphase","lessonchoice"],"v-tuck":["vaultcompare","vaultphase","support"]},D=globalThis.TAIKU_APPARATUS,NEXT=[{id:"watch",label:"先生の見本を観察する"},{id:"ask",label:"先生と課題を選ぶ"},{id:"rest",label:"休む・見学する"}],copy=x=>JSON.parse(JSON.stringify(x));
function allowed(card){return Object.hasOwn(TARGETS,card)&&D.cards.some(c=>c.id===card)?[...TARGETS[card]]:[]}
function initial(card,topic){const ids=allowed(card);if(!ids.length)throw Error("対象外の教材です");const t=ids.includes(topic)?topic:ids[0];return {card,topic:t,example:TOPICS[t].examples[0].id,answer:null,issue:null,next:null}}
function linked(card,topic,example){if(!allowed(card).includes(topic)||typeof example!=="string")return null;const t=TOPICS[topic];if(!t.examples.some(e=>e.id===example))return null;return {...initial(card,topic),example}}
function valid(s){if(!s||!allowed(s.card).includes(s.topic))return false;const t=TOPICS[s.topic];return t.examples.some(x=>x.id===s.example)&&(s.answer===null||t.answers.some(x=>x.id===s.answer))&&(s.issue===null||Number.isInteger(s.issue)&&s.issue>=0&&s.issue<t.issues.length)&&(s.next===null||NEXT.some(x=>x.id===s.next))}
function transition(s,a){if(!valid(s)||!a)throw Error("状態が不正です");const t=TOPICS[s.topic];switch(a.type){case "topic":if(!allowed(s.card).includes(a.value))throw Error("対象外の観察です");return a.value===s.topic?s:initial(s.card,a.value);case "example":if(!t.examples.some(x=>x.id===a.value))throw Error("例が不正です");return {...s,example:a.value,answer:(s.topic==="alignment"||s.topic==="straddle"||s.topic==="barcycle"||s.topic==="vaultcompare"||s.topic==="legopen"||s.topic==="lessonchoice")&&s.example!==a.value?null:s.answer};case "answer":if(!t.answers.some(x=>x.id===a.value))throw Error("回答が不正です");return {...s,answer:a.value};case "issue":if(!Number.isInteger(a.value)||a.value<0||a.value>=t.issues.length)throw Error("課題が不正です");return {...s,issue:a.value};case "next":if(!NEXT.some(x=>x.id===a.value))throw Error("行動が不正です");return {...s,next:a.value};case "reset":return initial(s.card,s.topic);default:throw Error("操作が不正です")}}
function contactMap(s,direction){if(!valid(s)||s.topic!=="side"||!["right","left"].includes(direction))throw Error("接地順序の観察状態が不正です");const e=TOPICS.side.examples.find(x=>x.id===s.example);return {direction,active:e.active,points:e.phases.map((label,i)=>({index:i,label,kind:i<2?"hand":"foot",x:direction==="right"?20+i*20:80-i*20,active:i===e.active})),description:(direction==="right"?"左から右へ":"右から左へ")+"進む例。手・手・足・足の順。いま注目するのは"+e.label+"。",notice:"接地の順番だけを示す模式図です。左右どちらの手足を使うか、接地点の間隔、手足が同時に接地している時間、体の向き・実技姿勢は指定しません。実際に試す課題や場は先生と選びましょう。"}}
function view(s){if(!valid(s))throw Error("状態が不正です");const t=TOPICS[s.topic],example=t.examples.find(x=>x.id===s.example);return {topic:s.topic,title:t.title,goal:t.goal,topics:allowed(s.card).map(id=>({id,label:TOPICS[id].title})),examples:t.examples.map(x=>({id:x.id,label:x.label})),example:copy(example),question:t.question,answers:copy(t.answers),feedback:s.answer===null?null:{match:s.answer===(example.correct||t.correct),text:(example.feedback||t.feedback)+((s.topic==="alignment"||s.topic==="straddle"||s.topic==="legopen")?" これは位置関係の答えで、実技姿勢の良し悪しではありません。":(s.topic==="barcycle"||s.topic==="vaultcompare")?" 技の特徴を区別する問題で、実技の合否を判定しません。":"")},issues:t.issues.map((x,i)=>({id:i,label:x.label})),issue:s.issue===null?null:t.issues[s.issue].tip,nextOptions:copy(NEXT),next:NEXT.find(x=>x.id===s.next)?.label||null,sources:copy(t.sources),notice:"位置や向きの関係を学ぶ模式表示です。手や人体の正確な形、距離・高さ・実技フォームを再現していません。先生が用具・補助・体調を確認し、痛みや不安があれば中止・相談しましょう。記録は画面内のみです。"}}
globalThis.TAIKU_APPARATUS_FOCUS={allowed,initial,linked,valid,transition,view,contactMap};
})();