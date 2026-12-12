'use strict';
// v2.50 F25-003 — owner review of the generation proposals for GP000058, GP000062, GP000067 and GP000068
// (web/data/v250-grammar-drafts.js) on V250-GRAMMAR-SHEET-001. Shared logic: grammar-review-pipeline.js.
const pipeline=require('./grammar-review-pipeline.js');
const revisions=require('./v250-grammar-revisions.js');
module.exports=pipeline.create({
 release:'V250',
 drafts:require('./v250-grammar-drafts.js'),
 revisions,
 storeData:require('./v250-owner-grammar-decisions.json'),
 schema:'V250-OWNER-GRAMMAR-DECISIONS-1',
 sheetOf:()=>1,
 detectOptions:{includeV230:true},
 relevant:id=>['GP000058','GP000062','GP000067','GP000068'].includes(id),
 coreLabel:'Core Examples',
 held:()=>new Set(),
 topicLevel:()=>({jlpt:'N3',curriculumLevel:'N3-provisional'}),
 browserSchema:'V250-GRAMMAR-BROWSER-1',
 afterConfirm:revisions.AFTER_CONFIRM,
 coreLast:'S005250',
});
