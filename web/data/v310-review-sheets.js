'use strict';
// v3.10 F31-005: owner review sheets for the 286 complete-entry drafts, 40 rows per sheet (8 sheets; the last holds 6).
// Same rules, code and columns as v2.20–v3.00 (entry-review-pipeline.js): the kanji spelling kept as an alternate
// spelling of a kana headword (OD-6), a note on the headword choice, and the reason for the proposed level.
const pipeline=require('./entry-review-pipeline.js');
module.exports=pipeline.create({version:'V310',label:'v3.10',target:286,
 drafts:()=>require('./v310-drafts.js').prepare().drafts,checks:()=>require('./v310-drafts.js').checks(),
 storeFile:require('path').join(__dirname,'v310-owner-review-decisions.json'),
 extraColumns:[{name:'alternate_spelling',cell:d=>d.alternateSpelling||''},{name:'headword_note',cell:d=>d.headwordNote||''},
  {name:'level_reason',cell:d=>d.levelReason}]});
