'use strict';
// v2.20 F22-003: owner review sheets for the 750 complete-entry drafts, about 40 rows per sheet (19 sheets; the last
// holds 30). Same rules and code as v1.90/v2.00 (entry-review-pipeline.js, AC-F22-003-01/02, AC-F22-007-02), with three
// draft columns the owner also decides on: the kanji spelling kept as an alternate spelling of a kana headword (OD-3),
// a note on the headword choice, and the reason for the proposed level (AC-F22-002-07).
const pipeline=require('./entry-review-pipeline.js');
module.exports=pipeline.create({version:'V220',label:'v2.20',target:750,
 drafts:()=>require('./v220-drafts.js').prepare().drafts,checks:()=>require('./v220-drafts.js').checks(),
 storeFile:require('path').join(__dirname,'v220-owner-review-decisions.json'),
 extraColumns:[{name:'alternate_spelling',cell:d=>d.alternateSpelling||''},{name:'headword_note',cell:d=>d.headwordNote||''},
  {name:'level_reason',cell:d=>d.levelReason}]});
