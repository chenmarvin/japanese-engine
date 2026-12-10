'use strict';
// v2.20 F22-003: binding owner notes on V220-REVIEW-SHEET-001–006 (ACCEPT + note = accept with the note's changes,
// AC-F22-003-03). Same structure and shared code as v1.90/v2.00 (effective-entries-pipeline.js):
//   REVIEW   wording the owner supplied verbatim, applied as given (reviewer commentary after the value is not text);
//   CONFIRM  changes Claude had to complete or interpret; each takes effect only after an owner ACCEPT on
//            V220-CONFIRM-SHEET-001;
//   GUIDANCE notes that ask what to teach or distinguish; recorded for a later release (OD-8), not applied to v2.20 text.
// Notes that only confirm the draft ("retain as drafted", "N4 provisional confirmed", "keep 解答") need no change.
// alt: the alternate spelling shown to learners (null = not shown; owner notes on rare ateji such as 型録, 護謨).
const SCHEMA='V220-OWNER-NOTE-REVISIONS-1';
const R=order=>'V220-REVIEW-SHEET-'+String(Math.ceil(order/40)).padStart(3,'0')+'#'+((order-1)%40+1);
const REVIEW=Object.freeze({
 [R(1)]:{"zh":"讓……通過；使……穿過；（目を通す）瀏覽、過目"},
 [R(5)]:{"exEn":"He too has become a fully fledged cook."},
 [R(12)]:{"exEn":"I used paints to make a picture of the sky.","exZh":"我用顏料畫了天空。"},
 [R(16)]:{"en":"iron (for clothes)","zh":"熨斗"},
 [R(21)]:{"en":"accent; pitch accent (in Japanese); stress accent (in other languages)","zh":"口音；音調重音（如日語）；強弱重音","exEn":"The pitch accent of this word is difficult.","exZh":"這個詞的音調重音很難掌握。"},
 [R(32)]:{"zh":"字母；拉丁字母（羅馬字母）","exZh":"請用羅馬字母寫下名字。"},
 [R(44)]:{"en":"earring (in Japanese, usually a clip-on/non-pierced earring)","zh":"耳環（在日語中通常指夾式、不需穿耳洞的耳環）"},
 [R(49)]:{"zh":"即食的；即溶的；速食的（食品或飲品）"},
 [R(50)]:{"exZh":"第三個選項是正確答案。"},
 [R(53)]:{"exZh":"我們的祖先曾經住在這個村子。"},
 [R(57)]:{"exZh":"哥哥因為生病而從大學退學了。"},
 [R(69)]:{"zh":"缽；花盆","exZh":"我在花盆裡撒了花種。"},
 [R(72)]:{"zh":"不完整；零頭；不徹底的、不認真的","exZh":"請不要抱著半吊子的心態就開始做。"},
 [R(77)]:{"exZh":"有一隻襪子不見了。"},
 [R(85)]:{"exZh":"前方有急彎。"},
 [R(88)]:{"exZh":"我在機場商店買了免稅化妝品。"},
 [R(89)]:{"exJa":"目的地まであと10分ぐらいです。","exKana":"もくてきちまで あと じゅっぷん ぐらいです。"},
 [R(91)]:{"alt":null},
 [R(95)]:{"en":"only; just; merely (also ただで: free of charge)","zh":"只；僅僅（另：ただで 免費）","exJa":"ただ話を聞いてほしいだけです。","exKana":"ただ はなしを きいて ほしい だけです。","exEn":"I just want you to listen to me.","exZh":"我只是希望你聽我說。","alt":null},
 [R(97)]:{"exEn":"I made good use of my summer holidays.","exZh":"我度過了一個充實而有意義的暑假。"},
 [R(102)]:{"alt":null},
 [R(106)]:{"zh":"紅葉；秋葉轉紅／變色","exZh":"我去京都欣賞秋天的紅葉。"},
 [R(110)]:{"en":"half-moon; half a month (context-dependent)","zh":"半月；弦月；半個月（依語境）"},
 [R(118)]:{"zh":"叔叔（父親的弟弟）；舅舅（母親的弟弟）","exZh":"我的叔叔（或舅舅）在大阪開店。"},
 [R(119)]:{"exZh":"請不要太用力按電腦鍵盤的按鍵。"},
 [R(121)]:{"zh":"辣味；（酒）不甜、偏乾型；（評論）辛辣、嚴厲"},
 [R(123)]:{"exZh":"海岬的末端有一座白色燈塔。"},
 [R(126)]:{"zh":"強行；硬是；強迫（不顧本人意願）"},
 [R(142)]:{"zh":"乾洗；專業洗衣服務"},
 [R(144)]:{"zh":"鮮奶油；乳霜；奶油狀餡料（依語境）","exZh":"咖啡要加鮮奶油嗎？"},
 [R(147)]:{"zh":"學校操場；校內的活動空地","exZh":"孩子們在學校操場上玩耍。"},
 [R(152)]:{"en":"green; (golf) putting green","zh":"綠色；（高爾夫）果嶺"},
 [R(155)]:{"exJa":"窓から雪に覆われた山脈が見えます。","exKana":"まどから ゆきに おおわれた さんみゃくが みえます。"},
 [R(156)]:{"exZh":"弟弟很擅長算數（小學數學）。"},
 [R(160)]:{"exJa":"ラジオで野球の試合の実況を聞きました。","exKana":"ラジオで やきゅうの しあいの じっきょうを ききました。","exZh":"我透過廣播收聽了棒球比賽的實況轉播。"},
 [R(163)]:{"en":"to appear in a photograph or image; to be captured on camera; to come out in a photograph","zh":"被拍攝到；出現在照片或影像中；拍得（好或不好）"},
 [R(164)]:{"exZh":"我正在跟網球教練學習。"},
 [R(165)]:{"zh":"列車車掌；列車乘務員（負責車內服務及安全等）","exZh":"我把車票給車掌看了。"},
 [R(167)]:{"zh":"電線；連接線；代碼","exZh":"電腦的連接線太短，接不到。"},
 [R(171)]:{"exJa":"会議の始めに資料を配りました。","exKana":"かいぎの はじめに しりょうを くばりました。","exEn":"We handed out the materials at the start of the meeting.","exZh":"我們在會議開始時發了資料。"},
 [R(175)]:{"exEn":"When you insert a coin, juice comes out.","exZh":"投入硬幣後，果汁就會出來。"},
 [R(176)]:{"exJa":"写真には上半身だけが写っています。","exKana":"しゃしんには じょうはんしんだけが うつって います。"},
 [R(185)]:{"zh":"生理機能；月經；生理期","exZh":"生理期時請不要勉強自己。"},
 [R(188)]:{"alt":null},
 [R(189)]:{"exZh":"姊姊每天早上都會看電視上的運勢占卜。"},
 [R(191)]:{"exZh":"顧客人數會隨季節增減。"},
 [R(195)]:{"zh":"代名詞；（比喻）某事物的代名詞、代表"},
 [R(200)]:{"alt":null,"exZh":"我用髮圈綁了頭髮。"},
 [R(208)]:{"zh":"作答卷；答案卷","exZh":"請先寫上名字再交答案卷。"},
 [R(211)]:{"zh":"警報器；警報聲；警笛","exZh":"我聽到救護車的警笛聲。"},
 [R(218)]:{"en":"salaried company employee (traditionally especially men); office worker","zh":"受薪上班族；公司職員（傳統上多指男性）"},
 [R(226)]:{"zh":"座位；片狀材料（紙、塑膠等）；墊子"},
 [R(231)]:{"zh":"劇本；腳本；情境、事態發展方案","exEn":"He is writing a film script."},
 [R(236)]:{"exZh":"祖父的興趣是畫油畫。"}
});
// One row per review row (the confirmation sheet is keyed by review-sheet reference).
const SEARCH='; the kanji spelling is not shown to learners, but stays a search-only spelling so that searching it still finds the word (AC-F22-004-08)';
const CONFIRM=Object.freeze([
 {ref:R(1),kind:'CHECK',change:'meaning zh-TW 讓……通過；使……穿過；（目を通す）瀏覽、過目 (your wording), with the TRANSLATION_INVALID check (Japanese kana in the Chinese gloss) waived for this entry',
  why:'Your note quotes 目を通す in the Chinese meaning on purpose; the check otherwise keeps the entry from promotion.',
  apply:{zh:'讓……通過；使……穿過；（目を通す）瀏覽、過目'},waive:['TRANSLATION_INVALID']},
 {ref:R(91),kind:'DISPLAY',change:'カタログ: 型録 removed from the learner display (your note)'+SEARCH,
  why:'Your note: clear 型録 from learner-facing display. The v2.20 requirements (AC-F22-004-08) use 型録 → カタログ as the search example; Claude proposes keeping it for search only.',
  apply:{altSearch:'型録'}},
 {ref:R(95),kind:'CHECK',change:'ただ: meaning zh-TW 只；僅僅（另：ただで 免費） (your wording), with the TRANSLATION_INVALID check waived for this entry; 只 removed from the learner display (your note)'+SEARCH,
  why:'Your note quotes ただで in the Chinese meaning on purpose, and asks to omit 只 from learner display.',
  apply:{zh:'只；僅僅（另：ただで 免費）',altSearch:'只'},waive:['TRANSLATION_INVALID']},
 {ref:R(102),kind:'DISPLAY',change:'ほぼ: 略 removed from the learner display (your note)'+SEARCH,
  why:'Your note: omit 略 from standard learner-facing alternatives.',apply:{altSearch:'略'}},
 {ref:R(188),kind:'DISPLAY',change:'コンクリート: 混凝土 removed from the learner display (your note)'+SEARCH,
  why:'Your note: omit 混凝土 from learner-facing Japanese display.',apply:{altSearch:'混凝土'}},
 {ref:R(200),kind:'DISPLAY',change:'ゴム: 護謨 removed from the learner display (your note)'+SEARCH,
  why:'Your note: omit 護謨 from learner-facing Japanese alternatives.',apply:{altSearch:'護謨'}}
]);
const GUIDANCE_PATTERN=/\b(Teach|teach|Distinguish|distinguish|Link|Recognize|Explain|Contrast|contrast|compare)\b/;
module.exports=Object.freeze({SCHEMA,REVIEW,CONFIRM,GUIDANCE_PATTERN});
