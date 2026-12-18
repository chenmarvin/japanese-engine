'use strict';
// v3.00 F30-004: binding owner notes on V300-REVIEW-SHEET-001–004. Same structure and shared code as v2.20–v2.90
// (effective-entries-pipeline.js): REVIEW (owner wording applied as given), CONFIRM (changes Claude completed or
// interpreted; each applies only after an owner ACCEPT on V300-VOCAB-CONFIRM-SHEET-NNN), GUIDANCE (teaching points recorded
// for a later release, matched by GUIDANCE_PATTERN).
// 2026-12-18: all 145 rows returned ACCEPT, every row with a note. The "Accept with correction" notes that give new field
// values are applied as given below; only the "; " or ". " that separates a value from the rest of the note is dropped.
// Corrections that quote Japanese inside a translation (a check waiver) and spelling or display changes go on
// V300-VOCAB-CONFIRM-SHEET-001. The other notes confirm the draft or clarify without asking for a change.
// 2026-12-18: V300-VOCAB-CONFIRM-SHEET-001 returned, all 6 ACCEPT. The three waiver notes restrict the exception to the exact
// record, field and text ("not a general waiver"), so those rows carry waiveExact as well as waiveScope (v2.50 precedent).
const SCHEMA='V300-OWNER-NOTE-REVISIONS-1';
const R=(sheet,row)=>'V300-REVIEW-SHEET-00'+sheet+'#'+row;
const F=Object.freeze;
const REVIEW=F({
 [R(1,8)]:F({en:'hand luggage; personal baggage; carry-on baggage (in a cabin context)',exJa:'この便では、手荷物は一つまで機内に持ち込めます。',exKana:'この びんでは、てにもつは ひとつまで きないに もちこめます。',exEn:'On this flight, you may take up to one piece of hand luggage into the cabin.',exZh:'這個航班最多可攜帶一件隨身行李進入客艙。'}),
 [R(1,10)]:F({exJa:'この薬は粉薬ではなく、錠剤です。',exKana:'この くすりは こなぐすりではなく、じょうざいです。',exEn:'This medicine comes in tablets, not powder.',exZh:'這種藥是錠劑，不是粉末藥劑。'}),
 [R(1,12)]:F({zh:'看慣；看熟（否定形：不熟悉的、不常見的）',exZh:'有個我不熟悉的人站在家門前。'}),
 [R(1,23)]:F({zh:'母方；母親那一邊的親屬；母系',exZh:'我外公住在九州。'}),
 [R(1,27)]:F({exEn:'No open flames or ignition sources here.',exZh:'這裡嚴禁使用火源。'}),
 [R(1,31)]:F({exZh:'我和孩子們一起探索了海邊的洞窟。'}),
 [R(1,34)]:F({en:'tornado; a violent rotating column of air (also written 龍巻)'}),
 [R(2,10)]:F({zh:'零下；低於冰點（氣溫）'}),
 [R(2,14)]:F({exEn:'It is important to keep making small efforts day after day.',exZh:'每天付出一點努力，日積月累，是很重要的。'}),
 [R(2,19)]:F({exZh:'西邊的天空漸漸布滿了雨雲。'}),
 [R(2,22)]:F({exEn:'The sun is strong, so I\'ll use a parasol when I go out.'}),
 [R(2,25)]:F({exZh:'我分12期付款買了電腦。'}),
 [R(2,28)]:F({exZh:'我和孩子們一起布置聖誕裝飾。'}),
 [R(2,33)]:F({exJa:'彼は不健康な生活を見直そうとしています。',exKana:'かれは ふけんこうな せいかつを みなおそうと して います。',exEn:'He is trying to change his unhealthy lifestyle.',exZh:'他正試著調整自己不健康的生活方式。'}),
 [R(3,5)]:F({exEn:'I can\'t sing in tune, so karaoke isn\'t my strong suit.'}),
 [R(3,9)]:F({exEn:'This towel feels nice against the skin and is comfortable to use.'}),
 [R(3,11)]:F({en:'horoscope; astrological fortune-telling (by the stars or zodiac signs)',zh:'星座占卜；星座運勢'}),
 [R(3,12)]:F({exJa:'父方の親戚は北海道にたくさんいます。',exKana:'ちちかたの しんせきは ほっかいどうに たくさん います。',exEn:'Many of my relatives on my father\'s side live in Hokkaido.',exZh:'我父親那邊有很多親戚住在北海道。'}),
 [R(3,17)]:F({exEn:'Please pour a little soy sauce into a small dish.'}),
 [R(3,22)]:F({zh:'肉店；肉舖；肉販（視語境）'}),
 [R(3,23)]:F({exKana:'この つくえは よこはばが ひゃくにじゅうセンチ あります。'}),
 [R(3,28)]:F({en:'selective or picky eating; eating an overly limited or unbalanced range of foods',zh:'偏食；挑食（食物種類過於偏狹）'}),
 [R(3,29)]:F({en:'shoe shop; shoe retailer (shopkeeper, depending on context)'}),
 [R(3,36)]:F({en:'lunch (very casual; traditionally masculine-sounding, but not restricted to men)',zh:'午飯；午餐（較隨性的口語，傳統上帶男性化語感，但不限男性）'}),
 [R(3,38)]:F({zh:'小巷；小路；後巷；避開主要道路的替代路線',exEn:'The main road was congested, so we took a back street.'}),
 [R(4,4)]:F({exEn:'My friend from Osaka speaks the Kansai dialect.',exZh:'我來自大阪的朋友說關西腔。'}),
 [R(4,6)]:F({exJa:'荷物が重量制限を超えると、追加料金がかかります。',exKana:'にもつが じゅうりょうせいげんを こえると、ついかりょうきんが かかります。',exEn:'If your luggage exceeds the weight limit, an extra fee will apply.',exZh:'行李超過重量限制的話，就要付額外費用。'}),
 [R(4,9)]:F({exJa:'予告編を見て、その映画がとても見たくなりました。',exKana:'よこくへんを みて、その えいがが とても みたく なりました。',exEn:'After seeing the trailer, I really wanted to see the film.',exZh:'看完預告片後，我很想去看那部電影。'}),
 [R(4,11)]:F({exZh:'他在班上是個很有趣的人。'}),
 [R(4,16)]:F({en:'silent or vibrate mode (on a mobile phone; sound behavior varies by device and settings)',zh:'（手機的）靜音／震動等禮儀模式（依裝置設定而異）'}),
 [R(4,19)]:F({exEn:'What does a typical Japanese household eat for breakfast?',exZh:'一般日本家庭早餐都吃什麼？'}),
 [R(4,22)]:F({exJa:'修理代がこんなに高いなら、いっそのこと新しいのを買いましょう。',exKana:'しゅうりだいが こんなに たかいなら、いっそのこと あたらしいのを かいましょう。',exEn:'If the repair costs this much, we might as well buy a new one.',exZh:'修理費這麼高的話，乾脆買個新的吧。'}),
 [R(4,24)]:F({en:'later on; in the future; in due course'})
});
const CONFIRM=F([
 F({ref:R(1,12),kind:'WORDING',change:'見慣れる: meaning_en → "to become accustomed to seeing; to get used to the sight of (negative 見慣れない: unfamiliar, not accustomed to seeing)" (your wording)',
  why:'Your wording quotes 見慣れない inside the English meaning; the translation check is waived for this exact wording.',
  apply:F({en:'to become accustomed to seeing; to get used to the sight of (negative 見慣れない: unfamiliar, not accustomed to seeing)'}),waive:F(['TRANSLATION_INVALID']),waiveScope:true,waiveExact:true}),
 F({ref:R(1,34),kind:'DISPLAY',change:'竜巻: 龍巻 → search-only spelling (not displayed); 竜巻 stays the display spelling',
  why:'Your note: "龍巻 (recognition/search only)". Claude maps this to the project\'s search-only spelling.',apply:F({altSearch:'龍巻'})}),
 F({ref:R(2,5),kind:'DISPLAY',change:'釣り銭: add 釣銭 as a search-only spelling (not displayed)',
  why:'Your note: "釣銭 is a standard spelling variant for recognition if supported". The project supports search-only spellings, so Claude proposes adding it.',apply:F({altSearch:'釣銭'})}),
 F({ref:R(3,19),kind:'WORDING',change:'澄ます: meanings → "to make clear (a liquid); to clear or concentrate the mind; to listen attentively (耳を澄ます); to put on a composed or unconcerned look" / 「使液體澄清；使心神沉靜、集中；（耳を澄ます）側耳傾聽；裝出若無其事或一本正經的樣子」 (your wording)',
  why:'Your wording quotes 耳を澄ます inside both meanings; the translation check is waived for this exact wording.',
  apply:F({en:'to make clear (a liquid); to clear or concentrate the mind; to listen attentively (耳を澄ます); to put on a composed or unconcerned look',zh:'使液體澄清；使心神沉靜、集中；（耳を澄ます）側耳傾聽；裝出若無其事或一本正經的樣子'}),
  waive:F(['TRANSLATION_INVALID']),waiveScope:true,waiveExact:true}),
 F({ref:R(4,1),kind:'DISPLAY',change:'メモリーカード: add メモリカード as a search-only spelling (not displayed)',
  why:'Your note: "メモリカード is another standard variant if search support is desired". Claude proposes adding it, so either spelling finds the word.',apply:F({altSearch:'メモリカード'})}),
 F({ref:R(4,11),kind:'WORDING',change:'キャラ: meaning_zh_tw → 「角色；人設；個性、形象（キャラクター 的口語簡稱）」 (your wording)',
  why:'Your wording names キャラクター inside the Chinese meaning; the translation check is waived for this exact wording.',
  apply:F({zh:'角色；人設；個性、形象（キャラクター 的口語簡稱）'}),waive:F(['TRANSLATION_INVALID']),waiveScope:true,waiveExact:true})
]);
const CONFIRM_REPLY=F({});
const GUIDANCE_PATTERN=/\b(Teach|teach|Distinguish|distinguish|Link|Recognize|Explain|Contrast|contrast|compare)\b/;
module.exports=F({SCHEMA,REVIEW,CONFIRM,CONFIRM_REPLY,GUIDANCE_PATTERN});
