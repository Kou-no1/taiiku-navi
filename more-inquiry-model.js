(()=>{"use strict";
const TOPICS={
  "more-b01": [
    "挨拶・礼法",
    "相手の尊重",
    "安全への配慮"
  ],
  "more-b02": [
    "柔道の文化",
    "受け身を学ぶ意味",
    "専門指導者の安全確認"
  ],
  "more-b03": [
    "礼法の役割",
    "用具点検の意味",
    "相手への配慮"
  ],
  "more-b04": [
    "伝統と歴史",
    "礼法・ルール",
    "活動場所の安全"
  ],
  "more-b05": [
    "型の文化的な意味",
    "歴史・伝統",
    "対人活動での尊重"
  ],
  "more-b06": [
    "用具の文化的な役割",
    "礼法",
    "他の武道との共通点"
  ],
  "more-b07": [
    "伝統的な所作",
    "礼法の意味",
    "資料で学ぶ文化"
  ],
  "more-b08": [
    "歴史と考え方",
    "相手への尊重",
    "他の武道との共通点"
  ],
  "more-b09": [
    "伝統と理念",
    "仲間と学ぶ意味",
    "相手への尊重"
  ],
  "more-b10": [
    "名称と歴史",
    "礼法",
    "他の武道との共通点"
  ],
  "more-b11": [
    "映像から分かる事実",
    "安全への配慮",
    "相手への尊重"
  ],
  "more-b12": [
    "文化・歴史",
    "礼法の共通点",
    "資料から分かる違い"
  ],
  "more-h01": [
    "架空の一日の運動・食事",
    "休養・睡眠",
    "続けやすい生活の工夫"
  ],
  "more-h02": [
    "教室の明るさ",
    "換気・空気",
    "環境を改善する方法"
  ],
  "more-h03": [
    "成長の時期の違い",
    "個人差を尊重する言葉",
    "一般的な資料から分かること"
  ],
  "more-h04": [
    "一般的な体の変化",
    "変化の時期の個人差",
    "自分と他者の尊重"
  ],
  "more-h05": [
    "架空の生活例",
    "食事・運動・休養の関係",
    "無理なく続けられる工夫"
  ],
  "more-h06": [
    "架空の気持ちと体の場面",
    "安心できる行動",
    "相談先の選択"
  ],
  "more-h07": [
    "架空の悩みの場面",
    "相談できる大人・場所",
    "一人で抱え込まない工夫"
  ],
  "more-h08": [
    "架空の危険な行動",
    "環境の危険",
    "行動と環境を変える工夫"
  ],
  "more-h09": [
    "けがを知らせる意味",
    "大人への連絡",
    "先生・養護教諭の役割"
  ],
  "more-h10": [
    "資料で示される要因",
    "予防の組み合わせ",
    "学校や生活環境の工夫"
  ],
  "more-h11": [
    "架空の誘いの場面",
    "断る・離れる選択",
    "信頼できる大人への相談"
  ],
  "more-h12": [
    "自治体の取組",
    "学校や地域の役割",
    "個人と社会の協力"
  ],
  "more-h13": [
    "架空の生活習慣",
    "生活環境との関係",
    "無理なく続けられる工夫"
  ],
  "more-h14": [
    "発達の一般的な特徴",
    "時期・速さの個人差",
    "人を比べて優劣を決めない理由"
  ],
  "more-h15": [
    "一般的な科学的資料",
    "発達の個人差",
    "体と意思の尊重"
  ],
  "more-h16": [
    "架空のストレス場面",
    "休息・相談の選択",
    "相談を支える環境"
  ],
  "more-h17": [
    "資料で示される複数の要因",
    "予防や早期発見を支える取組",
    "個人だけに責任を負わせない考え方"
  ],
  "more-h18": [
    "架空の誘いの場面",
    "断る・離れる・相談する選択",
    "相談しやすい環境"
  ],
  "more-h19": [
    "架空の事故・災害の環境",
    "人の行動との関係",
    "危険を伝える相手"
  ],
  "more-h20": [
    "救命の学習資料",
    "助けを呼ぶ役割",
    "専門指導者と学ぶ意味"
  ],
  "more-h21": [
    "資料に示される感染の要因",
    "予防の組み合わせ",
    "公的情報の確かめ方"
  ],
  "more-h22": [
    "保健・医療機関の役割",
    "医薬品の一般的な情報",
    "薬剤師・医療者への相談"
  ],
  "more-h23": [
    "架空の暑い日の環境",
    "体調への配慮",
    "活動を中止・相談する判断"
  ],
  "more-h24": [
    "水・空気の衛生",
    "廃棄物管理",
    "地域や社会の取組"
  ],
  "more-t01": [
    "運動の楽しさ",
    "交流・達成",
    "勝敗以外の価値"
  ],
  "more-t02": [
    "する・みる・支える・知る",
    "役割の違い",
    "それぞれの価値"
  ],
  "more-t03": [
    "参加する人の違い",
    "用具・環境の工夫",
    "楽しみ方の選択"
  ],
  "more-t04": [
    "体・心・交流",
    "活動の目的",
    "運動量以外の価値"
  ],
  "more-t05": [
    "観察した事実",
    "課題を選ぶ根拠",
    "試す・振り返る工夫"
  ],
  "more-t06": [
    "用具・環境",
    "体調・休息",
    "中止や相談の判断"
  ],
  "more-t07": [
    "地域のスポーツ文化",
    "生活との関わり",
    "文化が受け継がれる理由"
  ],
  "more-t08": [
    "大会の公式資料",
    "文化・教育・交流",
    "競技以外の価値"
  ],
  "more-t09": [
    "参加しにくい条件",
    "ルール・用具・役割の変更",
    "違いを尊重する方法"
  ]
};

const D=globalThis.TAIKU_MORE,FIELDS=[{id:"fact",label:"資料から分かったこと",prompt:"資料に書かれていたことや、架空の場面で確認できた事実を整理する。"},{id:"idea",label:"自分の考えと理由",prompt:"その事実をもとに考えたことを書く。資料の事実とは区別する。"},{id:"question",label:"まだ確かめたいこと",prompt:"分からない点や次に調べることを考える。"}],LIMIT=220;
const card=id=>D.cards.find(c=>c.id===id&&Object.hasOwn(TOPICS,id)),by=(a,id)=>a.find(x=>x.id===id),sourceIds=c=>[...new Set(c.sourceIds)].filter(id=>Object.hasOwn(D.sources,id));
function targets(){return Object.keys(TOPICS)}
function has(id){return !!card(id)}
function initial(id){const c=card(id);if(!c)throw Error("探究教材が不正です");return {card:id,focus:0,source:null,notes:{fact:"",idea:"",question:""},checked:[],compare:null}}
function valid(s){if(!s||!card(s.card)||!Number.isInteger(s.focus)||s.focus<0||s.focus>2)return false;const c=card(s.card),fields=FIELDS.map(f=>f.id);if(!(s.source===null||sourceIds(c).includes(s.source))||!s.notes||Object.keys(s.notes).length!==fields.length||!fields.every(id=>typeof s.notes[id]==="string"&&s.notes[id].length<=LIMIT)||!Array.isArray(s.checked)||new Set(s.checked).size!==s.checked.length||s.checked.some(id=>!fields.includes(id)))return false;return s.compare===null||(c.domain==="martial"&&s.compare!==s.card&&/^more-b0[2-9]$|^more-b10$/.test(s.compare)&&!!card(s.compare))}
function transition(s,a){if(!valid(s)||!a)throw Error("探究ノートの状態が不正です");switch(a.type){
case "focus":if(!Number.isInteger(a.value)||a.value<0||a.value>2)throw Error("観点が不正です");return a.value===s.focus?s:{...s,focus:a.value,checked:[]};
case "source":if(a.value!==null&&!sourceIds(card(s.card)).includes(a.value))throw Error("資料が不正です");return a.value===s.source?s:{...s,source:a.value,checked:s.checked.filter(x=>x!=="fact")};
case "note":if(!by(FIELDS,a.id)||typeof a.value!=="string"||a.value.length>LIMIT)throw Error("記録が不正です");return {...s,notes:{...s.notes,[a.id]:a.value},checked:s.checked.filter(x=>x!==a.id)};
case "check":if(!by(FIELDS,a.id)||typeof a.checked!=="boolean")throw Error("確認項目が不正です");return {...s,checked:FIELDS.map(f=>f.id).filter(id=>id===a.id?a.checked:s.checked.includes(id))};
case "compare":if(card(s.card).domain!=="martial"||a.value===s.card||!(/^more-b0[2-9]$|^more-b10$/.test(a.value)||a.value===null))throw Error("比較対象が不正です");return a.value===s.compare?s:{...s,compare:a.value,checked:[]};
case "reset":return initial(s.card);default:throw Error("操作が不正です")}}
function view(s){if(!valid(s))throw Error("探究ノートの状態が不正です");const c=card(s.card),sources=sourceIds(c).map(id=>({id,title:D.sources[id].title,url:D.sources[id].url})),scenario=D.questions.find(q=>q.cardId===c.id)||null,compare=s.compare?card(s.compare):null;return {title:c.title,domain:c.domain,grades:[...c.grades],observation:c.observe,question:c.question,practice:c.practice,topics:[...TOPICS[c.id]],focus:TOPICS[c.id][s.focus],sources,selectedSource:by(sources,s.source)||null,fields:FIELDS.map(f=>({...f,value:s.notes[f.id],checked:s.checked.includes(f.id)})),compareOptions:c.domain==="martial"?D.cards.filter(v=>(/^more-b0[2-9]$|^more-b10$/.test(v.id))&&v.id!==c.id).map(v=>({id:v.id,title:v.title,observe:v.observe})):[],compare:compare?{title:compare.title,observe:compare.observe,question:compare.question}:null,scenarioId:scenario?.id||null,notice:c.domain==="health"?"架空の事例や一般的な資料だけを使います。自分や友達の病歴、体の数値、個人的な経験、名前は入力しないでください。診断や治療を行う教材ではありません。":c.domain==="martial"?"文化・礼法・相手の尊重を資料で調べる教材です。用具の使い方、技の実演や独習は扱いません。":"資料で分かることと自分の考えを分け、得意不得意だけで人を評価しないようにします。",common:"選んだ資料を実際に確認してから記録してください。資料の選択や確認チェックは、内容の正しさや技能を判定しません。記録は画面内だけで、閉じると消えます。"}}
globalThis.TAIKU_MORE_INQUIRY={targets,has,initial,valid,transition,view,LIMIT};
})();