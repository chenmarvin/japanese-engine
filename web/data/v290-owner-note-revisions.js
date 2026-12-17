'use strict';
// v2.90 F29-004: binding owner notes on V290-REVIEW-SHEET-001–007. Same structure and shared code as v2.20–v2.80
// (effective-entries-pipeline.js): REVIEW (owner wording applied as given), CONFIRM (changes Claude completed or
// interpreted; each applies only after an owner ACCEPT on V290-VOCAB-CONFIRM-SHEET-NNN), GUIDANCE (teaching points recorded
// for a later release).
// 2026-12-17: all 268 rows returned ACCEPT, every row with a note. The "Accept with correction" notes that give new field
// values are applied as given below. Headword, reading, display-spelling, POS and level changes, the "recognition-only"
// spellings (moved to search-only, which is how the project keeps a spelling findable but not displayed) and corrections
// that would put Japanese inside a translation (a check waiver) go on V290-VOCAB-CONFIRM-SHEET-001. The other notes confirm
// the draft or clarify without asking for a change.
const SCHEMA='V290-OWNER-NOTE-REVISIONS-1';
const R=(sheet,row)=>'V290-REVIEW-SHEET-00'+sheet+'#'+row;
const F=Object.freeze;
const REVIEW=F({
 [R(1,3)]:F({exJa:'アパートの近くにコインランドリーがあるので便利です。',exKana:'アパートの ちかくに コインランドリーが あるので べんりです。',exZh:'公寓附近有自助洗衣店，很方便。'}),
 [R(1,5)]:F({exEn:'At night while camping, I read by the light of a lamp.'}),
 [R(1,8)]:F({exEn:'His reactions are always so exaggerated that it\'s entertaining.',exZh:'他每次反應都很誇張，很有趣。'}),
 [R(1,20)]:F({zh:'回頭客；常客；再次造訪的顧客／旅客'}),
 [R(1,24)]:F({en:'refreshment; refreshing oneself; a break to recharge',exEn:'Over the weekend, I recharged at a hot spring.'}),
 [R(1,39)]:F({exZh:'忙碌的日子，我會把咖哩調理包加熱後食用。'}),
 [R(2,2)]:F({exZh:'電視台記者正在車站前進行採訪。'}),
 [R(2,5)]:F({exEn:'I took a local railway line to a town near the sea.',exZh:'我搭乘地方鐵路線到了靠海的小鎮。'}),
 [R(2,16)]:F({zh:'這樣那樣；種種事情；說來說去（口語）',exZh:'因為這樣那樣的事，結果我一直工作到晚上。'}),
 [R(2,24)]:F({exZh:'我把鑰匙弄丟了，所以去找大樓管理員求助。'}),
 [R(2,26)]:F({exJa:'機内で飲み物をもらいました。',exKana:'きないで のみものを もらいました。',exEn:'I was given a drink on the plane.',exZh:'我在飛機上拿到了一杯飲料。'}),
 [R(2,29)]:F({zh:'鬼抓人；追逐遊戲（一人當鬼，追其他玩家）'}),
 [R(2,38)]:F({zh:'低調的；含蓄的；適量的；（鹽、糖等）少放的'}),
 [R(3,6)]:F({exKana:'あめだから、しょうがない。あした いこう。',en:'it can\'t be helped; there\'s nothing one can do (casual); helpless or hopeless (depending on context)'}),
 [R(3,13)]:F({exEn:'Traffic is very heavy at this time of day.',exZh:'這個時段交通非常壅塞。'}),
 [R(3,16)]:F({exZh:'我終於得到了想要的相機。'}),
 [R(3,18)]:F({zh:'當季；食材風味最佳的時節；最佳時期',exZh:'秋天是秋刀魚最當季的時候。'}),
 [R(3,19)]:F({exEn:'On New Year\'s Day, my family went to a nearby shrine for our first visit of the year.',exZh:'元旦那天，我們全家去附近的神社進行新年首次參拜。'}),
 [R(4,4)]:F({exJa:'ガソリン車は走ると二酸化炭素を排出します。',exKana:'ガソリンしゃは はしると にさんかたんそを はいしゅつ します。',exEn:'Gasoline-powered cars emit carbon dioxide when driven.',exZh:'汽油車行駛時會排放二氧化碳。'}),
 [R(4,19)]:F({exZh:'我一邊賞雪，一邊泡露天浴池。'}),
 [R(4,21)]:F({exJa:'うつ病についての記事を読みました。',exKana:'うつびょうに ついての きじを よみました。',exEn:'I read an article about depression.',exZh:'我讀了一篇關於憂鬱症的文章。'}),
 [R(4,24)]:F({en:'you (plural; relatively formal or distant; may sound blunt depending on context)',zh:'你們；各位（較正式或有距離感，視語境可能顯得生硬）'}),
 [R(4,25)]:F({zh:'注意到；察覺；（昏迷後）醒過來；心思細膩、留意他人需要'}),
 [R(4,37)]:F({exEn:'Hello, I\'m Tanaka. It\'s a pleasure to meet you.'}),
 [R(4,39)]:F({exJa:'どうか無事でいてください。',exKana:'どうか ぶじで いて ください。',exEn:'Please stay safe.',exZh:'請一定要平安。'}),
 [R(4,40)]:F({exZh:'寶寶看著我，露出了笑容。'}),
 [R(5,8)]:F({exJa:'ストーカーの被害についての記事を読みました。',exKana:'ストーカーの ひがいに ついての きじを よみました。',exEn:'I read an article about victims of stalking.',
  exZh:'我讀了一篇關於跟蹤騷擾受害事件的文章。',zh:'跟蹤騷擾者；跟蹤狂'}),
 [R(5,13)]:F({zh:'堅持到底；徹底；純粹只是',exZh:'這只是我個人的意見。'}),
 [R(5,17)]:F({exZh:'午餐我吃了牛肉蓋飯。'}),
 [R(5,19)]:F({exZh:'銀行週六、週日公休。'}),
 [R(5,20)]:F({exJa:'スマホ依存症にならないように気をつけています。',exKana:'スマホいぞんしょうに ならない ように きを つけて います。'}),
 [R(5,22)]:F({exEn:'I want to study abroad and become proficient in English.'}),
 [R(5,28)]:F({zh:'不是；沒有；不（口語否定回答）；嗯……（思考、猶豫時）'}),
 [R(5,36)]:F({exEn:'On my days off, I relax at home.',exZh:'休假時，我會在家悠閒地度過一天。'}),
 [R(5,37)]:F({exZh:'星期五公司有一場喝酒聚餐。'}),
 [R(5,40)]:F({exEn:'“I\'m off.” “Take care.”'}),
 [R(6,1)]:F({exEn:'Anyway, let\'s eat now.'}),
 [R(6,6)]:F({zh:'但是；然而（多用於書面語或較正式的常體）'}),
 [R(6,12)]:F({exZh:'那種事我根本不在乎。'}),
 [R(6,16)]:F({exEn:'Are you Yamada, by any chance?',exZh:'請問您是山田嗎？'}),
 [R(6,17)]:F({zh:'百日圓商店；百圓商店（日本約100日圓的商品店）',exZh:'我在百日圓商店買了文具。'}),
 [R(6,20)]:F({exZh:'他怎麼可能會忘記約定。'}),
 [R(6,21)]:F({zh:'百貨公司地下食品賣場（熟食、甜點、生鮮等）',exZh:'我在百貨公司地下食品賣場買了當伴手禮的點心。'}),
 [R(6,25)]:F({zh:'百日圓商店（口語，「百円均一」的簡稱）',exZh:'這個盒子是在百日圓商店買的。'}),
 [R(6,26)]:F({exZh:'朋友生日時，我準備了蛋糕，要給朋友一個驚喜。'}),
 [R(6,27)]:F({en:'a polite set phrase used when meeting someone, requesting help, or beginning a relationship or task; translations vary by situation (e.g. nice to meet you; thank you in advance; I look forward to working with you)'}),
 [R(6,29)]:F({exEn:'If I had to choose, I\'d say I prefer winter to summer.'}),
 [R(6,31)]:F({exJa:'この店にはノンアルコールの飲み物もあります。',exKana:'この みせには ノンアルコールの のみものも あります。',exEn:'This place also has non-alcoholic drinks.',exZh:'這家店也有無酒精飲料。'}),
 [R(7,3)]:F({exJa:'先生はもうこの資料をご覧になりましたか。',exKana:'せんせいは もう この しりょうを ごらんに なりましたか。',exEn:'Has the teacher already looked at these materials?',exZh:'老師已經看過這份資料了嗎？'}),
 [R(7,6)]:F({en:'classroom observation; an occasion when parents visit a school to observe their children\'s lessons',zh:'家長觀課；家長到校參觀孩子上課（教學觀摩）',
  exEn:'Tomorrow I\'m going to observe a class at the elementary school.',exZh:'明天我要去小學參加家長觀課活動。'}),
 [R(7,17)]:F({zh:'尼特族（未就學、未就業、也未參與職業訓練的年輕人）',exEn:'After graduating from university, my older brother spent a year neither studying, working, nor undergoing training.',
  exZh:'哥哥大學畢業後，有一年沒有就學、工作或接受職業訓練。'}),
 [R(7,19)]:F({zh:'期間限定；限時供應',exZh:'這個口味是夏季限定。'}),
 [R(7,24)]:F({zh:'高速公路客運；長途客運（行駛高速公路）',exZh:'我從東京搭長途客運到大阪。'}),
 [R(7,26)]:F({exJa:'雨が弱くなったので、もう少し様子を見ます。',exKana:'あめが よわく なったので、もう すこし ようすを みます。',exEn:'The rain has eased, so I\'ll wait a little longer and see how things go.',
  exZh:'雨勢變小了，所以我再觀察一下情況。'})
});
// "Recognition-only" spellings: the note keeps the kana display and the kanji only for recognition. The project's form of
// that is a search-only spelling (findable, not displayed). [sheet, row, headword, spelling, owner's words]
const SEARCH_ONLY=[
 [2,10,'ちなみに','因みに','因みに is a recognition-only variant'],[2,14,'かき','牡蠣','牡蠣 as recognition/search variant'],
 [2,16,'なんだかんだ','何だかんだ','何だかんだ recognition variant'],[2,23,'たんぽぽ','蒲公英','蒲公英 recognition-only'],
 [2,30,'びっくり','吃驚','rare 吃驚 is recognition-only, not a preferred learner spelling'],[2,34,'くるみ','胡桃','胡桃 is a recognition-only variant'],
 [2,35,'ごま','胡麻','胡麻 is a recognition-only variant'],[3,2,'いまいち','今一','今一 is recognition-only'],[3,5,'さば','鯖','鯖 recognition-only'],
 [3,6,'しょうがない','仕様がない','treat 仕様がない as a recognition variant'],[3,25,'しょうが','生姜','生姜 recognition-only'],
 [3,28,'そういう','そう言う','treat as recognition variant only when meaning matches'],[3,39,'しいたけ','椎茸','椎茸 recognition-only'],
 [4,14,'まだまだ','未だ未だ','未だ未だ search-only'],[4,20,'ふくろう','梟','梟 recognition-only'],[4,28,'にんにく','大蒜','大蒜 recognition-only'],
 [5,9,'やりがい','遣り甲斐','遣り甲斐 recognition-only'],[5,32,'おなじみ','お馴染み','お馴染み is a recognition variant'],
 [5,34,'おばあちゃん','お婆ちゃん','お婆ちゃん recognition variant'],[6,13,'ああいう','ああ言う','use as recognition-only for this sense'],
 [6,23,'おもてなし','お持て成し','お持て成し recognition-only'],[6,24,'おせち','お節','お節 recognition-only'],[6,37,'めっちゃ','滅茶','滅茶 is recognition-only'],
 [7,21,'よっぽど','余っ程','rare 余っ程 recognition-only'],[7,25,'ありがとうございました','有難うございました','有難うございました recognition-only']];
const CONFIRM=F([
 ...SEARCH_ONLY.map(([s,r,h,sp,w])=>F({ref:R(s,r),kind:'DISPLAY',change:h+': '+sp+' → search-only spelling (not displayed); the kana headword stays the display',
  why:'Your note: "'+w+'". Claude maps "recognition-only" to the project\'s search-only spelling.',apply:F({alt:null,altSearch:sp})})),
 F({ref:R(2,21),kind:'IDENTITY',change:'いるか → headword and reading イルカ; いるか as alternate spelling; 海豚 search-only; example 水族館でイルカのショーを見ました。 / すいぞくかんで イルカの ショーを みました。 (your wording)',
  why:'Your note gives the headword, kana, alternate spelling and example. The reading change needs the new kana field of the shared pipeline.',
  apply:F({head:'イルカ',kana:'イルカ',alt:'いるか',altSearch:'海豚',exJa:'水族館でイルカのショーを見ました。',exKana:'すいぞくかんで イルカの ショーを みました。'})}),
 F({ref:R(4,3),kind:'IDENTITY',change:'馴染む → headword なじむ (kana), 馴染む as alternate spelling; example 新しい学校にもだいぶなじんできました。 (your wording)',
  why:'Your note gives the headword, alternate spelling and example.',apply:F({head:'なじむ',alt:'馴染む',exJa:'新しい学校にもだいぶなじんできました。'})}),
 F({ref:R(4,9),kind:'IDENTITY',change:'剥がれる → headword はがれる (kana), 剥がれる as alternate spelling; example 壁のポスターがはがれてしまいました。 (your wording)',
  why:'Your note gives the headword, alternate spelling and example.',apply:F({head:'はがれる',alt:'剥がれる',exJa:'壁のポスターがはがれてしまいました。'})}),
 F({ref:R(7,5),kind:'IDENTITY',change:'ＢＧＭ → headword BGM (half-width), ＢＧＭ as alternate spelling; example この店のBGMはジャズです。 (your wording)',
  why:'Your note gives the headword, alternate spelling and example.',apply:F({head:'BGM',alt:'ＢＧＭ',exJa:'この店のBGMはジャズです。'})}),
 F({ref:R(7,9),kind:'IDENTITY',change:'ＡＴＭ → headword ATM (half-width), ＡＴＭ as alternate spelling; example コンビニのATMでお金を下ろしました。 (your wording)',
  why:'Your note gives the headword, alternate spelling and example.',apply:F({head:'ATM',alt:'ＡＴＭ',exJa:'コンビニのATMでお金を下ろしました。'})}),
 F({ref:R(7,11),kind:'IDENTITY',change:'並び替える → headword 並べ替える, reading ならべかえる, romaji narabekaeru; example 名前をあいうえお順に並べ替えてください。 / なまえを あいうえおじゅんに ならべかえて ください。 (your wording); 並び替える is not kept as a spelling',
  why:'Your note gives the new headword, reading, romaji and example. Source006 lists only 並び替える (JMdict 2394230), so the source-pair check is waived for this exact entry. 並び替える has another reading, and the project has no field for a related word with a different reading, so it is not kept.',
  apply:F({head:'並べ替える',kana:'ならべかえる',romaji:'narabekaeru',alt:null,exJa:'名前をあいうえお順に並べ替えてください。',exKana:'なまえを あいうえおじゅんに ならべかえて ください。'}),
  waive:F(['SOURCE_PAIR_MISSING']),waiveExact:true}),
 F({ref:R(5,21),kind:'DISPLAY',change:'あんた: 貴方 removed as a search spelling; headword note → "あんた is a very casual, potentially rude form of あなた." (your wording)',
  why:'Your note: "貴方 is a possible written form of あなた, not … a recommended alias for あんた." Claude removes the search spelling.',
  apply:F({altSearch:null,note:'あんた is a very casual, potentially rude form of あなた.'})}),
 F({ref:R(2,19),kind:'LEVEL',field:'proposedLevel',from:'N4',to:'N5',change:'会社員 proposed level N4 → N5',why:'Your note: "proposed_level: N5 (recommended beginner placement, not an official JLPT list)".'}),
 F({ref:R(4,23),kind:'POS',change:'など: POS N → EXP',
  why:'Your note: "use established project particle tag rather than N". The project has no particle tag (its tags: V1, V2, V3, A-i, A-na, N, ADV, CONJ, PRON, EXP, Q, DET, Expression, Prenoun). Claude proposes EXP, the non-conjugating expression tag. Reply REVISE to keep N, or to ask for a particle tag in a later release.',
  apply:F({pos:'EXP'})}),
 F({ref:R(5,31),kind:'POS',change:'ずつ: POS N → EXP',
  why:'Your note: "use established project suffix tag rather than N". The project has no suffix tag (suffixes such as ちゃん and さん are N). Claude proposes EXP, as for など. Reply REVISE to keep N like ちゃん, or to ask for a suffix tag in a later release.',
  apply:F({pos:'EXP'})}),
 F({ref:R(1,26),kind:'WORDING',change:'リュックサック: meanings → "backpack; rucksack (commonly shortened to リュック)" / 「後背包；背包（常簡稱為「リュック」）」 (your wording)',
  why:'Your wording quotes リュック inside the translations; the translation check does not allow kana there, so it is waived for this exact wording.',
  apply:F({en:'backpack; rucksack (commonly shortened to リュック)',zh:'後背包；背包（常簡稱為「リュック」）'}),waive:F(['TRANSLATION_INVALID']),waiveScope:true}),
 F({ref:R(1,39),kind:'WORDING',change:'レトルト: meanings → "retort-pouch food; shelf-stable prepared food in a heat-sterilized sealed pouch (short for レトルト食品)" / 「常溫調理包食品；殺菌密封的即食調理食品（レトルト食品的簡稱）」 (your wording)',
  why:'Your wording quotes レトルト食品 inside the translations; the translation check is waived for this exact wording.',
  apply:F({en:'retort-pouch food; shelf-stable prepared food in a heat-sterilized sealed pouch (short for レトルト食品)',zh:'常溫調理包食品；殺菌密封的即食調理食品（レトルト食品的簡稱）'}),
  waive:F(['TRANSLATION_INVALID']),waiveScope:true}),
 F({ref:R(4,35),kind:'WORDING',change:'ございます: meanings → "to be present; to exist; there is/are; to have (polite equivalent of あります); でございます is the polite copula." / 「有；在（あります的鄭重說法）；でございます才是「是」的鄭重說法。」 (your wording); 御座います search-only',
  why:'Your wording quotes あります and でございます inside the translations; the translation check is waived for this exact wording. Your note also makes 御座います recognition-only (search-only).',
  apply:F({en:'to be present; to exist; there is/are; to have (polite equivalent of あります); でございます is the polite copula.',zh:'有；在（あります的鄭重說法）；でございます才是「是」的鄭重說法。',alt:null,altSearch:'御座います'}),
  waive:F(['TRANSLATION_INVALID']),waiveScope:true})
]);
const CONFIRM_REPLY=F({});
const GUIDANCE_PATTERN=/\b(Teach|teach|Distinguish|distinguish|Link|Recognize|Explain|Contrast|contrast|compare)\b/;
module.exports=F({SCHEMA,REVIEW,CONFIRM,CONFIRM_REPLY,GUIDANCE_PATTERN});
