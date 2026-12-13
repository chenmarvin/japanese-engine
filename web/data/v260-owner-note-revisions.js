'use strict';
// v2.60 F26-005: binding owner notes on V260-REVIEW-SHEET-001, in the shared structure (effective-entries-pipeline.js):
// REVIEW (owner wording applied as given), CONFIRM (changes Claude completed or interpreted; need V260-CONFIRM-SHEET-NNN),
// GUIDANCE (matched by GUIDANCE_PATTERN, recorded for later).
// 2026-12-13: V260-REVIEW-SHEET-001 returned, 4 ACCEPT with notes. Owner wording is applied as given:
//   夏バテ (1): both example translations; 夏ばて kept as a valid alternate spelling ("Retain … 夏ばて as a valid alternate").
//   得する (4): zh-TW meaning (佔便宜 can suggest taking advantage of others).
// とんかつ (2) confirms the draft. 損する (3) and 得する (4) also ask to teach 損をする／得をする (guidance).
const SCHEMA='V260-OWNER-NOTE-REVISIONS-1';
const R=n=>'V260-REVIEW-SHEET-001#'+n;
const REVIEW=Object.freeze({
 [R(1)]:Object.freeze({exEn:'After several hot days in a row, I ended up feeling worn out by the summer heat.',exZh:'連日炎熱，我熱得沒精神了。',alt:['夏ばて']}),
 [R(4)]:Object.freeze({zh:'獲利；得到好處；買得划算'})
});
const CONFIRM=Object.freeze([]);
const GUIDANCE_PATTERN=/\b(Teach|teach|Distinguish|Link|Recognize|Explain|Contrast|contrast|compare)\b/;
const CONFIRM_REPLY=Object.freeze({});
module.exports=Object.freeze({SCHEMA,REVIEW,CONFIRM,CONFIRM_REPLY,GUIDANCE_PATTERN});
