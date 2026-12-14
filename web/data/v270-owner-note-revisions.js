'use strict';
// v2.70 F27-003: binding owner notes on V270-REVIEW-SHEET-001–007. Same structure and shared code as v2.20–v2.60
// (effective-entries-pipeline.js): REVIEW (owner wording applied as given), CONFIRM (changes Claude completed or
// interpreted; each applies only after an owner ACCEPT on V270-CONFIRM-SHEET-NNN), GUIDANCE (teaching points recorded
// for a later release).
// 2026-12-14: all 250 rows returned ACCEPT, every row with a note. 168 notes confirm the draft ("No correction
// required"); most of the rest are clarifications that need no change. Owner wording is applied as given below (26
// words). Where a note offers two wordings, the one the note prefers is used, or the first when it states no preference
// (お世話になる "more natural", キーボード "prefer latter", これまで, キャップ, セーラー服 first). ジャージー keeps its
// example: the note changes it "only if the app supports an alternate-form example", which it does not.
const SCHEMA='V270-OWNER-NOTE-REVISIONS-1';
const R=(sheet,row)=>'V270-REVIEW-SHEET-00'+sheet+'#'+row;
const REVIEW=Object.freeze({
 [R(1,1)]:Object.freeze({exJa:'髪型を変えたら、友達が気づきました。',exKana:'かみがたを かえたら、ともだちが きづきました。',exEn:'When I changed my hairstyle, my friends noticed.',exZh:'換了髮型之後，朋友注意到了。'}),
 [R(1,9)]:Object.freeze({exJa:'最近、便秘で困っています。',exKana:'さいきん、べんぴで こまって います。',exEn:"I've been having trouble with constipation lately.",exZh:'最近一直為便秘所困擾。'}),
 [R(1,10)]:Object.freeze({en:'shrimp; prawn (also used in names of lobsters)',zh:'蝦；部分龍蝦類的名稱'}),
 [R(1,22)]:Object.freeze({zh:'貉（日本狸；非浣熊）',exZh:'在山附近看到一隻貉。'}),
 [R(1,24)]:Object.freeze({exZh:'這碗湯的鹹味剛剛好。'}),
 [R(1,38)]:Object.freeze({exJa:'毎日同じ料理ばかりで、うんざりしています。',exKana:'まいにち おなじ りょうりばかりで、うんざり して います。'}),
 [R(2,4)]:Object.freeze({exZh:'在日本期間，寄宿家庭給了我很多照顧。'}),
 [R(2,11)]:Object.freeze({exEn:"So far, I've never been abroad."}),
 [R(2,15)]:Object.freeze({exKana:'この ボタンを おして ください。そうすると、ドアが あきます。'}),
 [R(2,24)]:Object.freeze({exEn:'It might snow tomorrow.'}),
 [R(2,30)]:Object.freeze({zh:'扁桃仁（常稱杏仁）',exZh:'我把扁桃仁當零食吃。'}),
 [R(2,36)]:Object.freeze({zh:'電子郵件地址；網址；（較少）地址',exZh:'請把電子郵件寄到這個地址。'}),
 [R(2,40)]:Object.freeze({zh:'耳機（耳塞式或入耳式等）'}),
 [R(3,20)]:Object.freeze({zh:'炸肉排；裹粉油炸的排類（如豬排、雞排）',exZh:'午餐吃了炸肉排。'}),
 [R(3,27)]:Object.freeze({exZh:'新的鍵盤打起來很順手。'}),
 [R(3,30)]:Object.freeze({exEn:'Please open the bottle cap.'}),
 [R(5,2)]:Object.freeze({zh:'水槽；廚房洗滌槽'}),
 [R(5,8)]:Object.freeze({alt:'ジャージ'}),
 [R(5,11)]:Object.freeze({exZh:'你喜歡哪一類音樂？'}),
 [R(5,19)]:Object.freeze({exEn:'I put a sticker on my computer.'}),
 [R(5,32)]:Object.freeze({exZh:'國中時我穿水手服式制服。'}),
 [R(6,8)]:Object.freeze({zh:'入住登記；（機場）辦理登機／報到手續'}),
 [R(6,9)]:Object.freeze({exZh:'我把交通卡儲值了1,000日圓。'}),
 [R(6,14)]:Object.freeze({zh:'面紙；抽取式面紙'}),
 [R(6,20)]:Object.freeze({exZh:'這支錶是數位式的，時間很容易看清楚。'}),
 [R(7,7)]:Object.freeze({en:'hamburger steak (ground-meat patty served without a bun, often beef or mixed beef and pork)',zh:'漢堡排（不夾麵包的絞肉排）'})
});
// Notes that point to a change without giving its wording: Claude completed it; each applies only once confirmed.
const search=(s,r,word,sp,why)=>({ref:R(s,r),kind:'DISPLAY',change:word+': '+sp+' added as a search-only spelling (not shown to learners; searching it finds the word)',
 why:'Your note: '+why+' Claude chose search-only rather than a shown alternate, as for 沈菜 and 御田.',apply:{altSearch:sp}});
const gloss=(s,r,word,field,from,to,why)=>({ref:R(s,r),kind:'WORDING',change:word+': '+(field==='en'?'English':'zh-TW')+' meaning 「'+from+'」 → 「'+to+'」',
 why:'Your note: '+why+' Claude wrote the new meaning.',apply:{[field]:to}});
const CONFIRM=Object.freeze([
 search(1,3,'惣菜','総菜','"惣菜 is appropriate, with 総菜 and そうざい ordinary alternatives."'),
 search(1,32,'ウインドウ','ウィンドウ','"consider ウィンドウ as a recognition/search alternate."'),
 search(1,33,'クラスメート','クラスメイト','"クラスメイト is also frequent and may be retained for search."'),
 search(2,7,'お疲れ様','お疲れさま','"お疲れ様 and お疲れさま are valid."'),
 gloss(2,23,'はい','zh','是；好的；（點名時）有；（遞東西時）給你','是；好的；（點名時）有／到；（遞東西時）給你','"Roll-call response may be rendered 「有／到」 depending on context."'),
 search(3,3,'ウェイトレス','ウエイトレス','"ウエイトレス is an alternative."'),
 gloss(3,18,'カステラ','zh','長崎蛋糕；蜂蜜蛋糕','長崎蛋糕','"not every version contains honey. 長崎蛋糕 is a good primary Taiwan gloss."'),
 gloss(5,26,'スナック','zh','零食；小吃；（日式）小酒館','零食；小吃；小型日式酒吧','"Prefer 小型日式酒吧 for the latter gloss."'),
 search(5,28,'スパゲティ','スパゲッティ','"スパゲッティ and スパゲティ are valid variants."'),
 gloss(5,31,'スポンジ','zh','海綿；菜瓜布；海綿蛋糕','海綿；洗碗海綿；海綿蛋糕','"for dishes 「洗碗海綿」 is precise, whereas 菜瓜布 can include abrasive scouring pads."'),
 gloss(5,37,'ゼミ','zh','（大學）專題討論課；研究室','（大學）專題討論課；研討小組','"研究室 is not an exact synonym in every context."'),
 gloss(5,39,'ソーセージ','zh','香腸；德式香腸','香腸','"not exclusively German sausages; 香腸 is the core meaning."'),
 gloss(6,23,'デメリット','en','demerit; disadvantage; drawback','disadvantage; drawback; demerit','"disadvantage; drawback" is more natural as core gloss than demerit.'),
 {ref:R(6,37),kind:'WORDING',change:'ネガティブ: English meaning 「negative (pessimistic); negative (of a photo)」 → 「negative; pessimistic」; zh-TW 「負面的；消極的；（照片）底片」 → 「負面的；消極的」',
  why:'Your note: "For film photography the noun sense is normally ネガ or ネガフィルム; … avoid treating 底片 as an adjective." Claude removed the photo sense from this A-na entry.',
  apply:{en:'negative; pessimistic',zh:'負面的；消極的'}}
]);
const GUIDANCE_PATTERN=/\b(Teach|teach|Distinguish|Link|Recognize|Explain|Contrast|contrast|compare)\b/;
const CONFIRM_REPLY=Object.freeze({});
module.exports=Object.freeze({SCHEMA,REVIEW,CONFIRM,CONFIRM_REPLY,GUIDANCE_PATTERN});
