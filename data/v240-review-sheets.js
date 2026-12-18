'use strict';
// v2.40 F24-003: owner review sheets for the 750 complete-entry drafts, about 40 rows per sheet (19 sheets; the last
// holds 30). Same rules, code and columns as v2.20 (entry-review-pipeline.js, AC-F24-003-01/02, AC-F24-007-02): the
// kanji spelling kept as an alternate spelling of a kana headword (OD-3), a note on the headword choice, and the reason
// for the proposed level.
const pipeline=require('./entry-review-pipeline.js');
module.exports=pipeline.create({version:'V240',label:'v2.40',target:750,
 drafts:()=>require('./v240-drafts.js').prepare().drafts,checks:()=>require('./v240-drafts.js').checks(),
 storeFile:require('path').join(__dirname,'v240-owner-review-decisions.json'),
 extraColumns:[{name:'alternate_spelling',cell:d=>d.alternateSpelling||''},{name:'headword_note',cell:d=>d.headwordNote||''},
  {name:'level_reason',cell:d=>d.levelReason}]});
