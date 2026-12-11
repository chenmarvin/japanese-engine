'use strict';
// v2.30 F23-002 — owner review of the N3 grammar drafts for GP000049–GP000068 (web/data/v230-grammar-drafts.js) on
// V230-GRAMMAR-SHEET-nnn: one row per explanation (Help topic HT000108–HT000127, with the Core Examples it uses) and per
// new grammar example (SG000054 onward) (AC-F23-002-06). Only ACCEPTed items are learner-facing. Shared logic:
// grammar-review-pipeline.js.
const pipeline=require('./grammar-review-pipeline.js');
const revisions=require('./v230-grammar-revisions.js');
module.exports=pipeline.create({
 release:'V230',
 drafts:require('./v230-grammar-drafts.js'),
 revisions,
 storeData:require('./v230-owner-grammar-decisions.json'),
 schema:'V230-OWNER-GRAMMAR-DECISIONS-1',
 // Sheet 1: GP000049–060 (12 explanations + 15 examples); sheet 2: GP000061–068 (8 + 23); sheet 3: F23-003 generation.
 sheetOf:(gpId,item)=>item&&item.kind==='GENERATION'?3:Number(gpId.slice(2))<=60?1:2,
 detectOptions:{includeV230:true},
 relevant:id=>+id.slice(2)>=49,
 coreLabel:'Core Examples used as this pattern\'s examples (owner-ratified; name a replacement in owner_note if one does not fit)',
 held:()=>require('./v230-grammar-confirm.js').held(),
 topicLevel:()=>({jlpt:'N3',curriculumLevel:'N3-provisional'}),
 browserSchema:'V230-GRAMMAR-BROWSER-1',
 afterConfirm:revisions.AFTER_CONFIRM,
 coreLast:'S004500',
});
