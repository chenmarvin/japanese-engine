'use strict';
// v2.90 F29-004: owner review sheets for the 268 complete-entry drafts, 40 rows per sheet (7 sheets; the last holds 28).
// Same rules, code and columns as v2.20–v2.70 (entry-review-pipeline.js): the kanji spelling kept as an alternate
// spelling of a kana headword (OD-6), a note on the headword choice, and the reason for the proposed level.
const pipeline=require('./entry-review-pipeline.js');
module.exports=pipeline.create({version:'V290',label:'v2.90',target:268,
 drafts:()=>require('./v290-drafts.js').prepare().drafts,checks:()=>require('./v290-drafts.js').checks(),
 storeFile:require('path').join(__dirname,'v290-owner-review-decisions.json'),
 extraColumns:[{name:'alternate_spelling',cell:d=>d.alternateSpelling||''},{name:'headword_note',cell:d=>d.headwordNote||''},
  {name:'level_reason',cell:d=>d.levelReason}]});
