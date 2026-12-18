'use strict';
// v3.00 F30-004: owner review sheets for the 145 complete-entry drafts, 40 rows per sheet (4 sheets; the last holds 25).
// Same rules, code and columns as v2.20–v2.90 (entry-review-pipeline.js): the kanji spelling kept as an alternate
// spelling of a kana headword (OD-6), a note on the headword choice, and the reason for the proposed level.
const pipeline=require('./entry-review-pipeline.js');
module.exports=pipeline.create({version:'V300',label:'v3.00',target:145,
 drafts:()=>require('./v300-drafts.js').prepare().drafts,checks:()=>require('./v300-drafts.js').checks(),
 storeFile:require('path').join(__dirname,'v300-owner-review-decisions.json'),
 extraColumns:[{name:'alternate_spelling',cell:d=>d.alternateSpelling||''},{name:'headword_note',cell:d=>d.headwordNote||''},
  {name:'level_reason',cell:d=>d.levelReason}]});
