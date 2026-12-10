'use strict';
// v2.20 F22-005 — owner review of the N5/N4 grammar drafts (web/data/v220-grammar-drafts.js) on V220-GRAMMAR-SHEET-nnn:
// one row per explanation (Help topic HT000084–HT000107, with the Core Examples it uses) and per new grammar example
// (SG000037 onward) (AC-F22-005-06). Only ACCEPTed items are learner-facing (AC-F22-005-07). Shared logic:
// grammar-review-pipeline.js.
const pipeline=require('./grammar-review-pipeline.js');
const revisions=require('./v220-grammar-revisions.js');
module.exports=pipeline.create({
 release:'V220',
 drafts:require('./v220-grammar-drafts.js'),
 revisions,
 storeData:require('./v220-owner-grammar-decisions.json'),
 schema:'V220-OWNER-GRAMMAR-DECISIONS-1',
 // Sheet 1: 24 explanations + 17 examples = 41 rows (OD-9). Sheet 2: F22-006 generation decisions.
 sheetOf:(gpId,item)=>item&&item.kind==='GENERATION'?2:1,
 detectOptions:{},
 relevant:()=>true,
 coreLabel:'Core Examples used as this pattern\'s examples (owner-ratified; name a replacement in owner_note if one does not fit)',
 // Explanations whose wording Claude completed from an owner note wait for V220-GRAMMAR-CONFIRM-SHEET (v220-grammar-confirm.js).
 held:()=>require('./v220-grammar-confirm.js').held(),
 topicLevel:(p,g)=>({jlpt:g.jlpt}),
 browserSchema:'V220-GRAMMAR-BROWSER-1',
 // Owner text from confirmation-sheet replies (HT000089 counter guidance).
 afterConfirm:revisions.AFTER_CONFIRM,
});
