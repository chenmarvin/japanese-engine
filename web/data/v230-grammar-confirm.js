'use strict';
// v2.30 F23-002 — confirmation of explanation wording that Claude completed or restructured from an owner note on
// V230-GRAMMAR-SHEET-nnn (AC-F23-002-06). Items: v230-grammar-revisions.js CONFIRM; held from learners until the owner
// ACCEPTs them on V230-GRAMMAR-CONFIRM-SHEET-nnn. Shared logic: grammar-confirm-pipeline.js.
module.exports=require('./grammar-confirm-pipeline.js').create({
 release:'V230',
 drafts:require('./v230-grammar-drafts.js'),
 revisions:require('./v230-grammar-revisions.js'),
 reviewStore:require('./v230-owner-grammar-decisions.json'),
 storeData:require('./v230-owner-grammar-confirm-decisions.json'),
 schema:'V230-OWNER-GRAMMAR-CONFIRM-DECISIONS-1',
});
