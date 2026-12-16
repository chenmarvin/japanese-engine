'use strict';
// v2.80 F28-005: owner review sheets for the 150 complete-entry drafts, 40 rows per sheet (4 sheets; the last holds 30).
// Same rules, code and columns as v2.20–v2.70 (entry-review-pipeline.js): the kanji spelling kept as an alternate
// spelling of a kana headword (OD-6), a note on the headword choice, and the reason for the proposed level.
const pipeline=require('./entry-review-pipeline.js');
module.exports=pipeline.create({version:'V280',label:'v2.80',target:150,
 drafts:()=>require('./v280-drafts.js').prepare().drafts,checks:()=>require('./v280-drafts.js').checks(),
 storeFile:require('path').join(__dirname,'v280-owner-review-decisions.json'),
 extraColumns:[{name:'alternate_spelling',cell:d=>d.alternateSpelling||''},{name:'headword_note',cell:d=>d.headwordNote||''},
  {name:'level_reason',cell:d=>d.levelReason}]});
