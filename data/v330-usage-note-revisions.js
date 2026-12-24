'use strict';
// v3.30 F33-002: dispositions of the owner notes on V330-USAGE-SHEET-001 (an ACCEPT with a note is binding).
// Row: [usageId, kind ('TEXT_REVISED'|'NO_CHANGE'), summary, zh-TW, en]; null keeps the draft text in that language.
// 2026-12-24: V330-USAGE-SHEET-001 returned, all 6 ACCEPT with notes. UN000812's English is the owner's text, applied verbatim
// (the example translation keeps the repetition: "I regularly went"); the other five notes confirm the draft.
const REVISIONS=Object.freeze([
 ['UN000811','NO_CHANGE','Owner confirms: 狭い as insufficient room, not necessarily narrow shape.',null,null],
 ['UN000812','TEXT_REVISED','Owner usage_en: the example translation says "regularly went".',null,
  '通う means going to the same place regularly or repeatedly, such as a school, a workplace or a library; it does not necessarily mean every single day: 試験の前の一か月、友だちと図書館に通いました (for a month before the exam, I regularly went to the library with a friend).'],
 ['UN000813','NO_CHANGE','Owner confirms: spontaneous audibility 聞こえる versus deliberate listening 聞く.',null,null],
 ['UN000814','NO_CHANGE','Owner confirms: 見える visibility versus deliberate 見る.',null,null],
 ['UN000815','NO_CHANGE','Owner confirms: 以上 includes equality; 超える is strictly exceeding.',null,null],
 ['UN000816','NO_CHANGE','Owner confirms: なかなか with a negative is difficulty or delay, not total failure.',null,null]].map(Object.freeze));
module.exports=Object.freeze({REVISIONS});
