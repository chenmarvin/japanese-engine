'use strict';
const packets=require('./v170-review-packets.js');
const source=new Map(packets.prepare().records.map(p=>[p.selectionId,p]));
const data=[
  [
    66,
    "igai",
    "unexpected; surprising",
    "意外；出乎意料",
    "結果は意外でした。",
    "けっかは いがいでした。",
    "The result was unexpected.",
    "結果出乎意料。"
  ],
  [
    77,
    "utsusu",
    "move; transfer",
    "移動；轉移",
    "机を窓の近くに移しました。",
    "つくえを まどの ちかくに うつしました。",
    "I moved the desk near the window.",
    "我把桌子移到窗邊。"
  ],
  [
    78,
    "utsuru",
    "move; shift; transfer",
    "移動；轉移",
    "彼は別の部署に遷りました。",
    "かれは べつの ぶしょに うつりました。",
    "He transferred to another department.",
    "他調到另一個部門。"
  ],
  [
    97,
    "ha",
    "feather; wing",
    "羽毛；羽翼",
    "鳥の羽が地面に落ちています。",
    "とりの はが じめんに おちて います。",
    "A bird's feather is lying on the ground.",
    "地上掉了一根鳥羽毛。"
  ],
  [
    99,
    "ura",
    "bay; inlet; seashore",
    "海灣；海岸",
    "小さな浦に船が集まりました。",
    "ちいさな うらに ふねが あつまりました。",
    "Boats gathered in the small inlet.",
    "船隻聚集在小海灣。"
  ],
  [
    100,
    "un",
    "luck; fortune",
    "運氣；運勢",
    "今日は運がよかったです。",
    "きょうは うんが よかったです。",
    "I was lucky today.",
    "我今天運氣很好。"
  ],
  [
    101,
    "e",
    "feed; bait",
    "飼料；餌",
    "魚に餌をあげました。",
    "さかなに えを あげました。",
    "I gave food to the fish.",
    "我餵了魚。"
  ],
  [
    106,
    "eki",
    "liquid; fluid",
    "液體",
    "この液は透明です。",
    "この えきは とうめいです。",
    "This liquid is transparent.",
    "這種液體是透明的。"
  ],
  [
    109,
    "sono",
    "garden; cultivated land",
    "園地；園圃",
    "その園には花が咲いています。",
    "その そのには はなが さいて います。",
    "Flowers are blooming in that garden.",
    "那座園子裡開著花。"
  ],
  [
    110,
    "sou",
    "follow; run along",
    "沿著；順著",
    "川に沿う道を歩きました。",
    "かわに そう みちを あるきました。",
    "I walked along the road that follows the river.",
    "我沿著河邊的道路走。"
  ],
  [
    112,
    "oku",
    "interior; inner part",
    "深處；裡面",
    "部屋の奥に棚があります。",
    "へやの おくに たなが あります。",
    "There is a shelf at the back of the room.",
    "房間深處有一個架子。"
  ],
  [
    116,
    "kimi",
    "egg yolk",
    "蛋黃",
    "卵の黄身を取り出します。",
    "たまごの きみを とりだします。",
    "I take out the egg yolk.",
    "我把蛋黃取出來。"
  ],
  [
    118,
    "sagaru",
    "go down; fall",
    "下降；下垂",
    "気温が急に下がりました。",
    "きおんが きゅうに さがりました。",
    "The temperature suddenly dropped.",
    "氣溫突然下降了。"
  ],
  [
    125,
    "kami",
    "add an element; take into account",
    "加入考量；添加",
    "安全性を加味して計画します。",
    "あんぜんせいを かみして けいかくします。",
    "We plan while taking safety into account.",
    "我們將安全性納入考量來規劃。"
  ],
  [
    129,
    "kaji",
    "housework; household chores",
    "家務",
    "週末は家事をします。",
    "しゅうまつは かじを します。",
    "I do housework on weekends.",
    "我週末做家事。"
  ],
  [
    133,
    "kayou",
    "popular song; singing",
    "歌謠；歌曲",
    "祖父は昔の歌謡が好きです。",
    "そふは むかしの かようが すきです。",
    "My grandfather likes old popular songs.",
    "祖父喜歡以前的流行歌曲。"
  ],
  [
    134,
    "kayou",
    "Tuesday (abbreviation)",
    "星期二（簡稱）",
    "火曜の午後に会いましょう。",
    "かようの ごごに あいましょう。",
    "Let's meet on Tuesday afternoon.",
    "我們星期二下午見面吧。"
  ],
  [
    136,
    "kachou",
    "flowers and birds",
    "花鳥",
    "この絵には花鳥が描かれています。",
    "この えには かちょうが えがかれて います。",
    "Flowers and birds are depicted in this painting.",
    "這幅畫描繪了花鳥。"
  ],
  [
    140,
    "kata",
    "excess; overabundance",
    "過多；過量",
    "塩分の過多に注意してください。",
    "えんぶんの かたに ちゅういして ください。",
    "Please be careful about excessive salt intake.",
    "請注意鹽分攝取過多。"
  ],
  [
    142,
    "kado",
    "excess; immoderation",
    "過度",
    "過度な運動は避けてください。",
    "かどな うんどうは さけて ください。",
    "Please avoid excessive exercise.",
    "請避免過度運動。"
  ],
  [
    147,
    "kaisha",
    "company; corporation",
    "公司",
    "兄は小さな会社で働いています。",
    "あには ちいさな かいしゃで はたらいて います。",
    "My older brother works at a small company.",
    "哥哥在一家小公司工作。"
  ],
  [
    155,
    "akeru",
    "open; make space",
    "打開；騰出",
    "窓を空けてください。",
    "まどを あけて ください。",
    "Please open the window.",
    "請把窗戶打開。"
  ],
  [
    160,
    "seki",
    "cough",
    "咳嗽",
    "夜になると咳が出ます。",
    "よるに なると せきが でます。",
    "I cough at night.",
    "到了晚上我就會咳嗽。"
  ]
];
const records=Object.freeze(data.map(([number,romaji,en,zh,coreExampleJapanese,coreExampleKana,exampleEn,exampleZh])=>{
 const selectionId='V170S005D'+String(number).padStart(6,'0');
 const packet=source.get(selectionId);if(!packet)throw new Error('Missing authoritative discovery '+selectionId);
 const r=packet.source;
 return Object.freeze({selectionId,sourceEntryId:r.entryId,japanese:r.japanese,kana:r.kana,
  sourcePosEvidence:Object.freeze([...r.posEvidence]),romaji,baseForm:r.japanese,canonicalHeadword:r.japanese,
  meanings:Object.freeze({en,'zh-TW':zh}),coreExampleJapanese,coreExampleKana,
  coreExampleTranslations:Object.freeze({en:exampleEn,'zh-TW':exampleZh}),
  reviewNote:'Provisional discovery draft: confirm distinct lexical sense, orthography and curriculum suitability.'+(number===136?' Provisional example-kana repair: 描かれています is えがかれています, derived through CF011 passive and CF009 te-form. Dictionary: https://kotobank.jp/word/%E6%8F%8F%E3%81%8F-444016 (accessed 2026-10-19). Independent example review remains pending.':''),
  status:'Draft',confidence:'Pending',curriculumDecision:'PENDING',orthographicDecision:'PENDING',registerDecision:'PENDING',sameKanaDecision:'PENDING',
  romajiValidated:false,bilingualReviewed:false,coreExampleReviewed:false,reviewerEvidence:'',eligibleForPromotion:false});
}));
module.exports=Object.freeze({draftSetId:'V170-DISCOVERY-LEXICAL-DRAFT-002',reviewedCount:0,promotedCount:0,records});
