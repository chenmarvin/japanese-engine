'use strict';
// v2.70 F27-003: owner review sheets for the 250 complete-entry drafts, 40 rows per sheet (7 sheets; the last holds 10).
// Same rules, code and columns as v2.20–v2.50 (entry-review-pipeline.js): the kanji spelling kept as an alternate
// spelling of a kana headword (OD-6), a note on the headword choice, and the reason for the proposed level.
const pipeline=require('./entry-review-pipeline.js');
module.exports=pipeline.create({version:'V270',label:'v2.70',target:250,
 drafts:()=>require('./v270-drafts.js').prepare().drafts,checks:()=>require('./v270-drafts.js').checks(),
 storeFile:require('path').join(__dirname,'v270-owner-review-decisions.json'),
 extraColumns:[{name:'alternate_spelling',cell:d=>d.alternateSpelling||''},{name:'headword_note',cell:d=>d.headwordNote||''},
  {name:'level_reason',cell:d=>d.levelReason}]});
