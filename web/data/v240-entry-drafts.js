'use strict';
// v2.40 F24-002: complete-entry draft text for the 750 selected words, written by Claude (Opus 5.5) (AC-F24-002-05).
// Drafts only: every entry reaches learners only after an owner decision on a V240 review sheet (F24-003).
// Rows are matched to the selection by headword and kana (the kana headword for OD-3 words), so selection changes do
// not shift them; batches are drafting batches, one per review sheet.
// Row: ['headword|kana', POS, meaning en, meaning zh-TW, example Japanese, example kana, example en, example zh-TW]
const drafter=Object.freeze({by:'AI',model:'claude-opus-5-5',date:'2026-12-11'});
const ROWS=[
];
module.exports=Object.freeze({drafter,ROWS});
