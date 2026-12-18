'use strict';
// v2.10 F21-003 — confirmation of grammar-explanation wording that Claude completed or restructured from an owner note
// (owner working agreement: where Claude must complete or interpret wording, the change goes on a confirmation sheet
// first). The items are listed in v210-grammar-revisions.js CONFIRM; until the owner ACCEPTs a row on
// V210-GRAMMAR-CONFIRM-SHEET-nnn, that explanation (its Help topic and Rule Explanation) stays hidden from learners.
// REVISE (with a note giving the change) keeps it hidden until the wording is redone. Shared logic:
// grammar-confirm-pipeline.js (v2.10 output hash-pinned).
module.exports=require('./grammar-confirm-pipeline.js').create({
 release:'V210',
 drafts:require('./v210-grammar-drafts.js'),
 revisions:require('./v210-grammar-revisions.js'),
 reviewStore:require('./v210-owner-grammar-decisions.json'),
 storeData:require('./v210-owner-grammar-confirm-decisions.json'),
 schema:'V210-OWNER-GRAMMAR-CONFIRM-DECISIONS-1',
});
