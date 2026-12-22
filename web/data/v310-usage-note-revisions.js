'use strict';
// v3.10 F31-006: dispositions of the owner notes on V310-USAGE-SHEET-001 (an ACCEPT with a note is binding).
// Row: [usageId, kind ('TEXT_REVISED'|'NO_CHANGE'), summary, zh-TW, en]; null keeps the draft text in that language.
// 2026-12-21: V310-USAGE-SHEET-001 returned, all 25 ACCEPT with notes. Eleven corrections give their replacement text, applied
// verbatim: UN000761, 762, 763, 767, 769, 773, 775 and 779 both texts; UN000757 and 764 the English; UN000777 the Chinese.
// One clarification needs wording that Claude completed (UN000780 昨夜: さくや is also used in formal speech); it is listed in
// CONFIRM and stays hidden until the owner ACCEPTs it on V310-USAGE-CONFIRM-SHEET-001 (v310-usage-confirm.js). The other 13
// notes confirm the draft. The same note asks that ゆうべ be recognized as an alternate reading without merging entries: a
// search-only reading for V004465 is proposed on that confirmation row and is not applied until the owner accepts it.
const REVISIONS=Object.freeze([
 ['UN000756','NO_CHANGE',"Owner accepts on V310-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000757','TEXT_REVISED',"Owner correction on V310-USAGE-SHEET-001 applied verbatim to the English (Chinese kept).",
  null,
  "見慣れる describes getting used to the sight of something through repeated exposure, not just the act of looking. It is often used as 見慣れた～ (familiar ~) and 見慣れない～ (unfamiliar ~): 見慣れた景色 (a familiar view), 見慣れない人が家の前に立っていました (an unfamiliar person was standing in front of the house). 見慣れない does not necessarily mean that you have never seen the person or thing before."],
 ['UN000758','NO_CHANGE',"Owner accepts on V310-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000759','NO_CHANGE',"Owner accepts on V310-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000760','NO_CHANGE',"Owner accepts on V310-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000761','TEXT_REVISED',"Owner correction on V310-USAGE-SHEET-001 applied verbatim to both texts.",
  "「釣り銭」是付款後找回來的錢，常見於自動販賣機、售票機、商店告示及現金收付的情境：「釣り銭が出ないので、ちょうどの金額を入れてください」（不找零，請投入剛好的金額）。也寫作「釣銭」。日常對話通常說「お釣り」。「小銭」則指零錢、硬幣本身，不一定是找回來的錢。",
  "釣り銭 is the money returned as change after payment. It is common in cash-handling contexts and in notices on vending machines or ticket machines: 釣り銭が出ないので、ちょうどの金額を入れてください (no change is given, so please insert the exact amount). It is also written 釣銭. In everyday conversation people usually say お釣り. 小銭 means small change or coins in general, not necessarily money given back."],
 ['UN000762','TEXT_REVISED',"Owner correction on V310-USAGE-SHEET-001 applied verbatim to both texts.",
  "「見分ける」是他動詞，表示分辨、辨別，通常有明確要分辨的對象：「本物と偽物を見分ける」（分辨真貨和假貨）、「どちらがどちらか見分けるのが難しいです」（很難分辨哪個是哪個）。「見分けられる」可以是可能形（能分辨），也可以是被動形，必須依上下文判斷。",
  "見分ける is transitive: to tell apart or distinguish, usually with a clear pair or group to distinguish: 本物と偽物を見分ける (tell a genuine item from a fake), どちらがどちらか見分けるのが難しいです (it is hard to tell which is which). 見分けられる can be either the potential form (can tell apart) or the passive form; context determines which is intended."],
 ['UN000763','TEXT_REVISED',"Owner correction on V310-USAGE-SHEET-001 applied verbatim to both texts.",
  "「逃す」（のがす）常用來表示錯過機會：「せっかくのチャンスを逃してしまいました」（難得的機會就這樣錯過了）、「チャンスを逃さないようにする」（盡量不錯過機會）。「逃がす」（にがす）常指放走人或動物，或讓其逃走：「魚を逃がす」（把魚放走／讓魚跑掉）。兩者讀音不同，常見用法也有所不同，但意思有重疊，例如「チャンスを逃がす」也可以表示錯失機會。",
  "逃す (のがす) is often used for missing an opportunity: せっかくのチャンスを逃してしまいました (I let a valuable opportunity slip by), チャンスを逃さないようにする (try not to miss a chance). 逃がす (にがす) is commonly used for letting someone or an animal escape or go free: 魚を逃がす (let a fish go, or let it get away). The two verbs differ in reading and typical usage, but their meanings overlap: チャンスを逃がす can also mean missing a chance."],
 ['UN000764','TEXT_REVISED',"Owner correction on V310-USAGE-SHEET-001 applied verbatim to the English (Chinese kept).",
  null,
  "吹き飛ぶ is intransitive (to be blown away or off): 強い風で看板が吹き飛びました (the sign was blown away by a strong wind). The transitive partner is 吹き飛ばす (to blow something away): 風が帽子を吹き飛ばした (the wind blew the hat away)."],
 ['UN000765','NO_CHANGE',"Owner accepts on V310-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000766','NO_CHANGE',"Owner accepts on V310-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000767','TEXT_REVISED',"Owner correction on V310-USAGE-SHEET-001 applied verbatim to both texts.",
  "「星占い」是根據星象或星座推算運勢的占卜，例如電視或雜誌上的星座運勢：「毎朝、テレビで星占いを見ます」（每天早上都看電視上的星座運勢）。「占星術」則常指整套占星的方法或體系；兩詞的意思有重疊。",
  "星占い is astrological fortune-telling, including horoscopes based on zodiac signs, such as those on TV or in magazines: 毎朝、テレビで星占いを見ます (I watch the horoscope on TV every morning). 占星術 commonly refers to astrology as a broader system or practice; the meanings overlap."],
 ['UN000768','NO_CHANGE',"Owner accepts on V310-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000769','TEXT_REVISED',"Owner correction on V310-USAGE-SHEET-001 applied verbatim to both texts.",
  "「澄ます」有幾個不同的意思：使液體澄清、使心神沉靜集中、裝出若無其事或一本正經的樣子。常見的搭配是「耳を澄ます」（側耳傾聽）：「耳を澄ますと、遠くで波の音が聞こえます」（側耳傾聽，就能聽到遠處的海浪聲）。加上「耳を」，「仔細聽」的意思就很清楚。",
  "澄ます has several distinct senses: to make a liquid clear, to clear or concentrate the mind, and to put on a composed or unconcerned look. A common expression is 耳を澄ます (listen attentively): 耳を澄ますと、遠くで波の音が聞こえます (if you listen carefully, you can hear the waves in the distance). The object 耳を makes the listening sense clear."],
 ['UN000770','NO_CHANGE',"Owner accepts on V310-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000771','NO_CHANGE',"Owner accepts on V310-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000772','NO_CHANGE',"Owner accepts on V310-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000773','TEXT_REVISED',"Owner correction on V310-USAGE-SHEET-001 applied verbatim to both texts.",
  "「昼飯」（ひるめし）是較隨性、略帶粗獷語感的口語，傳統上帶男性化語感，但不限男性使用。比較中性的日常說法是「昼ご飯」；「昼食」則較正式，常見於書面、職場或行程安排等情境，也可用於口語。",
  "昼飯 (ひるめし) is a casual, somewhat rough-sounding word for lunch. It traditionally sounds masculine, but it is not restricted to men. 昼ご飯 is the more neutral everyday word, and 昼食 is more formal or matter-of-fact, common in writing, workplace conversations and schedules."],
 ['UN000774','NO_CHANGE',"Owner accepts on V310-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000775','TEXT_REVISED',"Owner correction on V310-USAGE-SHEET-001 applied verbatim to both texts.",
  "點咖啡或茶等可選冷熱的飲料時，「ホット」表示熱的，「アイス」表示冰的：「コーヒーはホットとアイス、どちらになさいますか」（咖啡要熱的還是冰的？）。表示鬆一口氣的「ほっと」（ほっとする：鬆一口氣）與「ホット」的假名讀音相同，但是不同的詞。",
  "When ordering coffee, tea or similar drinks offered hot or iced, ホット means hot and アイス means iced: コーヒーはホットとアイス、どちらになさいますか (would you like your coffee hot or iced?). ほっと, as in ほっとする (feel relieved), has the same kana reading but is a different word."],
 ['UN000776','NO_CHANGE',"Owner accepts on V310-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000777','TEXT_REVISED',"Owner correction on V310-USAGE-SHEET-001 applied verbatim to the Chinese (English kept).",
  "「とかす」（梳かす）是梳頭髮，通常寫成假名，並和「髪を」一起用：「出かける前に、鏡を見て髪をとかしました」（出門前照著鏡子梳了頭髮）。同音的「溶かす」是使某物溶解或融化（「砂糖を溶かす」：把糖溶解），是不同的詞。",
  null],
 ['UN000778','NO_CHANGE',"Owner accepts on V310-USAGE-SHEET-001; the note confirms the draft.",null,null],
 ['UN000779','TEXT_REVISED',"Owner correction on V310-USAGE-SHEET-001 applied verbatim to both texts.",
  "「朝に強い」是常見的說法，表示很能早起、早上精神好；相反是「朝に弱い」（不擅長早起）。每天早起不一定代表本來就擅長早起：「朝に強いわけではありません」（這並不表示他／她特別擅長早起）。",
  "朝に強い is a common expression meaning good at getting up early or being alert in the morning; the opposite is 朝に弱い (not a morning person). Getting up early every day does not by itself mean being a morning person: 朝に強いわけではありません (that does not mean they are a morning person)."],
 ['UN000780','TEXT_REVISED',"Claude completion of the owner clarification on V310-USAGE-SHEET-001: both readings are valid, and さくや can also be used in formal spoken language.",
  "「昨夜」可以念「さくや」，也可以念「ゆうべ」，兩種讀法都正確。日常對話中「ゆうべ」比較自然；「さくや」語感較正式，常見於書面或新聞，也可用於正式場合的口語。",
  "昨夜 can be read さくや or ゆうべ; both readings are correct. In everyday conversation ゆうべ is more natural; さくや sounds more formal and is common in writing and the news, and it is also used in formal speech."]
].map(Object.freeze));
const CONFIRM=Object.freeze(['UN000780']);
// Proposals that ride on a confirmation row but change something other than the note text.
const CONFIRM_EXTRA=Object.freeze({UN000780:'Also proposed: searching ゆうべ finds 昨夜 (V004465) as a search-only alternate reading. The reading stays さくや; no entries are merged.'});
// 2026-12-21: V310-USAGE-CONFIRM-SHEET-001 returned, ACCEPT: the UN000780 wording as proposed, and ゆうべ as a search-only
// reading for V004465 (data/v310-search-readings.js; headword 昨夜 and reading さくや kept, no merge, drill answers unchanged).
const CONFIRMED_PROPOSAL=Object.freeze({});
module.exports=Object.freeze({REVISIONS,CONFIRM,CONFIRM_EXTRA,CONFIRMED_PROPOSAL});
