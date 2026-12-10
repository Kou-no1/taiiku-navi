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
  }
};

const TARGETS={"b-hang":["grip"],"b-swallow":["grip"],"b-assist":["distance","grip"],"b-reverse":["distance","grip"],"m-forward":["mat"]},D=globalThis.TAIKU_APPARATUS,NEXT=[{id:"watch",label:"先生の見本を観察する"},{id:"ask",label:"先生と課題を選ぶ"},{id:"rest",label:"休む・見学する"}],copy=x=>JSON.parse(JSON.stringify(x));
function allowed(card){return Object.hasOwn(TARGETS,card)&&D.cards.some(c=>c.id===card)?[...TARGETS[card]]:[]}
function initial(card,topic){const ids=allowed(card);if(!ids.length)throw Error("対象外の教材です");const t=ids.includes(topic)?topic:ids[0];return {card,topic:t,example:TOPICS[t].examples[0].id,answer:null,issue:null,next:null}}
function valid(s){if(!s||!allowed(s.card).includes(s.topic))return false;const t=TOPICS[s.topic];return t.examples.some(x=>x.id===s.example)&&(s.answer===null||t.answers.some(x=>x.id===s.answer))&&(s.issue===null||Number.isInteger(s.issue)&&s.issue>=0&&s.issue<t.issues.length)&&(s.next===null||NEXT.some(x=>x.id===s.next))}
function transition(s,a){if(!valid(s)||!a)throw Error("状態が不正です");const t=TOPICS[s.topic];switch(a.type){case "topic":if(!allowed(s.card).includes(a.value))throw Error("対象外の観察です");return a.value===s.topic?s:initial(s.card,a.value);case "example":if(!t.examples.some(x=>x.id===a.value))throw Error("例が不正です");return {...s,example:a.value};case "answer":if(!t.answers.some(x=>x.id===a.value))throw Error("回答が不正です");return {...s,answer:a.value};case "issue":if(!Number.isInteger(a.value)||a.value<0||a.value>=t.issues.length)throw Error("課題が不正です");return {...s,issue:a.value};case "next":if(!NEXT.some(x=>x.id===a.value))throw Error("行動が不正です");return {...s,next:a.value};case "reset":return initial(s.card,s.topic);default:throw Error("操作が不正です")}}
function view(s){if(!valid(s))throw Error("状態が不正です");const t=TOPICS[s.topic],example=t.examples.find(x=>x.id===s.example);return {topic:s.topic,title:t.title,goal:t.goal,topics:allowed(s.card).map(id=>({id,label:TOPICS[id].title})),examples:t.examples.map(x=>({id:x.id,label:x.label})),example:copy(example),question:t.question,answers:copy(t.answers),feedback:s.answer===null?null:{match:s.answer===t.correct,text:t.feedback},issues:t.issues.map((x,i)=>({id:i,label:x.label})),issue:s.issue===null?null:t.issues[s.issue].tip,nextOptions:copy(NEXT),next:NEXT.find(x=>x.id===s.next)?.label||null,sources:copy(t.sources),notice:"位置や向きの関係を学ぶ模式表示です。手や人体の正確な形、距離・高さ・実技フォームを再現していません。先生が用具・補助・体調を確認し、痛みや不安があれば中止・相談しましょう。記録は画面内のみです。"}}
globalThis.TAIKU_APPARATUS_FOCUS={allowed,initial,valid,transition,view};
})();