'use strict';
// v2.30 F23-002 — dispositions of owner notes on V230-GRAMMAR-SHEET-nnn. An item ACCEPTed with a note is learner-facing
// only once it has a row here (the note is binding). Row: [itemId, kind ('TEXT_REVISED'|'NO_CHANGE'), summary, fields]
// where fields replaces draft fields verbatim (explanation: titleJa/summaryZhTW/summaryEn; example: japanese/kana/en/zhTW,
// plus words [[headword, Master ID]] when the Japanese changes). CONFIRM lists explanations whose wording Claude completed
// from a note (V230-GRAMMAR-CONFIRM-SHEET-nnn); AFTER_CONFIRM holds owner text from confirmation-sheet replies.
// No sheet has been returned yet.
const REVISIONS=Object.freeze([]);
const CONFIRM=Object.freeze({});
const AFTER_CONFIRM=Object.freeze({});
module.exports=Object.freeze({REVISIONS,CONFIRM,AFTER_CONFIRM});
