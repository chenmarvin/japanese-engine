'use strict';
// v2.10 F21-003 — owner review of the grammar drafts (web/data/v210-grammar-drafts.js) on V210-GRAMMAR-SHEET-nnn:
// one row per explanation (Help topic), example sentence, reworded registry label or generation decision
// (AC-F21-003-06). Only ACCEPTed items whose snapshot still matches, and whose note (if any) has a disposition in
// v210-grammar-revisions.js, are learner-facing (AC-F21-003-07). A Help topic needs its explanation accepted; it shows
// only its accepted examples. The logic is shared with v2.20 in grammar-review-pipeline.js (output hash-pinned).
const pipeline=require('./grammar-review-pipeline.js');
module.exports=pipeline.create({
 release:'V210',
 drafts:require('./v210-grammar-drafts.js'),
 revisions:require('./v210-grammar-revisions.js'),
 storeData:require('./v210-owner-grammar-decisions.json'),
 schema:'V210-OWNER-GRAMMAR-DECISIONS-1',
 // Sheet split: 001 = GP000037–042, 002 = GP000043–048 (about 25 rows each).
 sheetOf:gpId=>Number(gpId.slice(2))<=42?1:2,
 detectOptions:{includeV210:true},
 relevant:id=>+id.slice(2)>=37,
 coreLabel:'Core Examples shown in Help',
 // Explanations whose wording Claude completed from a note also wait for V210-GRAMMAR-CONFIRM-SHEET (v210-grammar-confirm.js).
 held:()=>require('./v210-grammar-confirm.js').held(),
 topicLevel:()=>({jlpt:'N3',curriculumLevel:'N3-provisional'}),
 browserSchema:'V210-GRAMMAR-BROWSER-1',
});
