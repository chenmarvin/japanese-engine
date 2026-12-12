'use strict';
// v2.50 F25-004 — AI-drafted usage notes from the 4 guidance notes recorded on the v2.40 review sheets (v2.40 OD-7;
// web/data/v240-effective-entries.js prepare().guidance). Drafted 2026-12-12 by Claude Opus 5.5 (claude-opus-5-5).
// Drafts only: nothing here is learner-facing until the owner ratifies it on a V250-USAGE-SHEET.
// [masterId, type, partner headwords, zh-TW text, English text, guidance refs]
// Types: CONTRAST, REGISTER, PATTERN, COMPOUND. Partners not in Master stay text only and are listed (AC-F25-004-01).
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-12'});
const DRAFTS=[
['V004538','PATTERN',[],
 '「七夕」是日本的節日。習俗是把願望寫在細長的紙籤「短冊」上，掛在竹枝（笹）上：「短冊に願い事を書く」。多數地方在7月7日慶祝，但也有地方（例如仙台）在8月舉行。',
 '七夕 is a Japanese festival. The custom is to write wishes on narrow paper strips (短冊) and hang them on bamboo branches (笹): 短冊に願い事を書く. Most places celebrate it on July 7, but some regions, such as Sendai, hold it in August.',
 ['V240-REVIEW-SHEET-001#38']],
['V004907','CONTRAST',['お手洗い','トイレ'],
 '「手洗い」單獨使用時多指洗手：「手洗いうがい」（洗手漱口）。要說洗手間，常用的禮貌說法是加上「お」的「お手洗い」：「お手洗いはどこですか」。「トイレ」是一般的說法。',
 '手洗い on its own usually means handwashing: 手洗いうがい (washing hands and gargling). For a restroom, the common polite word adds お: お手洗い, as in お手洗いはどこですか. トイレ is the everyday word.',
 ['V240-REVIEW-SHEET-011#7']],
['V005006','CONTRAST',['寒流'],
 '「寒波」是冷空氣來襲、氣溫驟降的天氣現象：「寒波が来る」。日語的「寒流」則是海洋的寒冷洋流，與「暖流」相對。中文說的「寒流來襲」，日語要用「寒波」。',
 '寒波 is a weather event: a mass of cold air arriving and a sharp drop in temperature: 寒波が来る. In Japanese, 寒流 is a cold ocean current, the opposite of 暖流. Where Chinese says 寒流來襲 (a cold wave is coming), Japanese uses 寒波.',
 ['V240-REVIEW-SHEET-013#26']],
['V005017','PATTERN',['手数料'],
 '「手数」表示麻煩、費事時讀作「てすう」，常用於禮貌的「お手数」：「お手数をおかけしました」（給您添麻煩了）、「お手数ですが」（麻煩您）。表示將棋、圍棋等的步數時多讀作「てかず」（也有人讀「てすう」）。「手数料」（手續費）讀作「てすうりょう」。',
 '手数 meaning trouble or effort is read てすう, often in the polite お手数: お手数をおかけしました (sorry for the trouble), お手数ですが (sorry to trouble you, but). For the number of moves in shogi or go it is usually read てかず (some say てすう). 手数料 (a fee) is read てすうりょう.',
 ['V240-REVIEW-SHEET-013#37']]];
// Guidance notes that are not drafted, with the reason (none: all 4 are drafted).
const NOT_DRAFTED=Object.freeze({});
module.exports=Object.freeze({drafter,DRAFTS:Object.freeze(DRAFTS.map(Object.freeze)),NOT_DRAFTED});
