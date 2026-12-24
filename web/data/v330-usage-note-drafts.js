'use strict';
// v3.30 F33-002 — AI-drafted usage notes from the teaching points in the v3.20 owner notes (v3.30 OD-2 a). Each draft restates
// what the owner wrote on a ratified v3.20 sheet; owner wording is binding. Drafted 2026-12-24 by Claude Opus 5.5
// (claude-opus-5-5). Drafts only: nothing here is learner-facing until the owner ratifies it on a V330-USAGE-SHEET.
// Examples reuse the accepted v3.20 item that the owner's note is about. Wording follows the owner's usage-note corrections:
// usage is typical ("often", "usually"), not a rule; no absolute boundaries between near-synonyms; no "most common"
// rankings; register not restricted too narrowly; no gendered pronouns. Partner words list only words in Master.
// [masterId, type, partner headwords, zh-TW text, English text, source refs, grammar pattern refs]
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-24'});
const X='V320-CONTEXT-SHEET-',P='V320-PAIR-SHEET-';
const DRAFTS=[
['V000401','CONTRAST',[],
 '「狭い」除了指形狀窄，也常用來表示空間小、擠，不一定是細長的意思：「部屋が狭いせいで、大きい机が置けません」（因為房間空間太小，放不下大書桌）。',
 '狭い means narrow, and is also often used for a space that is small or cramped, not necessarily narrow in shape: 部屋が狭いせいで、大きい机が置けません (because my room is small, I can\'t fit a big desk).',
 [X+'003#4'],[]],
['V000732','PATTERN',[],
 '「通う」表示定期、反覆地前往同一個地方，例如學校、公司或圖書館，不一定是每天都去：「試験の前の一か月、友だちと図書館に通いました」（考試前一個月，我和朋友經常去圖書館）。',
 '通う means going to the same place regularly or repeatedly, such as a school, a workplace or a library; it does not necessarily mean every single day: 試験の前の一か月、友だちと図書館に通いました (for a month before the exam, I went to the library with a friend).',
 [X+'002#15'],[]],
['V000745','CONTRAST',['聞く'],
 '「聞こえる」表示聲音自然傳進耳朵、聽得到；「聞く」通常是主動去聽。兩者常一起出現：「音楽を聞いている間、外の音は聞こえませんでした」（聽音樂的時候，我聽不到外面的聲音）。',
 '聞こえる means a sound reaches you, so you can hear it; 聞く usually means listening on purpose. The two often appear together: 音楽を聞いている間、外の音は聞こえませんでした (while I was listening to music, I could not hear any sounds from outside).',
 [X+'001#16'],[]],
['V001095','CONTRAST',['見る'],
 '「見える」表示看得見、映入眼簾，重點在於能否看到，不是有意去看；有意去看通常用「見る」：「天気がよかったおかげで、山の上から富士山が見えました」（多虧天氣很好，我們從山頂看得到富士山）。',
 '見える means something is visible, so the focus is on whether it can be seen, not on deliberately looking; deliberate looking is usually 見る: 天気がよかったおかげで、山の上から富士山が見えました (thanks to the good weather, we could see Mt Fuji from the top).',
 [X+'002#7'],[]],
['V000633','PATTERN',[],
 '「以上」包含所說的數量本身：「十人以上」是十人或更多。要表示超過某個數量（不含本身）時，可以用「～を超える」：「規定の積載量を超えて荷物をトラックに積み込まないようにする」（注意裝上卡車的貨物不要超過規定的載重上限）。',
 '以上 includes the stated amount itself: 十人以上 means ten or more people. To say going beyond an amount (not including it), ～を超える can be used: 規定の積載量を超えて荷物をトラックに積み込まないようにする (we make sure not to load goods onto the truck beyond the permitted load limit).',
 [P+'002#34'],[]],
['V000999','PATTERN',[],
 '「なかなか」和否定一起用時，表示「不容易～」「遲遲不～」，不一定是「始終沒有」：「今朝は寒かったせいで、車のエンジンがなかなかかかりませんでした」（因為今天早上很冷，車子的引擎一直發動不起來），引擎最後可能還是發動了。',
 'With a negative, なかなか means something does not happen easily or is slow to happen; it does not necessarily mean it never happens: 今朝は寒かったせいで、車のエンジンがなかなかかかりませんでした (because it was cold this morning, the car engine was slow to start); the engine may well have started in the end.',
 [X+'003#15',X+'003#8'],[]]];
const REASONS=Object.freeze({
 GLOSS:'Corrects the Traditional Chinese wording of a v3.20 item, applied in the accepted item; no Japanese teaching point.',
 CONTEXT:'Corrects or confirms the wording, reading or sense of a v3.20 context or pair item, applied in the accepted items; no word-level teaching point.',
 DRILL:'A choice about drilling a v3.20 pair item (kept as a curated item, or rejected): a filter, not a grammar rule; no word-level teaching point.',
 RULE:'A point about a grammar form in the item (for example ている or 間に), not about the word; a grammar point rather than a usage note.',
 HELP:'A point about the grammar pattern itself, already explained in its Help topic.',
 EXISTING:'The word already has a usage note from an earlier release; earlier notes are not changed.'});
const NOT_DRAFTED=Object.freeze({
 [X+'001#7']:'RULE: 間に with a gradual change (休む)',[X+'001#8']:'RULE: 行っている as being away (行く)',[X+'001#13']:'HELP: ずっと and 間 versus 間に, HT000078',
 [X+'001#18']:'CONTEXT: 日本で働く in the context line',[X+'002#10']:'CONTEXT: the C030/C051 contrast',[X+'002#20']:'HELP: ironic おかげで, HT000114',
 [X+'003#11']:'CONTEXT: the C030/C051 contrast',[X+'003#13']:'CONTEXT: negative-past cause',[X+'003#17']:'CONTEXT: 鳴らなかった and its reading',
 [X+'003#19']:'RULE: 壊れている as a resulting state',[X+'003#20']:'CONTEXT: 答えを書く in the context line',
 [P+'001#3']:'CONTEXT: adversative passive confirmed',[P+'001#6']:'EXISTING: UN000735 はがれる',[P+'001#7']:'DRILL: ついていっている kept as a curated item',
 [P+'001#9']:'CONTEXT: tense of the context line',[P+'001#14']:'DRILL: 思いやる causative request rejected',[P+'001#20']:'EXISTING: UN000751 かむ',
 [P+'001#21']:'CONTEXT: context line replaced',[P+'001#23']:'EXISTING: UN000751 かむ',[P+'002#3']:'GLOSS: 白霧 wording',
 [P+'002#6']:'CONTEXT: context line replaced',[P+'002#7']:'CONTEXT: zh wording',[P+'002#16']:'CONTEXT: たびに attaches to 送り返す',
 [P+'002#17']:'DRILL: 最中に kept as a curated context',[P+'002#26']:'EXISTING: UN000808 膨らます',[P+'002#27']:'GLOSS: 充氣 wording',
 [P+'002#28']:'EXISTING: UN000808 膨らます',[P+'002#31']:'CONTEXT: habitual context line',['V320-CONFIRM-SHEET-001#1']:'HELP: ironic おかげで, HT000114'});
module.exports=Object.freeze({drafter,DRAFTS:Object.freeze(DRAFTS.map(Object.freeze)),REASONS,NOT_DRAFTED});
