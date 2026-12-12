'use strict';
// v2.50 F25-005: owner review sheets for the 490 complete-entry drafts, about 40 rows per sheet (13 sheets; the last
// holds 10). Same rules, code and columns as v2.20 and v2.40 (entry-review-pipeline.js, AC-F25-005-03): the
// kanji spelling kept as an alternate spelling of a kana headword (OD-3), a note on the headword choice, and the reason
// for the proposed level.
const pipeline=require('./entry-review-pipeline.js');
module.exports=pipeline.create({version:'V250',label:'v2.50',target:490,
 drafts:()=>require('./v250-drafts.js').prepare().drafts,checks:()=>require('./v250-drafts.js').checks(),
 storeFile:require('path').join(__dirname,'v250-owner-review-decisions.json'),
 extraColumns:[{name:'alternate_spelling',cell:d=>d.alternateSpelling||''},{name:'headword_note',cell:d=>d.headwordNote||''},
  {name:'level_reason',cell:d=>d.levelReason}]});
