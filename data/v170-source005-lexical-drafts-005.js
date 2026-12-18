'use strict';
// 29 runtime-verified reserve selections, provisional bilingual examples only.
const queue=require('./v170-source005-review-queue.js');
const source=new Map(queue.records.map(r=>[r.selectionId,r]));
const data=[
  [
    "N4S005B003-208",
    "enkatsu",
    "円滑",
    "smooth; trouble-free",
    "順利的；圓滿的",
    "会議は円滑に進みました。",
    "かいぎは えんかつに すすみました。",
    "The meeting proceeded smoothly.",
    "會議進行得很順利。"
  ],
  [
    "N4S005B003-209",
    "odayaka",
    "穏やか",
    "calm; gentle",
    "平靜的；溫和的",
    "今日は海が穏やかです。",
    "きょうは うみが おだやかです。",
    "The sea is calm today.",
    "今天海面很平靜。"
  ],
  [
    "N4S005B003-210",
    "hanayaka",
    "華やか",
    "gorgeous; festive",
    "華麗的；熱鬧的",
    "会場は華やかな花で飾られています。",
    "かいじょうは はなやかな はなで かざられて います。",
    "The venue is decorated with gorgeous flowers.",
    "會場以華麗的花朵裝飾。"
  ],
  [
    "N4S005B003-211",
    "kaikatsu",
    "快活",
    "cheerful; lively",
    "開朗的；活潑的",
    "彼女は快活な人です。",
    "かのじょは かいかつな ひとです。",
    "She is a cheerful person.",
    "她是個開朗的人。"
  ],
  [
    "N4S005B003-212",
    "kanketsu",
    "簡潔",
    "concise; succinct",
    "簡潔的；精簡的",
    "説明は簡潔にしてください。",
    "せつめいは かんけつに して ください。",
    "Please keep the explanation concise.",
    "請把說明寫得簡潔些。"
  ],
  [
    "N4S005B003-213",
    "yuruyaka",
    "緩やか",
    "gentle; gradual",
    "平緩的；緩慢的",
    "この道は緩やかな坂になっています。",
    "この みちは ゆるやかな さかに なって います。",
    "This road has a gentle slope.",
    "這條路是平緩的坡道。"
  ],
  [
    "N4S005B003-214",
    "katakuna",
    "頑な",
    "stubborn; obstinate",
    "固執的；頑固的",
    "彼は頑なに意見を変えませんでした。",
    "かれは かたくなに いけんを かえませんでした。",
    "He stubbornly refused to change his opinion.",
    "他固執地不肯改變意見。"
  ],
  [
    "N4S005B003-215",
    "oroka",
    "愚か",
    "foolish; unwise",
    "愚蠢的；不明智的",
    "同じ失敗を繰り返すのは愚かです。",
    "おなじ しっぱいを くりかえすのは おろかです。",
    "Repeating the same mistake is foolish.",
    "重複犯同樣的錯誤是不明智的。"
  ],
  [
    "N4S005B003-216",
    "karoyaka",
    "軽やか",
    "light; nimble",
    "輕盈的；輕快的",
    "彼女は軽やかな足取りで歩きました。",
    "かのじょは かろやかな あしどりで あるきました。",
    "She walked with a light step.",
    "她以輕快的步伐走著。"
  ],
  [
    "N4S005B003-217",
    "ichihayaku",
    "いち早く",
    "quickly; ahead of others",
    "搶先；迅速地",
    "彼はいち早く変化に気づきました。",
    "かれは いちはやく へんかに きづきました。",
    "He noticed the change before anyone else.",
    "他最先察覺到變化。"
  ],
  [
    "N4S005B003-218",
    "itsunomanika",
    "いつの間にか",
    "before one knows it",
    "不知不覺間",
    "いつの間にか雨がやんでいました。",
    "いつのまにか あめが やんで いました。",
    "The rain had stopped before I knew it.",
    "不知不覺間雨已經停了。"
  ],
  [
    "N4S005B003-219",
    "annojou",
    "案の定",
    "just as expected",
    "果然；不出所料",
    "案の定、電車は遅れていました。",
    "あんのじょう、でんしゃは おくれて いました。",
    "As expected, the train was delayed.",
    "果然，電車誤點了。"
  ],
  [
    "N4S005B003-220",
    "ikkini",
    "一気に",
    "in one go; all at once",
    "一口氣；一下子",
    "彼は水を一気に飲みました。",
    "かれは みずを いっきに のみました。",
    "He drank the water in one go.",
    "他一口氣喝完了水。"
  ],
  [
    "N4S005B003-221",
    "isseini",
    "一斉に",
    "all together; simultaneously",
    "同時地；一齊",
    "学生たちは一斉に立ち上がりました。",
    "がくせいたちは いっせいに たちあがりました。",
    "The students all stood up at once.",
    "學生們同時站了起來。"
  ],
  [
    "N4S005B003-222",
    "ichidoni",
    "一度に",
    "at one time; all at once",
    "一次；同時",
    "一度に全部覚える必要はありません。",
    "いちどに ぜんぶ おぼえる ひつようは ありません。",
    "You don't need to memorize everything at once.",
    "不需要一次把所有內容記住。"
  ],
  [
    "N4S005B003-223",
    "unyoku",
    "運良く",
    "luckily; fortunately",
    "幸運地；運氣好地",
    "運良く最後の席が空いていました。",
    "うんよく さいごの せきが あいて いました。",
    "Luckily, the last seat was available.",
    "幸好最後一個座位還空著。"
  ],
  [
    "N4S005B003-224",
    "karini",
    "仮に",
    "supposing; hypothetically",
    "假設；姑且",
    "仮に明日雨が降ったら、家にいます。",
    "かりに あした あめが ふったら、いえに います。",
    "Suppose it rains tomorrow; I'll stay home.",
    "假設明天下雨，我就待在家裡。"
  ],
  [
    "N4S005B003-225",
    "nanikato",
    "何かと",
    "in various ways; often",
    "各方面；動不動就",
    "引っ越しには何かとお金がかかります。",
    "ひっこしには なにかと おかねが かかります。",
    "Moving involves all sorts of expenses.",
    "搬家在各方面都需要花錢。"
  ],
  [
    "N4S005B003-226",
    "nanishiro",
    "何しろ",
    "after all; in any case",
    "畢竟；總之",
    "何しろ初めてなので緊張しています。",
    "なにしろ はじめてなので きんちょうして います。",
    "After all, it's my first time, so I'm nervous.",
    "畢竟是第一次，所以我很緊張。"
  ],
  [
    "N4S005B003-227",
    "nantomo",
    "何とも",
    "quite; indescribably; not at all",
    "實在；難以形容；完全不",
    "その景色は何とも美しいです。",
    "その けしきは なんとも うつくしいです。",
    "The scenery is indescribably beautiful.",
    "那片風景實在美得難以形容。"
  ],
  [
    "N4S005B003-228",
    "hatashite",
    "果たして",
    "indeed; as expected; really",
    "果真；究竟",
    "果たして彼は時間どおりに来るでしょうか。",
    "はたして かれは じかんどおりに くるでしょうか。",
    "Will he really arrive on time?",
    "他究竟會準時到嗎？"
  ],
  [
    "N4S005B003-229",
    "warito",
    "割と",
    "relatively; fairly",
    "相當；比較",
    "この問題は割と簡単でした。",
    "この もんだいは わりと かんたんでした。",
    "This problem was fairly easy.",
    "這道題目相當簡單。"
  ],
  [
    "N4S005B003-230",
    "kyuuni",
    "急に",
    "suddenly",
    "突然地",
    "急に雨が降り始めました。",
    "きゅうに あめが ふりはじめました。",
    "It suddenly started raining.",
    "突然開始下雨了。"
  ],
  [
    "N4S005B003-231",
    "shiite",
    "強いて",
    "forcibly; if one must",
    "勉強；硬要",
    "強いて一つ選ぶなら、こちらです。",
    "しいて ひとつ えらぶなら、こちらです。",
    "If I had to choose one, I'd choose this.",
    "如果硬要選一個，我會選這個。"
  ],
  [
    "N4S005B003-232",
    "osoruosoru",
    "恐る恐る",
    "timidly; fearfully",
    "戰戰兢兢地；小心翼翼地",
    "彼は恐る恐るドアを開けました。",
    "かれは おそるおそる ドアを あけました。",
    "He timidly opened the door.",
    "他戰戰兢兢地打開門。"
  ],
  [
    "N4S005B003-233",
    "kiwamete",
    "極めて",
    "extremely; exceedingly",
    "極其；非常",
    "これは極めて重要な問題です。",
    "これは きわめて じゅうような もんだいです。",
    "This is an extremely important issue.",
    "這是極其重要的問題。"
  ],
  [
    "N4S005B003-234",
    "kyokuryoku",
    "極力",
    "as much as possible",
    "盡可能；竭盡全力",
    "無駄を極力減らしてください。",
    "むだを きょくりょく へらして ください。",
    "Please reduce waste as much as possible.",
    "請盡可能減少浪費。"
  ],
  [
    "N4S005B003-235",
    "kimatte",
    "決まって",
    "invariably; always",
    "總是；必定",
    "彼は決まって朝七時に起きます。",
    "かれは きまって あさ しちじに おきます。",
    "He invariably gets up at seven in the morning.",
    "他總是在早上七點起床。"
  ],
  [
    "N4S005B003-236",
    "ganrai",
    "元来",
    "originally; by nature",
    "原本；本來",
    "この地域は元来静かな場所でした。",
    "この ちいきは がんらい しずかな ばしょでした。",
    "This area was originally a quiet place.",
    "這個地區原本是個安靜的地方。"
  ]
];
const records=Object.freeze(data.map(([selectionId,romaji,baseForm,en,zh,coreExampleJapanese,coreExampleKana,exampleEn,exampleZh])=>{
 const r=source.get(selectionId);if(!r)throw new Error('Unknown reserve selection '+selectionId);
 if(r.japanese!==baseForm)throw new Error('Headword mismatch '+selectionId);
 return Object.freeze({...r,romaji,baseForm,canonicalHeadword:r.japanese,
 meanings:Object.freeze({en,'zh-TW':zh}),coreExampleJapanese,coreExampleKana,
 coreExampleTranslations:Object.freeze({en:exampleEn,'zh-TW':exampleZh}),
 reviewNote:'Provisional: linguistic, orthographic, curriculum and example review pending.',
 status:'Draft',confidence:'Pending',curriculumDecision:'PENDING',orthographicDecision:'PENDING',registerDecision:'PENDING',sameKanaDecision:'PENDING',
 romajiValidated:false,bilingualReviewed:false,coreExampleReviewed:false,reviewerEvidence:'',eligibleForPromotion:false});
}));
module.exports=Object.freeze({draftSetId:'V170-SOURCE005-LEXICAL-DRAFT-005',reviewedCount:0,promotedCount:0,records});
