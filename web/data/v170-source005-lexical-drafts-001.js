'use strict';

// Human-review drafts based on existing Source005 Batch004 selections.
// No reviewer sign-off is claimed; no Master Vocabulary mutation occurs.
// All linguistic fields remain provisional until checked and approved.
const queue = require('./v170-source005-review-queue.js');
const lookup = new Map(queue.records.map(r => [r.selectionId,r]));
function draft(selectionId,fields) {
  const source=lookup.get(selectionId);
  if(!source) throw new Error('Missing controlled selection: '+selectionId);
  return Object.freeze({
    ...source,
    ...fields,
    status:'Draft',
    confidence:'Pending',
    curriculumDecision:'PENDING',
    orthographicDecision:'PENDING',
    registerDecision:'PENDING',
    sameKanaDecision:'PENDING',
    romajiValidated:false,
    bilingualReviewed:false,
    coreExampleReviewed:false,
    reviewerEvidence:'',
    eligibleForPromotion:false
  });
}
const records=Object.freeze([
  draft('N4S005B004R010',{
    romaji:'obake',
    baseForm:'お化け',
    canonicalHeadword:'お化け',
    meanings:Object.freeze({en:'ghost; apparition', 'zh-TW':'鬼怪；幽靈'}),
    reviewNote:'Draft: verify curriculum fit, lexical sense and usage before acceptance.',
    coreExampleJapanese:'子どもはお化けの話を聞きました。',
    coreExampleKana:'こどもは おばけの はなしを ききました。',
    coreExampleTranslations:Object.freeze({
      en:'The child listened to a ghost story.',
      'zh-TW':'孩子聽了一個鬼故事。'
    })
  }),
  draft('N4S005B004R017',{
    romaji:'okonomiyaki',
    baseForm:'お好み焼き',
    canonicalHeadword:'お好み焼き',
    meanings:Object.freeze({en:'okonomiyaki; Japanese savory pancake','zh-TW':'大阪燒；日式鹹煎餅'}),
    reviewNote:'Draft: verify food terminology, register, and curriculum level.',
    coreExampleJapanese:'昼ご飯にお好み焼きを食べました。',
    coreExampleKana:'ひるごはんに おこのみやきを たべました。',
    coreExampleTranslations:Object.freeze({en:'I ate okonomiyaki for lunch.','zh-TW':'我午餐吃了大阪燒。'})
  }),
  draft('N4S005B004R023',{
    romaji:'oshibori',
    baseForm:'お絞り',
    canonicalHeadword:'お絞り',
    meanings:Object.freeze({en:'moistened hand towel served at a restaurant','zh-TW':'濕毛巾；餐前擦手巾'}),
    reviewNote:'Draft: verify restaurant-context usage and orthographic form.',
    coreExampleJapanese:'店員がお絞りを持ってきました。',
    coreExampleKana:'てんいんが おしぼりを もってきました。',
    coreExampleTranslations:Object.freeze({en:'The server brought a hand towel.','zh-TW':'店員拿來了擦手巾。'})
  }),
  draft('N4S005B004R025',{
    romaji:'osan',
    baseForm:'お産',
    canonicalHeadword:'お産',
    meanings:Object.freeze({en:'childbirth; giving birth','zh-TW':'分娩；生產'}),
    reviewNote:'Draft: verify lexical register and whether this sense fits the curriculum.',
    coreExampleJapanese:'お産のために病院へ行きました。',
    coreExampleKana:'おさんの ために びょういんへ いきました。',
    coreExampleTranslations:Object.freeze({en:'She went to the hospital to give birth.','zh-TW':'她為了生產去了醫院。'})
  }),
  draft('N4S005B004R033',{
    romaji:'otsukai',
    baseForm:'お使い',
    canonicalHeadword:'お使い',
    meanings:Object.freeze({en:'errand; going on an errand','zh-TW':'跑腿；辦事'}),
    reviewNote:'Draft: distinguish errand sense from messenger and other dictionary senses.',
    coreExampleJapanese:'母に頼まれてお使いに行きました。',
    coreExampleKana:'ははに たのまれて おつかいに いきました。',
    coreExampleTranslations:Object.freeze({en:'I went on an errand for my mother.','zh-TW':'我受媽媽所託出去跑腿。'})
  }),
  draft('N4S005B004R040',{
    romaji:"okosama",baseForm:"お子様",canonicalHeadword:"お子様",
    meanings:Object.freeze({en:"child (polite reference to someone else's child)",'zh-TW':"孩子（敬稱）"}),
    reviewNote:"Draft: Check respectful reference and distinction from 子ども.",
    coreExampleJapanese:"お子様は何歳ですか。",coreExampleKana:"おこさまは なんさいですか。",
    coreExampleTranslations:Object.freeze({en:"How old is your child?",'zh-TW':"請問您的孩子幾歲？"})
  }),
  draft('N4S005B004R051',{
    romaji:"omae",baseForm:"お前",canonicalHeadword:"お前",
    meanings:Object.freeze({en:"you (very informal; potentially rude)",'zh-TW':"你（非常隨便，可能失禮）"}),
    reviewNote:"Draft: Register-sensitive; may be rude outside close relationships or fictional dialogue.",
    coreExampleJapanese:"お前も来るのか。",coreExampleKana:"おまえも くるのか。",
    coreExampleTranslations:Object.freeze({en:"Are you coming too? (very informal)",'zh-TW':"你也要來嗎？（非常隨便的說法）"})
  }),
  draft('N4S005B004R054',{
    romaji:"ofukuro",baseForm:"お袋",canonicalHeadword:"お袋",
    meanings:Object.freeze({en:"my mother (informal)",'zh-TW':"我媽（非正式說法）"}),
    reviewNote:"Draft: Check familiar register and speaker-specific nuance.",
    coreExampleJapanese:"お袋は元気です。",coreExampleKana:"おふくろは げんきです。",
    coreExampleTranslations:Object.freeze({en:"My mom is doing well.",'zh-TW':"我媽身體很好。"})
  }),
  draft('N4S005B004R058',{
    romaji:"otenki",baseForm:"お天気",canonicalHeadword:"お天気",
    meanings:Object.freeze({en:"weather (polite or familiar form)",'zh-TW':"天氣（較客氣或親切的說法）"}),
    reviewNote:"Draft: Review relationship with 天気 and natural conversational usage.",
    coreExampleJapanese:"今日はお天気がいいですね。",coreExampleKana:"きょうは おてんきが いいですね。",
    coreExampleTranslations:Object.freeze({en:"The weather is nice today, isn't it?",'zh-TW':"今天天氣真好，對吧？"})
  }),
  draft('N4S005B004R068',{
    romaji:"shikujiru",baseForm:"しくじる",canonicalHeadword:"しくじる",
    meanings:Object.freeze({en:"to blunder; to mess up",'zh-TW':"搞砸；失誤"}),
    reviewNote:"Draft: Verify colloquial tone and verb conjugation class.",
    coreExampleJapanese:"大事な試験でしくじるのはつらいです。",coreExampleKana:"だいじな しけんで しくじるのは つらいです。",
    coreExampleTranslations:Object.freeze({en:"It's painful to mess up on an important exam.",'zh-TW':"在重要的考試中失誤令人難受。"})
  }),
  draft('N4S005B004R069',{
    romaji:"shagamu",baseForm:"しゃがむ",canonicalHeadword:"しゃがむ",
    meanings:Object.freeze({en:"to squat; to crouch",'zh-TW':"蹲下"}),
    reviewNote:"Draft: Verify physical-posture sense and verb class.",
    coreExampleJapanese:"子どもは道でしゃがむことがあります。",coreExampleKana:"こどもは みちで しゃがむことが あります。",
    coreExampleTranslations:Object.freeze({en:"Children sometimes crouch down on the road.",'zh-TW':"孩子有時會在路上蹲下來。"})
  }),
  draft('N4S005B004R070',{
    romaji:"zurasu",baseForm:"ずらす",canonicalHeadword:"ずらす",
    meanings:Object.freeze({en:"to shift; to move out of position",'zh-TW':"挪動；錯開"}),
    reviewNote:"Draft: Contrast transitive ずらす with intransitive ずれる.",
    coreExampleJapanese:"椅子を少しずらす必要があります。",coreExampleKana:"いすを すこし ずらす ひつようが あります。",
    coreExampleTranslations:Object.freeze({en:"We need to move the chair a little.",'zh-TW':"需要把椅子稍微挪一下。"})
  }),
  draft('N4S005B004R071',{
    romaji:"segamu",baseForm:"せがむ",canonicalHeadword:"せがむ",
    meanings:Object.freeze({en:"to pester; to beg repeatedly",'zh-TW':"央求；纏著要求"}),
    reviewNote:"Draft: Verify request intensity and context.",
    coreExampleJapanese:"子どもがお菓子をせがむことがあります。",coreExampleKana:"こどもが おかしを せがむことが あります。",
    coreExampleTranslations:Object.freeze({en:"Children sometimes beg for sweets.",'zh-TW':"孩子有時會纏著要糖果。"})
  }),
  draft('N4S005B004R084',{
    romaji:"saboru",baseForm:"サボる",canonicalHeadword:"サボる",
    meanings:Object.freeze({en:"to slack off; to skip work or class",'zh-TW':"偷懶；翹課"}),
    reviewNote:"Draft: Colloquial verb with katakana stem; check usage and conjugation.",
    coreExampleJapanese:"授業をサボるのはよくありません。",coreExampleKana:"じゅぎょうを サボるのは よくありません。",
    coreExampleTranslations:Object.freeze({en:"Skipping class is not good.",'zh-TW':"翹課是不好的。"})
  }),
  draft('N4S005B004R089',{
    romaji:"atsukau",baseForm:"扱う",canonicalHeadword:"扱う",
    meanings:Object.freeze({en:"to handle; to deal with",'zh-TW':"處理；對待"}),
    reviewNote:"Draft: Check business-use sense and conjugation.",
    coreExampleJapanese:"この店は古い本を扱う店です。",coreExampleKana:"この みせは ふるい ほんを あつかう みせです。",
    coreExampleTranslations:Object.freeze({en:"This shop deals in old books.",'zh-TW':"這是一家經營舊書的店。"})
  }),
  draft('N4S005B004R099',{
    romaji:"zureru",baseForm:"ずれる",canonicalHeadword:"ずれる",
    meanings:Object.freeze({en:"to slip out of position; to be misaligned",'zh-TW':"偏移；錯位"}),
    reviewNote:"Draft: Contrast intransitive ずれる with transitive ずらす.",
    coreExampleJapanese:"時計の針がずれることがあります。",coreExampleKana:"とけいの はりが ずれることが あります。",
    coreExampleTranslations:Object.freeze({en:"Clock hands sometimes become misaligned.",'zh-TW':"時鐘的指針有時會偏移。"})
  }),
  draft('N4S005B004R100',{
    romaji:"bateru",baseForm:"ばてる",canonicalHeadword:"ばてる",
    meanings:Object.freeze({en:"to be exhausted; to wear out",'zh-TW':"累垮；筋疲力盡"}),
    reviewNote:"Draft: Check colloquial register and てしまう construction.",
    coreExampleJapanese:"暑い日はすぐばてることがあります。",coreExampleKana:"あつい ひは すぐ ばてることが あります。",
    coreExampleTranslations:Object.freeze({en:"On hot days I sometimes get exhausted quickly.",'zh-TW':"天熱時我有時很快就累垮了。"})
  }),
  draft('N4S005B004R101',{
    romaji:"bareru",baseForm:"ばれる",canonicalHeadword:"ばれる",
    meanings:Object.freeze({en:"to be found out; to be exposed",'zh-TW':"敗露；被發現"}),
    reviewNote:"Draft: Verify passive-like meaning without misclassifying as passive inflection.",
    coreExampleJapanese:"秘密がばれるのは困ります。",coreExampleKana:"ひみつが ばれるのは こまります。",
    coreExampleTranslations:Object.freeze({en:"It would be troublesome if the secret came out.",'zh-TW':"秘密曝光會很麻煩。"})
  }),
  draft('N4S005B004R102',{
    romaji:"boyakeru",baseForm:"ぼやける",canonicalHeadword:"ぼやける",
    meanings:Object.freeze({en:"to become blurred; to be out of focus",'zh-TW':"模糊不清"}),
    reviewNote:"Draft: Verify stative ～ている usage and verb class.",
    coreExampleJapanese:"写真がぼやけることがあります。",coreExampleKana:"しゃしんが ぼやけることが あります。",
    coreExampleTranslations:Object.freeze({en:"Photos sometimes turn out blurry.",'zh-TW':"照片有時會變得模糊。"})
  }),
  draft('N4S005B004R085',{
    romaji:"awaremu",baseForm:"哀れむ",canonicalHeadword:"哀れむ",
    meanings:Object.freeze({en:"to pity; to feel compassion for",'zh-TW':"憐憫；同情"}),
    reviewNote:'Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.',
    coreExampleJapanese:"人を哀れむだけでは十分ではありません。",coreExampleKana:"ひとを あわれむだけでは じゅうぶんでは ありません。",
    coreExampleTranslations:Object.freeze({en:"Simply pitying someone is not enough.",'zh-TW':"光是同情別人還不夠。"})
  }),
  draft('N4S005B004R090',{
    romaji:"kakou",baseForm:"囲う",canonicalHeadword:"囲う",
    meanings:Object.freeze({en:"to enclose; to surround",'zh-TW':"圍住；圈起來"}),
    reviewNote:'Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.',
    coreExampleJapanese:"庭を囲うために柵を作りました。",coreExampleKana:"にわを かこうために さくを つくりました。",
    coreExampleTranslations:Object.freeze({en:"We built a fence to enclose the garden.",'zh-TW':"我們為了圍住庭院而做了柵欄。"})
  }),
  draft('N4S005B004R108',{
    romaji:"naeru",baseForm:"萎える",canonicalHeadword:"萎える",
    meanings:Object.freeze({en:"to lose strength or motivation",'zh-TW':"失去力氣；意志消沉"}),
    reviewNote:'Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.',
    coreExampleJapanese:"失敗すると気持ちが萎えることがあります。",coreExampleKana:"しっぱいすると きもちが なえることが あります。",
    coreExampleTranslations:Object.freeze({en:"Failure can sometimes sap your motivation.",'zh-TW':"失敗有時會使人意志消沉。"})
  }),
  draft('N4S005B004R109',{
    romaji:"shioreru",baseForm:"萎れる",canonicalHeadword:"萎れる",
    meanings:Object.freeze({en:"to wilt; to droop",'zh-TW':"枯萎；凋謝"}),
    reviewNote:'Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.',
    coreExampleJapanese:"花が萎れる前に水をあげましょう。",coreExampleKana:"はなが しおれるまえに みずを あげましょう。",
    coreExampleTranslations:Object.freeze({en:"Let's water the flowers before they wilt.",'zh-TW':"趁花枯萎之前澆水吧。"})
  }),
  draft('N4S005B004R112',{
    romaji:"afureru",baseForm:"溢れる",canonicalHeadword:"溢れる",
    meanings:Object.freeze({en:"to overflow; to brim over",'zh-TW':"溢出；滿溢"}),
    reviewNote:'Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.',
    coreExampleJapanese:"川から水が溢れることがあります。",coreExampleKana:"かわから みずが あふれることが あります。",
    coreExampleTranslations:Object.freeze({en:"Water sometimes overflows from the river.",'zh-TW':"河水有時會溢出。"})
  }),
  draft('N4S005B004R118',{
    romaji:"kakureru",baseForm:"隠れる",canonicalHeadword:"隠れる",
    meanings:Object.freeze({en:"to hide; to take cover",'zh-TW':"躲藏；藏起來"}),
    reviewNote:'Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.',
    coreExampleJapanese:"猫は机の下に隠れるのが好きです。",coreExampleKana:"ねこは つくえの したに かくれるのが すきです。",
    coreExampleTranslations:Object.freeze({en:"The cat likes hiding under the desk.",'zh-TW':"貓喜歡躲在桌子底下。"})
  }),
  draft('N4S005B004R120',{
    romaji:"oshitsukeru",baseForm:"押し付ける",canonicalHeadword:"押し付ける",
    meanings:Object.freeze({en:"to press against; to impose on someone",'zh-TW':"壓住；強加於人"}),
    reviewNote:'Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.',
    coreExampleJapanese:"自分の考えを人に押し付けるべきではありません。",coreExampleKana:"じぶんの かんがえを ひとに おしつけるべきでは ありません。",
    coreExampleTranslations:Object.freeze({en:"You should not impose your ideas on others.",'zh-TW':"不應該把自己的想法強加於人。"})
  }),
  draft('N4S005B004R148',{
    romaji:"kitsui",baseForm:"きつい",canonicalHeadword:"きつい",
    meanings:Object.freeze({en:"tough; strenuous; tight",'zh-TW':"辛苦的；緊的"}),
    reviewNote:'Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.',
    coreExampleJapanese:"この靴は少しきついです。",coreExampleKana:"この くつは すこし きついです。",
    coreExampleTranslations:Object.freeze({en:"These shoes are a little tight.",'zh-TW':"這雙鞋有點緊。"})
  }),
  draft('N4S005B004R149',{
    romaji:"gikochinai",baseForm:"ぎこちない",canonicalHeadword:"ぎこちない",
    meanings:Object.freeze({en:"awkward; stiff; unnatural",'zh-TW':"生硬的；不自然的"}),
    reviewNote:'Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.',
    coreExampleJapanese:"初めての会話はぎこちないものでした。",coreExampleKana:"はじめての かいわは ぎこちないものでした。",
    coreExampleTranslations:Object.freeze({en:"Our first conversation was awkward.",'zh-TW':"我們第一次交談有點生硬。"})
  }),
  draft('N4S005B004R153',{
    romaji:"shindoi",baseForm:"しんどい",canonicalHeadword:"しんどい",
    meanings:Object.freeze({en:"exhausting; tiring",'zh-TW':"疲累的；吃力的"}),
    reviewNote:'Draft: verify lexical sense, register, morphology, and curriculum fit against Source005.',
    coreExampleJapanese:"今日は仕事がしんどいです。",coreExampleKana:"きょうは しごとが しんどいです。",
    coreExampleTranslations:Object.freeze({en:"Work is exhausting today.",'zh-TW':"今天工作很累。"})
  }),
  draft('N4S005B004R095',{
    romaji:"nasu",baseForm:"成す",canonicalHeadword:"成す",
    meanings:Object.freeze({en:"to accomplish; to form",'zh-TW':"完成；構成"}),
    reviewNote:'Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.',
    coreExampleJapanese:"大きな仕事を成すには時間が必要です。",coreExampleKana:"おおきな しごとを なすには じかんが ひつようです。",
    coreExampleTranslations:Object.freeze({en:"Accomplishing a major task takes time.",'zh-TW':"完成大事業需要時間。"})
  }),
  draft('N4S005B004R113',{
    romaji:"hikareru",baseForm:"惹かれる",canonicalHeadword:"惹かれる",
    meanings:Object.freeze({en:"to be attracted to; to be charmed by",'zh-TW':"被吸引；著迷"}),
    reviewNote:'Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.',
    coreExampleJapanese:"彼女の考え方に惹かれる人は多いです。",coreExampleKana:"かのじょの かんがえかたに ひかれる ひとは おおいです。",
    coreExampleTranslations:Object.freeze({en:"Many people are drawn to her way of thinking.",'zh-TW':"很多人被她的思考方式吸引。"})
  }),
  draft('N4S005B004R115',{
    romaji:"hikkakeru",baseForm:"引っ掛ける",canonicalHeadword:"引っ掛ける",
    meanings:Object.freeze({en:"to hang on; to hook onto",'zh-TW':"掛上；鉤住"}),
    reviewNote:'Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.',
    coreExampleJapanese:"壁に上着を引っ掛ける場所があります。",coreExampleKana:"かべに うわぎを ひっかける ばしょが あります。",
    coreExampleTranslations:Object.freeze({en:"There is a place to hang a jacket on the wall.",'zh-TW':"牆上有可以掛外套的地方。"})
  }),
  draft('N4S005B004R123',{
    romaji:"hateru",baseForm:"果てる",canonicalHeadword:"果てる",
    meanings:Object.freeze({en:"to come to an end; to be exhausted",'zh-TW':"終結；耗盡"}),
    reviewNote:'Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.',
    coreExampleJapanese:"旅が果てるまで歩き続けます。",coreExampleKana:"たびが はてるまで あるきつづけます。",
    coreExampleTranslations:Object.freeze({en:"I will keep walking until the journey ends.",'zh-TW':"我會一直走到旅程結束。"})
  }),
  draft('N4S005B004R129',{
    romaji:"kessuru",baseForm:"決する",canonicalHeadword:"決する",
    meanings:Object.freeze({en:"to decide; to settle",'zh-TW':"決定；裁決"}),
    reviewNote:'Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.',
    coreExampleJapanese:"勝負を決するのは最後の一手です。",coreExampleKana:"しょうぶを けっするのは さいごの いってです。",
    coreExampleTranslations:Object.freeze({en:"The final move decides the match.",'zh-TW':"最後一招決定勝負。"})
  }),
  draft('N4S005B004R133',{
    romaji:"sessuru",baseForm:"接する",canonicalHeadword:"接する",
    meanings:Object.freeze({en:"to interact with; to come into contact with",'zh-TW':"接觸；相處"}),
    reviewNote:'Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.',
    coreExampleJapanese:"人に接する時は礼儀が大切です。",coreExampleKana:"ひとに せっする ときは れいぎが たいせつです。",
    coreExampleTranslations:Object.freeze({en:"Courtesy matters when interacting with people.",'zh-TW':"與人相處時禮貌很重要。"})
  }),
  draft('N4S005B004R136',{
    romaji:"zokusuru",baseForm:"属する",canonicalHeadword:"属する",
    meanings:Object.freeze({en:"to belong to; to be affiliated with",'zh-TW':"屬於；隸屬"}),
    reviewNote:'Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.',
    coreExampleJapanese:"この島は日本に属する地域です。",coreExampleKana:"この しまは にほんに ぞくする ちいきです。",
    coreExampleTranslations:Object.freeze({en:"This island is a region belonging to Japan.",'zh-TW':"這座島是屬於日本的地區。"})
  }),
  draft('N4S005B004R137',{
    romaji:"tassuru",baseForm:"達する",canonicalHeadword:"達する",
    meanings:Object.freeze({en:"to reach; to attain",'zh-TW':"達到；抵達"}),
    reviewNote:'Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.',
    coreExampleJapanese:"気温が三十度に達する日もあります。",coreExampleKana:"きおんが さんじゅうどに たっする ひも あります。",
    coreExampleTranslations:Object.freeze({en:"On some days the temperature reaches thirty degrees.",'zh-TW':"有些日子氣溫會達到三十度。"})
  }),
  draft('N4S005B004R139',{
    romaji:"tekisuru",baseForm:"適する",canonicalHeadword:"適する",
    meanings:Object.freeze({en:"to be suitable for",'zh-TW':"適合"}),
    reviewNote:'Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.',
    coreExampleJapanese:"この土地は米作りに適する場所です。",coreExampleKana:"この とちは こめづくりに てきする ばしょです。",
    coreExampleTranslations:Object.freeze({en:"This land is suitable for growing rice.",'zh-TW':"這片土地適合種稻米。"})
  }),
  draft('N4S005B004R142',{
    romaji:"hassuru",baseForm:"発する",canonicalHeadword:"発する",
    meanings:Object.freeze({en:"to emit; to utter",'zh-TW':"發出；說出"}),
    reviewNote:'Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.',
    coreExampleJapanese:"機械が大きな音を発することがあります。",coreExampleKana:"きかいが おおきな おとを はっすることが あります。",
    coreExampleTranslations:Object.freeze({en:"Machines sometimes emit loud noises.",'zh-TW':"機器有時會發出很大的聲音。"})
  }),
  draft('N4S005B004R144',{
    romaji:"hansuru",baseForm:"反する",canonicalHeadword:"反する",
    meanings:Object.freeze({en:"to go against; to contradict",'zh-TW':"違反；背離"}),
    reviewNote:'Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.',
    coreExampleJapanese:"規則に反する行動はやめましょう。",coreExampleKana:"きそくに はんする こうどうは やめましょう。",
    coreExampleTranslations:Object.freeze({en:"Let's avoid actions that violate the rules.",'zh-TW':"不要做違反規則的行為。"})
  }),
  draft('N4S005B004R154',{
    romaji:"sosokkashii",baseForm:"そそっかしい",canonicalHeadword:"そそっかしい",
    meanings:Object.freeze({en:"careless; hasty",'zh-TW':"粗心的；冒失的"}),
    reviewNote:'Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.',
    coreExampleJapanese:"彼はそそっかしいところがあります。",coreExampleKana:"かれは そそっかしい ところが あります。",
    coreExampleTranslations:Object.freeze({en:"He can be rather careless.",'zh-TW':"他有時相當粗心。"})
  }),
  draft('N4S005B004R156',{
    romaji:"darui",baseForm:"怠い",canonicalHeadword:"怠い",
    meanings:Object.freeze({en:"sluggish; weary",'zh-TW':"倦怠的；無精打采的"}),
    reviewNote:'Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.',
    coreExampleJapanese:"今日は体が怠いです。",coreExampleKana:"きょうは からだが だるいです。",
    coreExampleTranslations:Object.freeze({en:"My body feels sluggish today.",'zh-TW':"今天身體覺得很倦怠。"})
  }),
  draft('N4S005B004R161',{
    romaji:"dekai",baseForm:"でかい",canonicalHeadword:"でかい",
    meanings:Object.freeze({en:"huge; big (informal)",'zh-TW':"巨大的；很大（口語）"}),
    reviewNote:'Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.',
    coreExampleJapanese:"あの犬は本当にでかいです。",coreExampleKana:"あの いぬは ほんとうに でかいです。",
    coreExampleTranslations:Object.freeze({en:"That dog is really huge.",'zh-TW':"那隻狗真的很大。"})
  }),
  draft('N4S005B004R165',{
    romaji:"yabai",baseForm:"やばい",canonicalHeadword:"やばい",
    meanings:Object.freeze({en:"risky; dangerous (informal)",'zh-TW':"危險的；不妙的（口語）"}),
    reviewNote:'Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.',
    coreExampleJapanese:"この道は夜になるとやばいです。",coreExampleKana:"この みちは よるに なると やばいです。",
    coreExampleTranslations:Object.freeze({en:"This road is dangerous at night.",'zh-TW':"這條路晚上很危險。"})
  }),
  draft('N4S005B004R166',{
    romaji:"meihaku",baseForm:"明白",canonicalHeadword:"明白",
    meanings:Object.freeze({en:"clear; obvious",'zh-TW':"明白的；顯而易見的"}),
    reviewNote:'Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.',
    coreExampleJapanese:"理由は明白です。",coreExampleKana:"りゆうは めいはくです。",
    coreExampleTranslations:Object.freeze({en:"The reason is obvious.",'zh-TW':"理由很明顯。"})
  }),
  draft('N4S005B004R167',{
    romaji:"ayafuya",baseForm:"あやふや",canonicalHeadword:"あやふや",
    meanings:Object.freeze({en:"vague; uncertain",'zh-TW':"模糊不清的；不確定的"}),
    reviewNote:'Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.',
    coreExampleJapanese:"説明があやふやで困りました。",coreExampleKana:"せつめいが あやふやで こまりました。",
    coreExampleTranslations:Object.freeze({en:"The explanation was vague and caused trouble.",'zh-TW':"說明含糊不清，讓人很困擾。"})
  }),
  draft('N4S005B004R172',{
    romaji:"zonzai",baseForm:"ぞんざい",canonicalHeadword:"ぞんざい",
    meanings:Object.freeze({en:"rude; careless",'zh-TW':"粗魯的；草率的"}),
    reviewNote:'Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.',
    coreExampleJapanese:"ぞんざいな言葉遣いは避けましょう。",coreExampleKana:"ぞんざいな ことばづかいは さけましょう。",
    coreExampleTranslations:Object.freeze({en:"Let's avoid rude language.",'zh-TW':"應避免粗魯的措辭。"})
  }),
  draft('N4S005B004R175',{
    romaji:"hetoheto",baseForm:"ヘトヘト",canonicalHeadword:"ヘトヘト",
    meanings:Object.freeze({en:"completely exhausted",'zh-TW':"筋疲力盡的"}),
    reviewNote:'Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.',
    coreExampleJapanese:"仕事の後はヘトヘトです。",coreExampleKana:"しごとの あとは ヘトヘトです。",
    coreExampleTranslations:Object.freeze({en:"I'm completely exhausted after work.",'zh-TW':"工作後我筋疲力盡。"})
  }),
  draft('N4S005B004R180',{
    romaji:"enerugisshu",baseForm:"エネルギッシュ",canonicalHeadword:"エネルギッシュ",
    meanings:Object.freeze({en:"energetic; vigorous",'zh-TW':"精力充沛的"}),
    reviewNote:'Draft: verify lexical sense, usage, register, orthography and curriculum fit against Source005.',
    coreExampleJapanese:"彼女はいつもエネルギッシュです。",coreExampleKana:"かのじょは いつも エネルギッシュです。",
    coreExampleTranslations:Object.freeze({en:"She is always energetic.",'zh-TW':"她總是精力充沛。"})
  }),
  draft('N4S005B004R013',{
    romaji:'okyakusama',
    baseForm:'お客様',
    canonicalHeadword:'お客様',
    meanings:Object.freeze({en:'guest; customer (polite)', 'zh-TW':'客人；顧客（敬稱）'}),
    reviewNote:'Draft: verify honorific register and suitability as a separate curriculum headword.',
    coreExampleJapanese:'お客様が店に来ました。',
    coreExampleKana:'おきゃくさまが みせに きました。',
    coreExampleTranslations:Object.freeze({
      en:'A customer came to the shop.',
      'zh-TW':'有一位客人來到店裡。'
    })
  })
]);
module.exports=Object.freeze({
  draftSetId:'V170-SOURCE005-LEXICAL-DRAFT-001',
  purpose:'human-linguistic-review',
  reviewedCount:0,
  promotedCount:0,
  records
});
