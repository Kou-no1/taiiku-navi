"use strict";
const {test}=require("node:test"),assert=require("node:assert/strict"),fs=require("node:fs");
const expected=[
  {
    "path": "skills/mat-kaikyaku.html",
    "id": "mat-kaikyaku",
    "card": "m-open",
    "counts": {
      "steps": 5,
      "bodyPoints": 4,
      "checkPoints": 4,
      "rubric": 3,
      "advices": 2,
      "troubles": 2
    },
    "checkIds": [
      "roll",
      "open",
      "timing",
      "stand"
    ],
    "refUrls": [
      "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=84",
      "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=128"
    ]
  },
  {
    "path": "skills/mat-toritsu.html",
    "id": "mat-toritsu",
    "card": "m-balance",
    "counts": {
      "steps": 7,
      "bodyPoints": 4,
      "checkPoints": 4,
      "rubric": 3,
      "advices": 3,
      "troubles": 3
    },
    "checkIds": [
      "arms",
      "straight",
      "fingers",
      "stop"
    ],
    "refUrls": [
      "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=85",
      "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=129"
    ]
  },
  {
    "path": "skills/tetsubo-maemawari.html",
    "id": "tetsubo-maemawari",
    "card": "b-front",
    "counts": {
      "steps": 5,
      "bodyPoints": 4,
      "checkPoints": 4,
      "rubric": 3,
      "advices": 5,
      "troubles": 3
    },
    "checkIds": [
      "hold",
      "slow",
      "round",
      "landing"
    ],
    "refUrls": [
      "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=86",
      "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=87"
    ]
  },
  {
    "path": "skills/tetsubo-ashikake.html",
    "id": "tetsubo-ashikake",
    "card": "b-knee",
    "counts": {
      "steps": 6,
      "bodyPoints": 4,
      "checkPoints": 4,
      "rubric": 3,
      "advices": 4,
      "troubles": 3
    },
    "checkIds": [
      "hook",
      "swing",
      "back",
      "pull"
    ],
    "refUrls": [
      "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=86",
      "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=88",
      "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=130"
    ]
  },
  {
    "path": "skills/tetsubo-kuchuu.html",
    "id": "tetsubo-kuchuu",
    "card": "b-support",
    "counts": {
      "steps": 7,
      "bodyPoints": 4,
      "checkPoints": 4,
      "rubric": 3,
      "advices": 3,
      "troubles": 2
    },
    "checkIds": [
      "basic",
      "swing",
      "pull",
      "speed"
    ],
    "refUrls": [
      "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=130",
      "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=131"
    ]
  },
  {
    "path": "skills/tobibako-kaikyaku.html",
    "id": "tobibako-kaikyaku",
    "card": "v-open",
    "counts": {
      "steps": 6,
      "bodyPoints": 4,
      "checkPoints": 5,
      "rubric": 3,
      "advices": 3,
      "troubles": 2
    },
    "checkIds": [
      "jump",
      "hand",
      "open",
      "push",
      "land"
    ],
    "refUrls": [
      "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=88",
      "https://www.pref.kagoshima.jp/bb02/documents/97940_20220325113352-1.pdf#page=3"
    ]
  },
  {
    "path": "skills/tobibako-heikkyaku.html",
    "id": "tobibako-heikkyaku",
    "card": "v-tuck",
    "counts": {
      "steps": 6,
      "bodyPoints": 4,
      "checkPoints": 4,
      "rubric": 3,
      "advices": 2,
      "troubles": 2
    },
    "checkIds": [
      "jump",
      "hands",
      "pull",
      "land"
    ],
    "refUrls": [
      "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=88",
      "https://www.mext.go.jp/content/20240918-mxt_kyoiku01-100002607.pdf#page=132"
    ]
  }
];
function read(path){const h=fs.readFileSync(path,"utf8");const scripts=[...h.matchAll(/<script>([\s\S]*?)<\/script>/g)];assert.equal(scripts.length,1);let d;new Function("TaiikuSkill",scripts[0][1])({init:v=>d=v});return {h,d}}
test("all seven remaining legacy pages preserve record dimensions and valid links",()=>{require("../apparatus-data.js");for(const e of expected){const {h,d}=read(e.path);assert.equal(d.id,e.id);assert.deepEqual(d.checkPoints.map(x=>x.id),e.checkIds);for(const [k,v] of Object.entries(e.counts))assert.equal(d[k].length,v);assert(h.includes("../apparatus.html?skill="+e.card));assert(globalThis.TAIKU_APPARATUS.cards.some(c=>c.id===e.card));assert(h.includes("以前のチェック記録"));assert(h.includes("先生と安全を確認"));for(const url of e.refUrls)assert(h.includes(url));for(const s of d.steps){assert(s.title&&s.desc&&s.checkPoint);assert(Array.isArray(s.bodyTips));assert(!JSON.stringify(s).includes("${R("))}}});
test("specific technical corrections distinguish hand-assisted straddle roll, support rotation and tucked vault",()=>{const a=read(expected[0].path).d,b=read(expected[4].path).d,c=read(expected[5].path).d,d=read(expected[6].path).d,e=read(expected[3].path).d;assert(a.goal.includes("股の近く"));assert(a.checkPoints.some(x=>x.text.includes("両手を使う")));assert(b.goal.includes("支持姿勢から後方に回転"));assert(b.goal.includes("支持姿勢へ戻る"));assert(c.goal.includes("奥側に両手"));assert(c.checkPoints.some(x=>x.text.includes("奥側")));assert(d.goal.includes("足をかかえ込んで"));assert(e.goal.includes("前方回転"))});
test("no compulsory independent advanced practice, arbitrary height or repetition targets",()=>{for(const e of expected){const {d}=read(e.path),s=JSON.stringify(d);for(const bad of ["全力でいきおいよく","ひとりで空中","3秒以上止まれたら合格","10回連続","毎日10回","手をつかずに立ち上がります","おへそより少し低い高さ","友達や先生に腰を支えて","友達の背中を使って","段数を上げていきましょう","肩はばより少し広く"])assert(!s.includes(bad),e.id+" "+bad)}});
