'use strict';
// v3.10 F31-005: binding owner notes on V310-REVIEW-SHEET-001–008. Same structure and shared code as v2.20–v3.00
// (effective-entries-pipeline.js): REVIEW (owner wording applied as given), CONFIRM (changes Claude completed or
// interpreted; each applies only after an owner ACCEPT on V310-VOCAB-CONFIRM-SHEET-NNN), GUIDANCE (teaching points recorded
// for a later release, matched by GUIDANCE_PATTERN).
// 2026-12-22: all 286 rows returned ACCEPT, every row with a note: 83 "Accept with correction", 19 "Accept with
// clarification", 184 "Accept". The corrections that give new field values are applied as given below (parsed by field
// label; only the "; ", ". " or "。 " that separates a value from the rest of the note is dropped, and the final full stop of a
// meaning, as in v3.00). The headword change for わりこみ, and the clarifications that need Claude's interpretation (search
// spellings 手頃 and 手強い, the 兄ちゃん register), go on V310-VOCAB-CONFIRM-SHEET-001, as do corrections that quote
// Japanese inside a translation (a check waiver). The other notes confirm the draft or clarify without asking for a change.
// 2026-12-22: V310-VOCAB-CONFIRM-SHEET-001 returned, all 5 ACCEPT as proposed; the 一覧 waiver holds only for the exact
// wording ("Approve the stated translation-check exception only for this exact wording"), hence waiveExact.
const SCHEMA='V310-OWNER-NOTE-REVISIONS-1';
const R=(sheet,row)=>'V310-REVIEW-SHEET-00'+sheet+'#'+row;
const F=Object.freeze;
const REVIEW=F({
 [R(1,1)]:F({exZh:"我受到鄰居的騷擾，所以向警方求助。"}),
 [R(1,6)]:F({exEn:"My older sister is very sensitive, so even a slight noise wakes her up.",exZh:"我姊姊很敏感，即使一點微小的聲音也會讓她立刻醒來。"}),
 [R(1,7)]:F({zh:"祖父母；外祖父母（泛指父母雙方的父母）",exZh:"暑假我要去住在鄉下的祖父母家玩。"}),
 [R(1,9)]:F({exZh:"從車站到公司大約要走20分鐘。"}),
 [R(1,11)]:F({exEn:"He persevered with his training and won the match.",exZh:"他堅持練習，最後贏得了比賽。"}),
 [R(1,12)]:F({zh:"有薪的；有薪假（有給休暇的簡稱）",exZh:"下週我要請有薪假去旅行。"}),
 [R(1,19)]:F({zh:"開花；（比喻）才能的展現、綻放"}),
 [R(1,22)]:F({exEn:"Watching films with Japanese subtitles is a good way to learn."}),
 [R(1,24)]:F({exZh:"這條道路每個方向各有三個車道。"}),
 [R(1,36)]:F({exZh:"每到換季，我就會把衣櫃裡的衣服換成當季的衣服。"}),
 [R(1,37)]:F({exZh:"今年雨水很少，農作物沒能長起來。"}),
 [R(2,1)]:F({exZh:"一則欠缺考慮的貼文在網路上引發大量批評。"}),
 [R(2,2)]:F({exEn:"I invited my former high-school teacher, to whom I owe a great deal, to my wedding."}),
 [R(2,5)]:F({exJa:"私の家族は両親と私の三人で、核家族です。",exKana:"わたしの かぞくは りょうしんと わたしの さんにんで、かくかぞくです。",exEn:"My family is a nuclear family of three: my parents and me.",exZh:"我們家是由父母和我三人組成的小家庭。"}),
 [R(2,11)]:F({exZh:"因為大雪，許多大眾運輸服務都停駛了。"}),
 [R(2,13)]:F({exZh:"我請人幫忙把伴手禮裝進紙袋裡。"}),
 [R(2,14)]:F({exZh:"收到手寫的信，我就會很高興。"}),
 [R(2,16)]:F({zh:"勉強才；好不容易才；險些沒能"}),
 [R(2,18)]:F({zh:"腿部和腰部；腰腿的力量（站立、行走的體力）",exEn:"My grandmother is 90, but her legs and lower back are still strong.",exZh:"我祖母已經90歲了，腰腿依然很健朗。"}),
 [R(2,25)]:F({exEn:"This traditional Japanese confectionery shop has been in business for at least 100 years."}),
 [R(2,29)]:F({en:"not quite good enough; somewhat lacking; falling a little short",zh:"不太理想；還差一點；不夠好"}),
 [R(2,32)]:F({zh:"花粉過敏；花粉症",exZh:"一到春天，我就因為花粉過敏而不停打噴嚏。"}),
 [R(2,35)]:F({exEn:"Rushing to board the train at the last moment is dangerous, so please refrain from doing so.",exZh:"趕在車門關閉前衝上車很危險，請勿這麼做。"}),
 [R(3,1)]:F({exZh:"房租請於每月25日（含當日）以前匯付。"}),
 [R(3,5)]:F({exEn:"Whenever there's something you don't understand, please ask.",exZh:"每次遇到不懂的地方，請隨時提出來問。"}),
 [R(3,10)]:F({en:"bonsai; a tree or shrub cultivated and shaped in a pot to resemble a miniature mature tree"}),
 [R(3,12)]:F({exZh:"早上我在鳥兒的鳴叫聲中醒來。"}),
 [R(3,13)]:F({zh:"藥師；藥劑師",exZh:"藥品的服用方式請詢問藥師。"}),
 [R(3,16)]:F({zh:"漫才（日式雙人搞笑對話表演，類似對口相聲）",exZh:"我在電視上看了漫才，忍不住哈哈大笑。"}),
 [R(3,19)]:F({zh:"出於喜好；樂意地；自願地（常用於否定句）"}),
 [R(3,30)]:F({zh:"比一般人更……；比別人更加……；格外",exZh:"他比一般人更加努力，成為了醫生。"}),
 [R(3,33)]:F({exZh:"這家店的魚以新鮮聞名。"}),
 [R(4,1)]:F({en:"yōkai; a supernatural being, creature or mysterious phenomenon in Japanese folklore",zh:"妖怪；日本民間傳說中的超自然存在或怪異現象"}),
 [R(4,6)]:F({en:"one circuit; one round; one size or degree larger/smaller; a twelve-year cycle (age difference)",zh:"一圈；（大小）大一圈或小一圈；（年齡）相差一輪（十二年）",exJa:"この箱より一回り大きい箱を探しています。",exKana:"この はこより ひとまわり おおきい はこを さがして います。",exEn:"I'm looking for a box a size larger than this one.",exZh:"我正在找比這個箱子大一圈的箱子。"}),
 [R(4,17)]:F({en:"resident record (Japan); copy of one's resident record (certificate of residence)",zh:"住民票（日本的居民登記資料）；住民票的副本、居住登記證明",exJa:"市役所で住民票の写しを取りました。",exKana:"しやくしょで じゅうみんひょうの うつしを とりました。",exEn:"I obtained a copy of my resident record at the city office.",exZh:"我在市公所申請了一份住民票副本。"}),
 [R(4,25)]:F({zh:"房屋的主要支柱；（比喻）家庭或團體的支柱、主要經濟支柱",exZh:"父親是我們家的經濟支柱。"}),
 [R(4,27)]:F({en:"posted notice; paper notice put up on a wall or door; poster"}),
 [R(4,28)]:F({zh:"影片；動態影像（尤指網路影片）"}),
 [R(4,30)]:F({exZh:"還不習慣水的時候，游仰式會有點害怕。"}),
 [R(4,34)]:F({zh:"所在之處；容身之處；能讓人有歸屬感的地方",exZh:"這個社團對我很重要，讓我有歸屬感。"}),
 [R(5,3)]:F({en:"drinking tea or coffee; café service (often in compounds such as 喫茶店)",zh:"喝茶或咖啡；咖啡茶飲服務（常見於喫茶店等複合詞）"}),
 [R(5,5)]:F({zh:"山菜；野生可食用的植物（尤指山野採集的植物）",exZh:"一到春天，我就想吃野生山菜天婦羅。"}),
 [R(5,8)]:F({zh:"燉煮菜餚；日式煮物（用高湯或調味料燉煮的菜餚）",exZh:"我最喜歡祖母做的日式燉煮蔬菜。"}),
 [R(5,11)]:F({en:"cleanly in two; split into two parts or opposing groups",zh:"一分為二；分成兩半；（意見）分成兩派"}),
 [R(5,12)]:F({exZh:"我們把要搬家的物品裝上了卡車。"}),
 [R(5,15)]:F({zh:"（日本氣象）注意報；天氣警示（級別低於警報）",exZh:"目前已發布大雨注意報，請多加小心。"}),
 [R(5,17)]:F({exJa:"ごみ箱が満杯で、もうごみを入れられません。",exKana:"ごみばこが まんぱいで、もう ごみを いれられません。",exEn:"The rubbish bin is full, so I can't put any more rubbish in it.",exZh:"垃圾桶已經滿了，沒辦法再放垃圾。"}),
 [R(5,29)]:F({exJa:"トマトをまるごと使ってスープを作りました。",exKana:"トマトを まるごと つかって スープを つくりました。",exEn:"I used a whole tomato to make soup.",exZh:"我用整顆番茄煮了湯。"}),
 [R(5,31)]:F({exZh:"連續幾天天氣乾燥，之後發生了森林火災。"}),
 [R(5,33)]:F({exZh:"五月山上的新綠非常美麗。"}),
 [R(5,36)]:F({zh:"人事調動；職務調動",exZh:"四月是人事調動的季節。"}),
 [R(6,1)]:F({en:"in the unlikely event that; if by some chance; just in case",zh:"萬一；以防萬一",exZh:"為了以防萬一，我會先投保。"}),
 [R(6,4)]:F({zh:"次月；下個月；某事發生後的下一個月"}),
 [R(6,5)]:F({exJa:"子どもが壁に落書きをして、お母さんに叱られました。",exKana:"こどもが かべに らくがきを して、おかあさんに しかられました。",exEn:"The child scribbled on the wall and was scolded by their mother.",exZh:"小孩在牆上亂畫，被媽媽罵了。"}),
 [R(6,9)]:F({zh:"（人與人之間的）情感連結；深厚的情誼；情感紐帶"}),
 [R(6,10)]:F({zh:"近日內；不久之後；近期（指不久的將來）"}),
 [R(6,11)]:F({exJa:"電車の中で楽しめる読み物を買いました。",exKana:"でんしゃの なかで たのしめる よみものを かいました。",exEn:"I bought something I could enjoy reading on the train.",exZh:"我買了可以在電車上閱讀的讀物。"}),
 [R(6,15)]:F({exZh:"每天早上碰到的人，我現在都已經認得了。"}),
 [R(6,16)]:F({exJa:"国民性だけで一人一人の性格を説明することはできません。",exKana:"こくみんせいだけで ひとりひとりの せいかくを せつめいする ことは できません。",exEn:"You cannot explain each person's personality solely in terms of national character.",exZh:"不能單憑國民性來解釋每個人的個性。"}),
 [R(6,17)]:F({zh:"讓人聯想到某個季節的代表性事物、景象或活動",exZh:"煙火大會是日本夏季的代表性活動。"}),
 [R(6,26)]:F({exZh:"我在便當裡放了蔬菜，讓色彩更加豐富。"}),
 [R(6,28)]:F({zh:"參觀、觀摩；（學校）家長到校觀課",exZh:"明天是家長觀課日，所以媽媽會來學校。"}),
 [R(6,31)]:F({exZh:"即使是日本人，也覺得依不同情境正確使用敬語很難。"}),
 [R(6,33)]:F({exJa:"食後に歯を磨きます。",exKana:"しょくごに はを みがきます。",exEn:"I brush my teeth after meals.",exZh:"我飯後會刷牙。"}),
 [R(6,35)]:F({exEn:"My father likes whisky diluted with water.",exZh:"我父親喜歡喝加水稀釋的威士忌。"}),
 [R(6,36)]:F({exZh:"用新的電子鍋煮出來的飯非常好吃。"}),
 [R(6,38)]:F({exEn:"My grandfather is an expert at shogi (Japanese chess).",exZh:"爺爺是日本將棋高手。"}),
 [R(7,2)]:F({zh:"奶粉；（尤指）嬰兒配方奶粉",exZh:"我為寶寶買了配方奶粉。"}),
 [R(7,4)]:F({zh:"樹木的果實；堅果；漿果",exZh:"松鼠正在收集堅果。"}),
 [R(7,5)]:F({exZh:"這隻幼蟲日後會變成美麗的蝴蝶。"}),
 [R(7,8)]:F({exJa:"漢方について医師に相談しました。",exKana:"かんぽうに ついて いしに そうだんしました。",exEn:"I consulted a doctor about Kampo medicine.",exZh:"我向醫師諮詢了漢方療法的相關問題。"}),
 [R(7,10)]:F({exZh:"我們一大早就出門，最早抵達遊樂園。"}),
 [R(7,12)]:F({exEn:"It's not nice to speak ill of people behind their backs."}),
 [R(7,14)]:F({exZh:"這間公寓的格局很實用。"}),
 [R(7,18)]:F({en:"four and a half tatami mats (a unit of room area); a room of that size",zh:"四張半榻榻米的面積；四張半榻榻米大小的房間"}),
 [R(7,28)]:F({zh:"盆植；盆栽（泛指種在花盆裡的植物，不限於造型盆栽）",exZh:"我在陽台種了幾盆花。"}),
 [R(7,36)]:F({zh:"各自按照自己的喜好；各自以自己喜歡的方式",exZh:"下課時間，學生們各自做著自己喜歡的事。"}),
 [R(7,38)]:F({zh:"中大獎；大獲成功；非常成功的事物",exEn:"Someone won the top prize in the draw.",exZh:"抽獎時有人中了大獎。"}),
 [R(7,40)]:F({exZh:"尤其在災難發生時，互相幫助格外重要。"}),
 [R(8,2)]:F({en:"mail order; online shopping; distance selling (short for 通信販売)",zh:"網購；郵購；通訊販售（通信販売的簡稱）"}),
 [R(8,4)]:F({exZh:"她個性開朗，在班上很受大家歡迎。"})
});
const CONFIRM=F([
 F({ref:R(5,1),kind:'WORDING',change:'一覧: meanings → '+"list; table; overview; looking through something (一覧する)"+' / '+"一覽表；清單；概覽；瀏覽（一覧する）"+' (your wording)',
  why:'Your wording quotes 一覧する inside both meanings; the translation check is waived for this exact wording.',
  apply:F({en:"list; table; overview; looking through something (一覧する)",zh:"一覽表；清單；概覽；瀏覽（一覧する）"}),waive:F(['TRANSLATION_INVALID']),waiveScope:true,waiveExact:true}),
 F({ref:R(6,12),kind:'HEADWORD',change:'わりこみ: headword → 割り込み; alternate spelling → わりこみ; example_ja → 「列に割り込みをしないでください。」 (your values)',
  why:'Your note gives the new headword, alternate spelling and example. A headword change is a display change, so it is confirmed here before it applies. The reading stays わりこみ.',
  apply:F({head:'割り込み',alt:'わりこみ',exJa:'列に割り込みをしないでください。'})}),
 F({ref:R(2,39),kind:'DISPLAY',change:'手ごろ: add 手頃 as a search-only spelling (not displayed); 手ごろ stays the display spelling',
  why:'Your note: "手頃 is also a useful recognition spelling". The project supports search-only spellings, so Claude proposes adding it.',apply:F({altSearch:'手頃'})}),
 F({ref:R(7,19),kind:'DISPLAY',change:'手ごわい: add 手強い as a search-only spelling (not displayed); 手ごわい stays the display spelling',
  why:'Your note: "手強い is a useful recognition variant". Claude proposes adding it as a search-only spelling.',apply:F({altSearch:'手強い'})}),
 F({ref:R(8,3),kind:'WORDING',change:'兄ちゃん: meanings → "older brother (casual, familiar); a familiar way to address a young man (not a polite way to address strangers)" / 「哥哥（口語、親暱）；親暱地稱呼年輕男子（對陌生人使用並不禮貌）」',
  why:'Your note: "teach as a familiar form of address, not a generally polite way to address strangers". Claude completed the wording.',
  apply:F({en:'older brother (casual, familiar); a familiar way to address a young man (not a polite way to address strangers)',zh:'哥哥（口語、親暱）；親暱地稱呼年輕男子（對陌生人使用並不禮貌）'})})
]);
const CONFIRM_REPLY=F({});
const GUIDANCE_PATTERN=/\b(Teach|teach|Distinguish|distinguish|Link|Recognize|Explain|Contrast|contrast|compare)\b/;
module.exports=F({SCHEMA,REVIEW,CONFIRM,CONFIRM_REPLY,GUIDANCE_PATTERN});
