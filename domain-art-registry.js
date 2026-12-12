globalThis.TAIKU_DOMAIN_ART = {
  "schemaVersion": 1,
  "appId": "taiiku-navi",
  "plans": [
    {
      "id": "domain:body",
      "title": "体つくり運動",
      "objects": "なわ・フープ・コーン・やわらかいボール",
      "scene": "体育館の床に用具を整然と置いた場面。動きの種類を想像できる静物構成。",
      "review": "用具の形、周囲の安全な空間",
      "status": "review-pending"
    },
    {
      "id": "domain:apparatus",
      "title": "器械運動",
      "objects": "マット・低い跳び箱・固定された鉄棒",
      "scene": "明るい体育館で安全に設置された器具。人物を置かず、器具ごとの違いが伝わる構図。",
      "review": "固定・マット・動線。技の見本として使わない",
      "status": "review-pending"
    },
    {
      "id": "domain:track",
      "title": "陸上運動",
      "objects": "走路・バトン・ハードル",
      "scene": "校庭の走路と陸上用具を見渡す構図。実際の高さや距離を示す図にはしない。",
      "review": "走路と器具の位置、数値や寸法の誤認防止",
      "status": "review-pending"
    },
    {
      "id": "domain:water",
      "title": "水泳",
      "objects": "プール・ビート板・ゴーグル",
      "scene": "水面とプールサイドの用具。泳ぐ子どもや飛び込み場面を描かない。",
      "review": "水辺の安全、監視なしの実技を連想させない",
      "status": "review-pending"
    },
    {
      "id": "domain:ball",
      "title": "ボール運動・球技",
      "objects": "サッカーボール・バスケットボール・バレーボール",
      "scene": "コートの用具を見比べられる静物。ルールの正確な図は別途コードで表示する。",
      "review": "ボールの種類と形、特定競技への偏り",
      "status": "review-pending"
    },
    {
      "id": "domain:dance",
      "title": "表現・ダンス",
      "objects": "リズムカード・音楽再生機器・広い床",
      "scene": "動きの表現を考えられる明るい活動場所と用具。正確な拍数は画像に描かない。",
      "review": "意味のある文字や数値はHTMLで付ける",
      "status": "review-pending"
    },
    {
      "id": "domain:martial",
      "title": "武道",
      "objects": "柔道着・帯・畳・竹刀",
      "scene": "道場の用具を静かに並べた場面。対人技・打突・投げ技は描かない。",
      "review": "用具の形状、武道を暴力として表現しない",
      "status": "review-pending"
    },
    {
      "id": "domain:theory",
      "title": "体育理論",
      "objects": "運動の計画を考えるノート・スポーツ用具",
      "scene": "机の上の用具や白紙の計画カードを俯瞰する。読めない文字や架空のグラフは入れない。",
      "review": "数値・学習内容は実データとHTMLで表示",
      "status": "review-pending"
    },
    {
      "id": "domain:health",
      "title": "保健",
      "objects": "無地の石けん容器・タオル・水筒・歯ブラシ・コップ",
      "scene": "明るい学校の保健室の清潔な机に、日常の衛生・健康を考える用具を並べる。救急箱・標章・文字・ロゴ・薬品・医療行為を描かない。",
      "review": "日常の衛生用品の識別、標章なし、医療行為・薬品・診断を示さない",
      "status": "review-pending"
    }
  ],
  "entries": [
    {
      "schemaVersion": 1,
      "appId": "taiiku-navi",
      "id": "domain:apparatus",
      "kind": "domain-identification",
      "title": "器械運動",
      "reviewStatus": "review-pending",
      "deploymentStatus": "package-only",
      "rightsStatus": "pending",
      "source": {
        "type": "GPT Images",
        "generatedAt": "2026-12-09",
        "generationId": "f2e42c4f-2db3-4985-934e-1b9826c4a40d"
      },
      "alt": "体育館に置かれた青いマット、木製の跳び箱、鉄棒の生成イラスト。器具の種類を見分けるための画像。",
      "note": "用具の識別用。鉄棒や跳び箱の安全な設置例・技の見本ではありません。実際の固定、マット配置、踏切板・動線は教師の確認が必要。",
      "original": {
        "path": "assets/card-art/originals/domain-apparatus-v1.png",
        "width": 1536,
        "height": 1024,
        "bytes": 2321204,
        "sha256": "895720ca8c5beedfa9887989e277ae9be1a4118bc21d96a3ba06a8314c50aad7"
      },
      "thumbnail": {
        "path": "assets/card-art/drafts/domain-apparatus-v1.webp",
        "width": 768,
        "height": 512,
        "bytes": 69866,
        "sha256": "ac0eb11dc9ae391868f8d97789b40a2287fb553716bb2c7d18abea030e16d060"
      },
      "detail": {
        "path": "assets/card-art/drafts/domain-apparatus-detail-v1.webp",
        "width": 1536,
        "height": 1024,
        "bytes": 372230,
        "sha256": "cf72d7c6daac1fed785d3a71683a0fa53d2a5217893eb4d7fa6ee8bb20d4c258"
      }
    },
    {
      "schemaVersion": 1,
      "appId": "taiiku-navi",
      "id": "domain:ball",
      "kind": "domain-identification",
      "title": "ボール運動・球技",
      "reviewStatus": "review-pending",
      "deploymentStatus": "package-only",
      "rightsStatus": "pending",
      "source": {
        "type": "GPT Images",
        "generatedAt": "2026-12-09",
        "generationId": "0dec2a05-8a93-4bae-9e8e-8d89e0b9271f"
      },
      "alt": "体育館の床に並ぶサッカーボール、バスケットボール、バレーボールの生成イラスト。",
      "note": "ボールの種類を見分けるための領域画像。実物の大きさ、競技規格、正しい使い方を示す比較図ではない。用具と権利の確認前。",
      "original": {
        "path": "assets/card-art/originals/domain-ball-v1.png",
        "width": 1536,
        "height": 1024,
        "bytes": 2688080,
        "sha256": "1beb241e119c721a1494ab65697bdde306fbec7e279ca58f32f1b02ee56c37fd"
      },
      "thumbnail": {
        "path": "assets/card-art/drafts/domain-ball-v1.webp",
        "width": 768,
        "height": 512,
        "bytes": 85050,
        "sha256": "a254827e25da0efc6aef38b357f317456b45d77e94d47e474924c5b012450d4f"
      },
      "detail": {
        "path": "assets/card-art/drafts/domain-ball-detail-v1.webp",
        "width": 1536,
        "height": 1024,
        "bytes": 459994,
        "sha256": "d59d41c36ca17029ecb41dc80b0c0fc91b266923ac30701874012d0c6b21bc17"
      }
    },
    {
      "schemaVersion": 1,
      "appId": "taiiku-navi",
      "id": "domain:track",
      "kind": "domain-identification",
      "title": "陸上運動",
      "reviewStatus": "review-pending",
      "deploymentStatus": "package-only",
      "rightsStatus": "pending",
      "source": {
        "type": "GPT Images",
        "generatedAt": "2026-12-09",
        "generationId": "c2a7eba3-c5ca-4c78-8352-bc387fba9e0a"
      },
      "alt": "赤い陸上走路、赤と青のリレーバトン、白と青のハードルの生成イラスト。",
      "note": "走・跳の学習領域を識別するための画像。走路やハードルの規格、バトンの置き方、安全な器具配置の見本ではない。実技の前には走路から不要な用具を除き、器具や動線を教師が確認する。",
      "original": {
        "path": "assets/card-art/originals/domain-track-v1.png",
        "width": 1536,
        "height": 1024,
        "bytes": 3324138,
        "sha256": "4c9041e8ae1131e701afccdcdf50127230d9763bf2abceb241995e9dbc9dbfe8"
      },
      "thumbnail": {
        "path": "assets/card-art/drafts/domain-track-v1.webp",
        "width": 768,
        "height": 512,
        "bytes": 146176,
        "sha256": "e4a5c004a5f1f5d88d8facbc3db071e84eb8548e8ec0c3089e09faf1368fbf65"
      },
      "detail": {
        "path": "assets/card-art/drafts/domain-track-detail-v1.webp",
        "width": 1536,
        "height": 1024,
        "bytes": 684460,
        "sha256": "2c22c8aac4ac04fe30093c82aed8c77df5ffdc48d4e2917fcb565484822735e7"
      }
    },
    {
      "schemaVersion": 1,
      "appId": "taiiku-navi",
      "id": "domain:water",
      "kind": "domain-identification",
      "title": "水泳",
      "reviewStatus": "review-pending",
      "deploymentStatus": "package-only",
      "rightsStatus": "pending",
      "source": {
        "type": "GPT Images",
        "generatedAt": "2026-12-09",
        "generationId": "5e700eca-6fbe-4e3b-bc1e-6e3989dc605a"
      },
      "alt": "屋外プールの青い水面と、プールサイドに置かれた黄色いビート板と青いゴーグルの生成イラスト。",
      "note": "水泳・用具の識別用。施設の安全な配置・飛び込み・泳法の見本ではない。活動は教師・監視者が安全を確認した施設で行う。",
      "original": {
        "path": "assets/card-art/originals/domain-water-v1.png",
        "width": 1536,
        "height": 1024,
        "bytes": 2719239,
        "sha256": "c775ff765661881c62a6e7d75fe654a6eadffae90e7d60fbd672bf7ab045d3eb"
      },
      "thumbnail": {
        "path": "assets/card-art/drafts/domain-water-v1.webp",
        "width": 768,
        "height": 512,
        "bytes": 119884,
        "sha256": "7cba5d3c2467aa1fed3cf217fbac8f4c92da40aa9d9f7f097c5785eb7df10ba0"
      },
      "detail": {
        "path": "assets/card-art/drafts/domain-water-detail-v1.webp",
        "width": 1536,
        "height": 1024,
        "bytes": 527398,
        "sha256": "e67da807ffd8d6c37ea85a842aeba8e46952bb6b6799086042214084858dc8a4"
      }
    },
    {
      "schemaVersion": 1,
      "appId": "taiiku-navi",
      "id": "domain:body",
      "kind": "domain-identification",
      "title": "体つくり運動",
      "reviewStatus": "review-pending",
      "deploymentStatus": "package-only",
      "rightsStatus": "pending",
      "source": {
        "type": "GPT Images",
        "generatedAt": "2026-12-09",
        "generationId": "56be7a96-c55e-4961-bc1c-ab7d1fef782c"
      },
      "alt": "体育館の床に並ぶ色とりどりのフープ、短なわ、コーン、柔らかいボールの生成イラスト。",
      "note": "体つくり運動の用具を識別するための画像。活動場所や用具の配置・運動の見本ではありません。用具の点検や動線・安全条件は先生が確認します。",
      "original": {
        "path": "assets/card-art/originals/domain-body-v1.png",
        "width": 1536,
        "height": 1024,
        "bytes": 2596738,
        "sha256": "ca640520d2f75d4650fa272cb0d6d13ce8aa8b08b39805d44728a77dc286d528"
      },
      "thumbnail": {
        "path": "assets/card-art/drafts/domain-body-v1.webp",
        "width": 768,
        "height": 512,
        "bytes": 85872,
        "sha256": "a3c5929eebbc69a9536a61aff4ca7553efb9ac777735e7e3d8f7b0b92861bcd4"
      },
      "detail": {
        "path": "assets/card-art/drafts/domain-body-detail-v1.webp",
        "width": 1536,
        "height": 1024,
        "bytes": 448430,
        "sha256": "431fb04278f6a38a80f0dd7ed84901f2f7bf5794117fd771d7f27d61290c47a4"
      }
    },
    {
      "schemaVersion": 1,
      "appId": "taiiku-navi",
      "id": "domain:health",
      "kind": "domain-identification",
      "title": "保健",
      "reviewStatus": "review-pending",
      "deploymentStatus": "package-only",
      "rightsStatus": "pending",
      "source": {
        "type": "GPT Images",
        "generatedAt": "2026-12-10",
        "generationId": "cdc28d5d-07a3-4ed3-aee1-b2ae6c11b76f"
      },
      "alt": "明るい学校の保健室の机に置かれた無地のポンプ容器、青いタオル、水筒、歯ブラシと水の入ったコップの生成イラスト。",
      "note": "手洗い・水分補給・口腔衛生など日常の健康を考えるための領域画像。救急箱・赤十字に似た標章を使わず再生成した候補。手洗い・歯みがきの手順、薬品の使い方や医療行為の見本ではない。用具の意味・内容・権利の確認前。",
      "original": {
        "path": "assets/card-art/originals/domain-health-v2.png",
        "width": 1536,
        "height": 1024,
        "bytes": 2060384,
        "sha256": "60a8df36dc45f0d66bf044df4aed20c4be9b5d1cb5a02534e24b34b8a72c6962"
      },
      "thumbnail": {
        "path": "assets/card-art/drafts/domain-health-v2.webp",
        "width": 768,
        "height": 512,
        "bytes": 49634,
        "sha256": "4e1aa312d1b953ebb762cd1d9fa5b12ee2a9da1d4eb4ad416e30219268a8d604"
      },
      "detail": {
        "path": "assets/card-art/drafts/domain-health-detail-v2.webp",
        "width": 1536,
        "height": 1024,
        "bytes": 229098,
        "sha256": "e67fcd8464c71df47061a16e3c47f99c45561c60e13532fa8ddc899bb5463a07"
      }
    },
    {
      "schemaVersion": 1,
      "appId": "taiiku-navi",
      "id": "domain:dance",
      "kind": "domain-identification",
      "title": "表現・ダンス",
      "reviewStatus": "review-pending",
      "deploymentStatus": "package-only",
      "rightsStatus": "pending",
      "source": {
        "type": "GPT Images",
        "generatedAt": "2026-12-09",
        "generationId": "1c16c431-76c5-436e-ab4c-e007d955132e"
      },
      "alt": "明るい体育館の木床に置かれた色鮮やかなスカーフ、リボン、小型の音楽再生機器の生成イラスト。",
      "note": "表現・ダンスの活動を連想する用具の識別用画像。新体操の技、音楽の拍数、正しい用具配置やダンスの見本ではない。用具・動線・音量などは教師が確認する。",
      "original": {
        "path": "assets/card-art/originals/domain-dance-v1.png",
        "width": 1536,
        "height": 1024,
        "bytes": 2572217,
        "sha256": "763359de88ea0fd97bc03bef67186cd0063164e3ba273291006616cc131afa0b"
      },
      "thumbnail": {
        "path": "assets/card-art/drafts/domain-dance-v1.webp",
        "width": 768,
        "height": 512,
        "bytes": 80846,
        "sha256": "9a5e077d23aeac52c1577d474b6b3167c8c9dd1ae69f65759b5f54633dfd29bb"
      },
      "detail": {
        "path": "assets/card-art/drafts/domain-dance-detail-v1.webp",
        "width": 1536,
        "height": 1024,
        "bytes": 375388,
        "sha256": "b470a232f9ff414f85ee7cb138a1ee0b59d49bd84fc0398bed45f6636c0ef5db"
      }
    },
    {
      "schemaVersion": 1,
      "appId": "taiiku-navi",
      "id": "domain:martial",
      "kind": "domain-identification",
      "title": "武道",
      "reviewStatus": "review-pending",
      "deploymentStatus": "package-only",
      "rightsStatus": "pending",
      "source": {
        "type": "GPT Images",
        "generatedAt": "2026-12-09",
        "generationId": "42c3f809-bff4-4458-bf7c-fb4629569156"
      },
      "alt": "畳の上に置かれた白い柔道着、黒帯、剣道の面の生成イラスト。",
      "note": "柔道・剣道の用具を識別するための画像。柔道と剣道の活動場所、用具規格、段位、礼法、着装・技の見本ではない。実技は教師が用具・活動場所・安全を確認してから行う。",
      "original": {
        "path": "assets/card-art/originals/domain-martial-v1.png",
        "width": 1536,
        "height": 1024,
        "bytes": 2832499,
        "sha256": "4e16bdf5fe6e02f83c0dae6c5b5a69e15c4848b85f21e8abe7a59660e82dad48"
      },
      "thumbnail": {
        "path": "assets/card-art/drafts/domain-martial-v1.webp",
        "width": 768,
        "height": 512,
        "bytes": 89138,
        "sha256": "88330ba7cfd93c0de10af73badab8d2d82d2e17cf1e40b59d2bcf8f866e2a067"
      },
      "detail": {
        "path": "assets/card-art/drafts/domain-martial-detail-v1.webp",
        "width": 1536,
        "height": 1024,
        "bytes": 461074,
        "sha256": "4d83cde79d0c7469ab39637aeeef399d61c7f70e299f70234fab3ff8b2e88553"
      }
    },
    {
      "schemaVersion": 1,
      "appId": "taiiku-navi",
      "id": "domain:theory",
      "kind": "domain-identification",
      "title": "体育理論",
      "reviewStatus": "review-pending",
      "deploymentStatus": "package-only",
      "rightsStatus": "pending",
      "source": {
        "type": "GPT Images",
        "generatedAt": "2026-12-09",
        "generationId": "34149bde-0223-40a9-81d7-3b05e7444d89"
      },
      "alt": "木の机に開いた白紙のノート、鉛筆、ストップウォッチ、ホイッスル、バスケットボールを置いた生成イラスト。",
      "note": "運動やスポーツについて観察し考える学習を連想する領域用の静物画像。競技規則、測定方法や用具規格の説明図ではない。用具の小さな文字・標章も含め、内容と権利の確認前。",
      "original": {
        "path": "assets/card-art/originals/domain-theory-v1.png",
        "width": 1536,
        "height": 1024,
        "bytes": 2577413,
        "sha256": "e0c34430455bfcc39c7ef0080f0473a7f78d6061b7905d7ac199fc64217d9fa9"
      },
      "thumbnail": {
        "path": "assets/card-art/drafts/domain-theory-v1.webp",
        "width": 768,
        "height": 512,
        "bytes": 78682,
        "sha256": "4f43bafaa195a80f14d0cdd8aa613faa65dfb60beecff72b10db9700dea75e5d"
      },
      "detail": {
        "path": "assets/card-art/drafts/domain-theory-detail-v1.webp",
        "width": 1536,
        "height": 1024,
        "bytes": 390576,
        "sha256": "b5e07728399c3d0585fc3d735b2bfe980da65e5e421ecf001cd56741e901e9f6"
      }
    }
  ]
};
