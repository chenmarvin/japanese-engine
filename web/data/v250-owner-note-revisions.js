'use strict';
// v2.50 F25-005: binding owner notes on V250-REVIEW-SHEET-001–013 (all 490 rows ACCEPT with a note, reviewed 2026-12-12).
// Same structure and shared code as v2.20 and v2.40 (effective-entries-pipeline.js):
//   REVIEW   wording the owner supplied verbatim, applied as given (a meaning's closing 。 is dropped, as Master meanings
//            have none);
//   CONFIRM  changes Claude had to complete or interpret; each takes effect only after an owner ACCEPT on
//            V250-CONFIRM-SHEET-001;
//   GUIDANCE notes that ask what to teach or distinguish (matched by GUIDANCE_PATTERN); recorded for a later release,
//            not applied to v2.50 text.
// 425 notes only confirm the draft ("Natural Japanese, matching kana …", "Accept proposed N4 as a provisional teaching
// level", "Retain kana-first display and keep the rare spelling search-only", "Keep the distinct sense/lexeme separate
// from homophones"): no change. No change either where the note's condition or value already holds:
//   大声 (251): the owner's zh-TW wording equals the draft (喧嘩 here means loud noise, not a quarrel);
//   にんじん (178): the kana headword is already shown, as the note asks; 人参／朝鮮人参 is information;
//   いらいら (424): POS is a single value in the schema and is already ADV; the meaning already names the する use;
//   ちょうだい (265), だって (482), 抱っこ (346, beyond its new meaning), 嗅ぐ (381, beyond its new meaning): the
//   distinctions asked for are guidance.
const SCHEMA='V250-OWNER-NOTE-REVISIONS-1';
const R=order=>'V250-REVIEW-SHEET-'+String(Math.ceil(order/40)).padStart(3,'0')+'#'+((order-1)%40+1);
const REVIEW=Object.freeze({
 [R(7)]:{en:'heartbreak; disappointment in love; being rejected or losing a romantic relationship'},
 [R(14)]:{en:'careless; irresponsible; halfhearted; moderate/appropriate (in a different sense)',zh:'敷衍；馬虎；不負責任；適度（依語境）'},
 [R(36)]:{exZh:'海浪拍打岩石，激起浪花。'},
 [R(52)]:{note:'撒く is written in kanji to distinguish it from homophones such as 巻く; まく is also valid in context.'},
 [R(63)]:{zh:'受異性或戀愛對象歡迎；有人緣'},
 [R(66)]:{exZh:'老師一一和每位學生說話。'},
 [R(69)]:{zh:'次女；第二個女兒',exZh:'我們的第二個女兒今年上小學了。'},
 [R(79)]:{en:'to become cooked (by boiling or simmering); to be done',zh:'煮熟；煮透'},
 [R(97)]:{zh:'種子；果核；（比喻）起因、來源'},
 [R(98)]:{exEn:'I tried looking at my reflection in the mirror.',exZh:'我試著照鏡子看看自己的樣子。'},
 [R(108)]:{exZh:'暑假時，我住在堂（表）兄弟姊妹家。'},
 [R(111)]:{exZh:'經過練習，我把用時縮短了五秒。'},
 [R(115)]:{zh:'公車站；路面電車停靠站'},
 [R(137)]:{zh:'消防分隊；消防站',exZh:'學校附近有消防分隊。'},
 [R(170)]:{zh:'讓……睡覺；讓……躺下；（麵糰等）靜置'},
 [R(174)]:{en:'sudden summer shower, typically in the late afternoon or early evening',exEn:'I got caught in a sudden shower on my way home and got wet.'},
 [R(183)]:{exJa:'雨なら、試合が中止になっても仕方がありません。',exKana:'あめなら、しあいが ちゅうしに なっても しかたが ありません。',exEn:"If it rains, it can't be helped if the game is called off.",exZh:'如果下雨，比賽取消也沒辦法。'},
 [R(206)]:{en:'to wave; to shake; to sprinkle; to reject or dump a romantic partner',zh:'揮動；搖晃；撒；拒絕（追求者）；甩掉（交往對象）'},
 [R(210)]:{exZh:'要超越前方車輛時，請小心。'},
 [R(236)]:{exZh:'偶爾想吃一頓豪華大餐。'},
 [R(239)]:{exJa:'玄関で靴を脱いだら、きちんと揃えましょう。',exKana:'げんかんで くつを ぬいだら、きちんと そろえましょう。',exEn:'After taking off your shoes at the entrance, line them up neatly.',exZh:'在玄關脫鞋後，把鞋子排整齊吧。'},
 [R(261)]:{zh:'正是；恰好；確確實實'},
 [R(279)]:{zh:'看不見了；跟丟；（比喻）迷失'},
 [R(286)]:{zh:'大份；大碗',exZh:'我點了大碗拉麵。'},
 [R(287)]:{zh:'超越；超車；趕過'},
 [R(298)]:{exEn:'I was criticized and instinctively retorted.',exZh:'被人數落後，我忍不住回嘴了。'},
 [R(303)]:{exEn:'Autumn is the season for delicious mushrooms.',exZh:'秋天是菇類最美味的季節。'},
 [R(306)]:{en:'to light up; to come on (of a light)',zh:'（燈）亮起'},
 [R(335)]:{exEn:'It rained incredibly hard last night.',exZh:'昨晚雨下得非常大。'},
 [R(345)]:{en:'to be appalled; to be dumbfounded or exasperated (usually negatively)',zh:'傻眼；感到無奈或受不了'},
 [R(346)]:{en:"holding or carrying a child in one's arms; picking up a child"},
 [R(351)]:{exJa:'朝ご飯にご飯を食べて、味噌汁を飲みました。',exKana:'あさごはんに ごはんを たべて、みそしるを のみました。',exEn:'For breakfast, I ate rice and had miso soup.',exZh:'早餐吃了白飯，喝了味噌湯。'},
 [R(355)]:{exZh:'鳥兒從一大早就在鳴叫。'},
 [R(361)]:{en:"I'm home; (adverb) now, at present; immediately",zh:'我回來了；（副詞）現在、目前；馬上'},
 [R(370)]:{exZh:'因為名稱很長，所以我們都用簡稱。'},
 [R(373)]:{zh:'儲存；累積；存（錢）'},
 [R(375)]:{exZh:'這家餐廳的餐點份量很大。'},
 [R(378)]:{exEn:'I was so happy that tears rolled down my cheeks.'},
 [R(381)]:{zh:'聞（氣味）；嗅'},
 [R(404)]:{zh:'黴菌；黴'},
 [R(416)]:{en:'goods; article; item; kind of product',zh:'物品；商品；品項'},
 [R(419)]:{en:"addressee's name (especially on mail)",zh:'收件人姓名；稱謂',exEn:"I wrote the addressee's name on the envelope.",exZh:'我在信封上寫了收件人的姓名。'},
 [R(454)]:{exJa:'天井から雨水が漏れています。',exKana:'てんじょうから あまみずが もれて います。',exEn:'Rainwater is leaking through the ceiling.',exZh:'雨水從天花板漏下來。'},
 [R(474)]:{zh:'睡得迷迷糊糊；還沒睡醒',exZh:'因為還沒睡醒，穿錯鞋就出門了。'},
 [R(477)]:{exZh:'我正在考慮各種旅行計畫。'},
 [R(484)]:{zh:'刊載；被刊登；放在……上面'},
 [R(485)]:{zh:'撞上；碰撞；朝……投擲（使其撞上）'}
});
const SEARCH='; the spelling is not shown to learners, but stays a search-only spelling so that searching it still finds the word';
const note=(order,word,text,why)=>({ref:R(order),kind:'NOTE',change:word+' headword note → "'+text+'"',why:'Your note: '+why+' Claude completed the wording.',apply:{note:text}});
const pos=(order,word,from,to,why)=>({ref:R(order),kind:'POS',change:word+': POS '+from+' → '+to,why:'Your note: '+why+' The schema holds one POS per entry, so Claude chose the one the example uses.',apply:{pos:to}});
// ためる and におう take two alternate spellings (an array in alternateSpelling); the v2.50 promotion must flatten it into
// alsoWritten rather than wrap it as v2.40 did.
const CONFIRM=Object.freeze([
 note(20,'ほくろ','黒子 is kept for search only, and only for this reading (ほくろ); the same spelling is also read くろこ (a stagehand in traditional theater), a separate word.','黒子 is also くろこ, so the search-only spelling must be reading-specific.'),
 note(39,'ごみ','塵 is kept for search only, and only for this reading (ごみ); the same kanji is also read ちり (dust; a speck), a separate word.','search-only 塵 must be reading-specific (ちり is a separate word/reading).'),
 {ref:R(63),kind:'HEADWORD',change:'持てる → headword もてる (kana), with 持てる shown as an alternate spelling; example 兄は学生のころ、とてももてたそうです。 (your wording); headword note → "もてる (to be popular) is usually written in kana; 持てる is also correct, but it is the same spelling as the potential form of 持つ (can hold)."',
  why:'Your note prefers the kana headword もてる for romantic popularity, with 持てる as an alternate if supported (it is), and gives the example. Claude wrote the headword note. Your zh-TW meaning is applied already.',
  apply:{head:'もてる',alt:'持てる',exJa:'兄は学生のころ、とてももてたそうです。',note:'もてる (to be popular) is usually written in kana; 持てる is also correct, but it is the same spelling as the potential form of 持つ (can hold).'}},
 pos(66,'一人一人','ADV','N','一人一人 is nominal (as in 生徒一人一人に) as well as adverbial; "N/ADV if supported".'),
 note(90,'蜘蛛','蜘蛛: written in kanji here because the kanji tells it apart from 雲 (くも); くも and クモ are also standard and correct.','keep 蜘蛛; クモ and くも are also standard; the kanji aids distinction from 雲, not that kana is incorrect.'),
 note(104,'海苔','海苔: written in kanji here because the kanji tells it apart from 糊 (のり); のり is also common and correct.','keep 海苔; のり is also common; the kanji aids distinction from 糊, but kana is not incorrect.'),
 note(107,'蟻','蟻: written in kanji here because the kanji helps tell it apart from homophones (有り); あり and アリ are also common and correct.','keep 蟻; アリ and あり are also common; the kanji helps distinguish homophones and is not obligatory.'),
 note(108,'いとこ','いとこ in kana covers every cousin. The alternate spelling 従兄弟 is valid, but in careful writing it suggests male cousins; 従姉妹 (female cousins) and 従兄妹／従姉弟 (mixed) are also written.','従兄弟 may imply male cousins; a learner note may include 従姉妹 and 従兄妹／従姉弟.'),
 {ref:R(126),kind:'DISPLAY',change:'りんご: 林檎 removed from the learner display'+SEARCH,why:'Your note: 林檎 is valid but less common; "keep it for search rather than requiring learners to study the kanji".',apply:{alt:null,altSearch:'林檎'}},
 note(172,'しみる','Written in kana: the verb has different kanji spellings by sense (染みる, 沁みる, 滲みる, 浸みる). 染みる is shown as one of them, not as the only spelling for every sense (such as stinging).','染みる, 沁みる, 滲みる and 浸みる are used for different senses; do not teach 染みる as the only kanji spelling for stinging.'),
 {ref:R(190),kind:'WORDING',change:'番地: meanings "numbered lot (land parcel) in a Japanese address" / （日本地址中的）番地；地段編號; example en "I wrote the lot number in the address wrong." / zh-TW 地址中的番地寫錯了。',
  why:'Your note: 番地 is a numbered land parcel or lot in a Japanese address, not necessarily a Taiwanese street door number. Claude rewrote the meanings and example translations, which said "house number" / 門牌號碼.',
  apply:{en:'numbered lot (land parcel) in a Japanese address',zh:'（日本地址中的）番地；地段編號',exEn:'I wrote the lot number in the address wrong.',exZh:'地址中的番地寫錯了。'}},
 {ref:R(300),kind:'WORDING',change:'弱虫: meanings "coward; weakling; scaredy-cat (informal; teasing or insulting)" / 膽小鬼；懦夫（口語；帶有嘲弄或貶意）',
  why:'Your note: mark 弱虫 as a teasing or insulting informal expression, not a neutral description. Claude added the register to both meanings.',
  apply:{en:'coward; weakling; scaredy-cat (informal; teasing or insulting)',zh:'膽小鬼；懦夫（口語；帶有嘲弄或貶意）'}},
 {ref:R(373),kind:'HEADWORD',change:'溜める → headword ためる (kana), with 貯める and 溜める as alternate spellings; example 旅行のためにお金を貯めています。 (your wording); headword note → "Written in kana as the general headword: 貯める is used for saving money, and 溜める for letting water, work, etc. accumulate."',
  why:'Your note: use 貯める for saving money and 溜める for accumulating water, work, etc.; prefer kana ためる as the umbrella headword with both as sense-specific spellings. Claude wrote the headword note. Your zh-TW meaning is applied already.',
  apply:{head:'ためる',alt:['貯める','溜める'],exJa:'旅行のためにお金を貯めています。',note:'Written in kana as the general headword: 貯める is used for saving money, and 溜める for letting water, work, etc. accumulate.'}},
 pos(436,'すべて','N','ADV','POS should include ADV as well as N, since the example uses すべて adverbially.'),
 {ref:R(445),kind:'HEADWORD',change:'匂う → headword におう (kana), with 匂う and 臭う as alternate spellings; example 冷蔵庫の中が少しにおいます。 (your wording); headword note → "Written in kana as the general headword: 匂う is neutral or pleasant, and 臭う suggests an unpleasant smell."',
  why:'Your note: 匂う is neutral or pleasant, 臭う suggests an unpleasant odor; prefer におう with both kanji as sense-specific variants. Claude wrote the headword note.',
  apply:{head:'におう',alt:['匂う','臭う'],exJa:'冷蔵庫の中が少しにおいます。',note:'Written in kana as the general headword: 匂う is neutral or pleasant, and 臭う suggests an unpleasant smell.'}},
 note(460,'いろんな','いろんな is a conversational variant of いろいろな.','mark いろんな as a conversational variant of いろいろな (in the headword note, because a translation may not contain kana).'),
 {ref:R(183),kind:'CHECK',change:'仕方がない: your example 雨なら、試合が中止になっても仕方がありません。 uses the polite form 仕方がありません; the example checks (EXAMPLE_MISSING_WORD, EXAMPLE_READING_MISSING) are waived for this entry only',
  why:'The checks look for 仕方がない itself and do not recognize its polite form, so they would keep the entry from promotion. Your wording is applied as given.',waive:['EXAMPLE_MISSING_WORD','EXAMPLE_READING_MISSING'],waiveExact:true,apply:{exJa:'雨なら、試合が中止になっても仕方がありません。'}},
 pos(475,'あちこち','PRON','ADV','allow ADV as well as pronoun/noun usage; in the example あちこち modifies 探しました adverbially.')
]);
// v2.50: "teaching" is left out (every level note says "provisional teaching level"), and lowercase "distinguish", which
// these notes use only to explain a kanji headword (撒く, 蟻, 点く, 嗅ぐ).
const GUIDANCE_PATTERN=/\b(Teach|teach|Distinguish|Link|Recognize|Explain|Contrast|contrast|compare)\b/;
const CONFIRM_REPLY=Object.freeze({});
module.exports=Object.freeze({SCHEMA,REVIEW,CONFIRM,CONFIRM_REPLY,GUIDANCE_PATTERN});
